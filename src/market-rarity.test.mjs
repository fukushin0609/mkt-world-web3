import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {marketArt,marketPriceLabel} from './market-rarity.mjs';import {studioShoes} from './studio-market.mjs';
const generated=JSON.parse(readFileSync(new URL('../public/mkt-studio-preview/generated.json',import.meta.url)));
test('all 18 prepared images exist; actual rank metadata is unchanged',()=>{const ids=[...studioShoes,...generated].map(x=>x.id).concat(Array.from({length:6},(_,i)=>`part-${i+1}`));assert.equal(ids.length,18);for(const id of ids){let url=marketArt(id,'original','./');assert.notEqual(url,'original');const b=readFileSync(new URL('../public/'+url.replace(/^\.\//,''),import.meta.url));assert.equal(b.toString('ascii',8,12),'WEBP');}assert.equal(marketArt('future','original'),'original');assert.equal(marketPriceLabel,'未定 SOL');});
test('both markets preserve preview-only purchase guard and rank-driven appearance',()=>{
 const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
 const studio=read('StudioMarket.jsx'),approved=read('ApprovedMarket.jsx'),parts=read('ExplorationCatalog.jsx');
 assert.match(studio,/rarity-card rarity-/);assert.match(studio,/購入詳細/);assert.match(studio,/disabled className="rarity-disabled"/);
 // シューズは StudioMarket、パーツは ExplorationCatalog が表示し、独自の購入導線を持たない
 assert.match(approved,/<StudioMarket\s/);assert.match(approved,/<ExplorationCatalog\s/);
 assert.doesNotMatch(approved,/購入/);assert.doesNotMatch(parts,/購入/);
 for(const s of [studio,approved,parts])assert.doesNotMatch(s,/エナジー|耐久値/);
});
