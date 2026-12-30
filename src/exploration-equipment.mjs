export const EXPLORATION_NAMES = Object.freeze({boost:"Efficiency",radar:"Luck",resonance:"Fever",vitality:"Fever",ward:"Durability"});
export const EXPLORATION_COLORS = Object.freeze({boost:"#b58b24",radar:"#43865c",resonance:"#d57b32",vitality:"#d57b32",ward:"#487eae"});
export function explorationArt(item) {
  if (!item || !Object.hasOwn(EXPLORATION_NAMES,item.type) || !Number.isInteger(item.level) || item.level<1 || item.level>15) return null;
  return `${item.type === "vitality" ? "resonance" : item.type}-${String(item.level).padStart(2,"0")}.webp`;
}
