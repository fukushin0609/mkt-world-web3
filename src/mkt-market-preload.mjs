import {
 writeDiskMarket,
 clearDiskMarket
} from './mkt-market-disk.mjs';
import {loadLiveMarket} from './mkt-live-market.mjs';

import {
 marketKey,
 readMarketCache,
 writeMarketCache
} from './mkt-market-cache.mjs';

const pending=new Map();
const completed=new Map();

let revision=0;

export function sameMarket(a,b){
 return a.length===b.length &&
  a.every((x,i)=>{
   const y=b[i];
   return x.id===y.id &&
    x.name===y.name &&
    x.rank===y.rank &&
    x.type===y.type &&
    x.image===y.image;
  });
}

export function preloadMarket({
 serverUrl,wallet,getAuth,
 force=false,
 loader=loadLiveMarket
}){
 if(!serverUrl||!wallet||
  typeof getAuth!=='function')
  return Promise.resolve([]);

 const key=marketKey(serverUrl,wallet);
 const current=revision;

 if(pending.has(key))
  return pending.get(key);

 const cached=readMarketCache(key);

 if(!force &&
  cached.length &&
  Date.now()-(completed.get(key)||0)<60000)
  return Promise.resolve(cached);

 const controller=new AbortController();

 const timer=setTimeout(
  ()=>controller.abort(),90000
 );

 const task=Promise.resolve().then(async()=>{
  const items=await loader({
   serverUrl,
   getAuth,
   signal:controller.signal
  });

  if(current!==revision)
   throw Error('MARKET_CHANGED');

  const previous=readMarketCache(key);

  const result=sameMarket(previous,items)
   ?previous:items;

  writeMarketCache(key,result);
  await writeDiskMarket(key,result);
  completed.set(key,Date.now());

  return result;
 }).catch(async e=>{
  if(/^(HTTP_401|HTTP_403|LOGIN_REQUIRED)$/.test(e.message))
   await clearDiskMarket();

  throw e;
 }).finally(()=>{
  clearTimeout(timer);

  if(pending.get(key)===task)
   pending.delete(key);
 });

 pending.set(key,task);

 return task;
}

export function invalidatePreload(){
 revision++;
 pending.clear();
 completed.clear();
}

if(typeof window!=='undefined'){
 window.addEventListener(
  'mkt:studio-publication',
  invalidatePreload
 );
}
