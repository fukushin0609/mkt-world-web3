import { gameApi } from './game-api.js';

function checkSession(session) {
  if (!session || !session.token || !session.url) {
    throw new Error('GAME_LOGIN_REQUIRED');
  }
}

export async function startServerWalk(session, shoeAssetId) {
  checkSession(session);

  return gameApi(
    session.url,
    '/walk/start',
    { shoeAssetId },
    session.token
  );
}

export async function sendServerWalkSample(
  session, sessionId, sample
) {
  checkSession(session);

  return gameApi(
    session.url,
    '/walk/sample',
    { sessionId, sample },
    session.token
  );
}

export async function finishServerWalk(
  session, sessionId
) {
  checkSession(session);

  return gameApi(
    session.url,
    '/walk/finish',
    { sessionId },
    session.token
  );
}


export async function repairServerShoe(session, shoeAssetId) {
  checkSession(session);

  const result = await gameApi(
    session.url,
    '/shoe/repair',
    { shoeAssetId },
    session.token
  );

  if (
    result.durability !== 100 ||
    !Number.isFinite(result.balanceMKW) ||
    result.balanceMKW < 0 ||
    typeof result.assetId !== 'string'
  ) {
    throw new Error('INVALID_REPAIR_RESPONSE');
  }

  return result;
}
