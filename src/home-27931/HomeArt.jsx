import React from 'react';
import mkt from './mkt.png';
import mkw from './mkw.png';
import notice from './notice.png';
import profile from './profile.png';
import settings from './settings.png';
import energy from './energy.png';
import fever from './fever.png';
import distance from './distance.png';
import streak from './streak.png';
import level from './level.png';
import efficiency from './efficiency.png';
import luck from './luck.png';
import durability from './durability.png';
import bonus from './bonus.png';
import efficiencySlot from './efficiency-slot.png';
import luckSlot from './luck-slot.png';
import durabilitySlot from './durability-slot.png';
import bonusSlot from './bonus-slot.png';
export {default as homeStart} from './start.png';
export {default as homeStage} from './stage-full.png';

function balanceDisplay(text) {
  return /^\d+\.\d+$/.test(text) ? text.replace(/0+$/,'').replace(/\.$/,'') : text;
}
export function HomeHeader({balance,onWallet,onNotice,onProfile,onSettings}) {
  return <header className="h27931-header">
    {[['MKT',mkt],['MKW',mkw]].map(([name,art])=><button type="button" key={name} className="h27931-balance" onClick={onWallet} aria-label={name+' '+balance(name)}><img src={art} alt=""/><b title={balance(name)}>{balanceDisplay(balance(name))}</b></button>)}
    {[[notice,'通知',onNotice],[profile,'プロフィール',onProfile],[settings,'設定',onSettings]].map(([art,label,action])=><button type="button" key={label} aria-label={label} onClick={action}><img src={art} alt=""/></button>)}
  </header>;
}
const finite = n => typeof n === 'number' && Number.isFinite(n);
const val = n => finite(n)?String(n):'—';
function Gauge({art,label,value,max,text,active=false}) {
  const valid=finite(value)&&finite(max)&&max>0;
  return <div className={'h27931-gauge'+(active?' h27931-active':'')} aria-label={label+' '+text}>
    <img src={art} alt=""/><b>{text}</b>
    <div className="h27931-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={valid?max:100} aria-valuenow={valid?Math.min(max,Math.max(0,value)):undefined}><i style={{width:valid?Math.min(100,Math.max(0,value/max*100))+'%':'0%'}}/></div>
  </div>;
}
export function HomeProgress({stats,session,onSync,syncError}) {
  const f=stats.fever, e=stats.currentEnergy, max=stats.maxEnergy;
  const info=[[distance,'累計距離',session&&finite(stats.totalDistanceKm)?stats.totalDistanceKm.toFixed(3)+' km':'— km'],[streak,'継続日数',session&&finite(stats.streakDays)?stats.streakDays+' 日':'— 日'],[level,'プレイヤーLv.',session&&finite(stats.totalDistanceKm)?'Lv.'+(Math.floor(stats.totalDistanceKm/2)+1):'Lv.—']];
  return <>
    <div className="h27931-gauges">
      <Gauge art={energy} label="エナジー" value={e} max={max} text={(finite(e)?e.toFixed(2):'—')+' / '+(finite(max)?max.toFixed(2):'—')}/>
      <Gauge art={fever} label="フィーバー" value={f?.active?100:f?.percent} max={100} active={f?.active} text={f?.active?'×'+Number(f.multiplier??1).toFixed(2):val(f?.percent)+'%'}/>
    </div>
    {syncError&&<button type="button" className="h27931-sync" onClick={onSync}>同期を確認</button>}
    <div className="h27931-progress">{info.map(([art,label,value])=><div key={label} aria-label={label+' '+value}><img src={art} alt=""/><b>{value}</b></div>)}</div>
  </>;
}
export function HomeShoeStats({shoe,onEdit,profileStats,durabilityValue}) {
  const entries=[[efficiencySlot,efficiency,'Efficiency',profileStats?.efficiency],[luckSlot,luck,'Luck',profileStats?.luck],[durabilitySlot,durability,'Durability',profileStats?.resilience],[bonusSlot,bonus,'Bonus',null]];
  return <section className="h27931-shoe-stats" aria-label="シューズの装備管理・ステータス">
    <div className="h27931-slots">{entries.map(([slot,,label])=><button key={label} type="button" disabled={!shoe||label==='Bonus'} onClick={onEdit} aria-label={label==='Bonus'?'Bonus（未対応）':label+' 装備管理'}><img src={slot} alt={label}/></button>)}</div>
    <div className="h27931-stats">{entries.map(([,art,label,value])=><div key={label} aria-label={label+' '+val(value)}><img src={art} alt=""/><b>{val(value)}</b></div>)}</div>
    <div className="h27931-durability">シューズ耐久値 <strong>{val(durabilityValue)} / 100</strong></div>
    <small className="sr-only">装備の確認・変更はシューズ編集へ。Bonusは未対応です。</small>
  </section>;
}
