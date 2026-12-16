import React, {useState} from 'react';
import { studioShoes, ranks, types } from './studio-market.mjs';
import './studio-market.css';
export default function StudioMarket(){
 const [rank,setRank]=useState('ALL'), [type,setType]=useState('ALL'), [detail,setDetail]=useState(null);
 const items=studioShoes.filter(s=>(rank==='ALL'||rank===s.rank)&&(type==='ALL'||type===s.type));
 const url=s=>`${import.meta.env.BASE_URL}mkt-studio-preview/${s.id}.webp`;
 return <section className="studio-market" aria-label="シューズマーケット">
 <header><h2>シューズマーケット</h2><p>新デザイン展示 · {studioShoes.length}足 / 1,000種類目標</p><small>画像確認版・NFT未発行・売買未開放。タイプは仮設定です。</small></header>
 <div className="studio-filters"><label>レアリティ<select value={rank} onChange={e=>setRank(e.target.value)}><option value="ALL">すべて</option>{ranks.map(r=><option key={r}>{r}</option>)}</select></label><label>タイプ<select value={type} onChange={e=>setType(e.target.value)}><option value="ALL">すべて</option>{types.map(t=><option key={t}>{t}</option>)}</select></label></div>
 <div className="studio-grid">{items.map(s=><article key={s.id}><span className={'studio-rank rank-'+ranks.indexOf(s.rank)}>{s.rank}</span><img src={url(s)} alt={s.name} width="980" height="615" loading="lazy"/><h3>{s.name}</h3><small>{s.type} · シューズ単体</small><button type="button" onClick={()=>setDetail(s)}>デザイン詳細</button></article>)}</div>
 {!items.length&&<p>この条件の展示素材はまだありません。</p>}
 {detail&&<div className="studio-overlay" onClick={()=>setDetail(null)}><div role="dialog" aria-modal="true" aria-label={detail.name} onClick={e=>e.stopPropagation()}><h3>{detail.name}</h3><img src={url(detail)} alt={detail.name}/><p>{detail.rank} / {detail.type}</p><p>見本画像・価格未設定・購入不可</p><button type="button" autoFocus onClick={()=>setDetail(null)}>閉じる</button></div></div>}
 </section>;
}
