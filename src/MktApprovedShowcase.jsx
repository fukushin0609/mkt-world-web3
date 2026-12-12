import React,{useRef,useState} from 'react';
import case1 from './mkt-approved-case-1.webp';
import case2 from './mkt-approved-case-2.webp';
import case3 from './mkt-approved-case-3.webp';
import './mkt-approved-motion.css';
const images=[case1,case2,case3];
const names=['Pink Dream','Blue Dream','Crystal Wink'];
const coords=[[23,32],[35,24],[49,28],[65,32],[76,43],[27,54],[37,62],[62,53],[72,65],[49,75],[19,68],[83,73],[34,79],[66,80],[52,16],[60,42],[42,46],[25,83]];
export default function MktApprovedShowcase({index,setIndex,busy}){
 const drag=useRef(null);
 const [offset,setOffset]=useState(0);
 const [moving,setMoving]=useState(false);
 const go=d=>{if(!busy)setIndex(Math.max(0,Math.min(images.length-1,index+d)));};
 function start(e){if(busy||e.button!==0||drag.current)return;drag.current={id:e.pointerId,x:e.clientX};e.currentTarget.setPointerCapture(e.pointerId);setMoving(true);}
 function move(e){if(drag.current?.id!==e.pointerId)return;const dx=e.clientX-drag.current.x;setOffset((index===0&&dx>0||index===images.length-1&&dx<0)?dx*.25:dx);}
 function finish(e,cancel=false){if(drag.current?.id!==e.pointerId)return;const dx=e.clientX-drag.current.x;drag.current=null;setMoving(false);setOffset(0);if(!cancel&&Math.abs(dx)>35)go(dx<0?1:-1);}
 return <section className="mkt-approved-showcase" aria-label="プレミアムシューズ展示・演出イメージ">
  <h1 className="mkt-approved-sr">PREMIUM SHOE GACHA</h1>
  <div className="mkt-approved-window" onPointerDown={start} onPointerMove={move} onPointerUp={finishEvent=>finish(finishEvent)} onPointerCancel={e=>finish(e,true)} onLostPointerCapture={e=>finish(e,true)}>
   <div className="mkt-approved-track" style={{transition:moving?'none':undefined,transform:`translateX(calc(${-index*100}% + ${offset}px))`}}>
    {images.map((src,k)=><div className="mkt-approved-slide" key={src} aria-hidden={index!==k}>
     <img className="mkt-approved-case" src={src} alt={names[k]+'（展示イメージ）'} draggable={false}/>
     {k!==0&&<div className="mkt-approved-altname">{names[k]}</div>}
     <div className="mkt-approved-bloom" aria-hidden="true"/><div className="mkt-approved-glass" aria-hidden="true"/>
     {coords.map(([x,y],j)=><i aria-hidden="true" key={j} className="mkt-approved-spark" style={{'--x':`${x}%`,'--y':`${y}%`,'--s':`${8+j%5*4}px`,'--t':`${1.5+j%6*.35}s`,'--d':`${-j*.37}s`}}/>)}
    </div>)}
   </div>
  </div>
  <button className="mkt-approved-arrow prev" aria-label="前のシューズ" disabled={busy||index===0} onClick={()=>go(-1)}>‹</button>
  <button className="mkt-approved-arrow next" aria-label="次のシューズ" disabled={busy||index===2} onClick={()=>go(1)}>›</button>
  <div className="mkt-approved-dots">{images.map((_,k)=><button key={k} aria-label={`${k+1}番目の展示`} aria-pressed={index===k} disabled={busy} onClick={()=>setIndex(k)}/>)}</div>
 </section>;
}
