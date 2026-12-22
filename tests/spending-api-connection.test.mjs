import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gameApi} from '../src/game-api.js';

test('Spending endpoints reach correct API',async t=>{
  const base='https://mkt-world-spending-server.onrender.com';
  const token='a'.repeat(64);
  const paths=[
    '/spending/prepare',
    '/spending/submit',
    '/spending/reconcile',
    '/spending/operation'
  ];

  let calls=0;

  t.mock.method(globalThis,'fetch',async(url,opts)=>{
    assert.equal(url,base+paths[calls]);
    assert.equal(opts.method,'POST');
    assert.equal(
      opts.headers.Authorization,
      'Bearer '+token
    );
    calls++;
    return new Response('{}',{status:200});
  });

  for(const path of paths)
    await gameApi(base,path,{},token);

  assert.equal(calls,4);

  await assert.rejects(
    gameApi(base,'/unknown',{},token),
    /Invalid API endpoint/
  );

  assert.equal(calls,4);
});

test('Spending uses authenticated session reference',()=>{
  const s=readFileSync('src/App.jsx','utf8');
  const part=s.split('// MKT_SPENDING_UI_V3')[1]
    .split('const spendingText')[0];

  assert.match(
    part,
    /const auth=gameSessionRef\.current;/
  );

  assert.doesNotMatch(
    part,
    /const auth=gameSession;/
  );

  assert.match(
    part,
    /gameSessionRef\.current!==auth/
  );
});
