import React,{useState,useRef,useEffect} from 'react';
import './mkt-published-shoes.css';

export default function MktPublishedShoes({
 session,getAuth,serverUrl
}){
 const [items,setItems]=useState([]);
 const [next,setNext]=useState(null);
 const [busy,setBusy]=useState(false);
 const [loaded,setLoaded]=useState(false);
 const [error,setError]=useState('');
 const [preview,setPreview]=useState(null);
 const lock=useRef(false);
 const generation=useRef(0);

 useEffect(()=>{
  generation.current++;
  setItems([]);
  setNext(null);
  setPreview(null);
  setLoaded(false);
  setError('');
  return ()=>{generation.current++};
 },[session?.wallet,serverUrl]);

 const colors={
  COMMON:'#929292',
  UNCOMMON:'#29a76c',
  RARE:'#4287df',
  'SUPER RARE':'#a64cdb',
  LEGENDARY:'#c99b24'
 };

 async function request(path,data){
  if(!serverUrl||typeof getAuth!=='function')
   throw Error('Connection unavailable');

  const auth=await getAuth();

  if(!auth?.token)
   throw Error('Login required');

  const r=await fetch(serverUrl+path,{
   method:'POST',
   headers:{
    'Content-Type':'application/json',
    Authorization:'Bearer '+auth.token
   },
   body:JSON.stringify(data),
   cache:'no-store'
  });

  if(!r.ok)throw Error('Request failed');
  return await r.json();
 }

 async function run(action){
  if(lock.current)return;
  lock.current=true;
  setBusy(true);
  setError('');
  const version=generation.current;

  try{
   await action(()=>version===generation.current);
  }catch{
   if(version===generation.current)
    setError('取得できませんでした。ログイン・通信状態を確認してください。');
  }finally{
   lock.current=false;
   setBusy(false);
  }
 }

 function load(offset=0){
  return run(async current=>{
   const r=await request('/market/studio/list',{
    offset,limit:30
   });

   if(!Array.isArray(r.items))
    throw Error('Invalid catalog');

   if(!current())return;

   setItems(old=>Array.from(new Map(
    [...(offset===0?[]:old),...r.items]
    .map(x=>[x.id,x])
   ).values()));

   setNext(r.nextOffset??null);
   setLoaded(true);
   setPreview(null);
  });
 }

 function open(id){
  setPreview(null);

  return run(async current=>{
   const r=await request('/market/studio/item',{id});

   if(r.id!==id||r.verified!==true||
      r.published!==true||
      typeof r.image!=='string'||
      !(
       r.image.startsWith('data:image/png;base64,') ||
       r.image.startsWith('data:image/webp;base64,')
      ))
    throw Error('Invalid image');

   if(current())setPreview(r);
  });
 }

 useEffect(()=>{
  if(!session?.wallet||!serverUrl)return;

  const refresh=()=>load(0);
  window.addEventListener(
   'mkt:studio-publication',refresh
  );

  return ()=>window.removeEventListener(
   'mkt:studio-publication',refresh
  );
 },[session?.wallet,serverUrl,getAuth]);

 return <section className="mkt-published-shoes">
  <h3>NEW COLLECTION</h3>
  <p>新しく制作されたシューズ</p>

  <button type="button" disabled={busy}
   onClick={()=>load(0)}>
   {busy?'読み込み中…':'コレクションを表示・更新'}
  </button>

  {error&&<p role="alert">{error}</p>}

  {loaded&&!items.length&&
   <p>このページに公開商品はありません。</p>}

  <div className="mkt-published-grid">
   {items.map(x=>
    <button type="button" key={x.id}
     disabled={busy}
     style={{borderColor:colors[x.rank]||'#aaa'}}
     onClick={()=>open(x.id)}>
     <strong style={{color:colors[x.rank]}}>
      {x.rank}
     </strong>
     <span>{x.name}</span>
     <small>{x.type}</small>
     <small>画像を見る</small>
    </button>
   )}
  </div>

  {next!==null&&
   <button type="button" disabled={busy}
    onClick={()=>load(next)}>
    さらに読み込む
   </button>}

  {preview&&
   <div className="mkt-published-preview"
    style={{borderColor:colors[preview.rank]||'#aaa'}}>
    <strong style={{color:colors[preview.rank]}}>
     {preview.rank}
    </strong>
    <img src={preview.image} alt={preview.name}/>
    <strong>{preview.name}</strong>
    <span>{preview.type}</span>
    <small>展示専用・購入機能未接続</small>
    <button type="button"
     onClick={()=>setPreview(null)}>
     閉じる
    </button>
   </div>}
 </section>;
}
