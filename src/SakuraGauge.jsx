import React from 'react';
export default function SakuraGauge({label,value,max,energy=false}) {
 const valid=value!==null && value!==undefined && Number.isFinite(Number(value)) && Number.isFinite(Number(max)) && Number(max)>0;
 const pct=valid?Math.max(0,Math.min(100,100*Number(value)/Number(max))):0;
 const id=React.useId().replace(/:/g,'');
 const color=energy?'#df4b91':'#a566d4'; const light=energy?'#ffd3e8':'#edcfff';
 const fmt=v=>energy?Number(v).toFixed(2):String(v);
 return <div className="mkt-sakura-gauge" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={Number(max)||100} aria-valuenow={valid?Number(value):undefined}><svg viewBox="0 0 160 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={light}/><stop offset=".5" stopColor={color}/><stop offset="1" stopColor={light}/></linearGradient></defs><circle cx="80" cy="80" r="72" fill="#fff5fa" stroke="white" strokeWidth="2"/><circle cx="80" cy="80" r="66" fill="none" stroke={light} strokeWidth="11"/><circle cx="80" cy="80" r="66" fill="none" stroke={`url(#${id})`} strokeWidth="11" pathLength="100" strokeDasharray={`${pct} 100`} strokeLinecap="round" transform="rotate(-90 80 80)"/></svg><div><span>{energy?'ϟ':'◇'} {label}</span><strong>{valid?`${fmt(value)} / ${fmt(max)}`:'—'}</strong></div></div>;
}
