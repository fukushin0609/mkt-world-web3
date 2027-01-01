import React,{useEffect,useState,useRef} from 'react';

const ID=/^studio-[a-f0-9]{64}$/;
const rank=s=>String(s??'').trim().toUpperCase();
const DEMO_IDS=new Set(['GHJ8B4HPV1ngE9RvEVsHcf8Bmq4uJREVvfxd8xMKdugH','AhfcABLLQhn3R72qkMz5Bm8P6iujMNMu3X4yoHpdfyma']);
export function validDesign(shoe,design){
 return DEMO_IDS.has(shoe?.nftId)&&ID.test(design?.id??'')&&
  rank(shoe.rarity)===rank(design.rank)&&design.published===true&&design.verified===true&&
  typeof design.name==='string'&&design.name.trim().length>0&&design.name.length<=80&&
  typeof design.image==='string'&&/^data:image\/(png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(design.image);
}
export function displayDesign(shoe,design){
 return validDesign(shoe,design)?{...shoe,name:design.name,image:design.image}:shoe;
}
export async function readDesignCatalog(request){
 const rows=new Map();
 let offset=0;
 for(let n=0;n<100;n++){
  const page=await request('/market/studio/list',{offset,limit:30});
  if(!Array.isArray(page.items))throw Error('Invalid catalog');
  for(const row of page.items){
   if(!ID.test(row?.id??'')||typeof row.name!=='string'||typeof row.rank!=='string')throw Error('Invalid row');
   rows.set(row.id,row);
  }
  if(page.nextOffset==null){
   if(page.hasMore===true)throw Error('Incomplete catalog');
   return [...rows.values()];
  }
  if(!Number.isSafeInteger(page.nextOffset)||page.nextOffset<=offset)throw Error('Invalid page');
  offset=page.nextOffset;
 }
 throw Error('Catalog limit');
}
export function useTestShoeDesigns({network,wallet,session,authRef,serverUrl,shoes,walking}){
 const scope=network==='devnet'&&wallet&&session?.wallet===wallet&&serverUrl==='https://mkt-world-spending-server.onrender.com'?wallet:null;
 const [state,setState]=useState({scope:null,admin:false,designs:{},rows:[],busy:false,error:''});
 const generation=useRef(0);
 const scopeRef=useRef(scope);
 scopeRef.current=scope;
 const walkingRef=useRef(walking);
 walkingRef.current=walking;
 const storageKey=scope?'mkt:test-shoe-design:v1:'+scope:null;
 const lock=useRef(false);
 function current(g){return generation.current===g&&scopeRef.current===scope&&scope!==null;}
 async function request(path,data){
  const auth=authRef.current;
  if(!scope||scopeRef.current!==scope||auth?.wallet!==scope||auth?.url!==serverUrl||!auth.token||Date.now()>=auth.expires)throw Error('Authentication required');
  const response=await fetch(serverUrl+path,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+auth.token},body:JSON.stringify(data),cache:'no-store'});
  if(!response.ok)throw Error('Request failed');
  return response.json();
 }
 async function verifyAdmin(){
  const access=await request('/studio/access',{});
  if(access.admin!==true)throw Error('Admin required');
 }
 function readSaved(){
  try{return JSON.parse(localStorage.getItem(storageKey)||'{}')||{};}catch{return {};}
 }
 const shoeKey=shoes.map(s=>s.nftId+':'+s.rarity).join('|');
 useEffect(()=>{
  const g=++generation.current;
  lock.current=false;
  setState({scope,admin:false,designs:{},rows:[],busy:false,error:''});
  if(!scope)return;
  async function initialize(){
   try{
    await verifyAdmin();
    const saved=readSaved();
    const designs={};
    for(const shoe of shoes){
     const id=saved[shoe.nftId];
     if(!DEMO_IDS.has(shoe.nftId)||!ID.test(id??''))continue;
     try{
      const d=await request('/market/studio/item',{id});
      if(d.id===id&&validDesign(shoe,d))designs[shoe.nftId]=d;
     }catch{}
    }
    if(current(g))setState({scope,admin:true,designs,rows:[],busy:false,error:''});
   }catch{}
  }
  initialize();
  return ()=>{generation.current++;};
 },[scope,session?.expires,shoeKey]);
 const ready=state.scope===scope&&scope!==null&&state.admin;
 async function run(work){
  if(!ready||lock.current||walkingRef.current)return;
  const g=generation.current;
  lock.current=true;
  setState(s=>({...s,busy:true,error:''}));
  try{
   await verifyAdmin();
   if(!current(g)||walkingRef.current)return;
   await work(g);
  }catch{
   if(current(g))setState(s=>({...s,error:'変更できませんでした。公開状態・接続を確認してください。'}));
  }finally{
   if(current(g)){lock.current=false;setState(s=>({...s,busy:false}));}
  }
 }
 function load(){return run(async g=>{
  const rows=await readDesignCatalog(request);
  if(current(g))setState(s=>({...s,rows}));
 });}
 function choose(shoe,id){return run(async g=>{
  const d=await request('/market/studio/item',{id});
  if(d.id!==id||!validDesign(shoe,d))throw Error('Invalid design');
  if(!current(g)||walkingRef.current)return;
  const saved=readSaved();
  localStorage.setItem(storageKey,JSON.stringify({...saved,[shoe.nftId]:id}));
  setState(s=>({...s,designs:{...s.designs,[shoe.nftId]:d}}));
 });}
 function reset(shoe){return run(async g=>{
  if(!current(g)||walkingRef.current)return;
  const saved=readSaved();delete saved[shoe.nftId];
  localStorage.setItem(storageKey,JSON.stringify(saved));
  setState(s=>{const designs={...s.designs};delete designs[shoe.nftId];return {...s,designs};});
 });}
 useEffect(()=>{
  if(!ready)return;
  function invalidate(){
   // Revalidate saved designs on publication changes; never show unverified replacements.
   const g=++generation.current;
   lock.current=false;
   setState(s=>({...s,designs:{},rows:[],busy:false,error:''}));
   (async()=>{
    try{
     await verifyAdmin();
     const saved=readSaved(),designs={};
     for(const shoe of shoes){
      const id=saved[shoe.nftId];
      if(!ID.test(id??''))continue;
      try{const d=await request('/market/studio/item',{id});if(d.id===id&&validDesign(shoe,d))designs[shoe.nftId]=d;}catch{}
     }
     if(current(g))setState(s=>({...s,designs}));
    }catch{}
   })();
  }
  window.addEventListener('mkt:studio-publication',invalidate);
  return ()=>window.removeEventListener('mkt:studio-publication',invalidate);
 },[ready,scope,session?.expires,shoeKey]);
 function awaitingDesign(shoe){
  if(!shoe||!scope||!DEMO_IDS.has(shoe.nftId))return false;
  const id=readSaved()[shoe.nftId];
  return ID.test(id??'')&&(!ready||state.designs[shoe.nftId]?.id!==id||!validDesign(shoe,state.designs[shoe.nftId]));
 }
 return {ready,rows:ready?state.rows:[],busy:state.busy,error:state.error,load,choose,reset,awaitingDesign,design:shoe=>ready?displayDesign(shoe,state.designs[shoe?.nftId]):shoe};
}
export function TestShoeDesignPanel({model,shoe,walking}){
 if(!model.ready||!DEMO_IDS.has(shoe?.nftId))return null;
 const selected=model.design(shoe);
 const candidates=model.rows.filter(row=>rank(row.rank)===rank(shoe.rarity));
 return <section className="mkt-studio-library" aria-label="管理者テスト用シューズデザイン">
  <h3>管理者テスト：デザイン入れ替え</h3>
  <small>同じレアリティの公開中シューズのみ。NFT・能力値・装備は変更しません。この端末の表示設定です。</small>
  <p>{shoe.rarity}：{model.awaitingDesign(shoe)?'デザイン確認待ち':selected.name}</p>
  <button type="button" disabled={walking||model.busy} onClick={model.load}>{model.busy?'処理中…':'公開中の同レアリティを取得'}</button>
  <div className="mkt-library-grid">{candidates.map(row=><button type="button" key={row.id} disabled={walking||model.busy} onClick={()=>model.choose(shoe,row.id)}>{row.name}</button>)}</div>
  {model.rows.length>0&&!candidates.length&&<p>同じレアリティの公開中シューズはありません。</p>}
  <button type="button" disabled={walking||model.busy||(selected===shoe&&!model.awaitingDesign(shoe))} onClick={()=>model.reset(shoe)}>元のデザインに戻す</button>
  {model.error&&<p role="alert">{model.error}</p>}
 </section>;
}
