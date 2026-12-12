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

export default function PremiumGacha({onClose}){
  const [tab,setTab]=useState('shoe');
  const [index,setIndex]=useState(0);
  const [busy,setBusy]=useState(false);
  const [result,setResult]=useState(null);
  const [error,setError]=useState('');
  const timer=useRef(null);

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
        <small>✦ PREVIEW RESULT ✦</small>
        <strong>{result.name}</strong>
        <span>
          {tab==='shoe'?'シューズ':'パーツ'}抽選演出
        </span>
      </div>}

      {error&&<p role="alert">{error}</p>}

      <button className="mktpg-draw"
        disabled={busy} onClick={draw}>
        {busy?'抽選演出中…':'✦ 無料で演出を試す ✦'}
      </button>

      <p className="mktpg-notice">
        開発プレビュー・資産消費なし・報酬付与なし
      </p>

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
