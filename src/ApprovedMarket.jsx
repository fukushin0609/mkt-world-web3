// MKT SHOES RESTORE v1
import React, {useState} from 'react';
import {Footprints, Gift, Gem, Sparkles, Tag, Link, Crown, Grid, Heart} from 'lucide-react';
import './approved-market.css';
import './market-sakura-v268.css';
import './market-rarity.css';
import {marketArt,marketPriceLabel} from './market-rarity.mjs';
import StudioMarket from './StudioMarket.jsx';
import ExplorationCatalog from './ExplorationCatalog.jsx';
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
  {!isParts&&<img className="mkt-market-hero" src={`${import.meta.env.BASE_URL}mkt-sakura-2027/market-title.png`} alt="シューズマーケット"/>}
  <div className="amkt-switch" role="group" aria-label="マーケット切り替え">
   {isParts&&<button className="mkt-market-return" type="button" aria-pressed={false} onClick={()=>selectMode('shoes')}><Footprints size={18}/>シューズに戻る</button>}
   <button type="button" aria-pressed={isParts} onClick={()=>selectMode('parts')}><img src={`${import.meta.env.BASE_URL}mkt-market-sakura/parts.webp`} alt="パーツ"/></button>
   <button type="button" onClick={()=>window.dispatchEvent(new Event('mkt:open-gacha'))}><img src={`${import.meta.env.BASE_URL}mkt-market-sakura/gacha.webp`} alt="ガチャ"/></button>
  </div>
  {isParts&&<div className="amkt-heading"><span>{isParts?<Sparkles size={28}/>:<Footprints size={28}/>}</span><h2>{isParts?'パーツマーケット':'シューズマーケット'}</h2></div>}
  {isParts&&<p className="amkt-notice">{isParts?'4属性の強化装備です。':'シューズ本体のみ。装飾パーツは別売りです。'}<br/>新デザイン展示・売買未開放（実資金を送らないでください）</p>}
  {!isParts?<>

   <StudioMarket
    studioSession={studioSession}
    studioGetAuth={studioGetAuth}
    studioUrl={studioUrl}
   />
  </>:<><ExplorationCatalog serverUrl={studioUrl}/>
  </>}
 </section>;
}
