import React, {useId} from 'react';
import './SakuraV3.css';
import header from './header.webp';
import start from './start.webp';
import mission from './mission.webp';
const colors={COMMON:['#bfc3cc','#fafbfc','#edf0f3','#555963'],UNCOMMON:['#80c6a1','#f5fff9','#e0f4e9','#28794d'],RARE:['#79a9e6','#f5faff','#e4eeff','#3265ae'],'SUPER RARE':['#b68be2','#fcf7ff','#f1e3ff','#8143b7'],LEGENDARY:['#d9b455','#fffbed','#fff0bd','#8b681a']};
export function SakuraV3Gauge({label,value,max,energy=false}) {
 const uid=useId().replace(/[^a-zA-Z0-9_-]/g,''); const [deep,mid,light,track]=energy?['#c53678','#ed6ea8','#ffd2e6','#efd1df']:['#8650bc','#bc86e3','#eed5ff','#e7d7f1'];
 const valid=value!=null&&max!=null&&value!==''&&max!==''&&Number.isFinite(Number(value))&&Number.isFinite(Number(max))&&Number(max)>0;
 const pc=valid?Math.min(100,Math.max(0,100*Number(value)/Number(max))):0; const a=pc/100*2*Math.PI; const x=80+62*Math.sin(a),y=80-62*Math.cos(a); const url=n=>`url(#${uid}-${n})`; const id=n=>`${uid}-${n}`; const fmt=n=>energy?Number(n).toFixed(2):String(n);
 return <div className="v3-gauge" role="img" aria-label={`${label} ${valid?`${fmt(value)} / ${fmt(max)}`:'未取得'}`}><svg viewBox="0 0 160 160" aria-hidden="true"><defs>
 <linearGradient id={id('outer')} x1="0%" y1="0%" x2="80%" y2="100%"><stop stopColor="#fff"/><stop offset=".36" stopColor={light}/><stop offset=".65" stopColor={mid}/><stop offset="1" stopColor="#fff8fc"/></linearGradient>
 <linearGradient id={id('gem')} x1="15%" y1="0%" x2="80%" y2="100%"><stop stopColor="#fff3fb"/><stop offset=".16" stopColor={light}/><stop offset=".40" stopColor={mid}/><stop offset=".70" stopColor={deep}/><stop offset=".92" stopColor={mid}/><stop offset="1" stopColor={light}/></linearGradient>
 <radialGradient id={id('face')} cx="38%" cy="25%" r="80%"><stop stopColor="#fffefd"/><stop offset=".7" stopColor="#fff4fa"/><stop offset="1" stopColor={light} stopOpacity=".75"/></radialGradient>
 <radialGradient id={id('pearl')} cx="35%" cy="25%"><stop stopColor="white"/><stop offset=".4" stopColor={light}/><stop offset="1" stopColor={mid}/></radialGradient>
 <filter id={id('soft')} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter></defs>
 <circle cx="80" cy="83" r="69" fill={mid} opacity=".24" filter={url('soft')}/><circle cx="80" cy="80" r="73" fill={url('face')} stroke={url('outer')} strokeWidth="3"/><circle cx="80" cy="80" r="69.5" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".95"/><circle cx="80" cy="80" r="62" fill="none" stroke={track} strokeWidth="12"/>
 {pc>0&&<><circle cx="80" cy="80" r="62" fill="none" stroke={url('gem')} strokeWidth="12" strokeLinecap="round" pathLength="100" strokeDasharray={`${pc} 100`} transform="rotate(-90 80 80)"/><circle cx="80" cy="80" r="66.5" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".72" pathLength="100" strokeDasharray={`${pc} 100`} transform="rotate(-90 80 80)"/></>}
 <circle cx="80" cy="80" r="55.5" fill="none" stroke="#fff" strokeWidth="1.7"/><path d="M32 42 Q48 20 80 18" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" opacity=".65"/>{valid&&<circle cx={x} cy={y} r="6" fill={url('pearl')} stroke="#fff" strokeWidth="1.1"/>}</svg><div className="v3-val"><small>{energy?'ϟ':'◇'} {label}</small><strong>{valid?fmt(value):'—'}<span> / {valid?fmt(max):'—'}</span></strong></div></div>
}
// Presentation only. Supply existing app data and existing authorized handlers.
export default function SakuraV3Home({shoe,energy,maxEnergy,durability,maxDurability,canStart=false,onStart,onShoe,onMission,onNotifications,onProfile,onSettings,headerSlot,lockedSlot,children}){
 const rank=String(shoe?.rarity??'').toUpperCase().replace(/[_-]/g,' '); const c=colors[rank]??colors.COMMON; const vars={'--rank-edge':c[0],'--rank-light':c[1],'--rank-fill':c[2],'--rank-ink':c[3]};
 return <div className="mkt-v3">{headerSlot??<header className="v3-header"><img src={header} alt="MKT WORLD MOVE TO EARN"/>{[['通知',63,12,onNotifications],['プロフィール',75,12,onProfile],['設定',87,13,onSettings]].map(([label,left,width,fn])=>typeof fn==='function'&&<button key={label} type="button" className="v3-hot" style={{left:`${left}%`,width:`${width}%`}} aria-label={label} onClick={fn}/>)}</header>}
 {shoe?.imageSrc?<><section className="v3-hero" style={vars}><div className="v3-meta"><span className="v3-pill v3-rank">{rank||'—'}</span><span className="v3-pill">Lv.{shoe.level??'—'} / {shoe.maxLevel??'—'}</span></div><button type="button" className="v3-art-button" disabled={!onShoe} onClick={onShoe}><img className="v3-art" src={shoe.imageSrc} alt={shoe.name??'シューズ'}/></button><div className="v3-name">{shoe.name}</div><div className="v3-id">{[shoe.displayId,shoe.type].filter(v=>v!=null).join(' / ')}</div><button type="button" className="v3-start" disabled={!canStart||typeof onStart!=='function'} onClick={onStart}><img src={start} alt="START"/></button></section><section className="v3-gauges"><SakuraV3Gauge label="エナジー" value={energy} max={maxEnergy} energy/><SakuraV3Gauge label="耐久値" value={durability} max={maxDurability}/></section></>:lockedSlot}
 {typeof onMission==='function'&&<button type="button" className="v3-mission" onClick={onMission}><img src={mission} alt="今月のミッション 今日もコツコツ歩行"/></button>}{children}</div>
}
