import React,{useState,useRef} from 'react';

export default function SpendingTransferPanel({
  kind,client,enabled,onRefresh,setParentBusy
}){
  const [asset,setAsset]=useState('SOL');
  const [amount,setAmount]=useState('');
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState('');
  const lock=useRef(false);

  async function run(refresh=false){
    if(!enabled||!client||lock.current)return;
    lock.current=true;
    setBusy(true);
    setParentBusy(true);

    try{
      const r=refresh
        ?await client.reconcilePending()
        :await client.transfer({kind,asset,amount});

      setMessage(
        r?.state==='finalized'
          ?'取引が確定しました。'
          :r?.state==='failed'
          ?'取引失敗が確定しました。'
          :r?.state==='checked'
          ?'サーバーの確定状況を確認しました。残高表示をご確認ください。'
          :r
          ?'未確定です。再送せず状態を確認してください。'
          :'未確定の取引はありません。'
      );

      await onRefresh();

    }catch(error){
      const known=[
        'AUTH_REQUIRED',
        'SESSION_CHANGED',
        'DEVNET_SIGN_UNAVAILABLE',
        'INVALID_DEVNET_BLOCKHASH',
        'WALLET_CHANGED',
        'INVALID_PREPARE',
        'INVALID_TRANSACTION',
        'INVALID_SIGNATURE',
        'TRANSACTION_PENDING',
        'TRANSFERS_DISABLED',
        'AMOUNT_MISMATCH'
      ];

      const code=known.includes(error?.message)
        ?error.message
        :Number.isInteger(error?.status)
        ?'HTTP_'+error.status
        :error?.message==='Invalid API endpoint'
        ?'API_ENDPOINT'
        :'TRANSFER_ERROR';

      setMessage(
        '処理を完了できませんでした。再送せず状態を確認してください。 ['+code+']'
      );
    }finally{
      lock.current=false;
      setBusy(false);
      setParentBusy(false);
    }
  }

  if(!enabled||!client)
    return <p className="p-4 rounded-2xl bg-[#FFF5F8] text-sm">
      安全確認のためSpendingの入出金は停止中です。
    </p>;

  let pending=true;
  try{pending=Boolean(client.getPendingId());}
  catch{}

  return <div className="space-y-3">
    <p className="text-sm font-bold">
      {kind==='deposit'
        ?'Vault → Spending'
        :'Spending → Vault'}
    </p>
    <p className="text-xs">Solana Devnet専用</p>
    <div className="rounded-xl border p-3 text-xs">
      <p>前回の取引処理記録</p>
      <p className="font-bold break-all">
        {client.getTrace?.()?.stage || '記録なし'}
      </p>
      <p>
        {client.getTrace?.()?.time
          ?new Date(client.getTrace().time).toLocaleString()
          :''}
      </p>
    </div>


    <select
      className="w-full rounded-xl border p-3"
      value={asset}
      disabled={busy||pending}
      onChange={e=>setAsset(e.target.value)}
    >
      {['SOL','MKT','MKW'].map(a=>
        <option key={a}>{a}</option>
      )}
    </select>

    <input
      className="w-full rounded-xl border p-3"
      inputMode="decimal"
      placeholder="数量"
      value={amount}
      disabled={busy||pending}
      onChange={e=>setAmount(e.target.value)}
    />

    <button
      className="w-full rounded-xl bg-pink-500 text-white p-3 disabled:opacity-40"
      disabled={busy||pending||
        !/^\d{1,4}(\.\d{1,9})?$/.test(amount)}
      onClick={()=>run(false)}
    >
      {busy?'処理中':
        kind==='deposit'?'入金を承認':'出金を承認'}
    </button>

    <button
      className="w-full rounded-xl border p-3"
      disabled={busy}
      onClick={()=>run(true)}
    >
      取引状態を確認
    </button>

    <p className="text-xs" role="status">{message}</p>
  </div>;
}
