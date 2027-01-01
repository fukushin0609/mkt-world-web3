import React,{useState} from 'react';
import {Crown} from 'lucide-react';
import {ownedDisplayArt} from './sakura-v3/owned-display-art.mjs';

// Optional original-resolution artwork. Missing files keep a text/CSS fallback;
// no asset requests or blank UI when this staging branch has no uploaded PNGs.
const art=import.meta.glob(['./royal-ui-assets/mint-title.png','./royal-ui-assets/market-title.png','./royal-ui-assets/ranking-title.png','./royal-ui-assets/wallet-title.png','./royal-ui-assets/coin-mkt.png','./royal-ui-assets/coin-mkw.png'],{eager:true,query:'?url',import:'default'});
function asset(name){return art['./royal-ui-assets/'+name+'.png']||null;}
export function RoyalTitle({name,label}){
 const url=asset(name);
 return url?<img className="royal-ui-title-art" src={url} alt={label} decoding="async"/>:<h2 className="royal-ui-title">{label}</h2>;
}
export function RoyalCoin({symbol}){
 const url=asset('coin-'+symbol.toLowerCase());
 return <span className={'royal-ui-coin royal-ui-coin-'+symbol.toLowerCase()}>{url?<img src={url} alt={symbol}/>:<><Crown aria-hidden="true"/><small>{symbol}</small></>}</span>;
}
export function RoyalMintPreview({shoes,resolveDesign}){
 const [first,setFirst]=useState('');
 const [second,setSecond]=useState('');
 const choose=(id)=>shoes.find(s=>s.nftId===id);
 const selected=[choose(first),choose(second)];
 return <section className="royal-ui-mint" aria-label="MINT 開発プレビュー">
  <RoyalTitle name="mint-title" label="MINT"/>
  <p className="royal-ui-preview">開発プレビュー・ミント機能は未実装です。実際の資産は消費されません。</p>
  <div className="royal-ui-mint-pair">
   {selected.map((shoe,i)=>{
    const display=shoe&&resolveDesign(shoe);
    return <label className="royal-ui-mint-card" key={i}>
     <span>シューズ {i+1}</span>
     {display?.image?<img src={ownedDisplayArt(display,import.meta.env.BASE_URL)} alt={display.name}/>:<span className="royal-ui-mint-empty" aria-hidden="true">＋</span>}
     <select value={i===0?first:second} onChange={e=>(i===0?setFirst:setSecond)(e.target.value)} aria-label={'シューズ '+(i+1)}>
      <option value="">選択してください</option>
      {shoes.filter(s=>s.nftId!==(i===0?second:first)).map(s=><option key={s.nftId} value={s.nftId}>{resolveDesign(s)?.name||s.formattedId||'確認中'}</option>)}
     </select>
    </label>
   })}
  </div>
  <div className="royal-ui-mint-result"><span aria-hidden="true">？</span><b>生成結果</b><small>未実装</small></div>
  <div className="royal-ui-mint-cost"><span><RoyalCoin symbol="MKW"/> 必要MKW —</span><span><RoyalCoin symbol="MKT"/> 必要MKT —</span></div>
  <button type="button" className="royal-ui-mint-action" disabled>ミントする（未実装）</button>
  <div className="royal-ui-mint-info"><b>レアリティ</b><div className="royal-ui-rarities">{['COMMON','UNCOMMON','RARE','SUPER RARE','LEGENDARY'].map(t=><span key={t}>{t}</span>)}</div><small>生成条件・確率・費用は未確定です。</small></div>
 </section>;
}
