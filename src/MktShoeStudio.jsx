import './mkt-premium-studio.css';
import {premiumAssets} from './mkt-premium-assets.mjs';
import MktStudioLibrary from './MktStudioLibrary.jsx';
import './mkt-studio-library.css';
import React,{useState,useEffect} from 'react';
const ranks=['COMMON','UNCOMMON','RARE','SUPER RARE','LEGENDARY'];
const colors=['#888','#259b69','#4289dd','#a268d5','#cba13b'];
const types=['WALKER','JOGGER','RUNNER','TRAINER'];
// MKT_STUDIO_V2
const assets=premiumAssets;
const key='mkt-shoe-studio-draft-v1';
const blank={name:'',rank:ranks[0],type:types[0],image:''};
export default function MktShoeStudio({session,getAuth,serverUrl}){
 const [access,setAccess]=useState(null);
 const [tab,setTab]=useState('create');
 const [selected,setSelected]=useState('');
 const wallet=session?.wallet, expires=session?.expires;
 async function request(path,data){
  const auth=getAuth?.();
  if(serverUrl!=='https://mkt-world-fever-test.onrender.com'||auth?.url!==serverUrl||!auth?.token||auth.wallet!==wallet||Date.now()>=auth.expires)throw Error('ゲーム再認証が必要です');
  const r=await fetch(serverUrl+path,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+auth.token},body:JSON.stringify(data),cache:'no-store'});
  if(!r.ok)throw Error('サーバー応答 '+r.status);
  return r.json();
 }
 useEffect(()=>{let live=true;setAccess(null);if(wallet&&expires)request('/studio/access',{}).then(v=>{if(live&&v.admin===true)setAccess({wallet,expires})}).catch(()=>{});return()=>{live=false}},[wallet,expires,serverUrl]);
 const [d,setD]=useState(()=>{try{return {...blank,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{return blank}});
 const [fx,setFx]=useState({h:0,s:100,b:100,c:100});
 const filter=`hue-rotate(${fx.h}deg) saturate(${Math.min(110,Math.max(90,fx.s))}%) brightness(${Math.min(105,Math.max(95,fx.b))}%) contrast(${Math.min(105,Math.max(95,fx.c))}%)`;
 const reset=()=>setFx({h:0,s:100,b:100,c:100});
 async function choose(path){setBusy(true);try{const r=await fetch(import.meta.env.BASE_URL+path);if(!r.ok)throw Error('素材取得失敗');const blob=await r.blob();const reader=new FileReader();const image=await new Promise((resolve,reject)=>{reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)});const item=assets.find(a=>a.path===path);
    if(!item)throw Error('未承認素材');
    setD(x=>({...x,image,name:item.name,rank:item.rank,type:item.type}));
    setSelected(path);
    reset();
    setMsg('高品質素材を選択しました')}catch(e){setMsg(e.message||'素材取得失敗')}finally{setBusy(false)}}
 async function bake(download){if(!d.image)return;setBusy(true);try{const img=new Image();img.src=d.image;await img.decode();const c=document.createElement('canvas');const scale=Math.min(1,(download==='server'?980:2048)/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));const ctx=c.getContext('2d');if(!ctx||!('filter' in ctx))throw Error('画像加工非対応ブラウザ');ctx.filter=filter;ctx.drawImage(img,0,0,c.width,c.height);const image=c.toDataURL('image/png');if(download==='server'){if(!d.name.trim())throw Error('名前が必要です');if(image.length>2800000)throw Error('画像容量が大きすぎます');const result=await request('/studio/save',{name:d.name,rank:d.rank,type:d.type,image});if(!/^studio-[a-f0-9]{64}$/.test(result.id))throw Error('保存応答が不正です');setMsg('テスト保存成功（永続保存未保証）: '+result.id)}else if(download){const a=document.createElement('a');a.href=image;a.download='mkt-shoe.png';a.click()}else{update('image',image);reset();setMsg('編集を画像に反映しました。下書き保存できます')}}catch(e){setMsg(e.message)}finally{setBusy(false)}}
 const [msg,setMsg]=useState(''); const [busy,setBusy]=useState(false);
 const update=(k,v)=>setD(x=>({...x,[k]:v}));
 async function load(e){const f=e.target.files?.[0];if(!f)return;setBusy(true);try{if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>8*1024*1024)throw Error('PNG/JPG/WebP・8MB以下を選択してください');const bmp=await createImageBitmap(f);try{const c=document.createElement('canvas');const scale=Math.min(1,2048/Math.max(bmp.width,bmp.height));c.width=Math.max(1,Math.round(bmp.width*scale));c.height=Math.max(1,Math.round(bmp.height*scale));const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(bmp,0,0,c.width,c.height);update('image',c.toDataURL('image/png'));setSelected('');reset();setMsg('画像読み込み成功')}finally{bmp.close()}}catch(err){setMsg(err.message)}finally{setBusy(false)}}
 function save(){if(!d.name.trim()||!d.image){setMsg('名前と画像が必要です');return}try{localStorage.setItem(key,JSON.stringify(d));setMsg('この端末に下書きを保存しました')}catch{setMsg('保存容量不足または保存不可')}}
 if(!access||access.wallet!==wallet||access.expires!==expires||Date.now()>=expires)return null;

 return <details className="mkt-premium-studio" open>
  <summary>SHOE STUDIO · 制作スタジオ</summary>

  <div className="mkt-studio-tabs">
   {[
    ['create','制作'],
    ['saved','保存済み'],
    ['publish','出品管理']
   ].map(([id,label])=>
    <button key={id} type="button"
     aria-pressed={tab===id}
     disabled={busy}
     onClick={()=>setTab(id)}>{label}</button>
   )}
  </div>

  <p role="status">{msg}</p>

  {tab==='create'&&<>
   <div className="mkt-premium-preview"
    style={{borderColor:colors[ranks.indexOf(d.rank)]}}>
    <strong style={{color:colors[ranks.indexOf(d.rank)]}}>
     {d.rank}
    </strong>
    {d.image?<img src={d.image}
     alt="制作プレビュー" style={{filter}}/>:
     <p>素材を選択してください</p>}
   </div>

   <h4>1. シューズを選ぶ</h4>

   <select value={selected} disabled={busy}
    onChange={e=>{if(e.target.value)choose(e.target.value)}}>
    <option value="">高品質素材を選択</option>
    {assets.map(a=>
     <option key={a.id} value={a.path}>
      {a.rank} · {a.name}
     </option>
    )}
   </select>

   <div className="mkt-premium-grid">
    {assets.map(a=>
     <button type="button" key={a.id}
      disabled={busy}
      aria-pressed={selected===a.path}
      onClick={()=>choose(a.path)}>
      <img src={import.meta.env.BASE_URL+a.path}
       alt={a.name} loading="lazy"/>
      <small>{a.rank}</small>
     </button>
    )}
   </div>

   <div className="mkt-studio-actions">
    <button type="button" disabled={busy}
     onClick={()=>{
      const pool=assets.filter(a=>a.path!==selected);
      if(pool.length)choose(
       pool[Math.floor(Math.random()*pool.length)].path
      );
     }}>ランダム選択</button>

    <button type="button" disabled={busy||!d.image}
     onClick={()=>setFx({
      h:(fx.h+15+Math.floor(Math.random()*46))%360,
      s:95+Math.floor(Math.random()*11),
      b:98+Math.floor(Math.random()*5),
      c:98+Math.floor(Math.random()*5)
     })}>ランダム配色</button>
   </div>

   <label>画像を追加
    <input type="file" disabled={busy}
     accept="image/png,image/jpeg,image/webp"
     onChange={load}/>
   </label>

   <h4>2. シューズ設定</h4>

   <label>名前
    <input maxLength={80} value={d.name}
     onChange={e=>update('name',e.target.value)}/>
   </label>

   <div className="mkt-studio-actions">
    <label>レア度
     <select value={d.rank}
      onChange={e=>update('rank',e.target.value)}>
      {ranks.map(r=><option key={r}>{r}</option>)}
     </select>
    </label>
    <label>タイプ
     <select value={d.type}
      onChange={e=>update('type',e.target.value)}>
      {types.map(t=><option key={t}>{t}</option>)}
     </select>
    </label>
   </div>

   <details className="mkt-color-panel">
    <summary>カラー詳細調整</summary>
    {[
     ['h','色相',0,360],
     ['s','彩度',90,110],
     ['b','明るさ',95,105],
     ['c','コントラスト',95,105]
    ].map(([k,label,min,max])=>
     <label className="mkt-color-row" key={k}>
      <span>{label}</span>
      <input type="range" min={min} max={max}
       value={fx[k]}
       onChange={e=>setFx(v=>({...v,[k]:Number(e.target.value)}))}/>
      <span>{fx[k]}</span>
     </label>
    )}
    <button type="button" onClick={reset}>
     色調リセット
    </button>
    <button type="button" disabled={busy||!d.image}
     onClick={()=>bake(false)}>編集を確定</button>
   </details>

   <h4>3. 保存・公開準備</h4>

   <button type="button" disabled={busy||!d.image}
    onClick={()=>bake(true)}>高解像度PNG保存</button>

   <button type="button" disabled={busy||!d.image}
    onClick={save}>下書き保存</button>

   <button type="button"
    disabled={busy||!d.image||!d.name.trim()}
    onClick={()=>bake('server')}>
    サーバーにテスト保存
   </button>

   <small>公開設定は保存済みメニューから操作できます。
    サーバー保存は現行仕様の980px上限があります。</small>

   <button type="button"
    onClick={()=>setTab('saved')}>保存済みへ進む</button>
  </>}

  {tab==='saved'&&<>
   <button type="button" disabled={busy}
    onClick={()=>{
     try{
      const raw=localStorage.getItem(key);
      if(!raw)throw Error('下書きがありません');
      setD({...blank,...JSON.parse(raw)});
      reset();setSelected('');setTab('create');
     }catch(e){setMsg(e.message)}
    }}>端末の下書きを開く</button>
   <button type="button"
    onClick={()=>{
     if(confirm('端末の下書きを削除しますか？')){
      localStorage.removeItem(key);
      setD({...blank});setSelected('');reset();
     }
    }}>端末の下書きを削除</button>
  </>}

  {tab!=='create'&&<MktStudioLibrary request={request}/>}

  {tab==='publish'&&
   <p>開発版の展示公開設定です。
    NFT発行・実際の売買は未接続です。</p>}
 </details>
}
