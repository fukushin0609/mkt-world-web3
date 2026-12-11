export function resolveConfirmedMeters(
  previous,result
) {
  if (
    !Number.isFinite(previous) ||
    previous < 0
  ) {
    throw new Error('INVALID_PREVIOUS_DISTANCE');
  }

  if (
    Object.prototype.hasOwnProperty.call(
      result,'confirmedMeters'
    )
  ) {
    const value=result.confirmedMeters;

    if (
      !Number.isFinite(value) ||
      value < previous
    ) {
      throw new Error('INVALID_CONFIRMED_DISTANCE');
    }

    return value;
  }

  if (
    !Number.isFinite(result.addedMeters) ||
    result.addedMeters < 0
  ) {
    throw new Error('INVALID_ADDED_DISTANCE');
  }

  const total=previous+result.addedMeters;

  if(!Number.isFinite(total))
    throw new Error('INVALID_TOTAL_DISTANCE');

  return total;
}

export function validateWalkResponse(
  sequence,result
) {
  if (
    Object.prototype.hasOwnProperty.call(
      result,'lastSequence'
    ) &&
    result.lastSequence !== sequence
  ) {
    throw new Error('RESPONSE_SEQUENCE_MISMATCH');
  }

  return result;
}
