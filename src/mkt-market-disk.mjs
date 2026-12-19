const DB='mkt-market-v176';
const STORE='catalog';
const MAX_AGE=300000;
const MAX_BYTES=24*1024*1024;

let revision=0;

function openDB(){
 return new Promise((resolve,reject)=>{
  if(typeof indexedDB==='undefined'){
   reject(Error('STORAGE_UNAVAILABLE'));
   return;
  }

  const r=indexedDB.open(DB,1);

  r.onupgradeneeded=()=>{
   if(!r.result.objectStoreNames.contains(STORE))
    r.result.createObjectStore(STORE);
  };

  r.onsuccess=()=>resolve(r.result);
  r.onerror=()=>reject(r.error);
  r.onblocked=()=>reject(Error('DB_BLOCKED'));
 });
}

async function operation(mode,action){
 const db=await openDB();

 try{
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction(STORE,mode);
   const request=action(tx.objectStore(STORE));

   tx.oncomplete=()=>resolve(request.result);
   tx.onerror=()=>reject(tx.error);
   tx.onabort=()=>reject(tx.error);
  });
 }finally{
  db.close();
 }
}

export function validMarketEntry(entry,now=Date.now()){
 if(!entry||
  !Number.isFinite(entry.time)||
  entry.time>now||
  now-entry.time>MAX_AGE||
  !Array.isArray(entry.items)||
  entry.items.length>100)
  return false;

 let bytes=0;

 for(const x of entry.items){
  if(!x||
   !/^studio-[a-f0-9]{64}$/.test(x.id)||
   x.livePublished!==true||
   typeof x.name!=='string'||
   !['COMMON','UNCOMMON','RARE',
     'SUPER RARE','LEGENDARY'].includes(x.rank)||
   !['WALKER','JOGGER','RUNNER',
     'TRAINER'].includes(x.type)||
   typeof x.image!=='string'||
   !/^data:image\/(png|webp);base64,/.test(x.image))
   return false;

  bytes+=x.image.length*2;

  if(bytes>MAX_BYTES)return false;
 }

 return true;
}

export async function readDiskMarket(key){
 const current=revision;

 try{
  const entry=await operation(
   'readonly',s=>s.get(key)
  );

  if(current!==revision||
   !validMarketEntry(entry))
   return null;

  return entry.items;
 }catch{
  return null;
 }
}

export async function writeDiskMarket(key,items){
 const entry={time:Date.now(),items};

 if(!validMarketEntry(entry))return;

 const current=revision;

 try{
  const db=await openDB();

  try{
   if(current!==revision)return;

   await new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,'readwrite');
    const store=tx.objectStore(STORE);

    store.clear();
    store.put(entry,key);

    tx.oncomplete=resolve;
    tx.onerror=()=>reject(tx.error);
    tx.onabort=()=>reject(tx.error);
   });
  }finally{
   db.close();
  }
 }catch{}
}

export async function clearDiskMarket(){
 revision++;

 try{
  await operation(
   'readwrite',s=>s.clear()
  );
 }catch{}
}

if(typeof window!=='undefined'){
 window.addEventListener(
  'mkt:studio-publication',
  clearDiskMarket
 );
}
