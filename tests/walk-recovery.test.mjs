import test from 'node:test';
import assert from 'node:assert/strict';

import {
  recoverWalk,
  isRetryableWalkError
} from '../src/game-walk-recovery.js';

const makeWalk = () => ({
  auth:{url:'https://example.invalid',token:'test'},
  sessionId:'walk-test',
  sequence:10,
  confirmedMeters:100,
  recovering:true,
  failed:true,
  sending:false,
  stopping:false
});

const response = (extra={}) => ({
  sessionId:'walk-test',
  status:'active',
  canResume:true,
  lastSequence:11,
  confirmedMeters:125,
  currentEnergy:1,
  maxEnergy:2,
  resetBaseline:true,
  ...extra
});

test('Recover confirmed distance and sequence',
async()=>{
  const walk=makeWalk();

  await recoverWalk(walk,async()=>response());

  assert.equal(walk.sequence,11);
  assert.equal(walk.confirmedMeters,125);
  assert.equal(walk.failed,false);
  assert.equal(walk.recovering,false);
  assert.equal(walk.resetBaseline,true);
});

test('No double counting',async()=>{
  const walk=makeWalk();

  await recoverWalk(walk,async()=>response());

  await recoverWalk(
    walk,async()=>assert.fail('Unexpected retry')
  );

  assert.equal(walk.confirmedMeters,125);
});

test('Reject mismatched session',async()=>{
  const walk=makeWalk();

  await assert.rejects(
    recoverWalk(walk,async()=>response({
      sessionId:'another'
    })),
    /INVALID_RECOVERY_STATE/
  );

  assert.equal(walk.failed,true);
  assert.equal(walk.confirmedMeters,100);
});

test('Reject old sequence',async()=>{
  const walk=makeWalk();

  await assert.rejects(
    recoverWalk(walk,async()=>response({
      lastSequence:9
    }))
  );

  assert.equal(walk.sequence,10);
});

test('Reject backwards distance',async()=>{
  const walk=makeWalk();

  await assert.rejects(
    recoverWalk(walk,async()=>response({
      confirmedMeters:90
    }))
  );

  assert.equal(walk.confirmedMeters,100);
});

test('Expired session cannot resume',async()=>{
  const walk=makeWalk();

  await recoverWalk(walk,async()=>response({
    status:'expired',
    canResume:false
  }));

  assert.equal(walk.failed,true);
  assert.equal(walk.recovering,false);
});

test('Zero energy prevents recovery',async()=>{
  const walk=makeWalk();

  await recoverWalk(walk,async()=>response({
    currentEnergy:0
  }));

  assert.equal(walk.failed,true);
});

test('Temporary network error permits retry',
async()=>{
  const walk=makeWalk();

  await assert.rejects(
    recoverWalk(walk,async()=>{
      throw new TypeError('Network error');
    })
  );

  assert.equal(walk.recovering,true);
  assert.equal(walk.sending,false);
});

test('Retry cooldown',async()=>{
  const walk=makeWalk();
  walk.nextRecoveryAt=20000;

  assert.equal(
    await recoverWalk(
      walk,
      async()=>assert.fail('Too early'),
      10000
    ),
    null
  );
});

test('Prevent simultaneous requests',async()=>{
  const walk=makeWalk();

  let release;

  const pending=recoverWalk(
    walk,
    ()=>new Promise(resolve=>{
      release=resolve;
    })
  );

  assert.equal(walk.sending,true);

  assert.equal(
    await recoverWalk(
      walk,
      async()=>assert.fail('Duplicate request')
    ),
    null
  );

  release(response());

  await pending;

  assert.equal(walk.sending,false);
});

test('Stopped walk cannot recover',async()=>{
  const walk=makeWalk();
  walk.stopping=true;

  assert.equal(
    await recoverWalk(
      walk,
      async()=>assert.fail('Stopped walk')
    ),
    null
  );
});

test('Stop during recovery',async()=>{
  const walk=makeWalk();

  const result=await recoverWalk(walk,async()=>{
    walk.stopping=true;
    return response();
  });

  assert.equal(result,null);
  assert.equal(walk.sequence,10);
});

test('Unauthorized is not retryable',()=>{
  assert.equal(
    isRetryableWalkError({status:401}),
    false
  );
});

test('Server rate limit is retryable',()=>{
  assert.equal(
    isRetryableWalkError({status:429}),
    true
  );
});
