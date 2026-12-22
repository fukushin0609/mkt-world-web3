import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateSpendingStatus
} from '../src/spending-status.mjs';

const base={
  network:'devnet',
  historicalSnapshot:false,
  balanceSource:'live-ledger',
  balances:{SOL:'0',MKT:'0',MKW:'0'},
  pending:null
};

test('accept only consistent transfer status',()=>{
  assert.equal(validateSpendingStatus({
    ...base,
    readOnly:false,
    transfersEnabled:true
  }).transfersEnabled,true);

  assert.equal(validateSpendingStatus({
    ...base,
    readOnly:true,
    transfersEnabled:false
  }).transfersEnabled,false);

  assert.throws(()=>validateSpendingStatus({
    ...base,
    readOnly:true,
    transfersEnabled:true
  }));

  assert.throws(()=>validateSpendingStatus({
    ...base,
    historicalSnapshot:true,
    readOnly:false,
    transfersEnabled:true
  }));
});
