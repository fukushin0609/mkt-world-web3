const PREVIEW_ONLY = import.meta.env?.VITE_MKT_PREVIEW_ONLY === '1';
let previewWallet = 'PreviewWallet1111111111111111111111111111111';

function previewGameApi(path, body = {}, token) {
  const now = Date.now();

  if (typeof body?.wallet === 'string' && body.wallet.length > 0) {
    previewWallet = body.wallet;
  }

  if (path === '/auth/challenge') {
    const wallet = typeof body?.wallet === 'string' && body.wallet
      ? body.wallet
      : previewWallet;

    const nonce = 'a'.repeat(64);
    const expires = now + 5 * 60 * 1000;
    const message = [
      'MKT WORLD Game Login',
      'Network: Solana Devnet',
      'Wallet: ' + wallet,
      'Nonce: ' + nonce,
      'Expires: ' + new Date(expires).toISOString(),
      'This signature does not authorize transactions.'
    ].join('\n');

    previewWallet = wallet;
    return { message, nonce, expires };
  }

  if (path === '/auth/login') {
    if (typeof body?.wallet === 'string' && body.wallet) {
      previewWallet = body.wallet;
    }

    return {
      token: 'b'.repeat(64),
      expires: now + 7 * 24 * 60 * 60 * 1000
    };
  }

  if (path === '/auth/logout') {
    return { success: true };
  }

  if (path === '/game/ranking') {
    return {
      period: body.period || 'weekly',
      totalPlayers: 0,
      items: [],
      me: null
    };
  }

  if (path === '/game/league') {
    return {
      league: 'BRONZE',
      tier: 1,
      history: []
    };
  }

  if (path === '/game/state') {
    return {
      wallet: previewWallet,
      nftVerified: false,
      sneakerCount: 0,
      currentEnergy: 0,
      maxEnergy: 0,
      todayMeters: 0,
      totalMeters: 0,
      streakDays: 0,
      level: 1,
      exp: 0,
      shoes: [],
      todayMKW: 0,
      dailyLimitMKW: 0,
      mkwBalance: 0,
      testRewardsEnabled: false,
      rewardsEnabled: false
    };
  }

  if (path === '/walk/start') {
    return { error: 'PREVIEW_ONLY' };
  }

  if (path === '/walk/sample') {
    return { error: 'PREVIEW_ONLY' };
  }

  if (path === '/walk/finish') {
    return { error: 'PREVIEW_ONLY' };
  }

  if (path === '/walk/recovery') {
    return {
      canResume: false,
      sessionId: null,
      shoeAssetId: null,
      lastSequence: 0
    };
  }

  if (path === '/shoe/repair') {
    return { success: false, error: 'PREVIEW_ONLY' };
  }

  if (path === '/shoe/profile') {
    return { success: false, error: 'PREVIEW_ONLY' };
  }

  throw Error('Preview API path not supported: ' + path);
}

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
  if (PREVIEW_ONLY) {
    return previewGameApi(path, body, token);
  }
  const allowed = [
    '/exploration/equipment',
    '/exploration/fusion',
    '/spending/status',
    '/spending/prepare',
    '/spending/submit',
    '/spending/reconcile',
    '/spending/operation',
    '/game/league',
    '/game/ranking',
    '/game/player-profile/get',
    '/game/player-profile/save',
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
      (globalThis.location?.origin === 'https://8083-cs-e772ebf0-4b41-4867-89d2-ae3dc3e86d80.cs-asia-east1-vger.cloudshell.dev' || globalThis.location?.origin === 'https://fictional-space-pancake-r4w4wp5j7j43xvgv-4173.app.github.dev' || globalThis.location?.origin === 'https://fictional-space-pancake-r4w4wp5j7j43xvgv-4174.app.github.dev')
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
