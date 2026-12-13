import React from 'react';
import './ReferenceSeven.css';
const pages=[['home','ホーム','01-home.png'],['sneakers','シューズ','02-shoes.png'],['mission','ミッション','03-missions.png'],['gacha','パーツガチャ','04-parts-gacha.png'],['market','マーケット','05-market.png'],['ranking','ランキング','06-ranking.png'],['wallet','ウォレット','07-wallet.png']];
export default function ReferenceSeven({page,onPage,onLive}){
 const selected=pages.find(p=>p[0]===page)||pages[0];
 return <section className="mkt-reference-seven" aria-label="画像デザイン確認版">
  <div className="mkt-reference-notice"><strong>デザイン確認版・画像内の数値は見本</strong><button type="button" onClick={()=>onLive(selected[0])}>実際のゲーム操作へ ›</button></div>
  <div className="mkt-reference-viewport">
  <div className="mkt-reference-frame">
   <img key={selected[0]} src={`${import.meta.env.BASE_URL}reference-ui/${selected[2]}`} alt={`${selected[1]}のデザイン見本（残高・価格・順位等は実データではありません）`} width="941" height="1672" decoding="async" draggable="false"/>
   <nav className="mkt-reference-hotspots" aria-label="デザインページ切替">{pages.map(([id,label])=><button key={id} type="button" aria-label={label} aria-current={id===selected[0]?'page':undefined} onClick={()=>onPage(id)}/>)}</nav>
  </div>
  </div>
  <div className="mkt-reference-tabs" aria-label="ページ切替">{pages.map(([id,label])=><button key={id} type="button" aria-pressed={id===selected[0]} onClick={()=>onPage(id)}>{label}</button>)}</div>
 </section>;
}
