// Approved source images only.
// Existing images remain untouched.
export const approvedQualityAssets = Object.freeze(["mkt-v96-shoes/sakura-canvas.png", "mkt-v96-shoes/air-knit-slip.png", "mkt-v96-shoes/speed-racer.png", "mkt-v96-shoes/trail-hiker.png", "mkt-v96-shoes/cyber-high.png", "mkt-v96-shoes/roller-blade.png", "mkt-v96-shoes/luxe-chunky.png", "mkt-v96-shoes/angel-wing.png", "mkt-v96-shoes/blade-runner.png", "mkt-v96-shoes/royal-sandal.png"]);

export function qualityPool(assets) {
  return assets.filter(asset =>
    typeof asset === 'string' &&
    approvedQualityAssets.some(path =>
      asset.split('?')[0].endsWith('/' + path)
    )
  );
}

export function pickQualityAsset(assets) {
  const pool = qualityPool(assets);
  if (!pool.length) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}
