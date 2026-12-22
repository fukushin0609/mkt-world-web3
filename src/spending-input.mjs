export function defaultAmount(asset){
 return asset==='SOL'?'0.001':'1';
}

export function validateAmount(asset,amount,balance){
 const decimals={SOL:9,MKT:9,MKW:6}[asset];

 if(!decimals)return '対応していない通貨です。';

 if(!/^\d{1,4}(\.\d{1,9})?$/.test(amount))
  return '正しい数量を入力してください。';

 const [whole,fraction='']=amount.split('.');

 if(fraction.length>decimals)
  return '小数点以下は'+decimals+'桁までです。';

 const scale=10n**BigInt(decimals);
 const raw=BigInt(whole)*scale+
  BigInt(fraction.padEnd(decimals,'0'));

 if(raw===0n)return '0より大きい数量を入力してください。';

 const max=asset==='SOL'
  ?100000000n:1000n*scale;

 if(raw>max)
  return asset==='SOL'
   ?'1回の上限は0.1 SOLです。'
   :'1回の上限は1,000 '+asset+'です。';

 if(typeof balance!=='string'||!/^\d+$/.test(balance))
  return '残高を確認してください。';

 if(raw>BigInt(balance))
  return '残高が不足しています。';

 return '';
}

export function transferError(code){
 const messages={
  HTTP_400:'入力数量や残高をご確認ください。',
  HTTP_401:'ウォレットの再認証が必要です。',
  HTTP_403:'取引が許可されていません。',
  HTTP_409:'未確定の取引があります。',
  HTTP_429:'時間をおいて状態を確認してください。',
  HTTP_503:'サーバーの状態を確認してください。',
  AUTH_REQUIRED:'ウォレットの再認証が必要です。',
  TRANSACTION_PENDING:'未確定の取引があります。',
  TRANSFERS_DISABLED:'現在、入出金は停止中です。',
  SESSION_CHANGED:'接続状態が変更されました。',
  WALLET_CHANGED:'ウォレットが変更されました。'
 };
 return messages[code]||
  '取引処理を完了できませんでした。';
}
