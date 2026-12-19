import {qualityPool,pickQualityAsset} from './mkt-studio-quality.mjs';
import MktStudioLibrary from './MktStudioLibrary.jsx';
import './mkt-studio-library.css';
import React,{useState,useEffect} from 'react';
const ranks=['COMMON','UNCOMMON','RARE','SUPER RARE','LEGENDARY'];
const colors=['#888','#259b69','#4289dd','#a268d5','#cba13b'];
const types=['WALKER','JOGGER','RUNNER','TRAINER'];
// MKT_STUDIO_V2
const assets=["mkt-studio-preview/ai-21a8611ca7fb41a403db.webp", "mkt-studio-preview/ai-313d77ba3f3aca9cfc68.webp", "mkt-studio-preview/ai-72d622eec8eaec5bd260.webp", "mkt-studio-preview/ai-a4174465e849d98003d2.webp", "mkt-studio-preview/ai-4b5e14bb93f0d23cfbb9.webp", "mkt-studio-preview/ai-532ee02743b6727be78e.webp", "mkt-studio-preview/ai-b300dc621c17fa430bd5.webp", "mkt-approved-shoes/cyber-pulse.png", "mkt-approved-shoes/neo-flash.png", "mkt-approved-shoes/pink-dream.png", "mkt-approved-shoes/sakura-breeze.png", "mkt-market-v2/r0-00.webp", "mkt-market-v2/r0-01.webp", "mkt-market-v2/r0-02.webp", "mkt-market-v2/r0-03.webp", "mkt-market-v2/r0-04.webp", "mkt-market-v2/r0-05.webp", "mkt-market-v2/r0-06.webp", "mkt-market-v2/r0-07.webp", "mkt-market-v2/r0-08.webp", "mkt-market-v2/r0-09.webp", "mkt-market-v2/r0-10.webp", "mkt-market-v2/r0-11.webp", "mkt-market-v2/r0-12.webp", "mkt-market-v2/r0-13.webp", "mkt-market-v2/r0-14.webp", "mkt-market-v2/r0-15.webp", "mkt-market-v2/r0-16.webp", "mkt-market-v2/r0-17.webp", "mkt-market-v2/r0-18.webp", "mkt-market-v2/r0-19.webp", "mkt-market-v2/r0-20.webp", "mkt-market-v2/r0-21.webp", "mkt-market-v2/r0-22.webp", "mkt-market-v2/r0-23.webp", "mkt-market-v2/r0-24.webp", "mkt-market-v2/r0-25.webp", "mkt-market-v2/r0-26.webp", "mkt-market-v2/r0-27.webp", "mkt-market-v2/r0-28.webp", "mkt-market-v2/r0-29.webp", "mkt-market-v2/r0-30.webp", "mkt-market-v2/r0-31.webp", "mkt-market-v2/r0-32.webp", "mkt-market-v2/r0-33.webp", "mkt-market-v2/r0-34.webp", "mkt-market-v2/r0-35.webp", "mkt-market-v2/r0-36.webp", "mkt-market-v2/r0-37.webp", "mkt-market-v2/r0-38.webp", "mkt-market-v2/r0-39.webp", "mkt-market-v2/r1-00.webp", "mkt-market-v2/r1-01.webp", "mkt-market-v2/r1-02.webp", "mkt-market-v2/r1-03.webp", "mkt-market-v2/r1-04.webp", "mkt-market-v2/r1-05.webp", "mkt-market-v2/r1-06.webp", "mkt-market-v2/r1-07.webp", "mkt-market-v2/r1-08.webp", "mkt-market-v2/r1-09.webp", "mkt-market-v2/r1-10.webp", "mkt-market-v2/r1-11.webp", "mkt-market-v2/r1-12.webp", "mkt-market-v2/r1-13.webp", "mkt-market-v2/r1-14.webp", "mkt-market-v2/r1-15.webp", "mkt-market-v2/r1-16.webp", "mkt-market-v2/r1-17.webp", "mkt-market-v2/r1-18.webp", "mkt-market-v2/r1-19.webp", "mkt-market-v2/r1-20.webp", "mkt-market-v2/r1-21.webp", "mkt-market-v2/r1-22.webp", "mkt-market-v2/r1-23.webp", "mkt-market-v2/r1-24.webp", "mkt-market-v2/r1-25.webp", "mkt-market-v2/r1-26.webp", "mkt-market-v2/r1-27.webp", "mkt-market-v2/r1-28.webp", "mkt-market-v2/r1-29.webp", "mkt-market-v2/r1-30.webp", "mkt-market-v2/r1-31.webp", "mkt-market-v2/r1-32.webp", "mkt-market-v2/r1-33.webp", "mkt-market-v2/r1-34.webp", "mkt-market-v2/r1-35.webp", "mkt-market-v2/r1-36.webp", "mkt-market-v2/r1-37.webp", "mkt-market-v2/r1-38.webp", "mkt-market-v2/r1-39.webp", "mkt-market-v2/r2-00.webp", "mkt-market-v2/r2-01.webp", "mkt-market-v2/r2-02.webp", "mkt-market-v2/r2-03.webp", "mkt-market-v2/r2-04.webp", "mkt-market-v2/r2-05.webp", "mkt-market-v2/r2-06.webp", "mkt-market-v2/r2-07.webp", "mkt-market-v2/r2-08.webp", "mkt-market-v2/r2-09.webp", "mkt-market-v2/r2-10.webp", "mkt-market-v2/r2-11.webp", "mkt-market-v2/r2-12.webp", "mkt-market-v2/r2-13.webp", "mkt-market-v2/r2-14.webp", "mkt-market-v2/r2-15.webp", "mkt-market-v2/r2-16.webp", "mkt-market-v2/r2-17.webp", "mkt-market-v2/r2-18.webp", "mkt-market-v2/r2-19.webp", "mkt-market-v2/r2-20.webp", "mkt-market-v2/r2-21.webp", "mkt-market-v2/r2-22.webp", "mkt-market-v2/r2-23.webp", "mkt-market-v2/r2-24.webp", "mkt-market-v2/r2-25.webp", "mkt-market-v2/r2-26.webp", "mkt-market-v2/r2-27.webp", "mkt-market-v2/r2-28.webp", "mkt-market-v2/r2-29.webp", "mkt-market-v2/r2-30.webp", "mkt-market-v2/r2-31.webp", "mkt-market-v2/r2-32.webp", "mkt-market-v2/r2-33.webp", "mkt-market-v2/r2-34.webp", "mkt-market-v2/r2-35.webp", "mkt-market-v2/r2-36.webp", "mkt-market-v2/r2-37.webp", "mkt-market-v2/r2-38.webp", "mkt-market-v2/r2-39.webp", "mkt-market-v2/r3-00.webp", "mkt-market-v2/r3-01.webp", "mkt-market-v2/r3-02.webp", "mkt-market-v2/r3-03.webp", "mkt-market-v2/r3-04.webp", "mkt-market-v2/r3-05.webp", "mkt-market-v2/r3-06.webp", "mkt-market-v2/r3-07.webp", "mkt-market-v2/r3-08.webp", "mkt-market-v2/r3-09.webp", "mkt-market-v2/r3-10.webp", "mkt-market-v2/r3-11.webp", "mkt-market-v2/r3-12.webp", "mkt-market-v2/r3-13.webp", "mkt-market-v2/r3-14.webp", "mkt-market-v2/r3-15.webp", "mkt-market-v2/r3-16.webp", "mkt-market-v2/r3-17.webp", "mkt-market-v2/r3-18.webp", "mkt-market-v2/r3-19.webp", "mkt-market-v2/r3-20.webp", "mkt-market-v2/r3-21.webp", "mkt-market-v2/r3-22.webp", "mkt-market-v2/r3-23.webp", "mkt-market-v2/r3-24.webp", "mkt-market-v2/r3-25.webp", "mkt-market-v2/r3-26.webp", "mkt-market-v2/r3-27.webp", "mkt-market-v2/r3-28.webp", "mkt-market-v2/r3-29.webp", "mkt-market-v2/r3-30.webp", "mkt-market-v2/r3-31.webp", "mkt-market-v2/r3-32.webp", "mkt-market-v2/r3-33.webp", "mkt-market-v2/r3-34.webp", "mkt-market-v2/r3-35.webp", "mkt-market-v2/r3-36.webp", "mkt-market-v2/r3-37.webp", "mkt-market-v2/r3-38.webp", "mkt-market-v2/r3-39.webp", "mkt-market-v2/r4-00.webp", "mkt-market-v2/r4-01.webp", "mkt-market-v2/r4-02.webp", "mkt-market-v2/r4-03.webp", "mkt-market-v2/r4-04.webp", "mkt-market-v2/r4-05.webp", "mkt-market-v2/r4-06.webp", "mkt-market-v2/r4-07.webp", "mkt-market-v2/r4-08.webp", "mkt-market-v2/r4-09.webp", "mkt-market-v2/r4-10.webp", "mkt-market-v2/r4-11.webp", "mkt-market-v2/r4-12.webp", "mkt-market-v2/r4-13.webp", "mkt-market-v2/r4-14.webp", "mkt-market-v2/r4-15.webp", "mkt-market-v2/r4-16.webp", "mkt-market-v2/r4-17.webp", "mkt-market-v2/r4-18.webp", "mkt-market-v2/r4-19.webp", "mkt-market-v2/r4-20.webp", "mkt-market-v2/r4-21.webp", "mkt-market-v2/r4-22.webp", "mkt-market-v2/r4-23.webp", "mkt-market-v2/r4-24.webp", "mkt-market-v2/r4-25.webp", "mkt-market-v2/r4-26.webp", "mkt-market-v2/r4-27.webp", "mkt-market-v2/r4-28.webp", "mkt-market-v2/r4-29.webp", "mkt-market-v2/r4-30.webp", "mkt-market-v2/r4-31.webp", "mkt-market-v2/r4-32.webp", "mkt-market-v2/r4-33.webp", "mkt-market-v2/r4-34.webp", "mkt-market-v2/r4-35.webp", "mkt-market-v2/r4-36.webp", "mkt-market-v2/r4-37.webp", "mkt-market-v2/r4-38.webp", "mkt-market-v2/r4-39.webp", "mkt-studio-preview/aurora-crown.webp", "mkt-studio-preview/cyber-pulse.webp", "mkt-studio-preview/neo-flash.webp", "mkt-studio-preview/pink-dream.webp", "mkt-studio-preview/sakura-breeze.webp"];
const key='mkt-shoe-studio-draft-v1';
const blank={name:'',rank:ranks[0],type:types[0],image:''};
export default function MktShoeStudio({session,getAuth,serverUrl}){
 const [access,setAccess]=useState(null);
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
 async function choose(path){setBusy(true);try{const r=await fetch(import.meta.env.BASE_URL+path);if(!r.ok)throw Error('素材取得失敗');const blob=await r.blob();const reader=new FileReader();const image=await new Promise((resolve,reject)=>{reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)});update('image',image);setMsg('素材選択成功')}catch(e){setMsg(e.message||'素材取得失敗')}finally{setBusy(false)}}
 async function bake(download){if(!d.image)return;setBusy(true);try{const img=new Image();img.src=d.image;await img.decode();const c=document.createElement('canvas');const scale=Math.min(1,980/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));const ctx=c.getContext('2d');if(!ctx||!('filter' in ctx))throw Error('画像加工非対応ブラウザ');ctx.filter=filter;ctx.drawImage(img,0,0,c.width,c.height);const image=c.toDataURL('image/png');if(download==='server'){if(!d.name.trim())throw Error('名前が必要です');if(image.length>2800000)throw Error('画像容量が大きすぎます');const result=await request('/studio/save',{name:d.name,rank:d.rank,type:d.type,image});if(!/^studio-[a-f0-9]{64}$/.test(result.id))throw Error('保存応答が不正です');setMsg('テスト保存成功（永続保存未保証）: '+result.id)}else if(download){const a=document.createElement('a');a.href=image;a.download='mkt-shoe.png';a.click()}else{update('image',image);reset();setMsg('編集を画像に反映しました。下書き保存できます')}}catch(e){setMsg(e.message)}finally{setBusy(false)}}
 const [msg,setMsg]=useState(''); const [busy,setBusy]=useState(false);
 const update=(k,v)=>setD(x=>({...x,[k]:v}));
 async function load(e){const f=e.target.files?.[0];if(!f)return;setBusy(true);try{if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>8*1024*1024)throw Error('PNG/JPG/WebP・8MB以下を選択してください');const bmp=await createImageBitmap(f);try{const c=document.createElement('canvas');const scale=Math.min(1,2048/Math.max(bmp.width,bmp.height));c.width=Math.max(1,Math.round(bmp.width*scale));c.height=Math.max(1,Math.round(bmp.height*scale));const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(bmp,0,0,c.width,c.height);update('image',c.toDataURL('image/png'));setMsg('画像読み込み成功')}finally{bmp.close()}}catch(err){setMsg(err.message)}finally{setBusy(false)}}
 function save(){if(!d.name.trim()||!d.image){setMsg('名前と画像が必要です');return}try{localStorage.setItem(key,JSON.stringify(d));setMsg('この端末に下書きを保存しました')}catch{setMsg('保存容量不足または保存不可')}}
 if(!access||access.wallet!==wallet||access.expires!==expires||Date.now()>=expires)return null;
 return <details style={{margin:'12px 0',padding:14,border:'1px solid #d99abd',borderRadius:18,background:'#fff0f7',color:'#57354b'}}><summary style={{fontWeight:800,cursor:'pointer'}}>MKT SHOE STUDIO · 開発プレビュー</summary><p>管理者専用・テスト保存（永続保存未保証・公開なし）</p><div style={{display:'grid',gap:10}}><label>シューズ画像<input type="file" accept="image/png,image/jpeg,image/webp" onChange={load}/></label><div style={{border:'2px solid '+colors[ranks.indexOf(d.rank)],borderRadius:16,padding:12,textAlign:'center',background:'#fff'}}><strong style={{color:colors[ranks.indexOf(d.rank)]}}>{d.rank}</strong>{d.image?<img src={d.image} alt="制作プレビュー" style={{display:'block',width:'100%',height:'auto',maxHeight:360,objectFit:'contain',filter}}/>:<p>画像を選択してください</p>}</div><label>既存シューズ素材<select disabled={busy} defaultValue="" onChange={e=>{if(e.target.value)choose(e.target.value)}}><option value="">素材を選択</option>{assets.map((a,i)=><option key={a} value={a}>{i+1} · {a.split('/').pop()}</option>)}</select>
{/* MKT_V128_IMPORT */}
<div style={{
  padding:12,
  marginTop:10,
  border:'1px solid #a855d8',
  borderRadius:14,
  background:'rgba(168,85,216,0.08)'
}}>
  <div style={{
    color:'#a855d8',
    fontWeight:800,
    marginBottom:8
  }}>
    SUPER RARE · PREMIUM
  </div>
  <img
    src={`${import.meta.env.BASE_URL}mkt-studio-manual/super-rare-v126.webp`}
    alt="SUPER RARE V12.6"
    style={{
      width:'100%',
      height:'auto',
      display:'block',
      borderRadius:10
    }}
  />
  <a
    href={`${import.meta.env.BASE_URL}mkt-studio-manual/super-rare-v126.webp`}
    download="MKT-SUPER-RARE.webp"
    style={{
      display:'block',
      textAlign:'center',
      padding:10,
      marginTop:8,
      borderRadius:10,
      background:'#9344ce',
      color:'#fff',
      fontWeight:700,
      textDecoration:'none'
    }}
  >
    高品質原画を保存
  </a>
