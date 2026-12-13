// Exhibition only. No NFT issuance, sales, ownership or transactions.
export const HOUR_MS = 3600000;
export const marketHour = (now = Date.now()) => Math.floor(now / HOUR_MS);
const ranges = [[1,40000],[40001,30000],[70001,20000],[90001,9000],[99001,1000]];
function mix(n) { n=n>>>0; n=Math.imul(n^(n>>>16),0x7feb352d); n=Math.imul(n^(n>>>15),0x846ca68b); return (n^(n>>>16))>>>0; }
export function rankForSlot(slot) {
 // One legendary exhibition opportunity every 500 slots, not a mint probability.
 if(slot%500===173) return 4;
 const r=mix(slot+0x9812ab)%998;
 return r<600?0:r<880?1:r<980?2:3;
}
export function exhibitionIds(hour) {
 if(!Number.isSafeInteger(hour)||hour<3) throw Error('Invalid exhibition hour');
 return Array.from({length:40},(_,i)=>{
   const slot=(hour-3)*10+i;
   const rank=rankForSlot(slot), [start,count]=ranges[rank];
   return start+((slot%count)*7919+137)%count;
 });
}
