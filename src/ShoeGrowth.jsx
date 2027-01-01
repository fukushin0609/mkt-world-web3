import jewelStatsArt from "./sakura-jewel/stats.png";
import React from 'react';
export default function ShoeGrowth({profile:p,busy,onAction,balance,mode}){
 if(mode==='summary'){
 const rows=[['efficiency','Efficiency','⚡'],['luck','Luck','☘'],['resilience','Durability','◇'],['fever','Fever','♨']];
 return <section className="royal-stat-summary" aria-label="シューズステータス">{rows.map(([key,label,icon])=><div key={key} data-royal-stat={key}><span>{icon} {label}</span><strong>{key==='fever'?'—':Number.isFinite(p?.stats?.[key])?p.stats[key]:'—'}</strong></div>)}</section>;
 }
 if(!p?.stats)return mode==='upgrade'?<div className="v219-upgrade"><div className="v219-moneycards"><div>必要MKW<strong>—</strong></div><div>現在の残高<strong>{Number.isFinite(balance)?balance.toFixed(2):'—'} MKW</strong></div></div><button type="button" className="v219-jewel" disabled>↑ レベルアップ</button></div>:null;
 const labels={efficiency:['⚡','効率'],luck:['☘','発見率'],resilience:['◇','耐久性能'],fever:['♨','フィーバー（準備中）']};
 const cost=p.level+1;
 const stats = (<section className="v20-growth"><h3 className="mkt-art-plate stats-title-art"><img src={jewelStatsArt} alt="" aria-hidden="true"/><span className="mkt-plate-label">ステータス <small>（現在値）</small></span></h3><p>未配分ポイント：{p.points}</p><div className="v20-stats" style={{gridTemplateColumns:'repeat(2,minmax(0,1fr))'}}>{Object.entries(labels).map(([k,[icon,label]])=><div key={k} data-royal-stat={k}><span>{icon} {({efficiency:'Efficiency',luck:'Luck',resilience:'Durability',fever:'Fever'})[k]}</span><small>{label}</small><strong>{k==='fever'?'—':p.stats[k]??'—'}</strong>{k!=='fever'&&Object.hasOwn(p.stats,k)&&p.points>0&&<button type="button" disabled={busy} onClick={()=>onAction('allocate',k)}>+1</button>}</div>)}</div>{mode!=='stats' && <details><summary>ステータスとは？</summary>{Object.entries(p.stats).filter(([k])=>['efficiency','luck','resilience'].includes(k)).map(([k,v])=><p key={k}>{k==='resilience'?'Durability':k}: {v}（初期 {p.base[k]}）</p>)}<small>— は未対応の項目です。</small></details>}</section>);
 if(mode==='stats')return stats;
 if(mode==='upgrade')return (<div className="v219-upgrade"><div className="v219-moneycards"><div>◉ 必要MKW<strong>{cost.toFixed(2)} MKW</strong></div><div>▱ 現在の残高<strong>{Number.isFinite(balance)?balance.toFixed(2):'—'} MKW</strong></div></div><button className="v219-jewel" type="button" disabled={busy||p.level>=30||!Number.isFinite(balance)||balance<cost} onClick={()=>onAction('level')}>✧ ↑ レベルアップ ✧</button></div>);
 return <>{stats}<section className="v20-growth"><h3>シューズを強化する</h3><div className="v20-upgrade"><div>必要MKW<strong>{cost.toFixed(2)} MKW</strong></div><div>現在の残高<strong>{Number.isFinite(balance)?balance.toFixed(2):'—'} MKW</strong></div><button type="button" disabled={busy||p.level>=30||!Number.isFinite(balance)||balance<cost} onClick={()=>onAction('level')}>↑ レベルアップ</button></div></section></>;
}
