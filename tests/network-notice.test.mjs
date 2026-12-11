import test from 'node:test';
import assert from 'node:assert/strict';

import {getNetworkNotice}
from '../src/game-network-notice.js';

test('Offline notice is available',()=>{
  const n=getNetworkNotice(null,'offline');

  assert.equal(n.type,'offline');
  assert.ok(n.text.includes('切断'));
});

test('Repeated offline notice is suppressed',()=>{
  assert.equal(
    getNetworkNotice('offline','offline'),
    null
  );
});

test('Reconnection notice is available',()=>{
  assert.equal(
    getNetworkNotice(
      'offline','reconnecting'
    ).type,
    'reconnecting'
  );
});

test('Confirmed synchronization notice',()=>{
  assert.equal(
    getNetworkNotice(
      'reconnecting','synced'
    ).type,
    'synced'
  );
});

test('Repeated synchronization is suppressed',()=>{
  assert.equal(
    getNetworkNotice('synced','synced'),
    null
  );
});

test('Terminal session notice',()=>{
  assert.equal(
    getNetworkNotice(
      'reconnecting','stopped'
    ).type,
    'stopped'
  );
});

test('Unknown notice is ignored',()=>{
  assert.equal(
    getNetworkNotice(null,'unknown'),
    null
  );
});

test('No state change produces no notice',()=>{
  assert.equal(
    getNetworkNotice(null,null),
    null
  );
});
