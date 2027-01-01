import React,{useState} from 'react';
import {ownedDisplayArt} from './sakura-v3/owned-display-art.mjs';
// Layout preview only. No mint transactions, fee estimates or balance changes.
export default function MintLayoutPreview({shoes,displayDesign,awaitingDesign}){
 const [ids,setIds]=useState(['','']);
 const available=(id)=>shoes.find(s=>s.nftId===id);
 return <section className="royal-mint-preview" aria-label="MINT 開発プレビュー">
   <h1><img className="royal-mint-title" src={import.meta.env.BASE_URL+"mkt-sakura-2027/mint-title.png"} alt="MINT"/></h1><p>新しいシューズを生成する画面・準備中</p>
   <div className="royal-mint-parents" data-empty={ids.every(id=>!available(id))?"yes":"no"}>{ids.map((id,i)=>{
    const shoe=available(id);const art=shoe&&!awaitingDesign(shoe)?displayDesign(shoe):null;
    return <div className="royal-mint-parent" key={i}>
     <label className="royal-mint-parent-label" htmlFor={'royal-parent-'+i}>シューズ {i+1}</label>
     <div className="royal-mint-stage" data-has-art={art?"yes":"no"}>{art?<img src={ownedDisplayArt(art,import.meta.env.BASE_URL)} alt={art.name}/>:<span className="royal-mint-empty-mark">{shoe?'確認中':'＋'}</span>}</div>
     <select id={'royal-parent-'+i} value={shoe?id:''} onChange={e=>{const value=e.target.value;setIds(old=>old.map((v,j)=>j===i?value:v));}}>
       <option value="">選択してください</option>{shoes.filter(s=>s.nftId!==ids[1-i]).map(s=><option key={s.nftId} value={s.nftId}>{awaitingDesign(s)?s.formattedId:displayDesign(s).name}</option>)}
     </select>
    </div>;
   })}</div>
   <div className="royal-mint-result" aria-label="生成結果未確定"><img src={import.meta.env.BASE_URL+"mkt-sakura-2027/mint-result-silhouette.png"} alt="生成されるシューズは未確定"/></div>
   <div className="royal-mint-cost"><div className="royal-mint-cost-art"><img src={import.meta.env.BASE_URL+'mkt-sakura-2027/mint-cost-panel.png'} alt="ミントに必要なコスト MKW MKT"/><strong className="royal-mint-cost-mkw">—</strong><strong className="royal-mint-cost-mkt">—</strong></div><p>費用・生成確率・条件は未確定です。</p></div>
   <button type="button" disabled className="royal-mint-submit"><img src={import.meta.env.BASE_URL+'mkt-sakura-2027/mint-mint-button.png'} alt="ミントする（準備中）"/></button><small>ミント機能は未開放です。</small><div className="royal-mint-info royal-mint-daily"><h2>本日のミント回数</h2><p>— / —</p><button type="button" disabled>回数を増やす（準備中）</button></div>
   <div className="royal-mint-info"><h2>生成されるシューズのレアリティ（表示案）</h2><div className="royal-mint-rarities">{['COMMON','UNCOMMON','RARE','SUPER RARE','LEGENDARY'].map(rank=><span key={rank}>{rank}</span>)}</div></div>
 </section>;
}
