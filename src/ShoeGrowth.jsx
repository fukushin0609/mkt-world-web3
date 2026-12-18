import React from 'react';
export default function ShoeGrowth({profile:p,busy,onAction,balance}){
 if(!p?.stats)return null;
 const labels={efficiency:['⚡','効率'],luck:['☘','発見率'],comfort:['♡','報酬'],resilience:['◇','耐久軽減'],agility:['羽','エナジー効率'],charm:['☆','イベント性能']};
 const cost=p.level+1;
 return <><section className="v20-growth"><h3>ステータス <small>（現在値）</small></h3><p>未配分ポイント：{p.points}</p><div className="v20-stats">{Object.entries(labels).map(([k,[icon,label]])=><div key={k}><span>{icon} {k}</span><small>{label}</small><strong>{p.stats[k]??'—'}</strong>{Object.hasOwn(p.stats,k)&&p.points>0&&<button type="button" disabled={busy} onClick={()=>onAction('allocate',k)}>+1</button>}</div>)}</div><details><summary>ステータスとは？</summary>{Object.entries(p.stats).map(([k,v])=><p key={k}>{k}: {v}（初期 {p.base[k]}）</p>)}<small>— は未対応の項目です。</small></details></section><section className="v20-growth"><h3>シューズを強化する</h3><div className="v20-upgrade"><div>必要MKW<strong>{cost.toFixed(2)} MKW</strong></div><div>現在の残高<strong>{Number.isFinite(balance)?balance.toFixed(2):'—'} MKW</strong></div><button type="button" disabled={busy||p.level>=30||!Number.isFinite(balance)||balance<cost} onClick={()=>onAction('level')}>↑ レベルアップ</button></div></section></>;
}
