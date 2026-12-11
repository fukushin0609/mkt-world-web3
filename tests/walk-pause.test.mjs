import test from 'node:test';
import assert from 'node:assert/strict';

import {
  toggleWalkPause,
  resolveRecoveryPause
} from '../src/game-walk-pause.js';

test('Normal pause responds immediately',()=>{
  const walk={};

  const r=toggleWalkPause(walk,false);

  assert.equal(r.paused,true);
  assert.equal(walk.resetBaseline,true);
});

test('Normal resume responds immediately',()=>{
  const walk={userPaused:true};

  const r=toggleWalkPause(walk,true);

  assert.equal(r.paused,false);
});

test('Pause works during pending request',()=>{
  const walk={sending:true};

  assert.equal(
    toggleWalkPause(walk,false).paused,
    true
  );
});

test('Pause works during network recovery',()=>{
  const walk={
    failed:true,
    recovering:true,
    userPaused:false
  };

  const r=toggleWalkPause(walk,true);

  assert.equal(r.requestedPaused,true);
  assert.equal(r.paused,true);
});

test('Resume request waits for recovery',()=>{
  const walk={
    failed:true,
    recovering:true,
    userPaused:true
  };

  const r=toggleWalkPause(walk,true);

  assert.equal(r.requestedPaused,false);
  assert.equal(r.paused,true);
});

test('Manual pause survives recovery',()=>{
  assert.equal(
    resolveRecoveryPause(
      {userPaused:true},
      {canResume:true}
    ),
    true
  );
});

test('Requested resume works after recovery',()=>{
  assert.equal(
    resolveRecoveryPause(
      {userPaused:false},
      {canResume:true}
    ),
    false
  );
});

test('Expired session cannot resume',()=>{
  assert.equal(
    resolveRecoveryPause(
      {userPaused:false},
      {canResume:false}
    ),
    true
  );
});

test('Fatal error remains blocked',()=>{
  assert.equal(
    toggleWalkPause({
      failed:true,
      recovering:false
    },true),
    null
  );
});

test('Finishing session remains protected',()=>{
  assert.equal(
    toggleWalkPause({
      stopping:true
    },false),
    null
  );
});

test('Offline resume waits safely',()=>{
  const walk={userPaused:true};

  const r=toggleWalkPause(
    walk,true,true
  );

  assert.equal(r.requestedPaused,false);
  assert.equal(r.paused,true);
});

test('Missing session is rejected',()=>{
  assert.equal(
    toggleWalkPause(null,false),
    null
  );
});
