export async function loadLiveMarket({
 serverUrl,getAuth,signal,
 request=fetch
}){
 const auth=await getAuth();

 if(!auth?.token)
  throw Error('LOGIN_REQUIRED');

 async function post(path,data){
  const r=await request(
   serverUrl.replace(/\/+$/,'')+path,{
    method:'POST',
    headers:{
     'Content-Type':'application/json',
     Authorization:'Bearer '+auth.token
    },
    body:JSON.stringify(data),
    cache:'no-store',
    signal
   }
  );

  if(!r.ok)
   throw Error('HTTP_'+r.status);

  return await r.json();
 }

 const items=new Map();
 let offset=0;

 for(let page=0;page<100;page++){
  const catalog=await post(
   '/market/studio/list',
   {offset,limit:30}
  );

  if(!Array.isArray(catalog.items))
   throw Error('INVALID_CATALOG');

  for(let i=0;i<catalog.items.length;i+=3){
   const batch=await Promise.all(
    catalog.items.slice(i,i+3).map(async x=>{
     if(!/^studio-[a-f0-9]{64}$/.test(x.id))
      throw Error('INVALID_ID');

     const r=await post(
      '/market/studio/item',{id:x.id}
     );

     if(r.id!==x.id||
      r.verified!==true||
      r.published!==true||
      r.name!==x.name||
      r.rank!==x.rank||
      r.type!==x.type||
      typeof r.image!=='string'||
      !/^data:image\/(png|webp);base64,/.test(r.image))
      throw Error('INVALID_IMAGE');

     return {
      id:r.id,
      name:r.name,
      rank:r.rank,
      type:r.type,
      image:r.image,
      livePublished:true
     };
    })
   );

   for(const item of batch)
    items.set(item.id,item);
  }

  if(catalog.nextOffset==null)
   return [...items.values()];

  if(!Number.isSafeInteger(catalog.nextOffset)||
   catalog.nextOffset<=offset)
   throw Error('INVALID_PAGINATION');

  offset=catalog.nextOffset;
 }

 throw Error('CATALOG_LIMIT');
}
