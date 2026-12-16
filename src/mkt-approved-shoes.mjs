const images = {"COMMON": ["pink-dream.png"], "UNCOMMON": ["sakura-breeze.png"], "RARE": ["neo-flash.png"], "SUPER RARE": ["cyber-pulse.png"]};
export const rotationBucket=(now=Date.now())=>Math.floor(now/2700000);
export function approvedShoeImage(spec){
 const files=images[spec.rarity]; const id=Number(spec.designId);
 if(!Number.isInteger(id)||id<1||id>100000)throw new Error('Invalid exhibition shoe');
 if(!files)return null;
 const n=Math.imul(id,2654435761)>>>0;
 return '/mkt-approved-shoes/'+files[n%files.length];
}
