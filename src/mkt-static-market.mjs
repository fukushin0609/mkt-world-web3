const catalogs=new Map();

export function loadStaticMarket(url){
 if(catalogs.has(url))
  return Promise.resolve(catalogs.get(url));

 const task=fetch(url)
  .then(r=>{
   if(!r.ok)throw Error('HTTP_'+r.status);
   return r.json();
  })
  .then(items=>{
   if(!Array.isArray(items))
    throw Error('INVALID_CATALOG');

   catalogs.set(url,items);
   return items;
  })
  .catch(e=>{
   catalogs.delete(url);
   throw e;
  });

 catalogs.set(url,task);
 return task;
}

export function readStaticMarket(url){
 const value=catalogs.get(url);
 return Array.isArray(value)?value:[];
}

export function warmStaticMarket(base){
 return Promise.allSettled([
  loadStaticMarket(
   base+'mkt-studio-preview/generated.json'
  ),
  loadStaticMarket(
   base+'mkt-manual-shoes/catalog.json'
  )
 ]);
}
