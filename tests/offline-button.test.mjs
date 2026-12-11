import test from 'node:test';
import assert from 'node:assert/strict';

import {
  toggleWalkPause,
  getDisplayPaused,
  resolveRecoveryPause
} from '../src/game-walk-pause.js';

test('Offline pause changes button immediately',()=>{
  const walk={
    userPaused:false,
    recovering:true,
    failed:true
  };

  const result=toggleWalkPause(
    walk,true,true
  );

  assert.equal(result.displayPaused,true);
  assert.equal(getDisplayPaused(walk,true),true);
});

test('Offline resume changes button immediately',()=>{
  const walk={
    userPaused:true,
    recovering:true,
    failed:true
  };

  const result=toggleWalkPause(
    walk,true,true
  );

  assert.equal(result.displayPaused,false);
  assert.equal(getDisplayPaused(walk,true),false);
  assert.equal(result.paused,true);
});

test('Offline repeated button operations work',()=>{
  const walk={
    userPaused:false,
    recovering:true,
    failed:true
  };

  for(let i=0;i<10;i++){
    const result=toggleWalkPause(
      walk,true,true
    );

    assert.equal(
      result.displayPaused,i%2===0
    );

    assert.equal(result.paused,true);
  }
});

test('Manual pause survives reconnection',()=>{
  assert.equal(
    resolveRecoveryPause(
      {userPaused:true},
      {canResume:true}
    ),
    true
  );
});

test('Resume after successful reconnection',()=>{
  assert.equal(
    resolveRecoveryPause(
      {userPaused:false},
      {canResume:true}
    ),
    false
  );
});

test('Expired session stays paused',()=>{
  assert.equal(
    resolveRecoveryPause(
      {userPaused:false},
      {canResume:false}
    ),
    true
  );
});

test('Fatal error remains protected',()=>{
  const walk={
    failed:true,
    recovering:false,
    userPaused:false
  };

  assert.equal(
    getDisplayPaused(walk,false),
    true
  );

  assert.equal(
    toggleWalkPause(walk,true,false),
    null
  );
});

test('Finishing session remains protected',()=>{
  assert.equal(
    toggleWalkPause(
      {stopping:true},false,true
    ),
    null
  );
});
