import test from "node:test";
import assert from "node:assert/strict";

import {
  buildEquipmentSlots
} from "./shoe-equipment-view.mjs";

const item={
  slot:0,
  type:"cushion",
  rarity:"RARE",
  compatibility:"SS",
  energyBonus:3
};

test("Four empty slots",()=>{
  assert.deepEqual(
    buildEquipmentSlots([]),
    [null,null,null,null]
  );
});

test("Item appears in correct slot",()=>{
  const slots=buildEquipmentSlots([
    {...item,slot:2}
  ]);

  assert.equal(slots[2].label,"クッション");
  assert.equal(slots[2].energyBonus,3);
  assert.equal(slots[0],null);
});

test("Invalid slot ignored",()=>{
  assert.deepEqual(
    buildEquipmentSlots([
      {...item,slot:4}
    ]),
    [null,null,null,null]
  );
});

test("Duplicate slot ignored",()=>{
  const slots=buildEquipmentSlots([
    item,
    {...item,type:"core"}
  ]);

  assert.equal(slots[0].type,"cushion");
});

test("Unknown rarity ignored",()=>{
  assert.equal(
    buildEquipmentSlots([
      {...item,rarity:"FAKE"}
    ])[0],
    null
  );
});

test("Unknown type ignored",()=>{
  assert.equal(
    buildEquipmentSlots([
      {...item,type:"FAKE"}
    ])[0],
    null
  );
});
