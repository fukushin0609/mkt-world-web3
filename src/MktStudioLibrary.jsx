// BRIDGE-011 exact-match edit verification
import React,{useState,useRef,useEffect} from 'react';

export default function MktStudioLibrary({request}){
 const [items,setItems]=useState([]);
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

   if(!active.current)return;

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

  <div className="mkt-library-grid">
   {items.map(id=>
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
      {preview.published?'公開済み':'非公開'}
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
