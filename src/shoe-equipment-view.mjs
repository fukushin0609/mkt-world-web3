import { explorationArt, EXPLORATION_NAMES, EXPLORATION_COLORS } from "./exploration-equipment.mjs";

export const RARITY_COLORS = Object.freeze({
  COMMON:"#9ca3af",
  UNCOMMON:"#55aa81",
  RARE:"#6599d9",
  SUPER_RARE:"#ad76d4",
  LEGENDARY:"#d5aa45"
});

export const PART_NAMES = Object.freeze({
  cushion:"クッション",
  insole:"インソール",
  sole:"ソール",
  core:"コア"
});

export const RANK_COLORS = Object.freeze({
  SS:"#c99421",
  S:"#a56bce",
  A:"#548ad0",
  B:"#41956b",
  C:"#9295a0"
});

export function buildEquipmentSlots(items = []) {
  const slots = Array(4).fill(null);

  for (const item of items) {
    if (!item ||
        !Number.isInteger(item.slot) ||
        item.slot < 0 ||
        item.slot > 3 ||
        (!explorationArt(item) && (!Object.hasOwn(PART_NAMES,item.type) ||
        !Object.hasOwn(RARITY_COLORS,item.rarity))) ||
        slots[item.slot]) {
      continue;
    }

    slots[item.slot] = {
      ...item,
      label:explorationArt(item) ? EXPLORATION_NAMES[item.type] : PART_NAMES[item.type],
      color:explorationArt(item) ? EXPLORATION_COLORS[item.type] : RARITY_COLORS[item.rarity]
    };
  }

  return slots;
}
