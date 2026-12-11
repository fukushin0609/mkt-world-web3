import test from 'node:test';
import assert from 'node:assert/strict';

import {
  saveWalkCheckpoint,
  readWalkCheckpoint,
  restoreWalkCheckpoint
} from '../src/game-walk-checkpoint.js';

function setup(){
  const data=new Map();

  const storage={
    getItem:k=>data.get(k)??null,
    setItem:(k,v)=>data.set(k,v),
    removeItem:k=>data.delete(k)
  };

  const auth={
    wallet:'wallet-a',
    token:'a'.repeat(64),
    url:'https://example.com'
  };

  saveWalkCheckpoint(
    auth.wallet,'walk-a',storage
  );

  return {storage,auth};
}

test('Confirmed missing session is recognized',async()=>{
  const {storage,auth}=setup();

  const result=await restoreWalkCheckpoint(
    auth,
    async()=>{
      throw Object.assign(
        new Error('Missing session'),
        {
          status:404,
          code:'WALK_SESSION_NOT_FOUND'
        }
      );
    },
    storage
  );

  assert.equal(result.status,'missing');
  assert.equal(result.sessionId,'walk-a');

  assert.ok(
    readWalkCheckpoint(auth.wallet,storage)
  );
});

for(const status of [401,403,429,500,503]){
  test(`HTTP ${status} preserves checkpoint`,async()=>{
    const {storage,auth}=setup();

    await assert.rejects(
      restoreWalkCheckpoint(
        auth,
        async()=>{
          throw Object.assign(
            new Error('Request failed'),
            {status}
          );
        },
        storage
      )
    );

    assert.ok(
      readWalkCheckpoint(auth.wallet,storage)
    );
  });
}

test('Unrelated 404 preserves checkpoint',async()=>{
  const {storage,auth}=setup();

  await assert.rejects(
    restoreWalkCheckpoint(
      auth,
      async()=>{
        throw Object.assign(
          new Error('Not found'),
          {status:404}
        );
      },
      storage
    )
  );

  assert.ok(
    readWalkCheckpoint(auth.wallet,storage)
  );
});

test('Network failure preserves checkpoint',async()=>{
  const {storage,auth}=setup();

  await assert.rejects(
    restoreWalkCheckpoint(
      auth,
      async()=>{
        throw new TypeError('Failed to fetch');
      },
      storage
    )
  );

  assert.ok(
    readWalkCheckpoint(auth.wallet,storage)
  );
});
