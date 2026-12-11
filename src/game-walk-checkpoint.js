import { gameApi } from './game-api.js';

const PREFIX = 'mkt-walk-checkpoint-v1:';

const validId = v =>
  typeof v === 'string' &&
  v.length > 0 &&
  v.length <= 128;

const key = wallet => {
  if (!validId(wallet))
    throw new Error('INVALID_WALLET');
  return PREFIX + wallet;
};

export function saveWalkCheckpoint(
  wallet, sessionId,
  storage = globalThis.localStorage
) {
  if (!validId(sessionId))
    throw new Error('INVALID_SESSION_ID');

  storage.setItem(
    key(wallet),
    JSON.stringify({
      wallet,
      sessionId,
      savedAt:Date.now()
    })
  );
}

export function readWalkCheckpoint(
  wallet,
  storage = globalThis.localStorage
) {
  const raw = storage.getItem(key(wallet));

  if (raw === null) return null;

  const data = JSON.parse(raw);

  if (
    data?.wallet !== wallet ||
    !validId(data.sessionId) ||
    !Number.isSafeInteger(data.savedAt)
  ) {
    throw new Error('INVALID_CHECKPOINT');
  }

  return data;
}

export function clearWalkCheckpoint(
  wallet, sessionId,
  storage = globalThis.localStorage
) {
  const data = readWalkCheckpoint(
    wallet,storage
  );

  if (!data || data.sessionId !== sessionId)
    return false;

  storage.removeItem(key(wallet));
  return true;
}

export async function restoreWalkCheckpoint(
  auth,
  request = gameApi,
  storage = globalThis.localStorage
) {
  if (!auth?.wallet || !auth?.token || !auth?.url)
    throw new Error('AUTH_REQUIRED');

  const saved = readWalkCheckpoint(
    auth.wallet,storage
  );

  if (!saved) return null;

  let state;

  try {
    state = await request(
      auth.url,
      '/walk/recovery',
      {sessionId:saved.sessionId},
      auth.token
    );
  } catch(error) {
    if (
      error?.status === 404 &&
      error?.code === 'WALK_SESSION_NOT_FOUND'
    ) {
      return {
        sessionId:saved.sessionId,
        status:'missing'
      };
    }

    throw error;
  }

  const valid = n =>
    Number.isFinite(n) && n >= 0;

  if (
    state?.sessionId !== saved.sessionId ||
    !['active','expired','finished']
      .includes(state.status) ||
    !valid(state.confirmedMeters) ||
    !valid(state.validSeconds) ||
    !valid(state.consumedEnergy)
  ) {
    throw new Error('INVALID_RESTORED_STATE');
  }

  return state;
}

export function restoredWalkSummary(
  wallet,state
) {
  if (!['expired','finished'].includes(state.status))
    throw new Error('SESSION_STILL_ACTIVE');

  return {
    id:state.sessionId,
    owner:wallet,
    at:Date.now(),
    reward:null,
    km:state.confirmedMeters / 1000,
    elapsed:state.validSeconds,
    speed:state.validSeconds > 0
      ? state.confirmedMeters /
        state.validSeconds * 3.6
      : null,
    energy:state.consumedEnergy,
    steps:null,
    route:[]
  };
}
