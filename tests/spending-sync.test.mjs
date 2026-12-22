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

function fixture({
  state='pending',
  disconnect=false,
  patch={},
  enabled=true,
  changeSession=false
}={}){
  const data=new Map();

  const storage={
    getItem:k=>data.get(k)??null,
    setItem:(k,v)=>data.set(k,v),
    removeItem:k=>data.delete(k)
  };

  const store=createPendingStore({
    storage,owner,custody
  });

  store.reserve(id);

  let calls=0;
  let token='a'.repeat(64);

  const client=createSpendingClient({
    storage,owner,custody,enabled,

    getSession:()=>({
      wallet:owner,
      token,
      expires:Date.now()+60000
    }),

    api:async(path,body,auth)=>{
      calls++;

      assert.equal(path,'/spending/operation');
      assert.deepEqual(body,{id});
      assert.equal(auth,'a'.repeat(64));

      if(disconnect)
        throw Error('NETWORK_LOST');

      if(changeSession)
        token='b'.repeat(64);

      return {
        id,
        kind:'deposit',
        asset:'MKW',
        raw:'1000',
        state,
        ...patch
      };
    }
  });

  return {client,store,calls:()=>calls};
}

for(const state of ['prepared','pending']){
  test(`${state} remains locked`,async()=>{
    const f=fixture({state});

    const result=await f.client.refreshPending();

    assert.equal(result.state,state);
    assert.equal(f.store.get(),id);
    assert.equal(f.client.getPendingId(),id);
    assert.equal(f.calls(),1);
  });
}

for(const state of ['finalized','failed']){
  test(`${state} clears saved operation`,async()=>{
    const f=fixture({state});

    const result=await f.client.refreshPending();

    assert.equal(result.state,state);
    assert.equal(f.store.get(),null);
    assert.equal(f.client.getPendingId(),null);
    assert.equal(f.calls(),1);

    assert.equal(
      await f.client.refreshPending(),null
    );

    assert.equal(f.calls(),1);
  });
}

test('Network failure preserves pending',async()=>{
  const f=fixture({disconnect:true});

  await assert.rejects(
    f.client.refreshPending(),
    /NETWORK_LOST/
  );

  assert.equal(f.store.get(),id);
});

test('Session change preserves pending',async()=>{
  const f=fixture({changeSession:true});

  await assert.rejects(
    f.client.refreshPending(),
    /SESSION_CHANGED/
  );

  assert.equal(f.store.get(),id);
});

test('Invalid response cannot unlock transfer',async()=>{
  for(const patch of [
    {id:'wrong'},
    {state:'unknown'},
    {asset:'USDC'},
    {raw:'-1'},
    {raw:'0'},
    {kind:'unknown'}
  ]){
    const f=fixture({
      state:'finalized',patch
    });

    await assert.rejects(
      f.client.refreshPending(),
      /INVALID_OPERATION_STATUS/
    );

    assert.equal(f.store.get(),id);
  }
});

test('Disabled client does not call API',async()=>{
  const f=fixture({enabled:false});

  await assert.rejects(
    f.client.refreshPending(),
    /TRANSFERS_DISABLED/
  );

  assert.equal(f.calls(),0);
  assert.equal(f.store.get(),id);
});
