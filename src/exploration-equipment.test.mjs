import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {explorationArt, EXPLORATION_NAMES} from './exploration-equipment.mjs';
import {buildEquipmentSlots} from './shoe-equipment-view.mjs';
test('60 images exist and match the four types and levels',()=>{
 for(const type of Object.keys(EXPLORATION_NAMES)) for(let level=1;level<=15;level++) {
  const item={slot:0,type,level}; const file=explorationArt(item);
  assert.ok(existsSync(new URL('../public/mkt-exploration-equipment/'+file,import.meta.url)));
  assert.equal(buildEquipmentSlots([item])[0].label,EXPLORATION_NAMES[type]);
 }
});
test('Invalid levels and legacy items never receive new art',()=>{
 for(const level of [undefined,0,16,1.5,'1']) assert.equal(explorationArt({type:'boost',level}),null);
 assert.equal(explorationArt({type:'cushion',level:1}),null);
 assert.equal(buildEquipmentSlots([{slot:0,type:'boost',level:16}])[0],null);
});
