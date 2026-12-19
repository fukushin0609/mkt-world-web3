const cache=new Map();
const MAX_AGE=120000;
const MAX_ITEMS=100;

export function marketKey(url,wallet){
 return JSON.stringify([url,wallet]);
}

export function readMarketCache(key,now=Date.now()){
 const entry=cache.get(key);

 if(!entry)return [];

 if(now-entry.time>MAX_AGE){
  cache.delete(key);
  return [];
 }

 return entry.items;
}

export function writeMarketCache(
 key,items,now=Date.now()
){
 cache.clear();

 if(items.length>MAX_ITEMS)return;

 cache.set(key,{
  items:[...items],
  time:now
 });
}

export function clearMarketCache(){
 cache.clear();
}

if(typeof window!=='undefined'){
 window.addEventListener(
  'mkt:studio-publication',
  clearMarketCache
 );
}
