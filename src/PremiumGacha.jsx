import {gameApi} from './game-api.js';
import {createPremiumClient} from './premium-gacha-client.mjs';
import React,{useState,useRef,useEffect} from 'react';
import {RATES,previewDraw} from './premium-gacha.mjs';
import './premium-gacha.css';

const shoes=[
  {name:'Pink Dream',color:'#ef9db8',accent:'#fff0f5'},
  {name:'Crystal Bloom',color:'#a5bfea',accent:'#edfaff'},
  {name:'Golden Dream',color:'#d9b77a',accent:'#fff4d3'}
];

const parts=[
  {name:'Crystal Wing',symbol:'✧',color:'#9be5ff'},
  {name:'Rose Charm',symbol:'♡',color:'#ffa6cf'},
  {name:'Golden Crown',symbol:'♛',color:'#ffdc83'}
];

function Shoe({item}){
  return <svg viewBox="0 0 320 180"
    className="mktpg-shoe" aria-label={item.name}>
    <ellipse cx="160" cy="151" rx="116" ry="13"
      fill="#000" opacity=".22"/>
    <path d="M36 110 Q46 90 72 86 L99 50
      Q109 40 129 52 L170 89
      Q202 97 251 106 Q280 115 281 133
      L39 135 Q26 129 36 110Z"
      fill={item.color} stroke="#a77883" strokeWidth="3"/>
    <path d="M91 69 L116 46 L143 66
      L130 88Z" fill={item.accent}/>
    <path d="M145 90 Q185 120 224 104
      L246 111 Q210 137 166 118Z"
      fill={item.accent}/>
    <path d="M37 128 Q110 137 281 126
      L281 141 Q184 160 38 143Z"
      fill="#fff9f5" stroke="#d7b9ae" strokeWidth="2"/>
    {[0,1,2,3].map(i=>
      <path key={i}
        d={`M${116+i*12} ${73+i*9}
        l24 -9`}
        stroke="#fff" strokeWidth="6"
        strokeLinecap="round"/>)}
    <path d="M48 105 Q65 94 80 96"
      fill="none" stroke="#fff" strokeWidth="5"
      strokeLinecap="round"/>
  </svg>;
}

