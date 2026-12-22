import {PublicKey} from '@solana/web3.js';

const validId=id=>
  typeof id==='string' &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id);

export function createPendingStore({
  storage,owner,custody
}){
  const user=new PublicKey(owner).toBase58();
  const vault=new PublicKey(custody).toBase58();

  const key=
    `MKT:devnet:pending:v1:${user}:${vault}`;

  function get(){
    const value=storage.getItem(key);

    if(value===null)return null;

    if(!validId(value))
      throw Error('PENDING_STORAGE_INVALID');

    return value;
  }

  function reserve(id){
    if(!validId(id))
      throw Error('INVALID_OPERATION_ID');

    if(get()!==null)
      throw Error('TRANSACTION_PENDING');

    storage.setItem(key,id);

    if(get()!==id)
      throw Error('PENDING_STORAGE_FAILED');
  }

  function settle(id,state){
    if(!['finalized','failed'].includes(state))
      throw Error('TRANSACTION_NOT_FINAL');

    if(get()!==id)
      throw Error('OPERATION_MISMATCH');

    storage.removeItem(key);

    if(get()!==null)
      throw Error('PENDING_STORAGE_FAILED');
  }

  return {get,reserve,settle};
}
