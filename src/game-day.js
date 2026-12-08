export function getJstDay(now = Date.now()) {
  return new Date(now + 9 * 3600000)
    .toISOString()
    .slice(0, 10);
}

export function getNextJstMidnight(now = Date.now()) {
  const day = 86400000;
  const offset = 9 * 3600000;

  return (
    Math.floor((now + offset) / day) + 1
  ) * day - offset;
}
