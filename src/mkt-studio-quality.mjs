// Approved source images only.
// Existing images remain untouched.
export const approvedQualityAssets = Object.freeze([]);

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
