import React,{useEffect,useRef,useState} from 'react';
import ExplorationFusion from './ExplorationFusion.jsx';
import ShoeEquipment from './ShoeEquipment.jsx';
import {explorationArt} from './exploration-equipment.mjs';
import {equipmentAuth,canClaimTestSet} from './exploration-test-ui.mjs';
const TYPES=['boost','radar','vitality','ward'];
const NAMES=['Efficiency','Luck','Fever','Durability'];
export default function ExplorationEquipmentPanel({shoeAssetId,session,getAuth,request,enabled,walking,readOnly=false,onOpenEditor}){
 const [data,setData]=useState(null),[slot,setSlot]=useState(null),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 const live=useRef(0),locked=useRef(false),context=useRef(null);
 context.current={session,shoeAssetId,enabled,walking,getAuth,request};
 async function run(action,itemId,index){
  const c=context.current,auth=c.getAuth();
  if(!c.enabled||!equipmentAuth(auth,c.session)||locked.current||(action!=='list'&&c.walking))return;
  if(action==='claimTestSet'&&!canClaimTestSet(data))return;
  const seq=++live.current;locked.current=true;setBusy(true);setMessage('');
  const valid=()=>live.current===seq&&context.current.enabled&&context.current.shoeAssetId===c.shoeAssetId&&context.current.session===c.session&&context.current.getAuth()===auth&&equipmentAuth(auth,c.session);
  try{
   const next=await c.request(auth.url,'/exploration/equipment',{action,shoeAssetId:c.shoeAssetId,...(itemId?{itemId,slot:index}:{})},auth.token);
   if(!valid())return;
   if(next?.shoeAssetId!==c.shoeAssetId||!Array.isArray(next.items)||!Array.isArray(next.inventory))throw Error('INVALID_RESPONSE');
   setData(next);
  }catch(e){if(valid()){setData(null);setMessage('装備データを取得できません。接続状態を確認して再読み込みしてください。');}}
  finally{if(live.current===seq){locked.current=false;setBusy(false);}}
 }
 useEffect(()=>{live.current++;locked.current=false;setData(null);setSlot(null);setBusy(false);setMessage('');if(enabled)void run('list');return()=>{live.current++;locked.current=false;};},[enabled,shoeAssetId,session]);
 const visible=enabled?data:null;
 const items=visible?.items||[];
 if(readOnly)return <div className="mkt-explore-panel royal-readonly-equipment"><ShoeEquipment items={items} explorationOrder disabled={!visible||busy||walking} onSelectSlot={onOpenEditor}/>{!visible&&<small role="status">{busy?'装備確認中…':enabled?'装備情報未取得':'ゲーム認証後に表示'}</small>}{message&&<small role="status">{message}</small>}</div>;
 const selected=items.find(x=>x.slot===slot);
 const candidates=slot===null?[]:(visible?.inventory||[]).filter(x=>x.type===TYPES[slot]&&x.shoe_asset_id===null&&explorationArt(x));
 return <div className="mkt-explore-panel"><ShoeEquipment items={items} explorationOrder disabled={!visible||busy||walking} onSelectSlot={index=>setSlot(slot===index?null:index)}/>
 {visible&&<small className="mkt-explore-note">新装備の能力適用は準備中です。</small>}
 {enabled&&<button className="mkt-explore-action" type="button" disabled={busy} onClick={()=>void run('list')}>{busy?'更新中…':'装備情報を更新'}</button>}
 {canClaimTestSet(visible)&&<button className="mkt-explore-action" type="button" disabled={busy||walking} onClick={()=>void run('claimTestSet')}>テスト用アイテム4種を取得</button>}
 {visible?.testMode===true&&<small className="mkt-explore-test-note">管理者テスト・装備効果は無効</small>}
 {message&&<p role="status">{message}</p>}
 {visible&&slot!==null&&<section className="mkt-explore-picker" aria-label={`${NAMES[slot]} 装備選択`} style={{padding:10,background:'#fff0f6',borderRadius:12,color:'#945677'}}>
 <strong>{NAMES[slot]} 装備選択</strong><button type="button" onClick={()=>setSlot(null)}> 閉じる</button>
 {selected&&<p><button type="button" disabled={busy||walking} onClick={()=>void run('unequip',selected.id,slot)}>装備解除</button></p>}
 {candidates.length===0&&<p>装備できる所有パーツがありません。</p>}
 {candidates.map(x=><button key={x.id} type="button" disabled={busy||walking} onClick={()=>void run(selected?'replace':'equip',x.id,slot)} style={{display:'inline-flex',flexDirection:'column',alignItems:'center',padding:6}}><img src={`${import.meta.env.BASE_URL}mkt-exploration-equipment/${explorationArt(x)}`} alt={NAMES[slot]} width="64" height="64" loading="lazy"/>{selected?'交換':'装備'}</button>)}
 </section>}
 {visible&&visible.testMode!==true&&<ExplorationFusion key={session?.token} inventory={visible.inventory} session={session} getAuth={getAuth} request={request} walking={walking} busy={busy} onRefresh={()=>run('list')}/>}
 </div>;
}
