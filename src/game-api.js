function gameServerUrl(value) {
  const url = new URL(value);

  if (
    url.protocol !== 'https:' ||
    url.hostname !== 'fictional-space-pancake-r4w4wp5j7j43xvgv-8788.app.github.dev' ||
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
    '/auth/challenge',
    '/auth/login',
    '/auth/logout',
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
      globalThis.location?.origin === 'https://fictional-space-pancake-r4w4wp5j7j43xvgv-4173.app.github.dev'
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

  if (!response.ok)
    throw Error('Game API error: ' + response.status);

  return response.json();
}
