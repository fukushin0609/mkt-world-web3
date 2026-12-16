const images = {"COMMON": ["r0-00.webp", "r0-01.webp", "r0-02.webp", "r0-03.webp", "r0-04.webp", "r0-05.webp", "r0-06.webp", "r0-07.webp", "r0-08.webp", "r0-09.webp", "r0-10.webp", "r0-11.webp", "r0-12.webp", "r0-13.webp", "r0-14.webp", "r0-15.webp", "r0-16.webp", "r0-17.webp", "r0-18.webp", "r0-19.webp", "r0-20.webp", "r0-21.webp", "r0-22.webp", "r0-23.webp", "r0-24.webp", "r0-25.webp", "r0-26.webp", "r0-27.webp", "r0-28.webp", "r0-29.webp", "r0-30.webp", "r0-31.webp", "r0-32.webp", "r0-33.webp", "r0-34.webp", "r0-35.webp", "r0-36.webp", "r0-37.webp", "r0-38.webp", "r0-39.webp"], "UNCOMMON": ["r1-00.webp", "r1-01.webp", "r1-02.webp", "r1-03.webp", "r1-04.webp", "r1-05.webp", "r1-06.webp", "r1-07.webp", "r1-08.webp", "r1-09.webp", "r1-10.webp", "r1-11.webp", "r1-12.webp", "r1-13.webp", "r1-14.webp", "r1-15.webp", "r1-16.webp", "r1-17.webp", "r1-18.webp", "r1-19.webp", "r1-20.webp", "r1-21.webp", "r1-22.webp", "r1-23.webp", "r1-24.webp", "r1-25.webp", "r1-26.webp", "r1-27.webp", "r1-28.webp", "r1-29.webp", "r1-30.webp", "r1-31.webp", "r1-32.webp", "r1-33.webp", "r1-34.webp", "r1-35.webp", "r1-36.webp", "r1-37.webp", "r1-38.webp", "r1-39.webp"], "RARE": ["r2-00.webp", "r2-01.webp", "r2-02.webp", "r2-03.webp", "r2-04.webp", "r2-05.webp", "r2-06.webp", "r2-07.webp", "r2-08.webp", "r2-09.webp", "r2-10.webp", "r2-11.webp", "r2-12.webp", "r2-13.webp", "r2-14.webp", "r2-15.webp", "r2-16.webp", "r2-17.webp", "r2-18.webp", "r2-19.webp", "r2-20.webp", "r2-21.webp", "r2-22.webp", "r2-23.webp", "r2-24.webp", "r2-25.webp", "r2-26.webp", "r2-27.webp", "r2-28.webp", "r2-29.webp", "r2-30.webp", "r2-31.webp", "r2-32.webp", "r2-33.webp", "r2-34.webp", "r2-35.webp", "r2-36.webp", "r2-37.webp", "r2-38.webp", "r2-39.webp"], "SUPER RARE": ["r3-00.webp", "r3-01.webp", "r3-02.webp", "r3-03.webp", "r3-04.webp", "r3-05.webp", "r3-06.webp", "r3-07.webp", "r3-08.webp", "r3-09.webp", "r3-10.webp", "r3-11.webp", "r3-12.webp", "r3-13.webp", "r3-14.webp", "r3-15.webp", "r3-16.webp", "r3-17.webp", "r3-18.webp", "r3-19.webp", "r3-20.webp", "r3-21.webp", "r3-22.webp", "r3-23.webp", "r3-24.webp", "r3-25.webp", "r3-26.webp", "r3-27.webp", "r3-28.webp", "r3-29.webp", "r3-30.webp", "r3-31.webp", "r3-32.webp", "r3-33.webp", "r3-34.webp", "r3-35.webp", "r3-36.webp", "r3-37.webp", "r3-38.webp", "r3-39.webp"], "LEGENDARY": ["r4-00.webp", "r4-01.webp", "r4-02.webp", "r4-03.webp", "r4-04.webp", "r4-05.webp", "r4-06.webp", "r4-07.webp", "r4-08.webp", "r4-09.webp", "r4-10.webp", "r4-11.webp", "r4-12.webp", "r4-13.webp", "r4-14.webp", "r4-15.webp", "r4-16.webp", "r4-17.webp", "r4-18.webp", "r4-19.webp", "r4-20.webp", "r4-21.webp", "r4-22.webp", "r4-23.webp", "r4-24.webp", "r4-25.webp", "r4-26.webp", "r4-27.webp", "r4-28.webp", "r4-29.webp", "r4-30.webp", "r4-31.webp", "r4-32.webp", "r4-33.webp", "r4-34.webp", "r4-35.webp", "r4-36.webp", "r4-37.webp", "r4-38.webp", "r4-39.webp"]};
const ranges = [[1,40000,'COMMON'],[40001,70000,'UNCOMMON'],[70001,90000,'RARE'],[90001,99000,'SUPER RARE'],[99001,100000,'LEGENDARY']];
export const rotationBucket=(now=Date.now())=>Math.floor(now/2700000);
function range(id){const r=ranges.find(([lo,hi])=>id>=lo&&id<=hi);if(!Number.isInteger(id)||!r)throw new Error('Invalid exhibition ID');return r;}
export function approvedShoeImage(spec){
 const id=Number(spec.designId); const [lo,,rarity]=range(id);
 if(spec.rarity!==rarity)throw new Error('Rarity mismatch');
 return '/mkt-market-v2/'+images[rarity][(id-lo)%40];
}
// Keep original ID where possible, only replace colliding exhibition slots within the same rarity.
// Every ID always maps to the same file, independent of market rotation or sort order.
export function uniqueExhibitionIds(ids){
 if(ids.length!==40)throw new Error('Expected 40 exhibition slots');
 const used=new Set(); return ids.map(raw=>{
  const id=Number(raw); const [lo,hi,r]=range(id); const width=hi-lo+1;
  for(let step=0;step<40;step++){
   const candidate=lo+(id-lo+step)%width;
   const image=approvedShoeImage({designId:candidate,rarity:r});
   if(!used.has(image)){used.add(image);return candidate;}
  }throw new Error('No unique image');
 });
}
