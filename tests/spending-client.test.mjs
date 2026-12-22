import test from 'node:test';
import assert from 'node:assert/strict';

import {
  Keypair,Transaction,SystemProgram,
  PublicKey,TransactionInstruction
} from '@solana/web3.js';

import {
  getAssociatedTokenAddressSync,
  createAssociatedTokenAccountIdempotentInstruction,
  createTransferCheckedInstruction,
  TOKEN_PROGRAM_ID
} from '@solana/spl-token';

import {
  createSpendingClient
} from '../src/spending-client.mjs';

const user=Keypair.generate();
const vault=Keypair.generate();

const owner=user.publicKey.toBase58();
const custody=vault.publicKey.toBase58();

const id='12345678-1234-1234-1234-123456789abc';

const assets={
  SOL:{decimals:9},
  MKT:{
    decimals:9,
    mint:'F4qceFQBQ3Xhsq8LD3JvqYpbtTfSwR45UL4Ui6NF4gQm'
  },
  MKW:{
    decimals:6,
    mint:'DDaimKPUikwktwb3sUFrKJFgw9aQ9rNwzqcjB9UAstyL'
  }
};

function prepare({kind,asset}){
  const meta=assets[asset];
  const raw=10n**BigInt(meta.decimals-3);

  const from=kind==='deposit'
    ?user.publicKey:vault.publicKey;

  const to=kind==='deposit'
    ?vault.publicKey:user.publicKey;

  const tx=new Transaction({
    feePayer:user.publicKey,
    recentBlockhash:
      Keypair.generate().publicKey.toBase58()
  });

  if(asset==='SOL'){
    tx.add(SystemProgram.transfer({
      fromPubkey:from,
      toPubkey:to,
      lamports:Number(raw)
    }));
  }else{
    const mint=new PublicKey(meta.mint);

    const src=getAssociatedTokenAddressSync(
      mint,from,false,TOKEN_PROGRAM_ID
    );

    const dst=getAssociatedTokenAddressSync(
      mint,to,false,TOKEN_PROGRAM_ID
    );

    tx.add(
      createAssociatedTokenAccountIdempotentInstruction(
        user.publicKey,dst,to,mint,TOKEN_PROGRAM_ID
      ),
      createTransferCheckedInstruction(
        src,mint,dst,from,raw,
        meta.decimals,[],TOKEN_PROGRAM_ID
      )
    );
  }

  tx.add(new TransactionInstruction({
    programId:new PublicKey(
      'MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr'
    ),
    keys:[{
      pubkey:vault.publicKey,
      isSigner:true,
      isWritable:false
    }],
    data:Buffer.from('MKT:'+id)
  }));

  return {
    id,kind,asset,raw:raw.toString(),
    transaction:tx.serialize({
      requireAllSignatures:false,
      verifySignatures:false
    }).toString('base64')
  };
}

function fixture({
  enabled=true,
  disconnect=false,
  rejectSignature=false
}={}){
  let prepared;
  let submits=0;
  let calls=0;

  const client=createSpendingClient({
    enabled,owner,custody,

    getSession:()=>({
      wallet:owner,
      token:'a'.repeat(64),
      expires:Date.now()+60000
    }),

    signTransaction:async tx=>{
      if(rejectSignature)
        throw Error('USER_CANCELLED');

      tx.partialSign(user);
      return tx;
    },

    api:async(path,body,token)=>{
      calls++;

      assert.equal(token,'a'.repeat(64));

      if(path==='/spending/prepare'){
        prepared=prepare(body);
        return prepared;
      }

      assert.equal(path,'/spending/submit');

      submits++;

      assert.equal(body.id,id);

      const tx=Transaction.from(
        Buffer.from(body.transaction,'base64')
      );

      assert.equal(tx.verifySignatures(false),true);

      if(disconnect)
        throw Error('NETWORK_LOST');

      return {
        id,
        kind:prepared.kind,
        asset:prepared.asset,
        raw:prepared.raw,
        state:'pending'
      };
    }
  });

  return {
    client,
    submits:()=>submits,
    calls:()=>calls
  };
}

for(const asset of ['SOL','MKT','MKW']){
  for(const kind of ['deposit','withdraw']){
    test(`${asset} ${kind}`,async()=>{
      const f=fixture();

      const result=await f.client.transfer({
        kind,asset,amount:'0.001'
      });

      assert.equal(result.state,'pending');
      assert.equal(f.submits(),1);
      assert.equal(f.client.getPendingId(),id);

      await assert.rejects(
        f.client.transfer({
          kind,asset,amount:'0.001'
        }),
        /TRANSACTION_PENDING/
      );

      assert.equal(f.submits(),1);
    });
  }
}

const request={
  kind:'deposit',
  asset:'SOL',
  amount:'0.001'
};

test('Disabled by default configuration',async()=>{
  const f=fixture({enabled:false});

  await assert.rejects(
    f.client.transfer(request),
    /TRANSFERS_DISABLED/
  );

  assert.equal(f.calls(),0);
});

test('No submission after cancelled signature',async()=>{
  const f=fixture({rejectSignature:true});

  await assert.rejects(
    f.client.transfer(request),
    /USER_CANCELLED/
  );

  assert.equal(f.submits(),0);
});

test('No retry after network failure',async()=>{
  const f=fixture({disconnect:true});

  await assert.rejects(
    f.client.transfer(request),
    /NETWORK_LOST/
  );

  assert.equal(f.client.getPendingId(),id);

  await assert.rejects(
    f.client.transfer(request),
    /TRANSACTION_PENDING/
  );

  assert.equal(f.submits(),1);
});
