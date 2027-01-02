import React from 'react';
import header from './v26/header.webp';
import progress from './v26/progress.webp';
import statsArt from './v26/stats.webp';
import navArt from './v26/nav.webp';
export {default as homeStart} from './start.png';
export {default as homeStage} from './v26/stage.webp';
export {default as homeMintIcon} from './mint-nav-v10.png';

const rect=(left,top,width,height)=>({left:left+'%',top:top+'%',width:width+'%',height:height+'%'});
const finite=n=>typeof n==='number'&&Number.isFinite(n);
const val=n=>finite(n)?String(n):'—';
const pct=(n,max=100)=>finite(n)&&finite(max)&&max>0?Math.max(0,Math.min(100,n/max*100)):0;
function balanceDisplay(text) {
  return /^\d+\.\d+$/.test(text) ? text.replace(/0+$/,'').replace(/\.$/,'') : text;
}
export function HomeHeader({balance,onWallet,onNotice,onProfile,onSettings,unread=false}) {
  return <header className="h27931-header h26-header">
    <img className="h26-art" src={header} alt="" aria-hidden="true"/>
    {[['MKT',13.85135],['MKW',40.87838]].map(([name,x])=><button key={name} type="button" className="h26-overlay h26-balance" style={rect(x,18.29268,15.03,54.87805)} onClick={onWallet} title={balance(name)} aria-label={name+' '+balance(name)}>{balanceDisplay(balance(name))}</button>)}
    {[[58.27703,'通知',onNotice],[70.94595,'プロフィール',onProfile],[83.61486,'設定',onSettings]].map(([x,label,action])=><button key={label} type="button" className="h26-overlay h26-header-action" style={rect(x,4.87805,12.66892,90.24390)} aria-label={label+(label==='通知'&&unread?'（未読あり）':'')} onClick={action}>{label==='通知'&&unread&&<span className="h26-notice-dot" aria-hidden="true"/>}</button>)}
  </header>;
}
function Gauge({left,label,value,max,text,active,fever}) {
  const valid=finite(value)&&finite(max)&&max>0;
  return <div className={'h26-overlay h26-meter'+(fever?' h26-fever':'')+(active?' h26-active':'')} style={rect(left,9.7561,30.40541,29.2683)}>
    <span>{label}</span><b>{text}</b>
    <div className="h26-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={valid?max:100} aria-valuenow={valid?Math.min(max,Math.max(0,value)):undefined}><i style={{width:pct(value,max)+'%'}}/></div>
  </div>;
}
export function HomeProgress({stats,session,onSync,syncError}) {
  const f=stats.fever,e=stats.currentEnergy,max=stats.maxEnergy;
  const info=[[13.34459,'累計距離',session&&finite(stats.totalDistanceKm)?stats.totalDistanceKm.toFixed(3)+' km':'— km'],[44.93243,'継続日数',session&&finite(stats.streakDays)?stats.streakDays+' 日':'— 日'],[76.85811,'プレイヤーLv.',session&&finite(stats.totalDistanceKm)?'Lv.'+(Math.floor(stats.totalDistanceKm/2)+1):'Lv.—']];
  return <>
    <section className="h26-progress" aria-label="プレイヤー情報">
      <img className="h26-art" src={progress} alt="" aria-hidden="true"/>
      <Gauge left={13.68243} label="エナジー" value={e} max={max} text={(finite(e)?e.toFixed(2):'—')+' / '+(finite(max)?max.toFixed(2):'—')}/>
      <Gauge left={61.82432} label="フィーバー" value={f?.active?100:f?.percent} max={100} active={f?.active} fever text={f?.active?'×'+Number(f.multiplier??1).toFixed(2):val(f?.percent)+'%'}/>
      {info.map(([x,label,value])=><div className={'h26-overlay h26-mini'+(label==='プレイヤーLv.'?' h26-player-level':'')} style={rect(x,57.3171,19.25676,32.9268)} key={label}><span>{label}</span><b>{value}</b></div>)}
    </section>
    {syncError&&<button type="button" className="h27931-sync" onClick={onSync}>同期を確認</button>}
  </>;
}
export function HomeShoeStats({shoe,onEdit,profileStats}) {
  const entries=[['Efficiency',profileStats?.efficiency,'#e9c745',shoe?.base?.efficiency],['Luck',profileStats?.luck,'#71c580',shoe?.base?.luck],['Durability',profileStats?.resilience,'#74bee4',shoe?.base?.resilience],['Bonus',null,'#ed9a60',null]];
  return <section className="h26-stats" aria-label="シューズの装備管理・ステータス">
    <img className="h26-art" src={statsArt} alt="" aria-hidden="true"/>
    {entries.map(([label],i)=><button key={label} type="button" className="h26-overlay h26-slot" style={rect([2.53378,26.35135,50.16892,73.98649][i],.3096,23.64865,38.39)} disabled={!shoe||label==='Bonus'} onClick={onEdit} aria-label={label==='Bonus'?'Bonus（未対応）':label+' 装備管理'}/>)}
    {entries.map(([label,value,color,base],i)=><div key={label} className="h26-overlay h26-ability" style={rect(32.60135,[41.7957,56.3467,70.8978,85.4489][i],61.65541,9.5975)} aria-label={label+' '+val(value)}>
      <div className="h26-stat-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={finite(value)?pct(value):undefined}>{finite(value)&&<><i style={{width:pct(finite(base)?Math.min(base,value):value)+'%',background:'linear-gradient(#fff7,'+color+')',backgroundColor:color}}/>{finite(base)&&value>base&&<i className="h26-stat-added" style={{width:Math.max(0,pct(value)-pct(base))+'%'}}/>}</>}</div><b>{val(value)}</b>
    </div>)}
    <small className="sr-only">Bonusは未対応です。</small>
  </section>;
}
export function HomeNav({items,onSelect}) {
  return <nav aria-label="Main Navigation" className="h26-nav">
    <img className="h26-art" src={navArt} alt="" aria-hidden="true"/>
    {items.map(({id,label},i)=><button key={id} type="button" className={'h26-overlay h26-nav-label'+(i===0?' active':'')} style={rect(3.37838+18.75*i,6.14035,18.91892,81.57895)} aria-label={label} aria-current={i===0?'page':undefined} data-mkt-nav={id} onClick={()=>onSelect(id)}>{label}</button>)}
  </nav>;
}
export function HomeShoeType({type}) {
  const key=String(type||'').toUpperCase();
  return <span className="h26-type" data-type={key}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="14" cy="4" r="2"/><path d="m8 21 3-6m3 6-3-6 2-5m-6 3 5-5 4 4 4 1"/></svg>{key||'—'}</span>;
}
