import React,{useState,useRef} from 'react';
import {defaultAmount,validateAmount,transferError}
 from './spending-input.mjs';

function traceLabel(stage){
  const labels={
    PREPARE_REQUEST:'取引内容を確認中',
    PREPARE_RESPONSE:'取引準備の応答を受信',
    PREPARE_REQUEST_ERROR:'取引準備エラー',
    SUBMIT_REQUEST:'送信処理を開始',
    SUBMIT_RESPONSE:'送信処理の応答を受信',
    SUBMIT_REQUEST_ERROR:'送信処理エラー'
  };
  return stage
    ?(labels[stage]||'取引処理記録あり')
    :'記録なし';
}

export default function SpendingTransferPanel({
  kind,client,enabled,onRefresh,setParentBusy,balances
}){
  const [asset,setAsset]=useState('SOL');
  const [amount,setAmount]=useState(defaultAmount('SOL'));
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState('');
  const lock=useRef(false);
  const inputError=validateAmount(
    asset,amount,balances?.[asset]
  );

  async function run(refresh=false){
    if(!enabled||!client||lock.current)return;
    if(!refresh){
      if(inputError)return;
      try{if(client.getPendingId())return;}
      catch{return;}
    }
    lock.current=true;
    setBusy(true);
    setParentBusy(true);
    setMessage(refresh
      ?'取引の確定状況を確認しています…'
      :'ウォレット承認・取引処理中です…');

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
        transferError(code)+' 再送せず状態を確認してください。'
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
      <p>前回の通信記録（取引結果とは異なります）</p>
      <p className="font-bold break-all">
        {traceLabel(client.getTrace?.()?.stage)}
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
      onChange={e=>{
        setAsset(e.target.value);
        setAmount(defaultAmount(e.target.value));
        setMessage('');
      }}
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
      onChange={e=>{
        setAmount(e.target.value);
        setMessage('');
      }}
    />

    {inputError&&!busy&&!pending&&
      <p className="text-xs text-rose-700" role="alert">
        {inputError}
      </p>
    }

    {pending&&
      <p className="text-xs text-amber-700">
        未確定の取引があります。再送せず状態を確認してください。
      </p>
    }

    <button
      className="w-full rounded-xl bg-pink-500 text-white p-3 disabled:opacity-40"
      disabled={busy||pending||Boolean(inputError)}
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
