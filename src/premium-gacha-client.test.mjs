import test from 'node:test';
import assert from 'node:assert/strict';

import {
  createPremiumClient
} from './premium-gacha-client.mjs';

const auth={
  url:'https://example.invalid',
  token:'a'.repeat(64),
  expires:Date.now()+60000
};

test('認証付きガチャ通信',async()=>{
  const c=createPremiumClient({
    getAuth:()=>auth,
    api:async(url,path,body,token)=>{
      assert.equal(token,auth.token);
      assert.equal(path,'/gacha/draw');
      assert.deepEqual(body,{kind:'shoe'});

      return {
        ok:true,
        data:{
          reward:{rarity:'RARE'}
        }
      };
    }
  });

  const result=await c.draw('shoe');
  assert.equal(result.reward.rarity,'RARE');
});

test('未認証通信拒否',async()=>{
  const c=createPremiumClient({
    getAuth:()=>null,
    api:()=>assert.fail('API must not run')
  });

  await assert.rejects(c.status());
});

test('期限切れ認証拒否',async()=>{
  const c=createPremiumClient({
    getAuth:()=>({
      ...auth,
      expires:0
    }),
    api:()=>assert.fail('API must not run')
  });

  await assert.rejects(c.status());
});

test('通信中のログアウト保護',async()=>{
  let current=auth;

  const c=createPremiumClient({
    getAuth:()=>current,
    api:async()=>{
      current=null;

      return {
        ok:true,
        data:[]
      };
    }
  });

  await assert.rejects(c.inventory());
});

test('不正アイテム種別拒否',()=>{
  const c=createPremiumClient({
    getAuth:()=>auth,
    api:()=>assert.fail('API must not run')
  });

  assert.throws(()=>c.draw('invalid'));
});
