import {
  createPendingStore
} from './spending-pending.mjs';

import {
  verifySpendingTransaction,
  verifySpendingSignature
} from './spending-verify.mjs';

export function createSpendingClient({
  api,signTransaction,
  getSession,owner,custody,
  enabled=false,storage=null
}){
  let busy=false;
  const store=storage
    ?createPendingStore({storage,owner,custody})
    :null;

  let unresolved=store?.get()??null;

  function session(){
    const auth=getSession();

    if(!auth ||
       auth.wallet!==owner ||
       typeof auth.token!=='string' ||
       !/^[a-f0-9]{64}$/.test(auth.token) ||
       !Number.isFinite(auth.expires) ||
       auth.expires<=Date.now())
      throw Error('AUTH_REQUIRED');

    return auth.token;
  }

  async function transfer({kind,asset,amount}){
    if(!enabled)
      throw Error('TRANSFERS_DISABLED');

    if(busy||unresolved||store?.get())
      throw Error('TRANSACTION_PENDING');

    busy=true;

    try{
      const token=session();

      const prepared=await api(
        '/spending/prepare',
        {kind,asset,amount},token
      );

      if(!prepared ||
         !/^[0-9a-f-]{36}$/.test(prepared.id) ||
         prepared.kind!==kind ||
         prepared.asset!==asset)
        throw Error('INVALID_PREPARE');

      const checked=verifySpendingTransaction({
        transaction:prepared.transaction,
        owner,custody,kind,asset,amount
      });

      if(prepared.raw!==checked.raw)
        throw Error('AMOUNT_MISMATCH');

      if(session()!==token)
        throw Error('SESSION_CHANGED');

      const signed=await signTransaction(checked.tx);

      const transaction=verifySpendingSignature({
        signed,message:checked.message,owner
      });

      if(session()!==token)
        throw Error('SESSION_CHANGED');

      // Never automatically resubmit.
      store?.reserve(prepared.id);
      unresolved=prepared.id;

      const result=await api(
        '/spending/submit',
        {id:prepared.id,transaction},token
      );

      if(result?.id!==prepared.id ||
         result.kind!==kind ||
         result.asset!==asset ||
         result.raw!==checked.raw ||
         !['pending','finalized','failed']
           .includes(result.state))
        throw Error('UNCONFIRMED_RESULT');

      if(result.state==='finalized' ||
         result.state==='failed'){
        store?.settle(prepared.id,result.state);
        unresolved=null;
      }

      return result;

    }finally{
      busy=false;
    }
  }

  async function refreshPending(){
    if(!enabled)
      throw Error('TRANSFERS_DISABLED');

    if(busy)
      throw Error('TRANSACTION_BUSY');

    const id=store?.get()??unresolved;

    if(!id)return null;

    busy=true;

    try{
      const token=session();

      const result=await api(
        '/spending/operation',
        {id},token
      );

      if(session()!==token)
        throw Error('SESSION_CHANGED');

      if(!result ||
         result.id!==id ||
         !['deposit','withdraw'].includes(result.kind) ||
         !['SOL','MKT','MKW'].includes(result.asset) ||
         typeof result.raw!=='string' ||
         !/^[0-9]{1,40}$/.test(result.raw) ||
         BigInt(result.raw)<=0n ||
         !['prepared','pending','finalized','failed']
           .includes(result.state))
        throw Error('INVALID_OPERATION_STATUS');

      if(result.state==='finalized' ||
         result.state==='failed'){
        store?.settle(id,result.state);
        unresolved=null;
      }

      return result;

    }finally{
      busy=false;
    }
  }

  async function reconcilePending(){
    if(!enabled)
      throw Error('TRANSFERS_DISABLED');

    if(busy)
      throw Error('TRANSACTION_BUSY');

    const id=store?.get()??unresolved;

    busy=true;

    try{
      const token=session();

      await api(
        '/spending/reconcile',{},token
      );

      if(session()!==token)
        throw Error('SESSION_CHANGED');

    }finally{
      busy=false;
    }

    if(!id)
      return {state:'checked'};

    return refreshPending();
  }

  return {
    transfer,
    refreshPending,
    reconcilePending,
    getPendingId:()=>store?.get()??unresolved,
    isBusy:()=>busy
  };
}
