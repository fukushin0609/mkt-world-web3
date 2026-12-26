import React,{useState} from 'react';
import {catalog,effectLabel,TYPES} from './exploration-catalog.mjs';
import {EXPLORATION_NAMES,EXPLORATION_COLORS} from './exploration-equipment.mjs';
import './exploration-catalog.css';
export default function ExplorationCatalog(){
 const [type,setType]=useState('all'),[level,setLevel]=useState(0);
 return <section className="mkt-explore-catalog" aria-label="新装備一覧">
 <div className="mkt-explore-filters"><label>属性<select value={type} onChange={e=>setType(e.target.value)}><option value="all">すべて</option>{TYPES.map(t=><option key={t} value={t}>{EXPLORATION_NAMES[t]}</option>)}</select></label><label>レベル<select value={level} onChange={e=>setLevel(Number(e.target.value))}><option value={0}>すべて</option>{Array.from({length:15},(_,i)=><option key={i+1} value={i+1}>Lv.{i+1}</option>)}</select></label></div>
 <p className="amkt-notice">装備カタログ・性能は暫定値です。価格未定／売買準備中。</p>
 <div className="mkt-explore-grid">{catalog(type,level).map(x=><article key={x.art} style={{borderColor:EXPLORATION_COLORS[x.type]}}><strong style={{color:EXPLORATION_COLORS[x.type]}}>{x.name}</strong><img src={`${import.meta.env.BASE_URL}mkt-exploration-equipment/${x.art}`} alt={`${x.name} Lv.${x.level}`} loading="lazy" width="96" height="96"/><b>Lv.{x.level}</b><small>{effectLabel(x.type,x.level)}</small><small>販売準備中</small></article>)}</div></section>;
}
