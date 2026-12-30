import test from 'node:test';
import assert from 'node:assert/strict';

import {gameApi}
from '../src/game-api.js';

import {
  recoverWalk,
  isRetryableWalkError
} from '../src/game-walk-recovery.js';

const url=
  'https://mkt-world-spending-server.onrender.com';

test('Known sequence conflict permits recovery',()=>{
  assert.equal(
    isRetryableWalkError({
      status:409,
      code:'WALK_SEQUENCE_CONFLICT'
    }),
    true
  );
});

test('Unknown conflict remains blocked',()=>{
  assert.equal(
    isRetryableWalkError({
      status:409,
      code:'UNKNOWN'
    }),
    false
  );
});

test('Unauthorized cannot trigger recovery',()=>{
  assert.equal(
    isRetryableWalkError({
      status:401,
      code:'WALK_SEQUENCE_CONFLICT'
    }),
    false
  );
});

test('Real API function preserves conflict code',
async t=>{
  t.mock.method(
    globalThis,'fetch',
    async()=>new Response(
      JSON.stringify({
        error:'Walk sequence conflict',
        code:'WALK_SEQUENCE_CONFLICT'
      }),
      {
        status:409,
        headers:{
          'Content-Type':'application/json'
        }
      }
    )
  );

  await assert.rejects(
    gameApi(
      url,
      '/walk/sample',
      {},
      'a'.repeat(64)
    ),
    error=>
      error.status===409 &&
      error.code==='WALK_SEQUENCE_CONFLICT' &&
      isRetryableWalkError(error)
  );
});

function makeWalk() {
  return {
    auth:{
      url,
      token:'a'.repeat(64)
    },
    sessionId:'test-walk',
    sequence:11,
    confirmedMeters:200,
    recovering:true,
    failed:true,
    sending:false,
    stopping:false
  };
}

function state(sequence=12) {
  return {
    sessionId:'test-walk',
    status:'active',
    lastSequence:sequence,
    confirmedMeters:250,
    currentEnergy:1,
    maxEnergy:2,
    canResume:true,
    resetBaseline:true
  };
}

test('Sequence conflict synchronizes confirmed data',
async()=>{
  const walk=makeWalk();

  await recoverWalk(
    walk,async()=>state(),10000
  );

  assert.equal(walk.sequence,12);
  assert.equal(walk.confirmedMeters,250);
  assert.equal(walk.resetBaseline,true);
});

test('Repeated recovery does not increase distance',
async()=>{
  const walk=makeWalk();

  for(let i=0;i<3;i++){
    walk.recovering=true;

    await recoverWalk(
      walk,async()=>state(),
      10000+i*6000
    );

    assert.equal(
      walk.confirmedMeters,250
    );
  }
});

test('Repeated conflict has a safety limit',
async()=>{
  const walk=makeWalk();

  for(let i=0;i<3;i++){
    walk.recovering=true;

    await recoverWalk(
      walk,async()=>state(),
      10000+i*6000
    );
  }

  walk.recovering=true;

  await assert.rejects(
    recoverWalk(
      walk,async()=>state(),28000
    ),
    /RECOVERY_REPEAT_LIMIT/
  );

  assert.equal(walk.failed,true);
  assert.equal(walk.recovering,false);
});

test('Progress resets repeat counter',async()=>{
  const walk=makeWalk();

  await recoverWalk(
    walk,async()=>state(),10000
  );

  walk.recovering=true;

  await recoverWalk(
    walk,async()=>state(),16000
  );

  assert.equal(walk.recoveryRepeatCount,1);

  walk.recovering=true;

  await recoverWalk(
    walk,async()=>state(13),22000
  );

  assert.equal(walk.recoveryRepeatCount,0);
  assert.equal(walk.sequence,13);
});
