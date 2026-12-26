import {studioShoes} from './studio-market.mjs';
import {marketArt} from './market-rarity.mjs';
import React,{
 useState,useEffect,useRef
} from 'react';

import MktStudioLibrary
 from './MktStudioLibrary.jsx';

import './mkt-studio-library.css';
import './mkt-factory-studio.css';
import MktPartsStudio from './MktPartsStudio.jsx';
import ExplorationMarketAdmin from './ExplorationMarketAdmin.jsx';
import './exploration-catalog.css';

const ranks=[
 'COMMON','UNCOMMON','RARE',
 'SUPER RARE','LEGENDARY'
];

const colors=[
 '#92929c','#32976c','#4089dc',
 '#a15bd5','#b68b31'
];

const types=[
 'AUTO','WALKER','JOGGER',
 'RUNNER','TRAINER'
];

export default function MktShoeStudio({
 session,getAuth,serverUrl,settingsEntry=false
}){
 const wallet=session?.wallet;
 const expires=session?.expires;

 const [access,setAccess]=useState(null);
 const [studioOpen,setStudioOpen]=useState(false);
 const [status,setStatus]=useState(null);
 const [tab,setTab]=useState('create');
 const [rank,setRank]=useState('RARE');
 const [type,setType]=useState('AUTO');
 const [draft,setDraft]=useState(null);
 const [name,setName]=useState('');
 const [busy,setBusy]=useState(false);
 const [msg,setMsg]=useState('');

 const lock=useRef(false);

 async function request(path,data){
  const auth=getAuth?.();

  if(
   serverUrl!==
   'https://mkt-world-spending-server.onrender.com'
   ||auth?.url!==serverUrl
   ||!auth?.token
   ||auth.wallet!==wallet
   ||Date.now()>=auth.expires
  )throw Error('ゲーム再認証が必要です');

  const r=await fetch(serverUrl+path,{
   method:'POST',
   headers:{
    'Content-Type':'application/json',
    Authorization:'Bearer '+auth.token
   },
   body:JSON.stringify(data),
   cache:'no-store'
  });

  const result=await r.json();

  if(!r.ok)
   throw Error(
    result.error||'サーバー応答 '+r.status
   );

  return result;
 }

 useEffect(()=>{
  let live=true;

  setAccess(null);
  setStudioOpen(false);
  setStatus(null);
  setDraft(null);
  setName('');

  if(wallet&&expires){
   request('/studio/access',{})
   .then(async v=>{
    if(!live||v.admin!==true)return;

    setAccess({wallet,expires});

    try{
     const s=await request(
      '/studio/factory/status',{}
     );
     if(live)setStatus(s);
    }catch{
     if(live)setMsg(
      '生成サーバーは接続準備中です'
     );
    }
   }).catch(()=>{});
  }

  return()=>{live=false};
 },[wallet,expires,serverUrl]);

 const enabled=
  status?.generationEnabled===true
  &&status?.testMode===false;

 async function generate(){
  if(lock.current||!enabled||draft)return;

  if(!window.confirm(
   'AI画像生成を1回実行します。'+
   'API料金が発生します。よろしいですか？'
  ))return;

  lock.current=true;
  setBusy(true);
  setMsg('新しいシューズを制作しています…');

  try{
   const result=await request(
    '/studio/factory/generate',{
     rank,type,confirm:true
    }
   );

   if(result.mock||
    result.rank!==rank||
    !types.slice(1).includes(result.type)||
    result.width!==1536||
    result.height!==1024||
    result.published!==false||
    result.approved!==false||
    typeof result.image!=='string'||
    result.image.length>5600000||
    !/^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/
     .test(result.image)
   )throw Error('生成結果が不正です');

   const img=new Image();
   img.src=result.image;
   await img.decode();

   if(img.width!==1536||
      img.height!==1024)
    throw Error('画像サイズが不正です');

   setDraft(result);
   setName('');
   setMsg('生成完了。デザインを確認してください');

  }catch(e){
   setMsg(e.message+
    '。自動再生成は行いません');
  }finally{
   lock.current=false;
   setBusy(false);
  }
 }

 async function adopt(archive=false){
  if(lock.current||!draft||(!archive&&!name.trim()))
   return;

  if(!window.confirm(
   archive?
    '不採用画像を非公開のまま保管しますか？':
    'このシューズを採用して保存しますか？'
  ))return;

  lock.current=true;
  setBusy(true);

  try{
   const result=await request('/studio/save',{
    name:archive
      ?('保管・'+(name.trim()||draft.id)).slice(0,80)
      :name.trim(),
    rank:draft.rank,
    type:draft.type,
    image:draft.image
   });

   if(!/^studio-[a-f0-9]{64}$/.test(result.id)
    ||result.persisted!==true)
    throw Error('永続保存を確認できません');

   setDraft(null);
   setName('');
   setTab('saved');
   setMsg(archive?
     '非公開で保管しました。保存済み一覧から再採用できます':
     '採用・保存成功。公開設定へ進めます');

  }catch(e){
   setMsg(e.message);
  }finally{
   lock.current=false;
   setBusy(false);
  }
 }

 function download(){
  if(!draft)return;
  const a=document.createElement('a');
  a.href=draft.image;
  a.download='mkt-'+draft.id+'.webp';
  a.click();
 }

 if(!access||
  access.wallet!==wallet||
  access.expires!==expires||
  Date.now()>=expires)return null;

 if(settingsEntry&&!studioOpen)
  return <button
   type="button"
   className="mkt-admin-studio-entry"
   onClick={()=>setStudioOpen(true)}
  >
   <span className="mkt-admin-studio-crown">♛</span>
   <span className="mkt-admin-studio-text">
    <small>管理者専用</small>
    <strong>SHOE STUDIO</strong>
    <small>新規制作・保存・出品管理</small>
   </span>
   <span aria-hidden="true">›</span>
  </button>;

 return <details className="mkt-factory" open>
  <summary>SHOE STUDIO</summary>
  {settingsEntry&&<button
   type="button"
   className="mkt-admin-studio-back"
   disabled={busy}
   onClick={()=>setStudioOpen(false)}
  >← 設定に戻る</button>}

  <header className="mkt-factory-header">
   <small>✦ MKT WORLD ✦</small>
   <h2>PREMIUM SHOE STUDIO</h2>
   <p>世界にひとつのシューズを創造する</p>
  </header>

  <p style={{fontSize:12}}>旧パーツ画像生成は終了しました（保存済みデータは保持）。</p>
  <nav className="mkt-factory-tabs">
   {[
    ['create','新規制作'],
    ['saved','保存済み'],
    ['publish','出品管理'],['legacy','非表示管理'],['parts-market','パーツ出品']
   ].map(([id,label])=>
    <button key={id}
     type="button"
     disabled={busy}
     aria-pressed={tab===id}
     onClick={()=>setTab(id)}>
     {label}
    </button>
   )}
  </nav>

  <p role="status"
   className="mkt-factory-status">{msg}</p>

  {tab==='create'&&<>

   <h4>01 · RARITY</h4>

   <div className="mkt-factory-ranks">
    {ranks.map((r,i)=>
     <button key={r}
      type="button"
      disabled={busy||!!draft}
      style={{'--rarity':colors[i]}}
      aria-pressed={rank===r}
      onClick={()=>setRank(r)}>
      {r}
     </button>
    )}
   </div>

   <h4>02 · SHOE TYPE</h4>

   <select value={type}
    disabled={busy||!!draft}
    onChange={e=>setType(e.target.value)}>
    {types.map(t=>
     <option key={t} value={t}>
      {t==='AUTO'?'おまかせ':t}
     </option>
    )}
   </select>

   <h4>03 · CREATION</h4>

   <div className="mkt-factory-preview"
    style={{
     borderColor:colors[
      ranks.indexOf(draft?.rank||rank)
     ]
    }}>
    <strong style={{
     color:colors[
      ranks.indexOf(draft?.rank||rank)
     ]
    }}>{draft?.rank||rank}</strong>

    {draft?
     <img src={draft.image}
      alt="新規生成シューズ"/>:
     <div className="mkt-factory-empty">
      <span>✧</span>
      <p>{busy?
       'AI CREATION...':
       'YOUR NEXT SNEAKER'}</p>
      <small>新しいデザインがここに表示されます</small>
     </div>
    }

    <small>1536 × 1024 · ORIGINAL ART</small>
   </div>

   {!draft&&
    <button type="button"
     className="mkt-factory-generate"
     disabled={busy||!enabled}
     onClick={generate}>
     {busy?'制作中…':'✦ 新しいシューズを生成'}
    </button>
   }

   {!enabled&&
    <p className="mkt-factory-note">
     生成機能は安全確認のため停止中です。
     現在は追加料金が発生しません。
    </p>
   }

   {draft&&<>
    <label>シューズ名
     <input value={name}
      maxLength={80}
      disabled={busy}
      onChange={e=>setName(e.target.value)}/>
    </label>

    <div className="mkt-factory-actions">
     <button type="button"
      disabled={busy}
      onClick={()=>adopt(true)}>不採用・保管</button>

     <button type="button"
      disabled={busy||!name.trim()}
      onClick={()=>adopt(false)}>採用・保存</button>
    </div>

    <button type="button"
     disabled={busy}
     onClick={download}>高解像度原画を保存</button>
   </>}

  </>}

  {(tab==='saved'||tab==='publish')&&
   <MktStudioLibrary request={request}/>
  }

  {tab==='parts-market'&&<ExplorationMarketAdmin request={request}/>}
  {tab==='legacy'&&
    <LegacyManager request={request}/>}
   {tab==='publish'&&
   <small>
    開発版の展示公開設定です。
    NFT発行・実際の売買は未接続です。
   </small>
  }

 </details>
}


