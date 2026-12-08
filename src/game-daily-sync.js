import { gameApi } from './game-api.js';

export async function fetchDailyState(session) {
  if (!session?.url || !session?.token) {
    throw new Error('AUTH_REQUIRED');
  }

  const state = await gameApi(
    session.url,
    '/game/state',
    {},
    session.token
  );

  if (
    !Number.isFinite(state.todayMeters) ||
    state.todayMeters < 0 ||
        !Number.isSafeInteger(state.streakDays) ||
        state.streakDays < 0 ||
        !Number.isSafeInteger(state.exp) ||
        state.exp < 0 ||
    !Number.isFinite(state.todayMKW) ||
    state.todayMKW < 0 ||
    !Number.isFinite(state.dailyLimitMKW) ||
    state.dailyLimitMKW < state.todayMKW ||
    !Number.isFinite(state.mkwBalance) ||
    state.mkwBalance < 0 ||
    typeof state.testRewardsEnabled !== 'boolean' ||

    !Number.isFinite(state.totalMeters) ||
    state.todayMeters > state.totalMeters
  ) {
    throw new Error('INVALID_DAILY_STATE');
  }

  return {
    todayDistanceKm: state.todayMeters / 1000,
    streakDays: state.streakDays,
    exp: state.exp,
    todayMkw: state.todayMKW,
    dailyLimitMKW: state.dailyLimitMKW,
    mkwBalance: state.mkwBalance,
    testRewardsEnabled: state.testRewardsEnabled,

    totalDistanceKm: state.totalMeters / 1000
  };
}
