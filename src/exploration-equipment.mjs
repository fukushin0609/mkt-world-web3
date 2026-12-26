export const EXPLORATION_NAMES = Object.freeze({boost:"Boost",radar:"Radar",resonance:"Vitality",vitality:"Vitality",ward:"Ward"});
export const EXPLORATION_COLORS = Object.freeze({boost:"#b58b24",radar:"#358cae",resonance:"#ce5285",vitality:"#ce5285",ward:"#9661c8"});
export function explorationArt(item) {
  if (!item || !Object.hasOwn(EXPLORATION_NAMES,item.type) || !Number.isInteger(item.level) || item.level<1 || item.level>15) return null;
  return `${item.type === "vitality" ? "resonance" : item.type}-${String(item.level).padStart(2,"0")}.webp`;
}
