export function toggleWalkPause(
  walk,currentPaused,offline=false
) {
  if(!walk || walk.stopping)
    return null;

  if(walk.failed && !walk.recovering && !offline)
    return null;

  const requestedPaused=!(
    walk.userPaused ?? currentPaused
  );

  walk.userPaused=requestedPaused;
  walk.resetBaseline=true;

  const waiting=Boolean(
    offline || walk.recovering || walk.failed
  );

  return {
    requestedPaused,
    displayPaused:requestedPaused,
    paused:requestedPaused || waiting,
    statusMessage:requestedPaused
      ? '一時停止中'
      : waiting
        ? '通信復帰後に再開します…'
        : '歩行計測中'
  };
}

export function resolveRecoveryPause(
  walk,state
) {
  return (
    !state.canResume ||
    walk.userPaused===true
  );
}


export function getDisplayPaused(walk,paused) {
  if(!walk || walk.stopping)
    return Boolean(paused);

  if(walk.failed && !walk.recovering)
    return true;

  return Boolean(
    walk.userPaused ?? paused
  );
}
