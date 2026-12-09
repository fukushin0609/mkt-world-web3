export function smoothDisplaySpeed(previous, current) {
  if (!Number.isFinite(current) || current <= 0) {
    return 0;
  }

  if (!Number.isFinite(previous) || previous <= 0) {
    return Number(current.toFixed(1));
  }

  const alpha = 0.35;
  const smoothed =
    previous * (1 - alpha) + current * alpha;

  return Number(smoothed.toFixed(1));
}
