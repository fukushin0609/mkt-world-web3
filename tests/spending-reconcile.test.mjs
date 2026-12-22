import test from 'node:test';
import assert from 'node:assert/strict';
import {Keypair} from '@solana/web3.js';
import {
  createSpendingClient
} from '../src/spending-client.mjs';

function setup(enabled=true){
  const owner=Keypair.generate().publicKey.toBase58();
  const custody=Keypair.generate().publicKey.toBase58();
  const calls=[];

  const client=createSpendingClient({
    owner,custody,enabled,

    getSession:()=>({
      wallet:owner,
      token:'a'.repeat(64),
      expires:Date.now()+60000
    }),

    signTransaction:async()=>{
      throw Error('SIGN_MUST_NOT_RUN');
    },

    api:async(path,body)=>{
      calls.push({path,body});
      return {};
    }
  });

  return {client,calls};
}

test('reconcile never prepares or resubmits',async()=>{
  const {client,calls}=setup();

  assert.deepEqual(
    await client.reconcilePending(),
    {state:'checked'}
  );

  assert.deepEqual(calls,[
    {path:'/spending/reconcile',body:{}}
  ]);
});

test('disabled client never reconciles',async()=>{
  const {client,calls}=setup(false);

  await assert.rejects(
    client.reconcilePending(),
    /TRANSFERS_DISABLED/
  );

  assert.equal(calls.length,0);
});
