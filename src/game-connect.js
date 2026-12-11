import { gameApi } from './game-api.js';
import { gameLogin } from './game-login.js';
import { signGameMessage } from './game-wallet.js';

export async function connectGame(url, wallet, target, existingSession = null) {
  let proof = null;
  const session = existingSession || await gameLogin(
    url, wallet, async message => {
      proof = await signGameMessage(target, wallet, message);
      return proof;
    }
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
      state.maxEnergy > 20 ||
      (state.sneakerCount === 0 && state.maxEnergy !== 0) ||
      state.nftVerified !== (state.sneakerCount > 0) ||
      !Number.isFinite(state.todayMeters) ||
      state.todayMeters < 0 ||
        !Number.isSafeInteger(state.streakDays) ||
        state.streakDays < 0 ||
      state.todayMeters > state.totalMeters ||
      !Number.isFinite(state.totalMeters) ||
      state.totalMeters < 0 ||
      !Number.isSafeInteger(state.level) ||
      state.level < 1 ||
      !Number.isFinite(state.exp) ||
      state.exp < 0 ||
      !Array.isArray(state.shoes) ||
      state.shoes.length !== state.sneakerCount ||
      state.shoes.some(shoe =>
        !shoe ||
        typeof shoe.assetId !== 'string' ||
        !Number.isInteger(shoe.durability) ||
        shoe.durability < 0 ||
        shoe.durability > 100
      ) ||

    !Number.isFinite(state.todayMKW) ||
    state.todayMKW < 0 ||
    !Number.isFinite(state.dailyLimitMKW) ||
    state.dailyLimitMKW < state.todayMKW ||
    !Number.isFinite(state.mkwBalance) ||
    state.mkwBalance < 0 ||
    typeof state.testRewardsEnabled !== 'boolean' ||
state.rewardsEnabled !== false
    ) {
      throw Error('Invalid game state');
    }

    return {session, state, proof};
  } catch (error) {
    if (!existingSession) await gameApi(
      url, '/auth/logout', {}, session.token
    ).catch(() => {});

    throw error;
  }
}
