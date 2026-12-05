import { gameApi } from './game-api.js';
import { gameLogin } from './game-login.js';
import { signGameMessage } from './game-wallet.js';

export async function connectGame(url, wallet, target) {
  const session = await gameLogin(
    url,
    wallet,
    message => signGameMessage(target, wallet, message)
  );

  try {
    const state = await gameApi(
      url, '/game/state', {}, session.token
    );

    if (
      state.wallet !== wallet ||
      typeof state.nftVerified !== 'boolean' ||
      !Number.isSafeInteger(state.sneakerCount) ||
      state.sneakerCount < 0 ||
      !Number.isFinite(state.currentEnergy) ||
      !Number.isFinite(state.maxEnergy) ||
      state.currentEnergy < 0 ||
      state.maxEnergy < state.currentEnergy ||
      state.maxEnergy !== state.sneakerCount * 2 ||
      state.nftVerified !== (state.sneakerCount > 0) ||
      state.rewardsEnabled !== false
    ) {
      throw Error('Invalid game state');
    }

    return {session, state};
  } catch (error) {
    await gameApi(
      url, '/auth/logout', {}, session.token
    ).catch(() => {});

    throw error;
  }
}
