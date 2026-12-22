export function validateSpendingStatus(r){
  if(!r ||
     r.network!=='devnet' ||
     typeof r.readOnly!=='boolean' ||
     typeof r.transfersEnabled!=='boolean' ||
     r.readOnly===r.transfersEnabled ||
     (r.transfersEnabled &&
       r.historicalSnapshot!==false))
    throw Error('INVALID_SPENDING_STATUS');

  if(r.historicalSnapshot!==true &&
     !(
       r.historicalSnapshot===false &&
       r.balanceSource==='live-ledger'
     ))
    throw Error('INVALID_BALANCE_SOURCE');

  const balances={};

  for(const asset of ['SOL','MKT','MKW']){
    const raw=r.balances?.[asset];

    if(typeof raw!=='string' ||
       !/^\d{1,40}$/.test(raw))
      throw Error('INVALID_BALANCE');

    balances[asset]=BigInt(raw).toString();
  }

  const pending=r.pending??null;

  if(pending!==null){
    if(pending.state!=='pending' ||
       !['deposit','withdraw'].includes(pending.kind) ||
       !Object.hasOwn(balances,pending.asset) ||
       typeof pending.raw!=='string' ||
       !/^\d{1,40}$/.test(pending.raw))
      throw Error('INVALID_PENDING');
  }

  if(r.historicalSnapshot && pending)
    throw Error('INVALID_HISTORICAL_PENDING');

  return {
    balances,
    historicalSnapshot:r.historicalSnapshot,
    pending,
    transfersEnabled:r.transfersEnabled
  };
}

export function spendingStatusLabel(status){
  if(!status)
    return 'Spending残高未確認。ウォレット認証とサーバー接続を確認してください。';

  if(status.historicalSnapshot)
    return '復元済みの過去の残高（読み取り専用・入出金停止中）';

  if(status.pending)
    return '未確定の取引があります。再送せず確定をお待ちください。';

  if(status.transfersEnabled)
    return 'Spending台帳残高（Devnet・入出金API接続済み）';

  return 'Spending台帳残高（読み取り専用・入出金停止中）';
}
