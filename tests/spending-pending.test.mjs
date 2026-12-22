import test from 'node:test';
import assert from 'node:assert/strict';
import {Keypair} from '@solana/web3.js';

import {
  createPendingStore
} from '../src/spending-pending.mjs';

import {
  createSpendingClient
} from '../src/spending-client.mjs';

const owner=Keypair.generate().publicKey.toBase58();
const custody=Keypair.generate().publicKey.toBase58();

const id='12345678-1234-1234-1234-123456789abc';

function fixture(){
  const data=new Map();

  const storage={
    getItem:k=>data.get(k)??null,
    setItem:(k,v)=>data.set(k,v),
    removeItem:k=>data.delete(k)
  };

  return {storage,owner,custody};
}

test('Pending survives client restart',async()=>{
  const options=fixture();

  createPendingStore(options).reserve(id);

  const restarted=createPendingStore(options);

  assert.equal(restarted.get(),id);

  let calls=0;

  const client=createSpendingClient({
    ...options,
    enabled:true,
    api:async()=>{calls++}
  });

  assert.equal(client.getPendingId(),id);

  await assert.rejects(
    client.transfer({
      kind:'deposit',
      asset:'SOL',
      amount:'0.001'
    }),
    /TRANSACTION_PENDING/
  );

  assert.equal(calls,0);
});

test('Duplicate reservation blocked',()=>{
  const store=createPendingStore(fixture());

  store.reserve(id);

  assert.throws(
    ()=>store.reserve(id),
    /TRANSACTION_PENDING/
  );
});

test('Pending cannot be cleared as finalized',()=>{
  const store=createPendingStore(fixture());

  store.reserve(id);

  assert.throws(
    ()=>store.settle(id,'pending'),
    /TRANSACTION_NOT_FINAL/
  );

  assert.equal(store.get(),id);
});

test('Wrong operation cannot clear reservation',()=>{
  const store=createPendingStore(fixture());

  store.reserve(id);

  assert.throws(
    ()=>store.settle('wrong','finalized'),
    /OPERATION_MISMATCH/
  );

  assert.equal(store.get(),id);
});

test('Terminal states clear reservation',()=>{
  for(const state of ['finalized','failed']){
    const store=createPendingStore(fixture());

    store.reserve(id);
    store.settle(id,state);

    assert.equal(store.get(),null);
  }
});

test('Storage failure stops reservation',()=>{
  const options=fixture();

  options.storage.setItem=()=>{};

  const store=createPendingStore(options);

  assert.throws(
    ()=>store.reserve(id),
    /PENDING_STORAGE_FAILED/
  );
});

test('Different wallet has separate storage',()=>{
  const options=fixture();

  createPendingStore(options).reserve(id);

  const other=createPendingStore({
    ...options,
    owner:Keypair.generate().publicKey.toBase58()
  });

  assert.equal(other.get(),null);
});
