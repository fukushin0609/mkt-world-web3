import { sendServerWalkSample } from './game-walk-api.js';
import { validateWalkResponse } from './game-confirmed-distance.js';

export async function syncWalkPosition(walk, position) {
  if (!walk || walk.sending || walk.stopping || walk.failed) {
    return null;
  }

  const { latitude, longitude, accuracy } = position.coords;

  if (!Number.isFinite(accuracy) ||
      accuracy < 0 || accuracy > 30) {
    return null;
  }

  const timestamp = position.timestamp;

  if (!Number.isSafeInteger(timestamp)) {
    return null;
  }

  walk.sending = true;

  try {
    const sequence = walk.sequence + 1;
    const resetBaseline = walk.resetBaseline === true;
    walk.resetBaseline = false;

    const result = await sendServerWalkSample(
      walk.auth,
      walk.sessionId,
      {
        lat: latitude,
        lng: longitude,
        accuracy,
        timestamp,
        resetBaseline,
        sequence
      }
    );

    validateWalkResponse(sequence,result);

    walk.sequence = sequence;

    return result;
  } catch (error) {
    walk.failed = true;
    throw error;
  } finally {
    walk.sending = false;
  }
}