</div>
</label><button type="button" disabled={busy} onClick={()=>{if(!qualityPool(assets).length){setMsg('高品質承認済み素材が未登録です。画像を手動選択してください。');return;}choose(pickQualityAsset(assets));setFx({h:0,s:100,b:100,c:100})}}>承認済み素材を選択</button>{[['h','色相',0,360],['s','彩度',0,200],['b','明るさ',50,150],['c','コントラスト',50,150]].map(([k,label,min,max])=><label key={k}>{label}：{fx[k]}<input type="range" min={min} max={max} value={fx[k]} onChange={e=>setFx(v=>({...v,[k]:Number(e.target.value)}))}/></label>)}<button type="button" onClick={reset}>色調リセット</button><button type="button" disabled={busy||!d.image} onClick={()=>bake(false)}>編集を画像に反映</button><button type="button" disabled={busy||!d.image} onClick={()=>bake(true)}>PNG保存</button><p>下書き保存前に「編集を画像に反映」を押してください。</p><label>名前<input maxLength={80} value={d.name} onChange={e=>update('name',e.target.value)}/></label><label>レア度<select value={d.rank} onChange={e=>update('rank',e.target.value)}>{ranks.map(r=><option key={r}>{r}</option>)}</select></label><label>タイプ<select value={d.type} onChange={e=>update('type',e.target.value)}>{types.map(t=><option key={t}>{t}</option>)}</select></label><button type="button" disabled={busy} onClick={save}>下書き保存</button><button type="button" onClick={()=>{if(confirm('下書きを削除しますか？')){try{localStorage.removeItem(key);setD(blank);setMsg('削除しました')}catch{setMsg('削除できませんでした')}}}}>下書き削除</button><button type="button" disabled={busy||!d.image||!d.name.trim()} onClick={()=>bake('server')}>サーバーへテスト保存</button><p role="status">{msg}</p><MktStudioLibrary request={request}/></div></details>
}
