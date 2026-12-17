// Display-only assets; original artwork, ranks and ownership are unchanged.
const prepared = new Set(["ai-21a8611ca7fb41a403db", "ai-313d77ba3f3aca9cfc68", "ai-4b5e14bb93f0d23cfbb9", "ai-532ee02743b6727be78e", "ai-72d622eec8eaec5bd260", "ai-a4174465e849d98003d2", "ai-b300dc621c17fa430bd5", "aurora-crown", "cyber-pulse", "neo-flash", "part-1", "part-2", "part-3", "part-4", "part-5", "part-6", "pink-dream", "sakura-breeze"]);
export function marketArt(id, original, base='./') {return prepared.has(id) ? `${base}mkt-rarity-art/${id}.webp` : original;}
export const marketPriceLabel='未定 SOL';
