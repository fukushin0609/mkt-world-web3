import { gameApi } from './game-api.js';

export async function gameLogin(url, wallet, signMessage) {
  if (typeof signMessage !== 'function')
    throw Error('Wallet signature unavailable');

  const challenge = await gameApi(
    url, '/auth/challenge', {wallet}
  );

  if (
    typeof challenge.message !== 'string' ||
    !/^[a-f0-9]{64}$/.test(challenge.nonce) ||
    !Number.isFinite(challenge.expires) ||
    challenge.expires <= Date.now()
  ) {
    throw Error('Invalid login challenge');
  }

  const expected = [
    'MKT WORLD Game Login',
    'Network: Solana Devnet',
    'Wallet: ' + wallet,
    'Nonce: ' + challenge.nonce,
    'Expires: ' + new Date(challenge.expires).toISOString(),
    'This signature does not authorize transactions.'
  ].join('\n');

  if (challenge.message !== expected)
    throw Error('Unexpected signature message');

  const signature = await signMessage(
    new TextEncoder().encode(expected)
  );

  const session = await gameApi(
    url, '/auth/login', {
      wallet,
      nonce: challenge.nonce,
      signature
    }
  );

  if (!/^[a-f0-9]{64}$/.test(session.token))
    throw Error('Invalid session');

  return session;
}