// MKT_ADMIN_V7
function LegacyManager({request}){
 const [shown,setShown]=useState(null);
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');

 async function load(){
  setBusy(true);
  try{
   const r=await fetch(
    'https://mkt-world-spending-server.onrender.com/market/legacy/status',
    {cache:'no-store',
     signal:AbortSignal.timeout(15000)}
   );

   if(!r.ok)throw Error('取得失敗');

   const d=await r.json();
   if(!Array.isArray(d.shown))
    throw Error('設定取得失敗');

   setShown(d.shown);
   setMessage('');
  }catch(e){
   setMessage(e.message);
  }finally{
   setBusy(false);
  }
 }

 useEffect(()=>{load()},[]);

 async function change(id,visible){
  if(busy||shown===null)return;
  setBusy(true);

  try{
   const d=await request('/studio/legacy/set',{
    id,visible
   });

   if(d.persisted!==true ||
      !Array.isArray(d.shown))
    throw Error('保存確認失敗');

   setShown(d.shown);
   setMessage('設定を保存しました');

   window.dispatchEvent(
    new Event('mkt:legacy-changed')
   );
  }catch(e){
   setMessage(e.message);
  }finally{
   setBusy(false);
  }
 }

 return <section>
  <h3>初期シューズ管理</h3>
  <p>非表示：{shown===null?'確認中':
   studioShoes.filter(s=>!shown.includes(s.id)).length
  }足</p>
  <button type="button" disabled={busy}
   onClick={load}>一覧を更新</button>
  <p role="status">{message}</p>

  {studioShoes.map(s=>
   <div key={s.id}
    className="mkt-factory-preview"
    style={{marginTop:12}}>
    <strong>{s.rank}</strong>
    <img loading="lazy" decoding="async"
     src={marketArt(
      s.id,
      `${import.meta.env.BASE_URL}mkt-studio-preview/${s.id}.webp`,
      import.meta.env.BASE_URL
     )}
     alt={s.name}/>
    <strong>{s.name}</strong>
    <p>{shown===null?'確認中':
      shown.includes(s.id)?'公開中':'非表示中'}</p>
    <button type="button"
     disabled={busy||shown===null}
     onClick={()=>change(
      s.id,!shown.includes(s.id)
     )}>
     {shown?.includes(s.id)?
      '非表示にする':'再表示する'}
    </button>
   </div>
  )}
 </section>;
}
