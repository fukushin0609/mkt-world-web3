// MKT SHOES RESTORE v1
import React, {useState} from 'react';
import {Footprints, Gift, Gem, Sparkles, Tag, Link, Crown, Grid, Heart} from 'lucide-react';
import './approved-market.css';
import './market-sakura-v268.css';
import './market-rarity.css';
import {marketArt,marketPriceLabel} from './market-rarity.mjs';
import StudioMarket from './StudioMarket.jsx';
const shoes=[['ピンクドリーム','COMMON','シューズ'],['スカイランナー','COMMON','シューズ'],['サクラブリーズ','UNCOMMON','シューズ'],['ネオフラッシュ','UNCOMMON','シューズ'],['ブレイズコア','RARE','シューズ'],['サイバーパルス','SUPER RARE','シューズ']];
const parts=[['リボングロウ','COMMON','リボン'],['スカイウイング','COMMON','ウイング'],['サクラタグ','UNCOMMON','タグ'],['スターチェーン','UNCOMMON','チェーン'],['ジュエルハート','RARE','ジュエル'],['クラウンエンブレム','SUPER RARE','エンブレム']];
const ranks=['COMMON','UNCOMMON','RARE','SUPER RARE','LEGENDARY'];
const cats=[['すべて',Grid],['リボン',Heart],['ウイング',Sparkles],['エフェクト',Sparkles],['タグ',Tag],['チェーン',Link],['ジュエル',Gem],['エンブレム',Crown]];
export default function ApprovedMarket({children,studioSession,studioGetAuth,studioUrl}){
 const [mode,setMode]=useState('shoes');
 const [rarity,setRarity]=useState('ALL');
 const [cat,setCat]=useState('すべて');
 const [detail,setDetail]=useState(null);
 const selectMode=(m)=>{setMode(m);setRarity('ALL');setCat('すべて');setDetail(null);};
 const isParts=mode==='parts';
 const items=(isParts?parts:shoes).map(([name,rank,category],i)=>({name,rank,category,src:`${import.meta.env.BASE_URL}mkt-approved-market/${isParts?'part':'shoe'}-${i+1}.png?v=clean2`,id:`${isParts?'P':'S'}-${String(i+1).padStart(2,'0')}`})).filter(x=>(rarity==='ALL'||x.rank===rarity)&&(!isParts||cat==='すべて'||x.category===cat));
 return <section className="amkt mkt-market-sakura" aria-label="マーケット">
  {!isParts&&<img className="mkt-market-hero" src={`${import.meta.env.BASE_URL}mkt-market-sakura/hero.webp`} alt="シューズマーケット"/>}
  <div className="amkt-switch" role="group" aria-label="マーケット切り替え">
   {isParts&&<button className="mkt-market-return" type="button" aria-pressed={false} onClick={()=>selectMode('shoes')}><Footprints size={18}/>シューズに戻る</button>}
   <button type="button" aria-pressed={isParts} onClick={()=>selectMode('parts')}><img src={`${import.meta.env.BASE_URL}mkt-market-sakura/parts.webp`} alt="パーツ"/></button>
   <button type="button" onClick={()=>window.dispatchEvent(new Event('mkt:open-gacha'))}><img src={`${import.meta.env.BASE_URL}mkt-market-sakura/gacha.webp`} alt="ガチャ"/></button>
  </div>
  {isParts&&<div className="amkt-heading"><span>{isParts?<Sparkles size={28}/>:<Footprints size={28}/>}</span><h2>{isParts?'パーツマーケット':'シューズマーケット'}</h2></div>}
  {isParts&&<p className="amkt-notice">{isParts?'シューズと別売りの装飾パーツです。':'シューズ本体のみ。装飾パーツは別売りです。'}<br/>新デザイン展示・売買未開放（実資金を送らないでください）</p>}
  {!isParts?<>

   <StudioMarket
    studioSession={studioSession}
    studioGetAuth={studioGetAuth}
    studioUrl={studioUrl}
   />
  </>:<>
    {isParts&&<div className="amkt-cats" aria-label="パーツの種類">{cats.map(([name,Icon])=><button type="button" key={name} aria-pressed={cat===name} onClick={()=>setCat(name)}><Icon size={18}/><span>{name}</span></button>)}</div>}
    <div className="amkt-filters"><label>レアリティ<select value={rarity} onChange={e=>setRarity(e.target.value)}><option value="ALL">すべて</option>{ranks.map(x=><option key={x}>{x}</option>)}</select></label><label>{isParts?'カテゴリ':'タイプ'}<select value={isParts?cat:'すべて'} onChange={e=>setCat(e.target.value)} disabled={!isParts}>{(isParts?cats.map(x=>x[0]):['すべて']).map(x=><option key={x}>{x}</option>)}</select></label></div>
    <div className="amkt-grid">{items.map(x=><article className={'amkt-card rarity-card rarity-'+ranks.indexOf(x.rank)} key={x.id}><div className="amkt-meta"><span className={'amkt-rank rank-'+ranks.indexOf(x.rank)}>{x.rank}</span><small>見本 {x.id}</small></div><div className="amkt-art rarity-art"><img src={marketArt('part-'+Number(x.id.slice(2)),x.src,import.meta.env.BASE_URL)} alt={x.name} loading="lazy"/></div><h3>{x.name}</h3><span className="amkt-kind">{isParts?x.category:'シューズ単体'}</span><div className="rarity-purchase"><span className="rarity-price"><i aria-hidden="true" className="rarity-sol"/> {marketPriceLabel}</span><button type="button" onClick={()=>setDetail(x)}>購入詳細</button></div></article>)}</div>
    {items.length===0&&<p className="amkt-notice">この条件のデザイン見本はまだありません。</p>}
    {detail&&<div className="amkt-overlay" role="dialog" aria-modal="true" aria-label={detail.name} onClick={()=>setDetail(null)}><div className={'amkt-detail rarity-card rarity-'+ranks.indexOf(detail.rank)} onClick={e=>e.stopPropagation()}><h3>{detail.name}</h3><div className="rarity-art"><img src={marketArt('part-'+Number(detail.id.slice(2)),detail.src,import.meta.env.BASE_URL)} alt={detail.name}/></div><p>デザイン見本・NFT未登録・売買未開放</p><p>販売予定価格：{marketPriceLabel}</p><button type="button" disabled className="rarity-disabled">購入する（準備中）</button><button type="button" onClick={()=>setDetail(null)} autoFocus>閉じる</button></div></div>}
  </>}
 </section>;
}