export default function PremiumGacha({
      onClose,
      connection,
      liveEnabled=false
    }){
  const [tab,setTab]=useState('shoe');
  const [index,setIndex]=useState(0);
  const [busy,setBusy]=useState(false);
  const [result,setResult]=useState(null);
  const [error,setError]=useState('');
  const timer=useRef(null);
  const mounted=useRef(true);
  const activeConnection=useRef(connection);
  activeConnection.current=connection;

  const [available,setAvailable]=useState(null);
  const [inventory,setInventory]=useState([]);
  const [showInventory,setShowInventory]=useState(false);

  const liveBusy=useRef(false);
  const revision=useRef(0);

  function client(){
    const current=activeConnection.current;

    return createPremiumClient({
      api:gameApi,
      getAuth:()=>(
        activeConnection.current===current
          ? current?.getAuth()
          : null
      )
    });
  }

  async function refresh(){
    const current=revision.current;

    try{
      const c=client();

      const [status,items]=await Promise.all([
        c.status(),
        c.inventory()
      ]);

      if(!mounted.current||
         revision.current!==current)return;

      setAvailable(status.freeAvailable===true);
      setInventory(Array.isArray(items)?items:[]);
      setError('');
    }catch(e){
      if(!mounted.current||
         revision.current!==current)return;

      setAvailable(null);
      setInventory([]);
      setError(e.status===401
        ? 'ゲームに再ログインしてください'
        : 'ガチャサーバーに接続できません');
    }
  }

  useEffect(()=>{
    mounted.current=true;

    return ()=>{
      mounted.current=false;
      revision.current++;
    };
  },[]);

  useEffect(()=>{
    revision.current++;
    setAvailable(null);
    setInventory([]);
    setResult(null);
    setError('');

    if(liveEnabled&&connection){
      void refresh();
    }
  },[liveEnabled,connection]);

  async function drawLive(){
    if(liveBusy.current||
       available!==true||
       !connection)return;

    liveBusy.current=true;
    const current=revision.current;

    setBusy(true);
    setResult(null);
    setError('');

    try{
      const data=await client().draw(tab);

      if(!mounted.current||
         revision.current!==current)return;

      const reward=data.reward;

      const rarity=RATES.find(
        r=>r.name===reward?.rarity
      );

      if(!rarity){
        throw Error('INVALID_REWARD');
      }

      await new Promise(resolve=>
        setTimeout(resolve,1000)
      );

      if(!mounted.current||
         revision.current!==current)return;

      setResult(rarity);
      setAvailable(false);

      await refresh();

    }catch(e){
      if(!mounted.current||
         revision.current!==current)return;

      setError(e.status===409
        ? '本日の無料ガチャは使用済みです'
        : '抽選結果を確認できません。再読み込みしてください');

      setAvailable(null);

    }finally{
      liveBusy.current=false;

      if(mounted.current){
        setBusy(false);
      }
    }
  }

  useEffect(()=>()=>clearTimeout(timer.current),[]);

  const items=tab==='shoe'?shoes:parts;
  const item=items[index];

  function changeTab(next){
    if(busy)return;
    setTab(next);
    setIndex(0);
    setResult(null);
    setError('');
  }

  function draw(){
    if(liveEnabled){
      void drawLive();
      return;
    }
    if(timer.current!==null||busy)return;
    setBusy(true);
    setError('');
    setResult(null);
    timer.current=setTimeout(()=>{
      try{
        setResult(previewDraw());
      }catch{
        setError('抽選演出に失敗しました');
      }finally{
        timer.current=null;
        setBusy(false);
      }
    },1400);
  }

  return <section className="mktpg-overlay"
    role="dialog" aria-modal="true"
    aria-label="プレミアムガチャ">

    <div className="mktpg-panel">

      <header className="mktpg-header">
        <span>MKT WORLD</span>
        <button onClick={onClose}
          aria-label="閉じる">×</button>
      </header>

      <div className="mktpg-heading">
        <small>✦ EXCLUSIVE COLLECTION ✦</small>
        <h1>PREMIUM GACHA</h1>
        <p>特別な輝きとの出会い</p>
      </div>

      <nav className="mktpg-tabs">
        <button disabled={busy}
          aria-pressed={tab==='shoe'}
          onClick={()=>changeTab('shoe')}>
          シューズガチャ
        </button>
        <button disabled={busy}
          aria-pressed={tab==='part'}
          onClick={()=>changeTab('part')}>
          パーツガチャ
        </button>
      </nav>

      <div className="mktpg-feature">
        <button disabled={busy}
          aria-label="前の商品"
          onClick={()=>setIndex((index+2)%3)}>
          ‹
        </button>

        <div className="mktpg-product">
          <small>FEATURED COLLECTION</small>
          {tab==='shoe'
            ? <Shoe item={item}/>
            : <div className="mktpg-part"
                style={{color:item.color}}>
                {item.symbol}
              </div>}
          <strong>{item.name}</strong>
          <div className="mktpg-dots">
            {[0,1,2].map(i=>
              <span key={i}
                className={index===i?'active':''}/>
            )}
          </div>
        </div>

        <button disabled={busy}
          aria-label="次の商品"
          onClick={()=>setIndex((index+1)%3)}>
          ›
        </button>
      </div>

      <div className={'mktpg-machine '+(busy?'rolling':'')}>
        <div className="mktpg-machine-top">✦</div>
        <div className="mktpg-glass">
          {['◆','✦','●','✧','◆','●','✦'].map((s,i)=>
            <span key={i} style={{'--i':i}}>{s}</span>
          )}
        </div>
        <div className="mktpg-machine-base">
          <span>MKT PREMIUM</span>
          <i/>
        </div>
      </div>

      {result&&<div className="mktpg-result"
        role="status"
        style={{'--rarity':result.color}}>
        <small>{liveEnabled?'✦ GACHA RESULT ✦':'✦ PREVIEW RESULT ✦'}</small>
        <strong>{result.name}</strong>
        <span>
          {tab==='shoe'?'シューズ':'パーツ'}抽選演出
        </span>
      </div>}

      {error&&<p role="alert">{error}</p>}

      <button className="mktpg-draw"
        disabled={busy||(
          liveEnabled&&available!==true
        )} onClick={draw}>
        {busy?'抽選演出中…':
        !liveEnabled?'✦ 無料で演出を試す ✦':
        !connection?'ログインが必要です':
        available===null?'接続状態を確認してください':
        available?'✦ 無料ガチャを引く ✦':
        '本日の無料ガチャ使用済み'}
      </button>

      <p className="mktpg-notice">
        {liveEnabled
        ? 'Devnetテスト報酬・毎日0時リセット・無料枠共通'
        : '開発プレビュー・資産消費なし・報酬付与なし'}
      </p>


      {liveEnabled&&<div className="mktpg-rates">

        <button
          disabled={busy||!connection}
          onClick={()=>void refresh()}>
          状態を再読み込み
        </button>

        <button
          onClick={()=>setShowInventory(v=>!v)}>
          獲得アイテム一覧
        </button>

        {showInventory&&<section>
          <h3>MY COLLECTION</h3>

          {inventory.length===0&&
            <p>表示できるアイテムはありません</p>}

          {inventory.map(item=>
            <div key={item.id}>
              <span>
                {item.kind==='shoe'?'👟 シューズ':'💎 パーツ'}
              </span>

              <strong style={{
                color:RATES.find(
                  r=>r.name===item.rarity
                )?.color
              }}>
                {item.rarity}
              </strong>
            </div>
          )}

          <small>
            最新50件・テスト報酬
          </small>
        </section>}
      </div>}

<details className="mktpg-rates">
        <summary>テスト用排出確率</summary>
        {RATES.map(r=>
          <div key={r.name}>
            <span style={{color:r.color}}>{r.name}</span>
            <span>{(r.weight/100).toFixed(1)}%</span>
          </div>
        )}
      </details>
    </div>
  </section>;
}
