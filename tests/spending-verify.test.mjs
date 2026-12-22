import test from 'node:test';
import assert from 'node:assert/strict';
import {
  Keypair,Transaction,SystemProgram,
  TransactionInstruction,PublicKey
} from '@solana/web3.js';

import {
  verifySpendingTransaction,
  verifySpendingSignature
} from '../src/spending-verify.mjs';

const owner=Keypair.generate();
const custody=Keypair.generate();

function fixture(){
  const tx=new Transaction({
    feePayer:owner.publicKey,
    recentBlockhash:
      Keypair.generate().publicKey.toBase58()
  });

  tx.add(SystemProgram.transfer({
    fromPubkey:owner.publicKey,
    toPubkey:custody.publicKey,
    lamports:1000000
  }));

  tx.add(new TransactionInstruction({
    programId:new PublicKey(
      'MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr'
    ),
    keys:[{
      pubkey:custody.publicKey,
      isSigner:true,
      isWritable:false
    }],
    data:Buffer.from(
      'MKT:12345678-1234-1234-1234-123456789abc'
    )
  }));

  return {
    transaction:tx.serialize({
      requireAllSignatures:false,
      verifySignatures:false
    }).toString('base64'),
    owner:owner.publicKey.toBase58(),
    custody:custody.publicKey.toBase58(),
    kind:'deposit',
    asset:'SOL',
    amount:'0.001'
  };
}

test('Valid transaction and owner signature',()=>{
  const request=fixture();
  const result=verifySpendingTransaction(request);

  assert.equal(result.raw,'1000000');

  result.tx.partialSign(owner);

  const signed=verifySpendingSignature({
    signed:result.tx,
    message:result.message,
    owner:request.owner
  });

  assert.equal(typeof signed,'string');
});

test('Reject changed amount or destination',()=>{
  const request=fixture();

  for(const patch of [
    {amount:'0.002'},
    {amount:'0.2'},
    {amount:'0'},
    {kind:'withdraw'},
    {asset:'MKW'},
    {asset:'MKT'},
    {custody:Keypair.generate().publicKey.toBase58()},
    {owner:Keypair.generate().publicKey.toBase58()}
  ]){
    assert.throws(()=>{
      verifySpendingTransaction({
        ...request,...patch
      });
    });
  }
});

test('Reject unsigned transaction',()=>{
  const request=fixture();
  const result=verifySpendingTransaction(request);

  assert.throws(()=>{
    verifySpendingSignature({
      signed:result.tx,
      message:result.message,
      owner:request.owner
    });
  });
});

test('Reject additional signature',()=>{
  const request=fixture();
  const result=verifySpendingTransaction(request);

  result.tx.partialSign(owner,custody);

  assert.throws(()=>{
    verifySpendingSignature({
      signed:result.tx,
      message:result.message,
      owner:request.owner
    });
  });
});
