import { gameApi } from './game-api.js';

export function isRetryableWalkError(error) {
  const status = error?.status;

  return (
    (
      status === 409 &&
      error?.code === 'WALK_SEQUENCE_CONFLICT'
    ) ||
    status === 408 ||
    status === 429 ||
    (Number.isInteger(status) && status >= 500) ||
    (
      status == null &&
      ['TypeError','AbortError','TimeoutError']
        .includes(error?.name)
    )
  );
}

export async function recoverWalk(
  walk,
  request = gameApi,
  now = Date.now()
) {
  if (
    !walk ||
    !walk.recovering ||
    walk.sending ||
    walk.stopping ||
    now < (walk.nextRecoveryAt || 0)
  ) return null;

  if (globalThis.navigator?.onLine === false)
    return null;

  walk.sending = true;
  walk.nextRecoveryAt = now + 5000;

  try {
    const state = await request(
      walk.auth.url,
      '/walk/recovery',
      {sessionId:walk.sessionId},
      walk.auth.token
    );

    if (walk.stopping) return null;

    const nonnegative = v =>
      Number.isFinite(v) && v >= 0;

    if (
      state?.sessionId !== walk.sessionId ||
      !['active','expired','finished']
        .includes(state.status) ||
      typeof state.canResume !== 'boolean' ||
      !Number.isSafeInteger(state.lastSequence) ||
      state.lastSequence < walk.sequence ||
      !nonnegative(state.confirmedMeters) ||
      state.confirmedMeters <
        (walk.confirmedMeters || 0) ||
      !nonnegative(state.currentEnergy) ||
      !nonnegative(state.maxEnergy) ||
      state.currentEnergy > state.maxEnergy ||
      state.resetBaseline !== true
    ) {
      throw new Error('INVALID_RECOVERY_STATE');
    }

    if (
      state.canResume &&
      walk.lastRecoverySequence === state.lastSequence
    ) {
      walk.recoveryRepeatCount =
        (walk.recoveryRepeatCount || 0) + 1;
    } else {
      walk.recoveryRepeatCount = 0;
    }

    walk.lastRecoverySequence = state.lastSequence;

    if (walk.recoveryRepeatCount >= 3) {
      throw new Error('RECOVERY_REPEAT_LIMIT');
    }

    walk.sequence = state.lastSequence;
    walk.confirmedMeters = state.confirmedMeters;
    walk.resetBaseline = true;

    walk.recovering = false;

    walk.failed = !(
      state.canResume &&
      state.status === 'active' &&
      state.currentEnergy > 0
    );

    return {
      ...state,
      canResume: !walk.failed
    };

  } catch(error) {
    if (!isRetryableWalkError(error)) {
      walk.recovering = false;
      walk.failed = true;
    }

    throw error;

  } finally {
    walk.sending = false;
  }
}
