import {
  PublicKey,
  Transaction,
  SystemProgram,
  ComputeBudgetProgram,
  TransactionInstruction
} from '@solana/web3.js';

import {
  TOKEN_PROGRAM_ID,
  getAssociatedTokenAddressSync,
  createAssociatedTokenAccountIdempotentInstruction,
  createTransferCheckedInstruction
} from '@solana/spl-token';

import {Buffer} from 'buffer';
import nacl from 'tweetnacl';

const ASSETS={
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

const MEMO=new PublicKey(
  'MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr'
);

export function verifySpendingTransaction({
  transaction,owner,custody,kind,asset,amount
}){
  if(!['deposit','withdraw'].includes(kind) ||
     !Object.hasOwn(ASSETS,asset))
    throw Error('INVALID_OPERATION');

  const meta=ASSETS[asset];

  if(typeof amount!=='string' ||
     !/^\d{1,4}(\.\d{1,9})?$/.test(amount))
    throw Error('INVALID_AMOUNT');

  const [whole,fraction='']=amount.split('.');

  if(fraction.length>meta.decimals)
    throw Error('INVALID_DECIMALS');

  const raw=BigInt(
    whole+fraction.padEnd(meta.decimals,'0')
  );

  const max=asset==='SOL'
    ?100000000n
    :1000n*10n**BigInt(meta.decimals);

  if(raw<=0n||raw>max)
    throw Error('AMOUNT_LIMIT');

  const user=new PublicKey(owner);
  const vault=new PublicKey(custody);

  if(user.equals(vault))
    throw Error('INVALID_CUSTODY');

  if(typeof transaction!=='string' ||
     transaction.length>2000 ||
     !/^[A-Za-z0-9+/]+={0,2}$/.test(transaction))
    throw Error('INVALID_TRANSACTION');

  const bytes=Buffer.from(transaction,'base64');

  if(bytes.length>1232 ||
     bytes.toString('base64')!==transaction)
    throw Error('INVALID_TRANSACTION');

  const tx=Transaction.from(bytes);

  if(!tx.feePayer?.equals(user))
    throw Error('INVALID_FEE_PAYER');

  if(tx.signatures.some(s=>s.signature!==null))
    throw Error('UNEXPECTED_SIGNATURE');

  const from=kind==='deposit'?user:vault;
  const to=kind==='deposit'?vault:user;

  const expected=new Transaction({
    feePayer:user,
    recentBlockhash:tx.recentBlockhash
  });

  if(asset==='SOL'){
    expected.add(SystemProgram.transfer({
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

    expected.add(
      createAssociatedTokenAccountIdempotentInstruction(
        user,dst,to,mint,TOKEN_PROGRAM_ID
      ),
      createTransferCheckedInstruction(
        src,mint,dst,from,raw,
        meta.decimals,[],TOKEN_PROGRAM_ID
      )
    );
  }

  const memo=tx.instructions.at(-1);

  if(!memo?.programId.equals(MEMO) ||
     memo.keys.length!==1 ||
     !memo.keys[0].pubkey.equals(vault) ||
     !memo.keys[0].isSigner ||
     !/^MKT:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
       .test(Buffer.from(memo.data).toString('utf8')))
    throw Error('INVALID_MEMO');

  expected.add(new TransactionInstruction({
    programId:MEMO,
    keys:[{
      pubkey:vault,
      isSigner:true,
      isWritable:false
    }],
    data:Buffer.from(memo.data)
  }));

  // MKT_NO051_COMPUTE_VERIFY
  const budget=tx.instructions.filter(
    ix=>ix.programId.equals(ComputeBudgetProgram.programId)
  );

  if(budget.length!==0){
    if(budget.length!==2)
      throw Error('INVALID_COMPUTE_BUDGET');

    const limit=ComputeBudgetProgram.setComputeUnitLimit({
      units:200000
    });

    const price=ComputeBudgetProgram.setComputeUnitPrice({
      microLamports:1000
    });

    const same=(a,b)=>
      a.keys.length===0 &&
      a.programId.equals(b.programId) &&
      Buffer.from(a.data).equals(Buffer.from(b.data));

    if(same(budget[0],limit)&&same(budget[1],price)){
      expected.instructions.unshift(limit,price);
    }else if(same(budget[0],price)&&same(budget[1],limit)){
      expected.instructions.unshift(price,limit);
    }else{
      throw Error('INVALID_COMPUTE_BUDGET');
    }
  }

  const message=expected.serializeMessage();

  if(!Buffer.from(message).equals(
    Buffer.from(tx.serializeMessage())
  ))
    throw Error('TRANSACTION_MISMATCH');

  return {tx,message,raw:raw.toString()};
}

export function verifySpendingSignature({
  signed,message,owner
}){
  const user=new PublicKey(owner);

  if(!Buffer.from(message).equals(
    Buffer.from(signed.serializeMessage())
  ))
    throw Error('SIGNED_MESSAGE_MISMATCH');

  const signature=signed.signatures.find(
    s=>s.publicKey.equals(user)
  )?.signature;

  if(!signature ||
     !nacl.sign.detached.verify(
       new Uint8Array(message),
       new Uint8Array(signature),
       user.toBytes()
     ))
    throw Error('INVALID_SIGNATURE');

  if(signed.signatures.some(
    s=>!s.publicKey.equals(user)&&s.signature
  ))
    throw Error('UNEXPECTED_SIGNATURE');

  return signed.serialize({
    requireAllSignatures:false,
    verifySignatures:true
  }).toString('base64');
}
