import test from 'node:test';
import assert from 'node:assert/strict';
import {
 defaultAmount,validateAmount,transferError
} from '../src/spending-input.mjs';

test('通貨別初期数量',()=>{
 assert.equal(defaultAmount('SOL'),'0.001');
 assert.equal(defaultAmount('MKT'),'1');
 assert.equal(defaultAmount('MKW'),'1');
});

test('正常な数量',()=>{
 assert.equal(validateAmount('SOL','0.001','1000000'),'');
 assert.equal(validateAmount('MKT','1','1000000000'),'');
 assert.equal(validateAmount('MKW','1','1000000'),'');
});

test('残高超過を拒否',()=>{
 assert.ok(validateAmount('SOL','0.002','1000000'));
 assert.ok(validateAmount('MKT','2','1000000000'));
 assert.ok(validateAmount('MKW','2','1000000'));
});

test('不正数量を拒否',()=>{
 for(const value of ['','0','-1','abc','1e-3']){
  assert.ok(validateAmount('SOL',value,'1000000'));
 }
 assert.ok(validateAmount('MKW','0.0000001','1000000'));
 assert.ok(validateAmount('SOL','1','9999999999'));
 assert.ok(validateAmount('MKT','1001','9999999999999'));
 assert.ok(validateAmount('SOL','0.001',null));
});

test('日本語エラー',()=>{
 assert.match(transferError('HTTP_400'),/数量/);
 assert.match(transferError('HTTP_409'),/未確定/);
});
