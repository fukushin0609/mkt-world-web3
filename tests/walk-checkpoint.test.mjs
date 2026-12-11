import test from 'node:test';
import assert from 'node:assert/strict';

import {
  saveWalkCheckpoint,
  readWalkCheckpoint,
  clearWalkCheckpoint,
  restoreWalkCheckpoint,
  restoredWalkSummary
} from '../src/game-walk-checkpoint.js';

function memoryStorage() {
  const data = new Map();

  return {
    setItem:(k,v)=>data.set(k,v),
    getItem:k=>data.get(k) ?? null,
    removeItem:k=>data.delete(k)
  };
}

const auth = {
  wallet:'wallet-a',
  url:'https://example.invalid',
  token:'test-token'
};

const state = {
  sessionId:'walk-a',
  status:'finished',
  confirmedMeters:1250,
  validSeconds:900,
  consumedEnergy:0.5
};

test('Save and restore session identifier',()=>{
  const s=memoryStorage();

  saveWalkCheckpoint('wallet-a','walk-a',s);

  assert.equal(
    readWalkCheckpoint('wallet-a',s).sessionId,
    'walk-a'
  );
});

test('Isolate different wallets',()=>{
  const s=memoryStorage();

  saveWalkCheckpoint('wallet-a','walk-a',s);

  assert.equal(
    readWalkCheckpoint('wallet-b',s),
    null
  );
});

test('Reject invalid session identifier',()=>{
  assert.throws(()=>{
    saveWalkCheckpoint(
      'wallet-a','',memoryStorage()
    );
  });
});

test('Wrong session cannot delete checkpoint',()=>{
  const s=memoryStorage();

  saveWalkCheckpoint('wallet-a','walk-a',s);

  assert.equal(
    clearWalkCheckpoint('wallet-a','walk-b',s),
    false
  );

  assert.ok(readWalkCheckpoint('wallet-a',s));
});

test('Clear completed checkpoint',()=>{
  const s=memoryStorage();

  saveWalkCheckpoint('wallet-a','walk-a',s);

  assert.equal(
    clearWalkCheckpoint('wallet-a','walk-a',s),
    true
  );

  assert.equal(
    readWalkCheckpoint('wallet-a',s),
    null
  );
});

test('No authentication token stored',()=>{
  const s=memoryStorage();

  saveWalkCheckpoint('wallet-a','walk-a',s);

  const data=readWalkCheckpoint('wallet-a',s);

  assert.deepEqual(
    Object.keys(data).sort(),
    ['savedAt','sessionId','wallet']
  );
});

test('Restore confirmed server data',async()=>{
  const s=memoryStorage();

  saveWalkCheckpoint('wallet-a','walk-a',s);

  const result=await restoreWalkCheckpoint(
    auth,
    async(url,path,body,token)=>{
      assert.equal(path,'/walk/recovery');
      assert.equal(body.sessionId,'walk-a');
      assert.equal(token,auth.token);
      return state;
    },
    s
  );

  assert.equal(result.confirmedMeters,1250);
});

test('Keep checkpoint during network failure',
async()=>{
  const s=memoryStorage();

  saveWalkCheckpoint('wallet-a','walk-a',s);

  await assert.rejects(
    restoreWalkCheckpoint(
      auth,
      async()=>{throw new Error('Offline');},
      s
    )
  );

  assert.ok(readWalkCheckpoint('wallet-a',s));
});

test('Reject mismatched server session',async()=>{
  const s=memoryStorage();

  saveWalkCheckpoint('wallet-a','walk-a',s);

  await assert.rejects(
    restoreWalkCheckpoint(
      auth,
      async()=>({
        ...state,sessionId:'walk-b'
      }),
      s
    ),
    /INVALID_RESTORED_STATE/
  );
});

test('Never fabricate missing reward or steps',()=>{
  const summary=restoredWalkSummary(
    'wallet-a',state
  );

  assert.equal(summary.km,1.25);
  assert.equal(summary.reward,null);
  assert.equal(summary.steps,null);
  assert.deepEqual(summary.route,[]);
});

test('Active session cannot become completed result',()=>{
  assert.throws(()=>{
    restoredWalkSummary('wallet-a',{
      ...state,status:'active'
    });
  });
});

test('Reject corrupt local storage',()=>{
  const s=memoryStorage();

  s.setItem(
    'mkt-walk-checkpoint-v1:wallet-a',
    'INVALID'
  );

  assert.throws(()=>{
    readWalkCheckpoint('wallet-a',s);
  });
});
