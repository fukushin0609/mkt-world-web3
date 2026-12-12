function gameServerUrl(value) {
  const url = new URL(value);

  if (
    url.protocol !== 'https:' ||
    url.hostname !== 'mkt-world-spending-server.onrender.com' ||
    url.username ||
    url.password ||
    url.port ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw Error('Invalid game server URL');
  }

  return url.origin;
}

export async function gameApi(url, path, body = {}, token) {
  const allowed = [
    '/gacha/status',
    '/gacha/draw',
    '/gacha/inventory',
    '/gacha/ownership',
    '/auth/challenge',
    '/auth/login',
    '/auth/logout',
  '/walk/start',
  '/walk/sample',
  '/walk/finish',
  '/walk/recovery',
  '/shoe/repair',
  '/shoe/profile',
    '/game/state'
  ];

  if (!allowed.includes(path))
    throw Error('Invalid API endpoint');

  const headers = {
    'Content-Type': 'application/json'
  };

  if (token)
    headers.Authorization = 'Bearer ' + token;

  const response = await fetch(
    (
      (globalThis.location?.origin === 'https://fictional-space-pancake-r4w4wp5j7j43xvgv-4173.app.github.dev' || globalThis.location?.origin === 'https://fictional-space-pancake-r4w4wp5j7j43xvgv-4174.app.github.dev')
        ? '/game-api'
        : gameServerUrl(url)
    ) + path,
    {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      redirect: 'error',
      cache: 'no-store',
      credentials: 'same-origin',
      signal: AbortSignal.timeout(20000)
    }
  );

  if (!response.ok) {
    const detail = await response.json().catch(() => null);
    const reason = detail?.error || detail?.message || "UNKNOWN_ERROR";

    const error = Error(
      'Game API [' + path + '] ' +
    '[' + (response.headers.get('content-type') || 'unknown') + '] error: ' + response.status +
      ' / ' + String(reason)
    );
    error.status = response.status;

    if (
      typeof detail?.code === 'string' &&
      detail.code.length <= 64
    ) {
      error.code = detail.code;
    }
    throw error;
  }

  return response.json();
}
