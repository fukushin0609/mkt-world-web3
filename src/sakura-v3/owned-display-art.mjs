import {marketArt} from '../market-rarity.mjs';
// Explicit association for the existing verified Devnet demo NFT only.
// Display only: never alter NFT metadata, ownership, rarity or balances.
export function ownedDisplayArt(shoe,base='./') {
 if(shoe?.nftId==='GHJ8B4HPV1ngE9RvEVsHcf8Bmq4uJREVvfxd8xMKdugH' && String(shoe.name??'').replace(/\s*#\d+\s*$/, '').trim().toLowerCase()==='pink dream' && String(shoe.rarity).toUpperCase()==='COMMON') return marketArt('pink-dream',shoe.image,base);
 return shoe?.image;
}
