import React,{useState,useRef,useEffect} from 'react';

export default function MktStudioLibrary({request}){
 const [items,setItems]=useState([]);
 const [order,setOrder]=useState('newest');
 const [publicationFilter,setPublicationFilter]=useState('listed');
 const [metadata,setMetadata]=useState({});
 const [supported,setSupported]=useState(false);
 const [next,setNext]=useState(null);
 const [snapshot,setSnapshot]=useState(null);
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

 async function load(offset=0,sort=order){
  if(lock.current)return;
  lock.current=true;
  setBusy(true);
  setError('');

  try{
   const paging=offset>0&&typeof snapshot==='string';
   const limit=paging?30:Math.min(100,Math.max(30,offset+30));
   const result=await request('/studio/list',{
    offset:paging?offset:0,limit,details:true,sort,snapshot:paging?snapshot:true
   });

   if(!Array.isArray(result.ids))
    throw Error('一覧取得失敗');

   if(!active.current)return;

   const token=typeof result.snapshot==='string'&&/^[a-f0-9]{64}$/.test(result.snapshot)?result.snapshot:null;
   if(paging&&(!token||(token!==snapshot&&result.restarted!==true)))
    throw Error('Snapshot verification failed');
   const append=paging&&token===snapshot&&result.restarted!==true;
   setSnapshot(token);
   setItems(old=>[...new Set([...(append?old:[]),...result.ids])]);

   const rows=Array.isArray(result.items)?result.items:[];
   setSupported(Array.isArray(result.items));
   setMetadata(old=>({...(append?old:{}),...Object.fromEntries(rows.map(row=>[row.id,row]))}));
   setPreview(old=>{
    if(!old)return old;
    const row=rows.find(row=>row.id===old.id);
    return row?{...old,published:row.published}:append?old:null;
   });
   setOrder(sort);
   setTotal(result.total);
   setNext(token?(result.nextOffset??null):limit>=100?null:(result.nextOffset??null));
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
  if(lock.current)return;
  setPublicationMessage('');
  setPreview(null);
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

   if(active.current)setPreview({...r,published:metadata[id]?.published});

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
    setMetadata(old=>({...old,[id]:{...old[id],id,published}}));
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

 const publicationGroups={listed:[],unlisted:[],unknown:[]};
 for(const id of items){
  const status=metadata[id]?.published;
  publicationGroups[status===true?'listed':status===false?'unlisted':'unknown'].push(id);
 }
 const visibleItems=publicationGroups[publicationFilter];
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

  {opened&&<><p>登録済み：{total}足</p><label>登録日時順 <select value={order} disabled={busy||!supported} onChange={e=>load(0,e.target.value)}><option value="newest">新しい順</option><option value="oldest">古い順</option></select></label>{!supported&&<p>詳細情報の取得にはサーバー更新が必要です。</p>}</>}
  {error&&<p role="alert">{error}</p>}

  {opened&&items.length===0&&
   <p>まだ登録されていません。</p>}

  {opened&&<div role="group" aria-label="マーケット出品状態" style={{display:'flex',gap:8,flexWrap:'wrap',margin:'10px 0'}}>
   {Object.entries({listed:'出品中',unlisted:'未出品',unknown:'状態不明'}).filter(([key])=>key!=='unknown'||publicationGroups.unknown.length>0||publicationFilter==='unknown').map(([key,label])=>
    <button key={key} type="button" aria-pressed={publicationFilter===key} disabled={busy}
     style={publicationFilter===key?{background:'#a44b71',color:'#fff',fontWeight:700}:{}}
     onClick={()=>{setPublicationFilter(key);setPreview(null);setPublicationMessage('');}}>
     {label}（{publicationGroups[key].length}足）
    </button>)}
  </div>}
  {opened&&!complete&&<p>取得済み {items.length} / {total} 足の分類です。次のページで件数が更新されます。</p>}
  {opened&&items.length>0&&visibleItems.length===0&&<p>{complete?'該当するシューズはありません。':'取得済みの範囲に該当するシューズはありません。'}</p>}
  <div className="mkt-library-grid">
   {visibleItems.map(id=>{
    const m=metadata[id];
    const status=m?.published===true?'出品中':m?.published===false?'未出品':'状態不明';
    const color=m?.published===true?'#16834c':m?.published===false?'#b42332':'#686868';
    return <button style={{border:'2px solid '+color,backgroundColor:color,color:'#fff',whiteSpace:'normal',overflowWrap:'anywhere'}} type="button" key={id}
     disabled={busy}
     onClick={()=>restore(id)}>
     <strong>{m?.name||'シューズ'}</strong><br/><small>{id.slice(7,15)} ・ {status}</small>
    </button>;
   })}
  </div>

  {opened&&!snapshot&&total>100&&items.length>=100&&<p>先頭100足を表示しています。全件表示は今後の対応です。</p>}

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
    <small>{preview.published===true?'出品中':preview.published===false?'未出品':'状態不明'}</small>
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
