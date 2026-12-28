import React,{useState,useEffect} from 'react';
import {catalog,TYPES} from './exploration-catalog.mjs';
import {EXPLORATION_NAMES,EXPLORATION_COLORS} from './exploration-equipment.mjs';
import './exploration-catalog.css';
import {statItemLabel} from './equipment-stat-bonus.mjs';
export default function ExplorationCatalog({serverUrl}){
 const [ids,setIds]=useState(null),[error,setError]=useState(false);
 useEffect(()=>{let active=true;setIds(null);setError(false);if(serverUrl!=="https://mkt-world-spending-server.onrender.com"){setError(true);return;}fetch(serverUrl+"/exploration/market",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(v=>{if(!Array.isArray(v.ids))throw Error();if(active)setIds(v.ids);}).catch(()=>{if(active)setError(true);});return()=>{active=false;};},[serverUrl]);
 const [type,setType]=useState('all'),[level,setLevel]=useState(0);
 return <section className="mkt-explore-catalog" aria-label="新装備一覧">
 <div className="mkt-explore-filters"><label>属性<select value={type} onChange={e=>setType(e.target.value)}><option value="all">すべて</option>{TYPES.map(t=><option key={t} value={t}>{EXPLORATION_NAMES[t]}</option>)}</select></label><label>能力で絞り込み<select value={level} onChange={e=>setLevel(Number(e.target.value))}><option value={0}>すべて</option>{Array.from({length:15},(_,i)=><option key={i+1} value={i+1}>{statItemLabel({type:'boost',level:i+1}).replace(/^Efficiency /,'')}</option>)}</select></label></div>
 <p className="amkt-notice">装備カタログ・性能は暫定値です。価格未定／売買準備中。</p>
 {error?<p>出品情報を取得できません。再度開いてください。</p>:ids===null?<p>読み込み中…</p>:ids.length===0?<p>現在出品はありません。</p>:null}<div className="mkt-explore-grid">{(ids||[]).map(id=>catalog(type,level).find(x=>`${x.type}-${x.level}`===id)).filter(Boolean).map(x=><article key={x.art} style={{borderColor:EXPLORATION_COLORS[x.type]}}><strong style={{color:EXPLORATION_COLORS[x.type]}}>{x.name}</strong><img src={`${import.meta.env.BASE_URL}mkt-exploration-equipment/${x.art}?v=406`} alt={x.name} loading="lazy" width="96" height="96"/><small>{statItemLabel(x)}</small><small>販売準備中</small></article>)}</div></section>;
}
