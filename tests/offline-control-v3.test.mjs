import test from 'node:test';
import assert from 'node:assert/strict';

import {
  toggleWalkPause,
  resolveRecoveryPause
} from '../src/game-walk-pause.js';

test('Offline failure accepts pause request',()=>{
  const walk={
    failed:true,
    recovering:false,
    userPaused:false
  };

  const result=toggleWalkPause(
    walk,true,true
  );

  assert.equal(result.requestedPaused,true);
  assert.equal(result.paused,true);
});

test('Offline failure accepts resume intent safely',()=>{
  const walk={
    failed:true,
    recovering:false,
    userPaused:true
  };

  const result=toggleWalkPause(
    walk,true,true
  );

  assert.equal(result.requestedPaused,false);
  assert.equal(result.paused,true);
});

test('Online fatal error remains blocked',()=>{
  assert.equal(
    toggleWalkPause({
      failed:true,
      recovering:false
    },true,false),
    null
  );
});

test('Offline stopping remains blocked',()=>{
  assert.equal(
    toggleWalkPause({
      stopping:true
    },true,true),
    null
  );
});

test('Recovery rejection prevents walking',()=>{
  assert.equal(
    resolveRecoveryPause(
      {userPaused:false},
      {canResume:false}
    ),
    true
  );
});
