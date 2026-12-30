import test from 'node:test';
import assert from 'node:assert/strict';

import { gameApi }
from '../src/game-api.js';

import { recoverWalk }
from '../src/game-walk-recovery.js';

import {
  saveWalkCheckpoint,
  restoreWalkCheckpoint
} from '../src/game-walk-checkpoint.js';

const url=
  'https://mkt-world-spending-server.onrender.com';

const token='a'.repeat(64);

const state={
  sessionId:'test-walk',
  status:'active',
  lastSequence:12,
  confirmedMeters:250,
  validSeconds:120,
  consumedEnergy:0.4,
  currentEnergy:1,
  maxEnergy:2,
  canResume:true,
  resetBaseline:true
};

function mockFetch(t,status=200) {
  let calls=0;

  t.mock.method(
    globalThis,'fetch',
    async(address,options)=>{
      calls++;

      assert.equal(
        address,url+'/walk/recovery'
      );

      assert.equal(options.method,'POST');

      assert.equal(
        options.headers.Authorization,
        'Bearer '+token
      );

      assert.deepEqual(
        JSON.parse(options.body),
        {sessionId:'test-walk'}
      );

      return new Response(
        JSON.stringify(state),
        {
          status,
          headers:{
            'Content-Type':'application/json'
          }
        }
      );
    }
  );

  return ()=>calls;
}

test('Real API function permits recovery',
async t=>{
  const calls=mockFetch(t);

  const result=await gameApi(
    url,'/walk/recovery',
    {sessionId:'test-walk'},token
  );

  assert.equal(result.confirmedMeters,250);
  assert.equal(calls(),1);
});

test('Default recovery transport works',
async t=>{
  const calls=mockFetch(t);

  const walk={
    auth:{url,token},
    sessionId:'test-walk',
    sequence:11,
    confirmedMeters:200,
    recovering:true,
    failed:true,
    sending:false,
    stopping:false
  };

  await recoverWalk(walk);

  assert.equal(walk.sequence,12);
  assert.equal(walk.confirmedMeters,250);
  assert.equal(walk.failed,false);
  assert.equal(calls(),1);
});

test('Default checkpoint transport works',
async t=>{
  const calls=mockFetch(t);
  const map=new Map();

  const storage={
    getItem:k=>map.get(k)??null,
    setItem:(k,v)=>map.set(k,v),
    removeItem:k=>map.delete(k)
  };

  saveWalkCheckpoint(
    'wallet-a','test-walk',storage
  );

  const result=await restoreWalkCheckpoint(
    {url,token,wallet:'wallet-a'},
    undefined,
    storage
  );

  assert.equal(result.confirmedMeters,250);
  assert.equal(calls(),1);
});

test('Unknown endpoint remains blocked',
async t=>{
  const calls=mockFetch(t);

  await assert.rejects(
    gameApi(url,'/unknown',{},token),
    /Invalid API endpoint/
  );

  assert.equal(calls(),0);
});

test('Untrusted server remains blocked',
async t=>{
  const calls=mockFetch(t);

  await assert.rejects(
    gameApi(
      'https://example.invalid',
      '/walk/recovery',
      {sessionId:'test-walk'},
      token
    ),
    /Invalid game server URL/
  );

  assert.equal(calls(),0);
});

test('HTTP unauthorized remains rejected',
async t=>{
  mockFetch(t,401);

  await assert.rejects(
    gameApi(
      url,'/walk/recovery',
      {sessionId:'test-walk'},token
    ),
    error=>error.status===401
  );
});

test('HTTP temporary failure is preserved',
async t=>{
  mockFetch(t,503);

  await assert.rejects(
    gameApi(
      url,'/walk/recovery',
      {sessionId:'test-walk'},token
    ),
    error=>error.status===503
  );
});
