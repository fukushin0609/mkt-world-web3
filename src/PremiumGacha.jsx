import {RoyalStage} from './RoyalLayout.jsx';
import MktApprovedShowcase from './MktApprovedShowcase.jsx';
import GachaItemStats from './GachaItemStats.jsx';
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

function PartArt({index}){const id=React.useId().replace(/:/g,'');return <svg viewBox="0 0 240 170" role="img" aria-label="装備パーツの見本"><defs><linearGradient id={id+'gold'} x2=".9" y2="1"><stop stopColor="#fff5bb"/><stop offset=".35" stopColor="#c77e18"/><stop offset=".55" stopColor="#fff0a1"/><stop offset="1" stopColor="#995011"/></linearGradient><linearGradient id={id+'gem'} x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".3" stopColor={['#70d9ff','#ff8cc6','#ffe16c'][index]}/><stop offset="1" stopColor={['#175dc1','#a90052','#b56a10'][index]}/></linearGradient></defs><g stroke={'url(#'+id+'gold)'} strokeWidth="3" strokeLinejoin="round">{index===0?<>{[0,1].map(side=><g key={side} transform={side?'translate(240 0) scale(-1 1)':''}>{[0,1,2,3,4].map(i=><path key={i} d={`M113 101 Q${54-i*4} ${93-i*6} ${17+i*10} ${24+i*19} Q${56+i*3} ${41+i*14} 118 80Z`} fill={'url(#'+id+'gem)'}/>)}</g>)}</>:index===1?<path d="M120 57 C65 5 22 58 64 100 L120 148 176 100 C218 58 175 5 120 57Z" fill={'url(#'+id+'gem)'}/>:<path d="M45 45 L86 80 120 22 154 80 195 45 180 132 60 132Z" fill={'url(#'+id+'gold)'}/>}<path d="M120 55 L145 75 135 110 120 125 105 110 95 75Z" fill={'url(#'+id+'gem)'}/><path d="M95 75 L120 85 145 75 M120 85 V125" fill="none" stroke="#fff2cb"/></g></svg>}

