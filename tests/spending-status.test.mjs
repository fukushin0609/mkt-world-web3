import test from 'node:test';
import assert from 'node:assert/strict';

import {
  validateSpendingStatus,
  spendingStatusLabel
} from '../src/spending-status.mjs';

const historical={
  network:'devnet',
  readOnly:true,
  historicalSnapshot:true,
  transfersEnabled:false,
  balances:{
    SOL:'0',MKT:'0',MKW:'0'
  }
};

const live={
  ...historical,
  historicalSnapshot:false,
  balanceSource:'live-ledger',
  balances:{
    SOL:'1000000000',
    MKT:'2000000000',
    MKW:'1234567'
  }
};

test('Historical snapshot',()=>{
  const r=validateSpendingStatus(historical);
  assert.equal(r.historicalSnapshot,true);
  assert.match(spendingStatusLabel(r),/過去/);
});

test('Live ledger status',()=>{
  const r=validateSpendingStatus(live);
  assert.equal(r.historicalSnapshot,false);
  assert.deepEqual(r.balances,live.balances);
  assert.match(spendingStatusLabel(r),/台帳残高/);
});

test('Pending transaction warning',()=>{
  const r=validateSpendingStatus({
    ...live,
    pending:{
      state:'pending',
      kind:'withdraw',
      asset:'MKW',
      raw:'100'
    }
  });
  assert.match(spendingStatusLabel(r),/再送せず/);
});

test('Invalid responses rejected',()=>{
  for(const patch of [
    {network:'mainnet'},
    {readOnly:false},
    {transfersEnabled:true},
    {balanceSource:'unknown'},
    {balances:{SOL:'-1',MKT:'0',MKW:'0'}},
    {balances:{SOL:'NaN',MKT:'0',MKW:'0'}},
    {balances:{SOL:0,MKT:'0',MKW:'0'}},
    {pending:{state:'unknown'}}
  ]){
    assert.throws(()=>{
      validateSpendingStatus({...live,...patch});
    });
  }
});

test('Unconfirmed balance message',()=>{
  assert.match(spendingStatusLabel(null),/未確認/);
});
