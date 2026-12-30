import jewelStatsArt from "./sakura-jewel/stats.png";
import React from 'react';
import BonusFlame from './BonusFlame.jsx';
export default function ShoeGrowth({profile:p,busy,onAction,balance,mode}){
 if(!p?.stats)return mode==='upgrade'?<div className="v219-upgrade"><div className="v219-moneycards"><div>必要MKW<strong>—</strong></div><div>現在の残高<strong>{Number.isFinite(balance)?balance.toFixed(2):'—'} MKW</strong></div></div><button type="button" className="v219-jewel" disabled>↑ レベルアップ</button></div>:null;
 const labels={efficiency:['⚡','効率'],luck:['☘','発見率'],fever:['🔥','歩行後の追加報酬（準備中）'],resilience:['◇','耐久性能']};
 const cost=p.level+1;
 const stats = (<section className="v20-growth"><h3 className="mkt-art-plate stats-title-art"><img src={jewelStatsArt} alt="" aria-hidden="true"/><span className="mkt-plate-label">ステータス <small>（現在値）</small></span></h3><p>未配分ポイント：{p.points}</p><div className="v20-stats" style={{gridTemplateColumns:'repeat(2,minmax(0,1fr))'}}>{Object.entries(labels).map(([k,[icon,label]])=><div key={k} data-mkt-stat={k}><span>{k==='fever'?<BonusFlame/>:icon} {({efficiency:'Efficiency',luck:'Luck',resilience:'Durability',fever:'Bonus'})[k]}</span><small>{label}</small><strong>{k==='fever'?'—':p.stats[k]??'—'}</strong>{k!=='fever'&&Object.hasOwn(p.stats,k)&&p.points>0&&<button type="button" disabled={busy} onClick={()=>onAction('allocate',k)}>+1</button>}</div>)}</div>{mode!=='stats' && <details><summary>ステータスとは？</summary>{Object.entries(p.stats).filter(([k])=>['efficiency','luck','resilience'].includes(k)).map(([k,v])=><p key={k}>{k==='resilience'?'Durability':k}: {v}（初期 {p.base[k]}）</p>)}<small>— は未対応の項目です。</small></details>}</section>);
 if(mode==='stats')return stats;
 if(mode==='upgrade')return (<div className="v219-upgrade"><div className="v219-moneycards"><div>◉ 必要MKW<strong>{cost.toFixed(2)} MKW</strong></div><div>▱ 現在の残高<strong>{Number.isFinite(balance)?balance.toFixed(2):'—'} MKW</strong></div></div><button className="v219-jewel" type="button" disabled={busy||p.level>=30||!Number.isFinite(balance)||balance<cost} onClick={()=>onAction('level')}>✧ ↑ レベルアップ ✧</button></div>);
 return <>{stats}<section className="v20-growth"><h3>シューズを強化する</h3><div className="v20-upgrade"><div>必要MKW<strong>{cost.toFixed(2)} MKW</strong></div><div>現在の残高<strong>{Number.isFinite(balance)?balance.toFixed(2):'—'} MKW</strong></div><button type="button" disabled={busy||p.level>=30||!Number.isFinite(balance)||balance<cost} onClick={()=>onAction('level')}>↑ レベルアップ</button></div></section></>;
}

// No.512: display only. 100 is a visual reference for ability points, not a maximum.
export function ShoeOverviewGauges({profile,durability}) {
 const entries=[['Efficiency',profile?.stats?.efficiency,'#b58b24',false],['Luck',profile?.stats?.luck,'#43865c',false],['Bonus',null,'#e0762c',false],['Durability',durability,'#487eae',true]];
 return <div className="mkt512-gauges" aria-label="シューズ能力・耐久ゲージ">
 {entries.map(([name,value,color,isCondition])=>{
  const valid=typeof value==='number'&&Number.isFinite(value)&&value>=0;
  const width=valid?Math.min(100,value):0;
  if(name==='Bonus')return <div className="mkt512-gauge mkt512-bonus" key={name} style={{'--mkt512-color':color}}>
   <div className="mkt512-gauge-label"><span><BonusFlame/> {name}</span><b>準備中</b></div>
   <p>歩行開始時に抽選・終了時に追加報酬</p>
  </div>;
  return <div className="mkt512-gauge" key={name} style={{'--mkt512-color':color}}>
   <div className="mkt512-gauge-label"><span>{name}</span><b>{valid?(isCondition?`${value}/100`:String(value)): '—'}</b></div>
   <div className="mkt512-track" data-unavailable={!valid} role="img" aria-label={valid?(isCondition?`${name} ${value}/100`:`${name} ${value} points, 100 reference`):`${name} 未取得・未実装`}><i style={{width:`${width}%`}}/></div>
  </div>;
 })}<small className="mkt512-scale">能力ゲージ：100基準</small></div>;
}
