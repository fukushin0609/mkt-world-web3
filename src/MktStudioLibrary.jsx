import React,{useState,useRef,useEffect} from 'react';

async function loadPublicationIds(request){
 const ids=new Set();
 let offset=0;
 for(let page=0;page<100;page++){
  const result=await request('/market/studio/list',{offset,limit:30});
  if(!Array.isArray(result.items))throw Error('Invalid market catalog');
  for(const row of result.items){
   if(!/^studio-[a-f0-9]{64}$/.test(row?.id))throw Error('Invalid market ID');
   ids.add(row.id);
  }
  if(result.nextOffset==null){
   if(result.hasMore===true)throw Error('Incomplete market catalog');
   return ids;
  }
  if(!Number.isSafeInteger(result.nextOffset)||result.nextOffset<=offset)
   throw Error('Invalid market pagination');
  offset=result.nextOffset;
 }
 throw Error('Market catalog limit');
}

function classifyShoes(items,published){
 const groups={listed:[],unlisted:[],unknown:[]};
 for(const id of items)
  groups[published===null?'unknown':published.has(id)?'listed':'unlisted'].push(id);
 return groups;
}

export default function MktStudioLibrary({request}){
 const [items,setItems]=useState([]);
 const [publishedIds,setPublishedIds]=useState(null);
 const [filter,setFilter]=useState('listed');
 const [marketError,setMarketError]=useState('');
 const [next,setNext]=useState(null);
 const [total,setTotal]=useState(0);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const [opened,setOpened]=useState(false);
 const [preview,setPreview]=useState(null);
 const [publicationMessage,setPublicationMessage]=useState('');

 const lock=useRef(false);
 const active=useRef(true);

 useEffect(()=>{
  active.current=true;
  return ()=>{active.current=false};
 },[]);

 async function load(offset=0){
  if(lock.current)return;
  lock.current=true;
  setBusy(true);
  setError('');

  try{
   const result=await request('/studio/list',{
    offset,limit:30
   });

   if(!Array.isArray(result.ids))
    throw Error('一覧取得失敗');

   let published=null;
   try{
    published=await loadPublicationIds(request);
   }catch{
    // A failed or incomplete market lookup must not imply unpublished.
   }
   if(!active.current)return;
   setPublishedIds(published);
   setMarketError(published===null?'出品状態を取得できませんでした。保存一覧を更新してください。':'');
   setPreview(null);
   setPublicationMessage('');
   setItems(old=>offset===0?
    result.ids:[...new Set([...old,...result.ids])]);

   setTotal(result.total);
   setNext(result.nextOffset??null);
   setOpened(true);

  }catch(e){
   if(active.current)
    setError('一覧取得に失敗しました。再試行してください。');
  }finally{
   lock.current=false;
   if(active.current)setBusy(false);
  }
 }

 async function restore(id){
  setPublicationMessage('');

  if(lock.current)return;
  lock.current=true;
  setBusy(true);
  setError('');

  try{
   const r=await request('/studio/restore',{id});

   if(r.id!==id||r.verified!==true||
      typeof r.image!=='string'||
      !(
       r.image.startsWith('data:image/png;base64,') ||
       r.image.startsWith('data:image/webp;base64,')
      ))
    throw Error('Verification failed');

   if(active.current)setPreview(r);

  }catch(e){
   if(active.current)
    setError('画像の復元・検証に失敗しました。');
  }finally{
   lock.current=false;
   if(active.current)setBusy(false);
  }
 }

 async function publishShoe(published){
  if(lock.current||!preview)return;

  const id=preview.id;

  if(!confirm(published?
   'このシューズを公開設定にしますか？':
   'このシューズを非公開設定にしますか？'))
   return;

  lock.current=true;
  setBusy(true);
  setError('');
  setPublicationMessage('');

  try{
   const r=await request('/studio/publish',{
    id,published
   });

   if(r.id!==id||
      r.persisted!==true||
      r.published!==published)
    throw Error('Publication failed');

   if(active.current){
    setPublishedIds(old=>{
     if(old===null)return null;
     const updated=new Set(old);
     if(published)updated.add(id);else updated.delete(id);
     return updated;
    });
    setPreview(old=>old?{
     ...old,published
    }:old);

    setPublicationMessage(published?
     '公開設定を保存しました':
     '非公開設定を保存しました');

    window.dispatchEvent(
     new Event('mkt:studio-publication')
    );
   }

  }catch(e){
   if(active.current)
    setError('公開設定の保存に失敗しました。');
  }finally{
   lock.current=false;
   if(active.current)setBusy(false);
  }
 }

 const groups=classifyShoes(items,publishedIds);
 const selected=publishedIds===null?'unknown':filter;
 const complete=next===null&&items.length===total;
 const colors={
  COMMON:'#888888',
  UNCOMMON:'#27a66b',
  RARE:'#3986e8',
  'SUPER RARE':'#a64cdb',
  LEGENDARY:'#c99b24'
 };

 return <section className="mkt-studio-library">
  <h3>保存済みシューズ</h3>

  <button type="button" disabled={busy}
   onClick={()=>load(0)}>
   {busy?'読み込み中…':'保存一覧を更新'}
  </button>

  {opened&&<p>登録済み：{total}足</p>}
  {error&&<p role="alert">{error}</p>}

  {opened&&items.length===0&&
   <p>まだ登録されていません。</p>}

  {opened&&<div role="group" aria-label="マーケット出品状態" style={{display:'flex',gap:8,flexWrap:'wrap',margin:'10px 0'}}>
   {Object.entries({listed:'出品中',unlisted:'未出品'}).map(([key,label])=>
    <button key={key} type="button" aria-pressed={selected===key} disabled={busy||publishedIds===null}
     style={selected===key?{background:'#a44b71',color:'#fff',fontWeight:700}:{}}
     onClick={()=>{setFilter(key);setPreview(null);setPublicationMessage('');}}>
     {label}（{publishedIds===null?'—':groups[key].length+'足'}）
    </button>)}
  </div>}
  {marketError&&<p role="alert">{marketError}</p>}
  {opened&&!complete&&<p>取得済み {items.length} / {total} 足の分類です。</p>}
  {opened&&items.length>0&&groups[selected].length===0&&<p>{complete?'該当するシューズはありません。':'取得済みの範囲に該当するシューズはありません。'}</p>}
  <div className="mkt-library-grid">
   {groups[selected].map(id=>
    <button type="button" key={id}
     disabled={busy}
     onClick={()=>restore(id)}>
     シューズ {id.slice(7,15)}
    </button>
   )}
  </div>

  {next!==null&&
   <button type="button" disabled={busy}
    onClick={()=>load(next)}>
    次の30足を読み込む
   </button>}

  {preview&&
   <div className="mkt-library-preview"
    style={{borderColor:colors[preview.rank]||'#aaa'}}>
    <strong style={{color:colors[preview.rank]}}>
     {preview.rank}
    </strong>
    <img src={preview.image} alt={preview.name}/>
    <strong>{preview.name}</strong>
    <span>{preview.type}</span>
    {typeof preview.published==='boolean'&&
     <small>
      {preview.published?'出品中':'未出品'}
     </small>}
    <div className="mkt-publication-actions">
     <button type="button"
      className="mkt-publish-button"
      disabled={busy}
      onClick={()=>publishShoe(true)}>
      公開設定
     </button>

     <button type="button"
      className="mkt-unpublish-button"
      disabled={busy}
      onClick={()=>publishShoe(false)}>
      非公開設定
     </button>
    </div>

    {publicationMessage&&
     <p role="status">{publicationMessage}</p>}

    <button type="button"
     disabled={busy} onClick={()=>{setPreview(null);setPublicationMessage("");}}>
     閉じる
    </button>
   </div>}
 </section>;
}
