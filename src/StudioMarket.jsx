import {
 readDiskMarket,
 clearDiskMarket
} from './mkt-market-disk.mjs';
import {
 loadStaticMarket,
 readStaticMarket
} from './mkt-static-market.mjs';
import {
 preloadMarket,
 sameMarket
} from './mkt-market-preload.mjs';
import {
 marketKey,
 readMarketCache,
 clearMarketCache
} from './mkt-market-cache.mjs';
import React, {useState,useEffect} from 'react';
import { studioShoes, ranks, types } from './studio-market.mjs';
import './studio-market.css';
import './market-rarity.css';
import {marketArt,marketPriceLabel} from './market-rarity.mjs';
export default function StudioMarket({studioSession,studioGetAuth,studioUrl}){
 const [rank,setRank]=useState('ALL'), [type,setType]=useState('ALL'), [detail,setDetail]=useState(null);
 // MKT_AUTO_ART_V1
 const [extra,setExtra]=useState(()=>
 readStaticMarket(
  `${import.meta.env.BASE_URL}mkt-studio-preview/generated.json`
 ).filter(x=>/^ai-[0-9a-f]{20}$/.test(x.id)&&ranks.includes(x.rank)&&types.includes(x.type))
),[hour,setHour]=useState(Math.floor(Date.now()/3600000));
 useEffect(()=>{let live=true; loadStaticMarket(`${import.meta.env.BASE_URL}mkt-studio-preview/generated.json`).then(a=>{if(live&&Array.isArray(a))setExtra(a.filter(x=>/^ai-[0-9a-f]{20}$/.test(x.id)&&ranks.includes(x.rank)&&types.includes(x.type))) }).catch(()=>{});const timer=setInterval(()=>setHour(Math.floor(Date.now()/3600000)),30000);return()=>{live=false;clearInterval(timer)}},[]);
 // MKT_MANUAL_ART_V1
 const [manual,setManual]=useState(()=>
 readStaticMarket(
  `${import.meta.env.BASE_URL}mkt-manual-shoes/catalog.json`
 ).filter(x=>/^manual-[a-f0-9]{20}$/.test(x.id)&&ranks.includes(x.rank)&&types.includes(x.type)&&typeof x.name==='string'&&/^[a-f0-9]{20}\.(png|jpg|webp)$/.test(x.file))
);
 useEffect(()=>{let live=true;loadStaticMarket(`${import.meta.env.BASE_URL}mkt-manual-shoes/catalog.json`).then(a=>{if(live&&Array.isArray(a))setManual(a.filter(x=>/^manual-[a-f0-9]{20}$/.test(x.id)&&ranks.includes(x.rank)&&types.includes(x.type)&&typeof x.name==='string'&&/^[a-f0-9]{20}\.(png|jpg|webp)$/.test(x.file))) }).catch(()=>{});return()=>{live=false}},[]);

 const cacheKey=marketKey(
  studioUrl,studioSession?.wallet
 );
 const [published,setPublished]=useState(
  ()=>studioSession?.wallet
   ?readMarketCache(cacheKey):[]
 );
 const [marketError,setMarketError]=useState('');
 const [marketBusy,setMarketBusy]=useState(false);
 const [readyKey,setReadyKey]=useState(null);
 const [publishedKey,setPublishedKey]=useState(cacheKey);
 const [staticReady,setStaticReady]=useState(false);

 useEffect(()=>{
  let active=true;

  Promise.allSettled([
   loadStaticMarket(
    `${import.meta.env.BASE_URL}mkt-studio-preview/generated.json`
   ),
   loadStaticMarket(
    `${import.meta.env.BASE_URL}mkt-manual-shoes/catalog.json`
   )
  ]).then(()=>{
   if(active)setStaticReady(true);
  });

  return()=>{active=false};
 },[]);

 useEffect(()=>{
  let active=true;
  let controller;

  setMarketError('');
  setReadyKey(null);
  setPublishedKey(cacheKey);

  if(!studioSession?.wallet||!studioUrl){
   clearMarketCache();
   setPublished([]);
   setMarketBusy(false);
   setReadyKey(cacheKey);
   return;
  }

  const memory=readMarketCache(cacheKey);
  setPublished(memory);

  if(memory.length)setReadyKey(cacheKey);

  async function refresh(){
   controller?.abort();
   const current=new AbortController();
   controller=current;

   setMarketBusy(true);
   setMarketError('');

   try{
    const list=await preloadMarket({
     serverUrl:studioUrl,
     wallet:studioSession.wallet,
     getAuth:studioGetAuth
    });

    if(active&&!current.signal.aborted){
     setPublished(old=>
      sameMarket(old,list)?old:list
     );
     setPublishedKey(cacheKey);
     setReadyKey(cacheKey);
     setDetail(old=>
      old?.livePublished
       ?list.find(x=>x.id===old.id)||null
       :old
     );
    }
   }catch(e){
    if(active&&!current.signal.aborted){
     clearMarketCache();
     setPublished([]);
     setReadyKey(cacheKey);
     setMarketError(
      '公開一覧の取得失敗: '+e.message
     );
    }
   }finally{
    if(active&&!current.signal.aborted)
     setMarketBusy(false);
   }
  }

  let invalidated=false;

  async function restore(){
   const saved=await readDiskMarket(cacheKey);

   if(!active||invalidated)return;

   if(saved!==null&&!memory.length){
    setPublished(saved);
    setPublishedKey(cacheKey);
    setReadyKey(cacheKey);
   }

   refresh();
  }

  restore();

  const publicationChanged=()=>{
   invalidated=true;
   setReadyKey(null);
   clearMarketCache();
   setPublished([]);
   refresh();
  };

  window.addEventListener(
   'mkt:studio-publication',
   publicationChanged
  );

  const timer=setInterval(refresh,60000);

  return ()=>{
   active=false;
   controller?.abort();
   clearInterval(timer);
   window.removeEventListener(
    'mkt:studio-publication',
    publicationChanged
   );
  };
 },[studioSession?.wallet,studioUrl,cacheKey]);

 // MKT_MARKET_FAST_V5
 // MKT_MARKET_V6
 const [legacyShown,setLegacyShown]=useState([]);

 useEffect(()=>{
  let active=true;
  let sequence=0;

  async function refreshLegacy(){
   const current=++sequence;

   if(studioUrl!==
    'https://mkt-world-spending-server.onrender.com')
    return;

   try{
    const r=await fetch(
     studioUrl+'/market/legacy/status',
     {cache:'no-store',
      signal:AbortSignal.timeout(15000)}
    );
    if(!r.ok)throw Error('Read failed');

    const d=await r.json();

    if(active&&current===sequence&&Array.isArray(d.shown))
     setLegacyShown(d.shown);
   }catch{
    // Keep last verified display settings.
   }
  }

  refreshLegacy();

  const timer=setInterval(refreshLegacy,60000);

  window.addEventListener(
   'mkt:legacy-changed',refreshLegacy
  );

  return ()=>{
   active=false;
   clearInterval(timer);
   window.removeEventListener(
    'mkt:legacy-changed',refreshLegacy
   );
  };
 },[studioUrl]);

 const hiddenLegacyIds=new Set(
  studioShoes.map(s=>s.id)
   .filter(id=>!legacyShown.includes(id))
 );

 const pool=studioShoes
  .filter(s=>!hiddenLegacyIds.has(s.id));

 const normal=pool.filter(x=>x.rank!=='LEGENDARY'), rare=pool.filter(x=>x.rank==='LEGENDARY');
 const offset=(hour*10)%Math.max(1,normal.length);
 const display=[...normal.slice(offset),...normal.slice(0,offset)].slice(0,39);
 if(rare.length)display.push(rare[hour%rare.length]);
 const visiblePublished=
  publishedKey===cacheKey?published:[];

 const items=[...visiblePublished,...display].filter(s=>(rank==='ALL'||rank===s.rank)&&(type==='ALL'||type===s.type));
 const url=s=>s.livePublished?s.image:s.id.startsWith("manual-")?`${import.meta.env.BASE_URL}mkt-manual-shoes/${s.file}`:`${import.meta.env.BASE_URL}mkt-studio-preview/${s.id}.webp`;
 if(
  readyKey!==cacheKey
  && pool.length===0
  && visiblePublished.length===0
 )
  return <section
   className="studio-market"
   aria-busy="true"
  >
   <header>
    <h2>シューズマーケット</h2>
    <p role="status">シューズを準備しています…</p>
   </header>
   <div className="studio-grid">
    {[0,1,2,3].map(i=><div
     key={i}
     className="mkt-market-placeholder"
     aria-hidden="true"
    />)}
   </div>
  </section>;

 return <section className="studio-market" aria-label="シューズマーケット">
 <header><h2>シューズマーケット</h2><p>新デザイン展示（毎時更新・売却ではありません） · {display.length+visiblePublished.length}足 / 1,000種類目標</p><small>画像確認版・NFT未発行・売買未開放。タイプは仮設定です。</small></header>
 {marketBusy&&!published.length&&<span role="status" style={{position:'absolute',width:1,height:1,overflow:'hidden'}}>公開シューズ取得中</span>}
 {marketError&&<p role="alert">{marketError}</p>}
 <div className="studio-filters"><label>レアリティ<select value={rank} onChange={e=>setRank(e.target.value)}><option value="ALL">すべて</option>{ranks.map(r=><option key={r}>{r}</option>)}</select></label><label>タイプ<select value={type} onChange={e=>setType(e.target.value)}><option value="ALL">すべて</option>{types.map(t=><option key={t}>{t}</option>)}</select></label></div>
 <div className="studio-grid">{items.map(s=><article className={'rarity-card rarity-'+ranks.indexOf(s.rank)} key={s.id}><span className={'studio-rank rank-'+ranks.indexOf(s.rank)}>{s.rank}</span><div className="rarity-art"><img src={s.livePublished?s.image:marketArt(s.id,url(s),import.meta.env.BASE_URL)} alt={s.name} width="980" height="615" loading="lazy" decoding="async"/></div><h3>{s.name}</h3><small>{s.type} · シューズ単体</small><div className="rarity-purchase"><span className="rarity-price"><i aria-hidden="true" className="rarity-sol"/> {marketPriceLabel}</span><button type="button" onClick={()=>setDetail(s)}>購入詳細</button></div></article>)}</div>
 {!items.length&&<p role="status">{!studioSession?.wallet?'公開シューズ一覧を確認するにはゲーム認証が必要です。':marketBusy?'公開シューズを取得中です。':marketError?'公開一覧を取得できませんでした。': 'この条件の展示素材はまだありません。'}</p>}
 {detail&&<div className="studio-overlay" onClick={()=>setDetail(null)}><div className={'rarity-card rarity-'+ranks.indexOf(detail.rank)} role="dialog" aria-modal="true" aria-label={detail.name} onClick={e=>e.stopPropagation()}><h3>{detail.name}</h3><div className="rarity-art"><img src={detail.livePublished?detail.image:marketArt(detail.id,url(detail),import.meta.env.BASE_URL)} alt={detail.name}/></div><p className="mkt-detail-meta"><span className="studio-rank">{detail.rank}</span><span>{detail.type}</span></p><p>販売予定価格：{marketPriceLabel}</p><p>展示品・NFT未発行・販売準備中</p><button type="button" disabled className="rarity-disabled">購入する（準備中）</button><button type="button" autoFocus onClick={()=>setDetail(null)}>閉じる</button></div></div>}
 </section>;
}