export default function PremiumGacha({
      onClose,
      connection,
      liveEnabled=false
    }){
  const [tab,setTab]=useState('part');
  const [index,setIndex]=useState(0);
  const [busy,setBusy]=useState(false);
  const [result,setResult]=useState(null);
  const [batch,setBatch]=useState([]);
  const [opening,setOpening]=useState(false);
  const [step,setStep]=useState(0);
  const [revealed,setRevealed]=useState(false);
  const [history,setHistory]=useState([]);
  const [showHistory,setShowHistory]=useState(false);
  const [sound,setSound]=useState(false);
  const soundContext=useRef(null);
  const animationTimer=useRef(null);
  const openingLock=useRef(false);
  function chime(r){
    if(!sound||!soundContext.current)return;
    try{
      const c=soundContext.current;
      const notes=r?.name==='LEGENDARY'?[523,659,784,1047]:r?.name==='SUPER RARE'?[523,659,880]:[523,784];
      notes.forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();const t=c.currentTime+i*.11;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.001,t+.23);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.25);});
    }catch{}
  }
  function unlockSound(){if(!sound)return;try{const C=window.AudioContext||window.webkitAudioContext;if(C){soundContext.current??=new C();void soundContext.current.resume().catch(()=>{});}}catch{}}
  function finishReveal(r){clearTimeout(animationTimer.current);setRevealed(true);chime(r);}
  function playReveal(r){clearTimeout(animationTimer.current);setRevealed(false);animationTimer.current=setTimeout(()=>finishReveal(r),window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:r.name==='LEGENDARY'?3400:r.name==='SUPER RARE'?3000:2400);}
  function beginReveal(items){setBatch(items);setStep(0);setOpening(true);openingLock.current=true;setHistory(h=>[...items,...h].slice(0,50));playReveal(items[0]);}
  function closeReveal(){clearTimeout(animationTimer.current);setOpening(false);setBatch([]);setRevealed(false);openingLock.current=false;}
  useEffect(()=>()=>{clearTimeout(animationTimer.current);void soundContext.current?.close().catch(()=>{});},[]);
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
    closeReveal();
    setHistory([]);
    setShowHistory(false);
    setError('');

    if(liveEnabled&&connection){
      void refresh();
    }
  },[liveEnabled,connection]);

  async function drawLive(){
    if(openingLock.current||liveBusy.current||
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

      setResult({...rarity,item:reward});
      beginReveal([{...rarity,item:reward,kind:tab}]);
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

  function draw(count=1){
    if(openingLock.current||busy||liveBusy.current)return;
    unlockSound();
    if(liveEnabled){if(count===1)void drawLive();return;}
    if(count!==1&&count!==10)return;
    setError('');
    try{beginReveal(Array.from({length:count},()=>({...previewDraw(),kind:tab})));}
    catch{setError('抽選に失敗しました');}
  }

  const visualColors={COMMON:'#b4becb',UNCOMMON:'#65db9b',RARE:'#68caff','SUPER RARE':'#d4a0ff',LEGENDARY:'#ffe08a'};
  const shown=batch[step];
  const revealArt=(r)=>r.kind==='shoe'?<Shoe item={{name:r.item?.name||'シューズの演出イメージ',color:visualColors[r.name],accent:'#fff7fa'}}/>:<div className="mktpg-part" style={{color:visualColors[r.name]}}>✧</div>;
  if(opening&&shown)return <section className="mktpg-overlay mktpg-opening" role="dialog" aria-modal="true" aria-label="ガチャ開封" style={{'--rarity':shown.color}}>
    <div className="mktpg-panel mktpg-reveal-panel">
      <header className="mktpg-header"><span>パーツガチャ</span><span>{step+1} / {batch.length}</span></header>
      <h1>{revealed?'✦ 開封完了 ✦':'特別な贈り物'}</h1>
      <p>{liveEnabled?'Devnetテスト報酬':'無料プレビュー・報酬付与なし'}</p>
      <div key={step} className={'mktpg-unbox '+(revealed?'revealed':'opening')+' rarity-'+shown.name.toLowerCase().replaceAll(' ','-')}>
        <div className="mktpg-halo"/>
        <div className="mktpg-particles" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} style={{'--a':`${i*15}deg`,'--d':`${i%4*90}ms`}}>{shown.name==='LEGENDARY'?'✦':shown.name==='UNCOMMON'?'❧':shown.name==='RARE'?'◇':shown.name==='SUPER RARE'?'❀':'✧'}</i>)}</div>
        <div className="mktpg-reveal-art">{revealArt(shown)}</div>
        <div className="mktpg-gift-body"><span>♡ MKT ♡</span></div>
        <div className="mktpg-gift-lid"/>
        <div className="mktpg-ribbon"/><div className="mktpg-bow"><i/><i/><b/></div>
      </div>
      {revealed?<div role="status" className="mktpg-revealed-label"><strong>{shown.name}</strong><p>{shown.item?.name|| (shown.kind==='shoe'?'シューズ':'パーツ')}{!liveEnabled?'（演出見本）':''}</p>{shown.item&&<GachaItemStats item={shown.item}/>}<button className="mktpg-draw" onClick={()=>{if(step+1<batch.length){setStep(step+1);playReveal(batch[step+1]);}else closeReveal();}}>{step+1<batch.length?'次のケースを開ける':'ガチャへ戻る'}</button></div>:<button className="mktpg-draw" onClick={()=>finishReveal(shown)}>演出をスキップ</button>}
      {batch.length>1&&<details className="mktpg-rates"><summary>10連結果を一括表示</summary><div className="mktpg-batch">{batch.map((r,i)=><article key={i} style={{'--rarity':r.color}}>{revealArt(r)}<b>{r.name}</b></article>)}</div><button className="mktpg-draw" onClick={closeReveal}>ガチャへ戻る</button></details>}
    </div></section>;

  return <section className="mktpg-overlay"
    role="dialog" aria-modal="true"
    aria-label="プレミアムガチャ">

    <div className="mktpg-panel">

      <header className="mktpg-header">
        <span>パーツガチャ</span>
        <button onClick={onClose}
          aria-label="閉じる">×</button>
      </header>


      <h1 className="royal-parts-title">装備パーツガチャ</h1>
      <p className="royal-parts-sub">シューズに装着するアイテム・全5レア度</p>
      <div className="royal-parts-showcase"><RoyalStage rarity="LEGENDARY"><PartArt index={index}/></RoyalStage><div className="royal-parts-controls"><button aria-label="前のパーツ" disabled={busy} onClick={()=>setIndex((index+2)%3)}>‹</button><strong>{item.name}（展示見本）</strong><button aria-label="次のパーツ" disabled={busy} onClick={()=>setIndex((index+1)%3)}>›</button></div></div>

      <div className="royal-rarity-row">{["コモン","アンコモン","レア","スーパーレア","レジェンダリー"].map((name,i)=><span key={name} style={{borderColor:RATES[i].color}}>{name}</span>)}</div>
      {error&&<p role="alert">{error}</p>}
      <details className="mktpg-rates mktpg-reference-rates">
        <summary>提供割合（既存テスト用）</summary>
        {RATES.map(r=>
          <div key={r.name}>
            <span style={{color:r.color}}>{r.name}</span>
            <span>{(r.weight/100).toFixed(1)}%</span>
          </div>
        )}
      </details>
      <div className="mktpg-action-row">
        <button className="mktpg-draw" disabled={busy||(liveEnabled&&available!==true)} onClick={()=>draw(1)}>{busy?'通信中…':liveEnabled?(available?'無料ガチャ 1回':'無料枠を確認'):'無料ガチャ（見本）'}<small>{liveEnabled?'Devnet':'無料お試し'}</small></button>
        <button className="mktpg-draw mktpg-ten" disabled={true}>有料ガチャ（未開放）<small>価格・提供割合未確定</small></button>
      </div>
      <div className="mktpg-tools"><button onClick={()=>setShowHistory(v=>!v)}>履歴</button><button aria-pressed={sound} onClick={()=>setSound(v=>!v)}>効果音 {sound?'ON':'OFF'}</button></div>
      {showHistory&&<div className="mktpg-rates"><strong>今回の開封履歴</strong>{history.length===0?<p>履歴はまだありません</p>:history.map((r,i)=><div key={i}><span>{r.kind==='shoe'?'シューズ':'パーツ'}</span><b>{r.name}</b></div>)}</div>}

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

          <section className="mktpg-collection">
            {inventory.map(item=>
              <GachaItemStats
                key={item.id}
                item={item}
              />
            )}
          </section>

          <small>
            最新50件・テスト報酬
          </small>
        </section>}
      </div>}


    </div>
  </section>;
}
