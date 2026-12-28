import React,{useState,useEffect} from 'react';
import {catalog} from './exploration-catalog.mjs';
import {statItemLabel} from './equipment-stat-bonus.mjs';
const displayId=id=>{const x=catalog().find(v=>`${v.type}-${v.level}`===id);return x?`${x.name} ${statItemLabel(x)}`:'不明なアイテム';};
export default function ExplorationMarketAdmin({request}){
 const [ids,setIds]=useState([]),[revision,setRevision]=useState(null),[busy,setBusy]=useState(false),[msg,setMsg]=useState('');
 const path='/studio/exploration/market';
 async function load(){setBusy(true);try{const r=await request(path,{action:'list'});setIds(r.ids);setRevision(r.revision);setMsg('読み込み完了');}catch(e){setMsg(String(e.message));}finally{setBusy(false);}}
 useEffect(()=>{load();},[]);
 async function save(){setBusy(true);try{const r=await request(path,{action:'save',ids,revision});setIds(r.ids);setRevision(r.revision);setMsg('保存しました');}catch(e){setMsg('保存失敗：'+e.message+'。再読込してください。');}finally{setBusy(false);}}
 function move(i,d){setIds(a=>{const b=[...a],j=i+d;if(j>=0&&j<b.length)[b[i],b[j]]=[b[j],b[i]];return b;});}
 return <section><h3>パーツ出品管理</h3><p>出品 {ids.length}/60　未保存の変更は保存ボタンで反映</p><button disabled={busy} onClick={load}>再読込</button><button disabled={busy||revision===null} onClick={save}>出品設定を保存</button><p role="status">{msg}</p><ol>{ids.map((id,i)=><li key={id}>{displayId(id)} <button disabled={busy||i===0} onClick={()=>move(i,-1)}>↑</button><button disabled={busy||i===ids.length-1} onClick={()=>move(i,1)}>↓</button></li>)}</ol><div className="mkt-explore-grid">{catalog().map(x=>{const id=`${x.type}-${x.level}`,on=ids.includes(id);return <article key={id}><strong>{x.name}</strong><small>{statItemLabel(x)}</small><img width="80" height="80" loading="lazy" src={`${import.meta.env.BASE_URL}mkt-exploration-equipment/${x.art}`} alt={x.name}/><button disabled={busy||revision===null||(!on&&ids.length>=60)} onClick={()=>setIds(a=>on?a.filter(v=>v!==id):[...a,id])}>{on?'非表示':'出品'}</button></article>;})}</div></section>;
}
