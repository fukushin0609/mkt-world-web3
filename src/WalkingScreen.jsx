import resultArtV19 from './sakura-v3/result-v19.webp';
// MKT NO127: preload result artwork before finishing.
let resultPreload;
export function preloadWalkResult(){
 if(typeof Image==='undefined')return Promise.resolve();
 if(!resultPreload){
   const image=new Image();
   resultPreload=new Promise(resolve=>{
     image.onload=()=>resolve();
     image.onerror=()=>{resultPreload=null;resolve();};
     image.src=resultArtV19;
   });
 }
 return resultPreload;
}
if(typeof Image!=='undefined')void preloadWalkResult();

import walkingBackground from './sakura-v3/walking-v17-background.jpg';
import walkingCoin from './sakura-v3/walking-v17-coin.svg';
import { ownedDisplayArt } from './sakura-v3/owned-display-art.mjs';
import {
  prepareRewardSound,
  playRewardSound
} from './game-reward-sound.js';

import {
  lazy as lazyMap,
  Suspense as MapSuspense
} from 'react';

const LazyWalkingMap = lazyMap(
  () => import('./WalkingMap.jsx')
);

function WalkingMap(props) {
  return (
    <MapSuspense fallback={
      <div role="status"
        style={{
          padding:16,
          textAlign:'center'
        }}>
        地図を読み込み中…
      </div>
    }>
      <LazyWalkingMap {...props}/>
    </MapSuspense>
  );
}

import { usePedometer } from './game-pedometer.js';
import React, { useEffect, useRef, useState } from 'react';

// Controlled presentation only: all game data must be supplied by App.jsx.
// No GPS simulation, fake balance, or payment calls are performed here.


let soundContext;

// Call directly from the existing START / RESUME user gesture.
export function unlockWalkSound() {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    soundContext ||= new Audio();
    prepareRewardSound(soundContext).catch(() => {});

    if (soundContext.state !== 'running') soundContext.resume().catch(() => {});
  } catch {}
}


const finite = v => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const number = (v, digits=2) => finite(v) ? v.toFixed(digits) : '—';
const ratio = (v,max) => finite(v) && finite(max) && max > 0 ? Math.max(0, Math.min(1,v/max)) : 0;
const percent = (v,max) => Math.floor(ratio(v,max)*100);
function timeLabel(seconds) {
  if (!finite(seconds)) return '—';
  const s = Math.floor(seconds);
  return `${String(Math.floor(s / 60)).padStart(2,'0')}:${String(s % 60).padStart(2,'0')}`;
}
function Icon({name, size=24, ...props}) {
  const paths={back:<path d="m15 5-7 7 7 7"/>, clock:<><circle cx="12" cy="13" r="8"/><path d="M12 9v5l-3 2M9 2h6m-3 0v3m6 1 2 2"/></>, speed:<><path d="M3 18a9 9 0 1 1 18 0M12 13l5-5M5 12l2 1m10 0 2-1M12 6v2"/><circle cx="12" cy="14" r="1"/></>, steps:<><ellipse cx="7" cy="7" rx="3" ry="4.8" transform="rotate(-17 7 7)"/><ellipse cx="17" cy="7" rx="3" ry="4.8" transform="rotate(17 17 7)"/><path d="m5 16 1 3q2 3 4 0l-1-3zm10 0-1 3q2 3 4 0l1-3z"/></>, energy:<path fill="currentColor" stroke="none" d="m13 1-9 13h7l-1 9 10-14h-7l2-8z"/>, map:<><path d="m3 9 5-3 5 3 5-3 3 2v12l-5-3-5 3-5-3-3 2z"/><path d="M12 16S6 10 6 6a6 6 0 0 1 12 0c0 4-6 10-6 10z" fill="#a45a75" stroke="#a45a75"/><circle cx="12" cy="6" r="2" fill="#fff4f5" stroke="none"/></>, crown:<><path d="m3 6 4 4 5-6 5 6 4-4-3 12H6zM6 21h12"/></>, shoe:<><path d="M3 15c5 0 5-3 8-8l4 4c1 2 5 2 6 5v3H3zM3 16h18m-9-5-2 2m4 0-2 2"/></>, pause:<><rect x="6" y="3" width="4" height="18" rx="1.5" fill="currentColor" stroke="none"/><rect x="14" y="3" width="4" height="18" rx="1.5" fill="currentColor" stroke="none"/></>, play:<path d="m7 3 15 9L7 21z" fill="currentColor" stroke="none"/>, stop:<rect x="5" y="5" width="14" height="14" rx="1.5" fill="currentColor" stroke="none"/>};
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
function Bar({value,max,gold=false,label}) {
  return <div className={'mw-track'+(gold?' mw-gold':'')} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={finite(value)&&finite(max)&&max>0?percent(value,max):undefined}><div style={{width:`${ratio(value,max)*100}%`}}/></div>;
}


// Display confirmed cents only, with a constant 500ms animation cadence.
function useHappyReward(sessionId, earnedMkw, soundEnabled, paused, distanceRef, shoeRef, shoe) {
  const value=finite(earnedMkw)?Math.max(0,Math.round(earnedMkw*100)):0;
  const [shown,setShown]=useState(value);
  const current=useRef(value), latest=useRef(value), enabled=useRef(soundEnabled), active=useRef(false), batchSoundPlayed=useRef(false), anim=useRef(null), stepRef=useRef(4);
  latest.current=value;enabled.current=soundEnabled;
  const base={COMMON:2,UNCOMMON:3,RARE:4,SUPERRARE:6,LEGENDARY:8}[String(shoe?.rarity||'COMMON').replace(/[^a-z]/gi,'').toUpperCase()]||4;
  stepRef.current=base;
  useEffect(()=>{current.current=latest.current;setShown(current.current);batchSoundPlayed.current=false;},[sessionId]);
  useEffect(()=>{
    active.current=!paused;
    if(paused){batchSoundPlayed.current=false;return;}
    const timer=setInterval(()=>{
      if (document.hidden) {
        anim.current?.cancel();
        return;
      }
      const available=latest.current-current.current;
      if(available<=0){if(available<0){current.current=latest.current;setShown(current.current);}batchSoundPlayed.current=false;return;}
      current.current+=Math.min(
 available,
 Math.max(stepRef.current,Math.ceil(available/8))
);setShown(current.current);
      // MKT_NO124: Coin reward sound disabled.
      if(!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches){anim.current?.cancel();anim.current=distanceRef.current?.animate?.([{transform:'translateY(0) scale(1)',offset:0},{transform:'translateY(-4px) scale(1.09)',offset:.35},{transform:'translateY(1px) scale(.98)',offset:.75},{transform:'translateY(0) scale(1)',offset:1}],{duration:240,easing:'ease-out'});}
    },100);
    return ()=>{active.current=false;clearInterval(timer);anim.current?.cancel();};
  },[sessionId,paused]);
  return finite(earnedMkw)?'+'+(Math.min(shown,value)/100).toFixed(2):'—';
}


function SakuraMeter({speed,shoe,paused}){
  const raw=String(
    shoe?.type||shoe?.shoeType||
    shoe?.sneakerType||shoe?.category||''
  ).trim().toLowerCase();

  const ranges={
    walker:[1,6],
    jogger:[4,10],
    runner:[8,20],
    trainer:[1,20]
  };

  const range=
    finite(shoe?.minSpeedKmh)&&
    finite(shoe?.maxSpeedKmh)&&
    shoe.maxSpeedKmh>shoe.minSpeedKmh
      ? [shoe.minSpeedKmh,shoe.maxSpeedKmh]
      : ranges[raw]||null;

  const max=range
    ? Math.max(8,range[1]+2):22;

  const v=paused?0:finite(speed)?speed:0;

  const point=(n,r=65)=>{
    const a=Math.PI-ratio(n,max)*Math.PI;
    return [
      95+r*Math.cos(a),
      95-r*Math.sin(a)
    ];
  };

  const arc=(a,b)=>{
    const x=point(a),y=point(b);
    return `M ${x.join(' ')}
      A 65 65 0 0 1 ${y.join(' ')}`;
  };

  const needle=point(v,53);

  const outsideRange = !paused && finite(speed) && range !== null && (speed < range[0] || speed > range[1]);

  return <div className="mw-v3-dial" style={outsideRange ? {borderColor:'#ed3545', boxShadow:'inset 0 0 0 1px #ed3545'} : undefined}>
    <svg viewBox="0 0 190 118"
      className="mw-v3-dial-svg"
      role="img"
      aria-label="現在の速度">
      <defs><linearGradient id="mw-v17-meter"><stop stopColor="#bd3c78"/><stop offset=".55" stopColor="#f5a1c2"/><stop offset="1" stopColor="#dc528b"/></linearGradient></defs>

      <path d={arc(0,max)}
        fill="none"
        stroke="#edd9e3"
        strokeWidth="10"
        strokeLinecap="round"/>

      {range&&<path
        d={arc(range[0],range[1])}
        fill="none"
        stroke="url(#mw-v17-meter)"
        strokeWidth="10"
        strokeLinecap="round"/>}

      {Array.from({length:9},(_,i)=>{
        const a=point(max*i/8,53);
        const b=point(max*i/8,59);
        return <line key={i}
          x1={a[0]} y1={a[1]}
          x2={b[0]} y2={b[1]}
          stroke="#bb93a3"/>;
      })}

      <line x1="95" y1="95"
        x2={needle[0]} y2={needle[1]}
        stroke="#934663"
        strokeWidth="3.5"
        strokeLinecap="round"
        style={{transition:'all .3s ease'}}/>

      <circle cx="95" cy="95"
        r="5" fill="#b86b8a"/>


    </svg>

    <div className="mw-v3-speed mw-serif">
      {number(v,1)}<small> km/h</small>
    </div>

    <div className="mw-v3-range">
      {range
        ? `適正速度 ${range[0]}〜${range[1]} km/h`
        : '適正速度未設定'}
    </div>


  </div>;
}


function useWalkingViewport() {
  useEffect(()=>{
    const root = document.querySelector(
      '.mw-walking'
    );

    if(!root)return;

    const viewport = window.visualViewport;

    function resize(){
      const height = viewport
        ? viewport.height
        : window.innerHeight;

      root.style.setProperty(
        '--mw-height',
        Math.floor(height)+'px'
      );

      root.style.setProperty(
        '--mw-top',
        (viewport?.offsetTop || 0)+'px'
      );
    }

    resize();

    window.addEventListener('resize',resize);
    viewport?.addEventListener('resize',resize);
    viewport?.addEventListener('scroll',resize);

    return ()=>{
      window.removeEventListener('resize',resize);
      viewport?.removeEventListener('resize',resize);
      viewport?.removeEventListener('scroll',resize);
    };
  },[]);
}

export default function WalkingScreen({ routePoints = [],
  sessionId, earnedMkw, energyNow, energyMax, elapsedSeconds, speedKmh,
  steps, distanceKm, totalBalance, todayMkw, todayLimit, durability, fever,
  shoe, paused=false, busy=false, soundEnabled=true, targetKm=2,
  targetSpeedLabel, onPause, onFinish, onMap, statusMessage, gpsAccuracy, gpsSignalAt
}) {

const pedometer = usePedometer(
  sessionId,
  paused || busy
);

const [mapOpen,setMapOpen] = useState(false);
const [holdProgress,setHoldProgress]=useState(0);
const [holdFinishing,setHoldFinishing]=useState(false);
const endButtonRef=useRef(null),holdRef=useRef(null),frameRef=useRef(0),finishingRef=useRef(false),finishRef=useRef(null);
const cancelHold=()=>{holdRef.current=null;cancelAnimationFrame(frameRef.current);frameRef.current=0;setHoldProgress(0);};
useEffect(()=>{const cancel=()=>cancelHold();const visibility=()=>{if(document.hidden)cancel();};window.addEventListener('blur',cancel);document.addEventListener('visibilitychange',visibility);return()=>{window.removeEventListener('blur',cancel);document.removeEventListener('visibilitychange',visibility);holdRef.current=null;cancelAnimationFrame(frameRef.current);};},[]);
useEffect(()=>{if(busy||!onFinish||mapOpen)cancelHold();},[busy,onFinish==null,mapOpen]);
const [clockNow,setClockNow]=useState(Date.now);
useEffect(() => {
    let timer = null;

    const stopClock = () => {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    };

    const syncClock = () => {
      stopClock();

      if (document.hidden) return;

      setClockNow(Date.now());

      timer = setInterval(() => {
        setClockNow(Date.now());
      }, 1000);
    };

    document.addEventListener(
      'visibilitychange', syncClock
    );

    syncClock();

    return () => {
      stopClock();

      document.removeEventListener(
        'visibilitychange', syncClock
      );
    };
  }, []);
const fresh=finite(gpsSignalAt)&&clockNow-gpsSignalAt<15000&&finite(gpsAccuracy);
const gpsColor=!fresh||gpsAccuracy>30?'#d45b67':gpsAccuracy>15?'#d0a13f':'#45ac82';
const gpsLabel=!fresh?'測位待機':gpsAccuracy>30?'弱い':gpsAccuracy>15?'普通':'良好';
const [themeOpen,setThemeOpen]=useState(false);
const [walkTheme,setWalkTheme]=useState(()=>{try {const id=localStorage.getItem('mkt-walk-theme');return WALK_THEMES.some(t=>t[0]===id)?id:'pink';}catch{return 'pink';}});
const palette=WALK_THEMES.find(t=>t[0]===walkTheme)||WALK_THEMES[0];
const chooseTheme=id=>{setWalkTheme(id);setThemeOpen(false);try{localStorage.setItem('mkt-walk-theme',id);}catch{}};
useWalkingViewport();
const distanceRef=useRef(null);
const shoeRef=useRef(null);

const [rewardSoundEnabled,setRewardSoundEnabled] =
    useState(()=>{
      try {
        return localStorage.getItem(
          'mkt-reward-sound'
        ) !== 'off';
      } catch {
        return true;
      }
    });

  useEffect(()=>{
    try {
      localStorage.setItem(
        'mkt-reward-sound',
        rewardSoundEnabled ? 'on' : 'off'
      );
    } catch {}
  },[rewardSoundEnabled]);
  // MKT_FEVER_EFFECT_V182
  const feverWasActive = useRef(Boolean(fever?.active));
  useEffect(() => {
    const active = Boolean(fever?.active);
    const rising = active && !feverWasActive.current;
    feverWasActive.current = active;
    if (!rising || !soundEnabled || !rewardSoundEnabled) return;

    let ctx;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      ctx = new AudioCtx();
      if (ctx.state !== 'running') {
        void ctx.close().catch(() => {});
        return;
      }
      const start = ctx.currentTime;
      [523.25,659.25,783.99,1046.5].forEach((hz,i)=>{
        const osc=ctx.createOscillator();
        const gain=ctx.createGain();
        const t=start+i*0.09;
        osc.type='sine';
        osc.frequency.value=hz;
        gain.gain.setValueAtTime(0.001,t);
        gain.gain.exponentialRampToValueAtTime(0.09,t+0.025);
        gain.gain.exponentialRampToValueAtTime(0.001,t+0.23);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t+0.25);
        if(i===3) osc.onended=()=>void ctx.close().catch(()=>{});
      });
    } catch {
      if(ctx) void ctx.close().catch(()=>{});
    }
  },[fever?.active,soundEnabled,rewardSoundEnabled]);


  const earnings=useHappyReward(
    sessionId,earnedMkw,
    soundEnabled && rewardSoundEnabled,
  paused || busy, distanceRef,shoeRef,shoe
);

const image=ownedDisplayArt(shoe, import.meta.env.BASE_URL) || shoe?.imageUrl;
  finishRef.current=async()=>{
    if(busy||finishingRef.current||typeof onFinish!=='function')return;
    finishingRef.current=true;setHoldFinishing(true);
    try{await onFinish(pedometer.supported?pedometer.steps:finite(steps)?Math.floor(steps):null);}
    finally{finishingRef.current=false;setHoldFinishing(false);setHoldProgress(0);}
  };
  const startHold=(kind,id)=>{
    if(busy||!onFinish||finishingRef.current||holdRef.current)return;
    const hold={kind,id,start:performance.now()};holdRef.current=hold;setHoldProgress(0);
    const tick=now=>{if(holdRef.current!==hold)return;const progress=Math.min(1,Math.max(0,(now-hold.start)/1800));setHoldProgress(progress);
      if(progress>=1){holdRef.current=null;frameRef.current=0;void finishRef.current?.();}
      else frameRef.current=requestAnimationFrame(tick);
    };frameRef.current=requestAnimationFrame(tick);
  };
  const pointerEnd=e=>{if(holdRef.current?.kind==='pointer'&&holdRef.current.id===e.pointerId)cancelHold();};
  const pointerMove=e=>{if(holdRef.current?.kind!=='pointer'||holdRef.current.id!==e.pointerId)return;const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cancelHold();};
  return <section className="mw-walking" data-walk-theme={walkTheme} aria-label="ウォーキング画面" style={{'--wt-bg':palette[2],'--wt-panel':palette[3],'--wt-accent':palette[4],'--wt-ink':palette[5],'--wt-flower':`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="220"><defs><g id="f" fill="${palette[4]}">${[0,72,144,216,288].map(a=>`<ellipse cy="-9" rx="5.5" ry="9" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="${palette[3]}"/></g></defs><g opacity=".13"><use href="#f" transform="translate(25 35) scale(1.5)"/><use href="#f" transform="translate(162 95) scale(1.8)"/><use href="#f" transform="translate(62 183)"/></g></svg>`)}")`}}>
    <style>{CSS}</style>
<style>{SAKURA_CSS}</style>
<style>{ROYAL_FINAL_CSS}</style>
<style>{PHANTOM_FIT_CSS}</style>
<style>{WALK_THEME_CSS}</style>
<style>{EXTRA_CSS}</style>
<style>{` .mw-walking .mw-v3-head{gap:5px;padding:0 2%;justify-content:flex-start}.mw-walking .mw-v3-head .mw-back{position:static;flex:0 0 auto}.mw-walking .mw-v3-head .mw-sound-toggle{margin-left:auto;flex-shrink:0}.mw-walking .mw-v3-head .mw-theme-toggle{flex-shrink:0}.mw-walking .mw-v3-head .mw-theme-toggle{padding:6px 8px;white-space:nowrap}.mw-gps-inline{display:inline-flex;align-items:center;gap:4px;font-size:clamp(9px,2.7vw,12px);white-space:nowrap;min-width:0;color:var(--wt-ink)}.mw-gps-inline i{width:7px;height:7px;flex:0 0 7px;border-radius:50%}.mw-controls .mw-hold-end{position:relative;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.mw-controls .mw-hold-end .mw-hold-ring{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;margin:0}.mw-hold-end span{font-size:9px;white-space:nowrap}.mw-hold-end:focus-visible{outline:2px solid var(--wt-accent);outline-offset:3px}@media(max-width:350px){.mw-walking .mw-v3-head{gap:3px;padding:0}.mw-walking .mw-v3-head .mw-theme-toggle{padding:5px;font-size:10px}.mw-gps-inline{font-size:9px}} `}</style>
    <style>{`
      .mw-controls .mw-round {
        display:flex;
        flex-direction:column;
        align-items:center;
        justify-content:center;
        overflow:visible;
      }
      .mw-controls .mw-round svg {
        flex-shrink:0;
        margin-left:auto;
        margin-right:auto;
        overflow:visible;
      }
    `}</style>
    <style>{WALK_V17_CSS}</style>
    <div className="mw-shell" >

<header className="mw-head mw-v3-head">
  <button type="button"
    className="mw-back"
    disabled={busy||!onFinish}
    onClick={()=>{endButtonRef.current?.focus();endButtonRef.current?.scrollIntoView({block:"nearest"});}}
    aria-label="終了ボタンへ移動">
    <Icon name="back"/>
  </button>
  <span className="mw-gps-inline" role="status" aria-label={`GPS ${gpsLabel}${fresh?` 誤差${Math.round(gpsAccuracy)}m`:''}`}><i style={{background:gpsColor}}/><span>GPS {gpsLabel}{fresh?` ±${Math.round(gpsAccuracy)}m`:''}</span></span>
  <button
    type="button"
    aria-label="効果音切り替え"
    aria-pressed={rewardSoundEnabled}
    onClick={()=>{
      if(!rewardSoundEnabled) unlockWalkSound();
      setRewardSoundEnabled(v=>!v);
    }}
    className="mw-theme-toggle mw-sound-toggle"
  >
    {rewardSoundEnabled ? '🔊 ON' : '🔇 OFF'}
  </button>
  <button type="button" className="mw-theme-toggle" aria-expanded={themeOpen} aria-controls="mw-theme-options" onClick={()=>setThemeOpen(v=>!v)}>◉ 配色変更</button>
  {themeOpen && <><button type="button" className="mw-theme-dismiss" aria-label="配色選択を閉じる" onClick={()=>setThemeOpen(false)}/><div id="mw-theme-options" className="mw-theme-options" role="group" aria-label="カラーテーマ">
    {WALK_THEMES.map(t=><button key={t[0]} type="button" aria-pressed={walkTheme===t[0]} onClick={()=>chooseTheme(t[0])}><span className="mw-theme-dot" style={{background:t[4],borderColor:t[5]}}>{walkTheme===t[0]?'✓':''}</span><span>{t[1]}</span></button>)}
  </div></>}
</header>
<div className="mw-top mw-panel mw-v3-top">
  <div className="mw-energy">
    <div className="mw-v3-energy-label"
  style={{
    display:'flex',
    alignItems:'center',
    justifyContent:'space-between',
    gap:6
  }}>
  <span>エナジー</span>

</div>
    <div className="mw-energy-line">
      <Icon name="energy" size={22}/>
      <strong className="mw-serif">
        {number(energyNow)} / {number(energyMax)}
      </strong>
    </div>
    <Bar value={energyNow}
      max={energyMax} label="エナジー"/>
  </div>

  <div className="mw-walk-distance">
    <span>歩行距離</span>
    <strong className="mw-serif">{number(distanceKm,3)}</strong>
    <small>km</small>
  </div>
  <div className="mw-shoe" data-rarity={String(shoe?.rarity||'COMMON').toUpperCase().replace(/[^A-Z]/g,'')}>
    <div className="mw-shoe-caption"><span>{shoe?.rarity??'—'}</span><span>Lv.{shoe?.level??'—'}</span></div>
    <div className="mw-shoe-image"
      ref={shoeRef}>
      {image
        ? <img src={image}
          alt={shoe?.name||'装備中のシューズ'}/>
        : <Icon name="shoe" size={39}/>}
    </div>
    <div className="mw-shoe-name">{String(shoe?.name??'').replace(/\s*#\d+\s*$/, '')}</div>
    <div className="mw-shoe-id">{[shoe?.formattedId, String(shoe?.type||'').toUpperCase()].filter(Boolean).join(' / ')}</div>
  </div>
</div>

<div className="mw-v3-reward">
  <img className="mw-coin" src={walkingCoin} alt="MKWコイン"/>
  <div>

    <div className="mw-v3-amount mw-serif">
      <span ref={distanceRef}
        style={{
          display:'inline-block',
          transformOrigin:'center bottom',
          fontVariantNumeric:'tabular-nums'
        }}>
        {earnings}
      </span>

    </div>
  </div>
</div>

<div className="mw-v3-meters">
  <SakuraMeter speed={speedKmh}
    shoe={shoe} paused={paused}/>

  <div className="mw-panel mw-v3-stats royal-walk-stats" data-steps-estimated={!pedometer.supported&&!finite(steps)?"yes":"no"}>
    <div>
      <span>経過時間</span>
      <strong className="mw-serif">
        {timeLabel(elapsedSeconds)}
      </strong>
    </div>
    <div>
      <span>
        {pedometer.supported || finite(steps)
      ? '歩数'
      : '推定歩数'}
      </span>
      <strong className="mw-serif">
        {pedometer.supported
          ? pedometer.steps.toLocaleString('ja-JP')
          : finite(steps)
          ? Math.floor(steps).toLocaleString('ja-JP')
          : finite(distanceKm)
            ? Math.floor(distanceKm*1000/.7)
                .toLocaleString('ja-JP')
            : '—'}
      </strong>
    </div>
  </div>
</div>

<div className="mw-panel mw-v3-balance">
  <span>総残高</span>
  <img className="mw-mini-coin" src={walkingCoin} alt=""/>
  <strong className="mw-serif">
    {number(totalBalance)} <small>MKW</small>
  </strong>
</div>

<div className="mw-summary mw-panel royal-walk-today"><img className="mw-mini-coin" src={walkingCoin} alt=""/><div><div className="mw-summary-line"><span>本日の獲得</span><strong>{number(todayMkw)} / {number(todayLimit,0)} MKW</strong><span>{finite(todayMkw)&&finite(todayLimit)?percent(todayMkw,todayLimit)+'%':'—'}</span></div><Bar value={todayMkw} max={todayLimit} label="本日の獲得"/></div></div>
      <div className="mw-summary mw-panel mw-dura"><Icon name="shoe" size={25}/><span>シューズ耐久値</span><Bar value={durability} max={100} gold label="シューズ耐久値"/><strong>{number(durability,0)}/100</strong></div>
      <div className={`mw-summary mw-panel royal-walk-fever ${fever?.active?'mkt-fever-glow':''}`} style={{color:'#a65b31'}}><svg width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M8 1 C10 5 15 7 13 11 C11 16 2 15 2 9 C2 6 5 4 5 3 C4 7 7 8 8 1 Z M7 8 C3 12 7 15 9 12 C10 10 8 9 7 8 Z"/></svg><div style={{flex:1}}><div className="mw-summary-line"><span>{fever?.active?`FEVER TIME! ×${Number(fever.multiplier??1).toFixed(2)}`:'フィーバー'}</span><strong>{fever?.active?`${fever.remaining} / 2`:fever?`${fever.percent}%`:'—'}</strong></div><div style={{height:7,borderRadius:8,background:'#f4dfd2',overflow:'hidden'}}><div style={{height:'100%',width:`${fever?.active?fever.remaining*50:fever?.percent??0}%`,background:'linear-gradient(90deg,#ffd5a4,#ed8748)',transition:'width .3s'}}/></div></div></div><div className="mw-controls"><button type="button" className="mw-round" onClick={()=>setMapOpen(true)} disabled={busy}><svg width="27" height="27"
      viewBox="0 0 32 32"
      fill="none" stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{flexShrink:0,overflow:'visible'}}>
      <path d="M4 17 L12 14 L20 19
        L28 16 V27 L20 30
        L12 25 L4 28 Z"/>
      <path d="M12 25 V20 M20 19 V30"/>
      <path d="M23 10 C23 6 20 3 16 3
        C12 3 9 6 9 10
        C9 15 16 21 16 21
        C16 21 23 15 23 10 Z"
        fill="#F8E3EB"/>
      <circle cx="16" cy="10" r="2.5"/>
    </svg><span>MAP</span></button><button type="button" className="mw-round mw-pause" disabled={busy||!onPause} onClick={()=>{
  onPause?.();
  try {
    Promise.resolve(unlockWalkSound()).catch(()=>{});
  } catch {}
}}><Icon name={paused?'play':'pause'} size={40}/><span>{paused?'再開':'一時停止'}</span></button><button type="button" ref={endButtonRef} className="mw-round mw-hold-end" disabled={busy||holdFinishing||!onFinish} aria-label="終了するには1.8秒長押し" onPointerDown={e=>{if(!e.isPrimary||e.button!==0)return;e.preventDefault();try{e.currentTarget.setPointerCapture(e.pointerId);}catch{}startHold('pointer',e.pointerId);}} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd} onKeyDown={e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)startHold('key',e.key);}}} onKeyUp={e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(holdRef.current?.kind==='key')cancelHold();}}} onBlur={cancelHold} onContextMenu={e=>e.preventDefault()} onClick={e=>e.preventDefault()}><svg className="mw-hold-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeOpacity=".14" strokeWidth="5"/><circle cx="50" cy="50" r="46" fill="none" stroke="var(--wt-accent)" strokeWidth="6" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset={100*(1-holdProgress)} transform="rotate(-90 50 50)"/></svg><Icon name="stop" size={27}/><span>{holdFinishing?'終了中':holdProgress>0?`${Math.floor(holdProgress*100)}%`:'長押し終了'}</span></button></div>
      {(busy||statusMessage)&&<p className="mw-status" role="status">{statusMessage||'処理中…'}</p>}
    </div>

    {mapOpen && (
      <WalkingMap
        routePoints={routePoints}
        onClose={()=>setMapOpen(false)}
      />
    )}
    </section>;

}

const CSS=`
.mw-walking,.mw-walking *{box-sizing:border-box}.mw-walking{position:fixed;inset:0;z-index:1000;overflow:auto;background:radial-gradient(ellipse at 50% 52%,#fff9f7 0,#fcecf0 48%,#f7dce5 100%);color:#86475e;font:14px system-ui,-apple-system,sans-serif;overscroll-behavior:contain}.mw-shell{max-width:540px;margin:0 auto;padding:8px 12px max(16px,env(safe-area-inset-bottom));min-height:100%;display:flex;flex-direction:column;gap:clamp(7px,1.3vh,14px);position:relative;isolation:isolate}.mw-shell:before{content:'';position:absolute;z-index:-1;inset:auto 0 0;height:36%;background:linear-gradient(170deg,transparent 0%,#f9dce6 90%);clip-path:polygon(0 32%,45% 78%,100% 30%,100% 100%,0 100%)}.mw-serif{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-variant-numeric:lining-nums tabular-nums}.mw-panel{background:linear-gradient(125deg,#fffaf8d9,#fce9eed9);border:1px solid #d8b6b5;border-radius:28px;box-shadow:0 5px 10px #a35e7014}.mw-head{height:clamp(64px,11vh,95px);display:grid;place-items:center;position:relative}.mw-brand{width:58%;height:100%;object-fit:contain;mix-blend-mode:multiply;mask-image:radial-gradient(ellipse at center,#000 60%,transparent 100%)}.mw-walking button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.mw-walking button:focus-visible{outline:2px solid #a95b7a;outline-offset:3px}.mw-walking button:disabled{opacity:.48;cursor:default}.mw-back{position:absolute;left:3%;width:39px;height:39px;border:1px solid #dfb9b9;background:linear-gradient(#fff7f5,#f7dce2);border-radius:50%;display:grid;place-items:center;box-shadow:0 3px 5px #a35e7020}.mw-top{display:grid;grid-template-columns:1.2fr 1fr .85fr;align-items:center;min-height:84px;padding:9px;gap:7px}.mw-credit{display:flex;align-items:center;gap:5px;min-width:0}.mw-coin{width:40%;max-width:62px;aspect-ratio:1;object-fit:cover;border-radius:50%;box-shadow:0 3px 5px #62616b44;flex-shrink:0}.mw-small{font-size:clamp(12px,3.3vw,18px);display:block}.mw-reward{display:block;font-size:clamp(19px,5vw,30px);color:#b85c7d;white-space:nowrap}.mw-energy{border-inline:1px solid #dfc2c5;padding:5px 8px;min-width:0}.mw-energy-line{display:flex;align-items:center;justify-content:center;gap:2px;white-space:nowrap;font-size:clamp(11px,3.25vw,18px)}.mw-energy-line svg{color:#c49762;flex-shrink:0}.mw-track{height:10px;border-radius:20px;background:#ead1dc;overflow:hidden;box-shadow:inset 0 1px 2px #b2899c35}.mw-track>div{height:100%;border-radius:inherit;background:linear-gradient(#f7b3ce,#d96b99);transition:width .35s ease}.mw-energy .mw-track{margin-top:9px;height:13px;border:1px solid #dbaabd;background:#fce9ee;padding:1px}.mw-gold>div{background:linear-gradient(#f5dda4,#ce9e58)}.mw-shoe{min-width:0;text-align:center}.mw-shoe-image{height:clamp(40px,9vh,70px);display:grid;place-items:center;transform-origin:center}.mw-shoe-image img{width:100%;height:100%;min-height:0;object-fit:contain;filter:drop-shadow(0 3px 2px #9f5b7022)}.mw-shoe-caption{display:flex;justify-content:center;border:1px solid #e1b6c6;border-radius:20px;overflow:hidden;font:italic 13px Georgia;white-space:nowrap}.mw-shoe-caption span{padding:2px 5px;overflow:hidden;text-overflow:ellipsis}.mw-shoe-caption span:first-child{background:linear-gradient(#eaa6bf,#c6678b);color:#fff}.mw-metrics{display:grid;grid-template-columns:1fr 1.15fr .85fr;text-align:center;margin:5px 0}.mw-metrics>div{min-width:0;padding:0 4px}.mw-metrics>div+div{border-left:1px solid #d8b8c0}.mw-metrics span{display:flex;align-items:center;justify-content:center;gap:4px;font-size:clamp(10px,2.8vw,14px);white-space:nowrap}.mw-metrics svg{width:17px;height:17px}.mw-metrics strong{display:block;font-size:clamp(21px,5.6vw,32px);white-space:nowrap;margin-top:3px}.mw-metrics small{font-size:.53em}.mw-ring{width:min(86%,36vh,380px);min-width:235px;aspect-ratio:300/270;margin:auto;position:relative}.mw-ring-svg{display:block;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 2px 4px #e4a1b955)}.mw-ring-center{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;padding-top:4%;pointer-events:none}.mw-distance{font-weight:700;font-size:clamp(58px,17vw,96px);line-height:1;color:#8c405b;letter-spacing:-.04em}.mw-unit{font-size:clamp(24px,7vw,35px);line-height:1.1}.mw-target{margin-top:14px;padding:5px 12px;border:1px solid #d7b3be;border-radius:25px;font-size:clamp(10px,2.8vw,14px);display:flex;align-items:center;gap:6px;background:#fff4f4a8;white-space:nowrap}.mw-balance{display:grid;grid-template-columns:1fr 1fr;text-align:center;padding:8px 3px}.mw-balance>div+div{border-left:1px solid #d7b6bb}.mw-balance span{display:block;font-size:12px}.mw-balance strong{display:block;font-size:clamp(20px,5.3vw,30px);white-space:nowrap}.mw-balance small{font-size:.65em}.mw-summary{display:flex;align-items:center;gap:7px;padding:8px 12px;border-color:#ecd0d7;border-radius:24px}.mw-summary>svg{flex:none;color:#c69c6e}.mw-summary>div:not(.mw-track){flex:1;min-width:0}.mw-summary-line{display:flex;justify-content:space-between;align-items:center;gap:5px;margin-bottom:6px;font-size:clamp(10px,2.8vw,14px);white-space:nowrap}.mw-summary-line strong{font-weight:500;font-variant-numeric:tabular-nums}.mw-summary-line+div{height:8px}.mw-dura{font-size:clamp(10px,2.8vw,14px);white-space:nowrap}.mw-dura .mw-track{flex:1}.mw-dura strong{font-variant-numeric:tabular-nums}.mw-dura>svg{color:#cc7b9d}.mw-controls{display:flex;align-items:center;justify-content:center;gap:clamp(16px,6vw,38px);padding:5px 0 8px}.mw-round{width:clamp(61px,16vw,84px);aspect-ratio:1;border-radius:50%;background:linear-gradient(#fff9f6,#f8e0e6);border:1px solid #d2a8aa;box-shadow:0 5px 9px #985a7020;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:3px;padding:0;font-size:12px!important}.mw-pause{width:clamp(86px,24vw,124px);border:3px solid #d4b089;background:radial-gradient(ellipse at 48% 14%,#f8c2d2,#c16b89 55%,#a34a69);color:#fff!important;box-shadow:inset 0 0 0 2px #fbe1e7,0 6px 12px #985a7040}.mw-status{text-align:center;font-size:12px;margin:0;color:#865167}.mw-walking img{user-select:none;-webkit-user-drag:none}@media(prefers-reduced-motion:reduce){.mw-walking *{transition:none!important}}@media(max-width:350px){.mw-top{gap:3px;padding:6px}.mw-energy{padding:3px}.mw-energy-line svg{width:12px}.mw-shoe-caption{font-size:11px}.mw-summary{padding:7px 8px}.mw-ring{min-width:205px}.mw-summary-line{font-size:10px}}
`;

const SAKURA_CSS = `
.mw-walking{
  background-image:url('data:image/svg+xml,%0A%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%0A%20width%3D%22200%22%20height%3D%22220%22%3E%0A%20%3Cdefs%3E%0A%20%20%3Cg%20id%3D%22f%22%20fill%3D%22%23e9a1be%22%3E%0A%20%20%20%3Cellipse%20cy%3D%22-9%22%20rx%3D%225.5%22%20ry%3D%229%22%2F%3E%0A%20%20%20%3Cellipse%20cy%3D%22-9%22%20rx%3D%225.5%22%20ry%3D%229%22%0A%20%20%20%20transform%3D%22rotate%2872%29%22%2F%3E%0A%20%20%20%3Cellipse%20cy%3D%22-9%22%20rx%3D%225.5%22%20ry%3D%229%22%0A%20%20%20%20transform%3D%22rotate%28144%29%22%2F%3E%0A%20%20%20%3Cellipse%20cy%3D%22-9%22%20rx%3D%225.5%22%20ry%3D%229%22%0A%20%20%20%20transform%3D%22rotate%28216%29%22%2F%3E%0A%20%20%20%3Cellipse%20cy%3D%22-9%22%20rx%3D%225.5%22%20ry%3D%229%22%0A%20%20%20%20transform%3D%22rotate%28288%29%22%2F%3E%0A%20%20%20%3Ccircle%20r%3D%223%22%20fill%3D%22%23fff%22%2F%3E%0A%20%20%3C%2Fg%3E%0A%20%3C%2Fdefs%3E%0A%20%3Cg%20opacity%3D%22.14%22%3E%0A%20%20%3Cuse%20href%3D%22%23f%22%0A%20%20%20%20transform%3D%22translate%2825%2035%29%20scale%281.5%29%22%2F%3E%0A%20%20%3Cuse%20href%3D%22%23f%22%0A%20%20%20%20transform%3D%22translate%28162%2095%29%20scale%281.8%29%22%2F%3E%0A%20%20%3Cuse%20href%3D%22%23f%22%0A%20%20%20%20transform%3D%22translate%2862%20183%29%22%2F%3E%0A%20%3C%2Fg%3E%0A%3C%2Fsvg%3E%0A'),
    radial-gradient(ellipse at center,
      #fffafa,#fcecf2,#f8e0e8);
  background-size:200px 220px,cover;
}
.mw-shell{
  gap:10px;
  padding:12px 12px
    max(18px,env(safe-area-inset-bottom));
}
.mw-shell:before{display:none}
.mw-v3-head{height:58px;flex-shrink:0}
.mw-v3-brand{
  text-align:center;
  padding-left:28px;
}
.mw-v3-brand strong{
  display:block;
  font:clamp(23px,6vw,32px) Georgia,serif;
  letter-spacing:1px;
}
.mw-v3-brand span{
  font-size:10px;
  letter-spacing:3px;
}
.mw-v3-top{
  grid-template-columns:2fr 1fr;
  gap:10px;
  padding:12px;
}
.mw-v3-top .mw-energy{
  border:0;
  border-right:1px solid #dfc2c5;
  padding:0 12px 0 0;
}
.mw-v3-energy-label{
  font-size:11px;
  text-align:center;
  margin-bottom:5px;
}
.mw-v3-top .mw-energy-line{
  font-size:clamp(19px,5vw,28px);
  gap:6px;
}
.mw-v3-top .mw-energy .mw-track{
  height:15px;
}
.mw-v3-top .mw-shoe-image{
  height:62px;
}
.mw-v3-top .mw-shoe-caption{
  font-size:10px;
  flex-wrap:wrap;
}
.mw-v3-reward{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:12px;
  padding:26px 4px 18px;
  min-height:135px;
}
.mw-v3-reward .mw-coin{
  width:clamp(64px,22vw,96px);
  max-width:96px;
  flex-shrink:0;
}
.mw-v3-label{
  font-size:12px;
  color:#a36c82;
  margin-bottom:5px;
}
.mw-v3-amount{
  font-size:clamp(32px,10vw,55px);
  font-weight:bold;
  color:#b85c7d;
  white-space:nowrap;
  line-height:1.2;
}
.mw-v3-amount small{font-size:.34em}
.mw-v3-meters{
  display:grid;
  grid-template-columns:1.4fr 1fr;
  gap:9px;
}
.mw-v3-dial{
  min-width:0;
  padding:10px 7px;
  text-align:center;
  background:#fff8fac9;
  border:1px solid #e5c5d2;
  border-radius:22px;
}
.mw-v3-dial-svg{
  display:block;
  width:100%;
  overflow:visible;
}
.mw-v3-speed{
  font-size:25px;
  font-weight:bold;
}
.mw-v3-speed small{font-size:.5em}
.mw-v3-range{
  background:#fbe3ed;
  color:#a65d7e;
  border-radius:20px;
  padding:5px 3px;
  margin-top:6px;
  font-size:11px;
}
.mw-v3-note{
  font-size:9px;
  margin-top:5px;
}
.mw-v3-stats{
  display:flex;
  flex-direction:column;
  justify-content:center;
  text-align:center;
  min-width:0;
  padding:10px;
  border-radius:22px;
}
.mw-v3-stats>div{padding:8px 0}
.mw-v3-stats>div+div{
  border-top:1px solid #e5cbd5;
}
.mw-v3-stats span{font-size:11px}
.mw-v3-stats strong{
  display:block;
  font-size:clamp(23px,7vw,32px);
  margin-top:5px;
}
.mw-v3-balance{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:11px 15px;
}
.mw-v3-balance strong{font-size:23px}
.mw-v3-balance small{font-size:.6em}
.mw-controls{
  margin-top:auto;
  flex-shrink:0;
}
`;

const ROYAL_FINAL_CSS = `
.mw-v3-reward{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:14px;
  min-height:158px;
  padding:30px 4px 22px;
  perspective:500px;
}

.mw-v3-amount{
  font-size:clamp(46px,15vw,78px);
  font-weight:bold;
  line-height:1.15;
  letter-spacing:-.035em;
  color:#b85c7d;
  white-space:nowrap;
}

.mw-v3-reward .mw-coin{
  width:clamp(72px,23vw,100px);
  max-width:100px;
  flex-shrink:0;
  transform-origin:center;
  transform-style:preserve-3d;
}

.mw-v3-balance small{
  color:#bd7796 !important;
  font-size:14px;
  font-weight:bold;
}

.mw-v3-top{
  grid-template-columns:
    minmax(0,1.8fr)
    minmax(0,1fr);
}

.mw-v3-top .mw-shoe{
  min-width:0;
  background:transparent;
}

.mw-v3-top .mw-shoe-image{
  width:100%;
  height:84px;
  background:transparent;
  border:0;
  box-shadow:none;
}

.mw-v3-top .mw-shoe-image img{
  width:100%;
  height:100%;
  object-fit:contain;
  background:transparent;
  border:0;
  border-radius:0;
  filter:drop-shadow(
    0 3px 3px #b8759340
  );
}

.mw-v3-top .mw-shoe-caption{
  width:100%;
  font-size:11px;
  display:flex;
  flex-wrap:nowrap;
  justify-content:center;
}

.mw-v3-top .mw-shoe-caption span{
  padding:3px 4px;
}

.mw-v3-top .mw-shoe-caption span:last-child{
  flex-shrink:0;
}

.mw-v3-dial{
  padding:12px 8px;
}

.mw-v3-dial-svg{
  margin-bottom:-8px;
}

.mw-v3-range{
  font-size:11px;
  margin-top:10px;
}

@media(max-width:360px){
  .mw-v3-reward{gap:8px}
  .mw-v3-amount{font-size:46px}
  .mw-v3-top .mw-shoe-image{
    height:76px;
  }
}
`;

const PHANTOM_FIT_CSS = `
.mw-walking{
  top:var(--mw-top,0px);
  bottom:auto;
  height:100vh;
  height:100dvh;
  height:var(--mw-height,100dvh);
  overflow:hidden;
  overscroll-behavior:none;
  container-type:size;
}

.mw-shell{
  height:100%;
  min-height:0;
  max-height:100%;
  padding:6px 10px
    max(8px,env(safe-area-inset-bottom));
  gap:6px;
  overflow-y:auto;
  overscroll-behavior:contain;
}

.mw-v3-head{
  height:44px;
  min-height:44px;
  flex-shrink:0;
}

.mw-v3-brand strong{
  font-size:24px;
}

.mw-v3-brand span{
  font-size:9px;
}

.mw-back{
  width:34px;
  height:34px;
}

.mw-v3-top{
  min-height:0;
  padding:8px 10px;
  flex-shrink:0;
}

.mw-v3-top .mw-shoe-image{
  height:clamp(42px,8cqh,66px);
}

.mw-v3-top .mw-energy-line{
  font-size:clamp(18px,3.5cqh,25px);
}

.mw-v3-top .mw-energy .mw-track{
  height:11px;
  margin-top:6px;
}

.mw-v3-reward{
  min-height:0;
  flex:1 0 auto;
  padding:28px 4px 14px;
  gap:12px;
}

.mw-v3-reward .mw-coin{
  width:clamp(54px,12cqh,84px);
}

.mw-v3-amount{
  font-size:clamp(40px,9cqh,66px);
}

.mw-v3-meters{
  gap:7px;
  flex-shrink:0;
}

.mw-v3-dial{
  padding:5px 8px 8px;
}

.mw-v3-dial-svg{
  height:clamp(62px,15cqh,112px);
  width:100%;
  margin:0 auto -5px;
}

.mw-v3-speed{
  font-size:23px;
  line-height:1.1;
}

.mw-v3-range{
  margin-top:5px;
  padding:5px 2px;
  font-size:10px;
}

.mw-v3-stats{
  padding:5px;
}

.mw-v3-stats>div{
  padding:5px 0;
}

.mw-v3-stats strong{
  font-size:clamp(22px,5cqh,31px);
  margin-top:2px;
}

.mw-v3-balance{
  padding:7px 12px;
  flex-shrink:0;
}

.mw-v3-balance strong{
  font-size:21px;
}

.mw-summary{
  padding:6px 10px;
  flex-shrink:0;
}

.mw-summary-line{
  margin-bottom:4px;
}

.mw-dura .mw-track{
  height:8px;
}

.mw-controls{
  position:sticky;
  bottom:0;
  z-index:10;
  flex-shrink:0;
  margin-top:auto;
  padding:6px 0 4px;
  gap:clamp(15px,5vw,30px);
  background:linear-gradient(
    #fcecf200,#fcecf2 25%
  );
}

.mw-controls .mw-round{
  width:clamp(48px,9cqh,64px);
  min-width:44px;
  flex-shrink:0;
  font-size:10px!important;
}

.mw-controls .mw-pause{
  width:clamp(62px,12cqh,84px);
}

.mw-controls .mw-round svg{
  width:23px;
  height:23px;
}

.mw-controls .mw-pause svg{
  width:32px;
  height:32px;
}

.mw-status{
  font-size:10px;
  flex-shrink:0;
}

@container (max-height:620px){
  .mw-shell{gap:4px}
  .mw-v3-head{height:36px;min-height:36px}
  .mw-v3-brand strong{font-size:20px}
  .mw-v3-reward{
    padding:22px 2px 8px;
  }
  .mw-v3-amount{font-size:42px}
  .mw-v3-dial-svg{height:72px}
  .mw-v3-top .mw-shoe-image{height:42px}
  .mw-v3-top{padding:6px 8px}
  .mw-summary{padding:5px 8px}
  .mw-v3-balance{padding:5px 10px}
}
`;

const WALK_THEMES=[
 ['pink','サクラピンク','#fbe9f1','#fff7fa','#d77da4','#88445d'],
 ['blue','スカイブルー','#e4f2ff','#f5faff','#70afe1','#235d99'],
 ['lavender','ラベンダー','#efe5fc','#faf5ff','#ae85d4','#70418f'],
 ['mint','ミントグリーン','#e0f7ef','#f4fffa','#67b99e','#286b55'],
 ['peach','ピーチオレンジ','#ffebdf','#fff8f2','#e99a78','#a14f32'],
 ['gold','シャンパンゴールド','#fbefdc','#fffbf1','#cfab65','#90642e'],
 ['lemon','レモンイエロー','#fff9dc','#fffdf1','#dec45e','#786018'],
 ['rose','ローズレッド','#fce3e9','#fff5f7','#d46b85','#94384e'],
 ['ice','アイスホワイト','#f2f5f9','#fff','#a4afbe','#53647a'],
 ['night','ミッドナイトブラック','#272833','#383945','#898bb2','#e8e5f3']
];
const WALK_THEME_CSS=`
.mw-walking .mw-v3-head{display:flex;justify-content:flex-end;align-items:center;gap:6px;padding:0 3%;z-index:30;position:relative}
.mw-walking .mw-sound-toggle{padding:7px 8px;white-space:nowrap}
.mw-walking .mw-v3-energy-label{justify-content:center!important}
.mw-walking .mw-theme-toggle{border:1px solid var(--wt-accent);background:var(--wt-panel);color:var(--wt-ink);border-radius:20px;padding:7px 12px;font-size:12px;min-height:34px}
.mw-theme-dismiss{position:fixed;inset:0;border:0;background:transparent;z-index:31;cursor:default!important}
.mw-theme-options{position:absolute;right:0;top:100%;width:min(330px,100%);z-index:32;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;padding:10px;background:var(--wt-panel);border:1px solid var(--wt-accent);border-radius:18px;box-shadow:0 8px 20px #0003}
.mw-theme-options button{display:flex;flex-direction:column;align-items:center;gap:5px;padding:4px 0;background:none;border:0;min-width:0;font-size:10px;line-height:1.2;text-align:center;overflow-wrap:anywhere}
.mw-theme-dot{display:grid;place-items:center;width:32px;height:32px;border:1px solid;border-radius:50%;color:#fff;font-weight:bold;text-shadow:0 1px 2px #0009}
.mw-walking .mw-v3-top{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr) minmax(0,1.05fr);min-height:112px;padding:12px 8px;gap:5px}
.mw-walking .mw-v3-top .mw-energy{padding:0 5px 0 0;border-left:0;border-right:1px solid var(--wt-accent)}
.mw-walking .mw-v3-top .mw-energy-line{font-size:clamp(12px,4vw,23px);gap:2px}
.mw-walking .mw-v3-top .mw-energy-line svg{width:clamp(12px,3.5vw,20px)}
.mw-walking .mw-v3-energy-label{flex-wrap:wrap;justify-content:center!important;gap:2px!important}
.mw-walking .mw-v3-energy-label button{padding:2px 5px!important;font-size:10px!important;min-height:24px}
.mw-walk-distance{min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;border-right:1px solid var(--wt-accent);padding:0 3px;gap:5px;align-self:stretch;text-align:center}
.mw-walk-distance span{font-size:11px}.mw-walk-distance strong{font-size:clamp(17px,5vw,29px);line-height:1.15;overflow-wrap:anywhere}.mw-walk-distance small{font-size:11px}
.mw-walking .mw-v3-top .mw-shoe-image{height:clamp(48px,9cqh,76px)}
.mw-walking .mw-v3-top .mw-shoe-caption{font-size:clamp(9px,2.5vw,12px)}
.mw-walking .mw-v3-top .mw-shoe-caption span{padding:3px 2px}
.mw-walking .mw-coin{border-radius:0;box-shadow:none;filter:drop-shadow(0 3px 3px #62616b44)}
.mw-walking:not([data-walk-theme="pink"]){color:var(--wt-ink);background-image:var(--wt-flower),radial-gradient(ellipse at center,var(--wt-panel),var(--wt-bg));background-size:200px 220px,cover}
.mw-walking:not([data-walk-theme="pink"]) :is(.mw-panel,.mw-v3-dial,.mw-round:not(.mw-pause),.mw-back){background:linear-gradient(125deg,var(--wt-panel),var(--wt-bg));border-color:var(--wt-accent);box-shadow:0 4px 9px #0000000d}
.mw-walking:not([data-walk-theme="pink"]) :is(.mw-v3-amount,.mw-v3-label,.mw-v3-range,.mw-status,.mw-v3-balance small,.mw-dura>svg){color:var(--wt-ink)!important}
.mw-walking:not([data-walk-theme="pink"]) :is(.mw-v3-range,.mw-track:not(.mw-gold)){background:var(--wt-bg);border-color:var(--wt-accent)}
.mw-walking:not([data-walk-theme="pink"]) .mw-track:not(.mw-gold)>div,.mw-walking:not([data-walk-theme="pink"]) .mw-shoe-caption span:first-child{background:linear-gradient(var(--wt-accent),var(--wt-ink))}
.mw-walking:not([data-walk-theme="pink"]) .mw-pause{background:radial-gradient(ellipse at 48% 14%,var(--wt-accent),var(--wt-ink));color:#fff!important}
.mw-walking:not([data-walk-theme="pink"]) .mw-controls{background:linear-gradient(transparent,var(--wt-bg) 25%)}
.mw-walking:not([data-walk-theme="pink"]) :is(.mw-shoe-caption,.mw-v3-stats>div+div){border-color:var(--wt-accent)}
.mw-walking:not([data-walk-theme="pink"]) .mw-v3-energy-label button{background:var(--wt-panel)!important;color:var(--wt-ink)!important;border-color:var(--wt-accent)!important}
.mw-walking:not([data-walk-theme="pink"]) .mw-v3-dial-svg > path:first-of-type{stroke:var(--wt-accent);opacity:.3}
.mw-walking:not([data-walk-theme="pink"]) .mw-v3-dial-svg > path:nth-of-type(2){stroke:var(--wt-accent)}
.mw-walking:not([data-walk-theme="pink"]) .mw-v3-dial-svg line{stroke:var(--wt-ink)}
.mw-walking:not([data-walk-theme="pink"]) .mw-v3-dial-svg circle{fill:var(--wt-accent)}
.mw-walking[data-walk-theme="night"] .mw-pause{background:radial-gradient(ellipse at 48% 14%,#898bb2,#484966)}
@container(max-height:620px){.mw-walking .mw-v3-top{min-height:96px;padding:8px 6px}.mw-walking .mw-v3-top .mw-shoe-image{height:46px}}
`;

const EXTRA_CSS=`
.mw-result button{border:1px solid var(--wt-accent);border-radius:22px;background:var(--wt-panel);color:var(--wt-ink);padding:12px 18px;min-height:44px}
.mw-hp{flex-shrink:0}.mw-hp>span:first-child{color:#d86f8e;font-size:21px;line-height:1}.mw-hp .mw-track>div{background:linear-gradient(#f2b0c0,#cf627e)!important}.mw-result{position:fixed;inset:0;z-index:1100;overflow:auto;background:var(--wt-bg);color:var(--wt-ink);font:14px system-ui,sans-serif;padding:16px}.mw-result-inner{max-width:500px;margin:auto;display:grid;gap:12px;padding-bottom:24px}.mw-result h2,.mw-result p{margin:0;text-align:center}.mw-result-card{border:1px solid var(--wt-accent);border-radius:22px;background:var(--wt-panel);padding:14px;text-align:center}.mw-result-card strong{display:block;font:italic bold 27px Georgia,serif;margin-top:5px}.mw-result-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.mw-result-actions{display:flex;gap:8px;flex-wrap:wrap}.mw-result-actions button{flex:1}.mw-result-history{display:grid;gap:8px}.mw-result-history article{border-bottom:1px solid var(--wt-accent);padding:8px;text-align:left}.mw-result .mw-map-overlay{z-index:1200}
`;
export function WalkResult({result,onClose,fever}){
 const [map,setMap]=useState(false),[historyOpen,setHistoryOpen]=useState(false),[msg,setMsg]=useState('');
 const key=result.owner?'mkt-walk-history-v1:'+result.owner:null;
 const [history,setHistory]=useState([]);
 const palette=(()=>{try{return WALK_THEMES.find(t=>t[0]===localStorage.getItem('mkt-walk-theme'))||WALK_THEMES[0];}catch{return WALK_THEMES[0];}})();
 useEffect(()=>{if(!key)return;try{const raw=JSON.parse(localStorage.getItem(key)||'[]');const old=Array.isArray(raw)?raw:[];const {route,owner,...record}=result;const next=[record,...old.filter(r=>r&&r.id!==record.id)].slice(0,50);localStorage.setItem(key,JSON.stringify(next));setHistory(next);}catch{setMsg('端末への履歴保存ができませんでした。');}},[key,result]);
 const fields=[['歩行距離',number(result.km,3)+' km'],['経過時間',timeLabel(result.elapsed)],['歩数',finite(result.steps)?Math.floor(result.steps).toLocaleString('ja-JP'):'計測なし'],['平均速度（有効区間）',number(result.speed,1)+' km/h'],['消費エナジー',number(result.energy,2)+' E']];
 const shareText=['MKT WORLD | WALK COMPLETE','今回の獲得: '+number(result.reward,2)+' MKW',...fields.map(([a,b])=>a+': '+b)].join('\n');
 async function share(){try{if(navigator.share){await navigator.share({title:'MKT WORLD',text:shareText});}else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(shareText);setMsg('結果をコピーしました。');}else{setMsg('共有非対応です。下の結果テキストをコピーしてください。');}}catch(e){if(e?.name!=='AbortError')setMsg('共有できませんでした。結果テキストをコピーしてください。');}}
 const pct=finite(fever?.percent)?Math.min(100,fever.percent):null;
 const liveFever=fever?.active?100:pct;
 const display=[finite(result.reward)?'+'+number(result.reward,2)+' MKW':'— MKW',...fields.map(f=>f[1]),fever?.active?'100%':pct===null?'—':`${pct}%`];
 return <section className="mw-result mw-result-v19" style={{'--wt-bg':palette[2],'--wt-panel':palette[3],'--wt-accent':palette[4],'--wt-ink':palette[5]}}> <style>{EXTRA_CSS}</style><style>{RESULT_V19_CSS}</style><div className="mw-result-inner"><div className="rv19-art" aria-label="歩行結果">
 <img className="rv19-bg" src={resultArtV19} alt="桜の歩行完了画面"/>
 {display.map((v,i)=><div key={i} className={'rv19-value rv19-v'+i} aria-label={(i===0?'今回の獲得報酬':i===6?'現在のフィーバー蓄積率':fields[i-1][0])+': '+v}>{v}</div>)}
 <div className="rv19-track" role="progressbar" aria-label="フィーバー蓄積率" aria-valuemin={0} aria-valuemax={100} aria-valuenow={liveFever??undefined}><span style={{width:`${liveFever??0}%`}}/></div>
 <button className="rv19-map" type="button" disabled={!result.route?.length} onClick={()=>setMap(true)} aria-label="GPSルートを表示"/>
 <button className="rv19-share" type="button" onClick={share} aria-label="結果を共有"/>
 <button className="rv19-home" type="button" onClick={onClose} aria-label="ホームへ戻る"/>
 <button className="rv19-history" type="button" onClick={()=>setHistoryOpen(v=>!v)} aria-expanded={historyOpen} aria-label="歩行履歴"/>
 </div>
 {historyOpen&&<div className="mw-result-card mw-result-history">{history.length?history.map(r=><article key={r.id}>{new Date(r.at).toLocaleString('ja-JP')}<br/>{number(r.km,3)} km ・ {number(r.reward,2)} MKW</article>):'履歴なし'}</div>}

 {msg&&<><p role="status">{msg}</p><textarea readOnly value={shareText} aria-label="共有用テキスト" rows={7}/></>}
 </div>{map&&<WalkingMap routePoints={result.route} onClose={()=>setMap(false)}/>}</section>;
}

const WALK_V17_CSS = `
/* MKT NO127 rarity card */
.mw-walking .mw-shoe{
 --shoe-edge:#bfc3cc;
 --shoe-fill:#edf0f3;
 --shoe-ink:#555963;
 min-width:0;
 padding:3px;
 border:1.5px solid var(--shoe-edge);
 border-radius:12px;
 background:#fff9;
}
.mw-walking .mw-shoe[data-rarity="UNCOMMON"]{
 --shoe-edge:#68b98c;--shoe-fill:#e1f5e8;--shoe-ink:#28794d;
}
.mw-walking .mw-shoe[data-rarity="RARE"]{
 --shoe-edge:#659be5;--shoe-fill:#e4eeff;--shoe-ink:#3265ae;
}
.mw-walking .mw-shoe[data-rarity="SUPERRARE"]{
 --shoe-edge:#b68be2;--shoe-fill:#f1e3ff;--shoe-ink:#8143b7;
}
.mw-walking .mw-shoe[data-rarity="LEGENDARY"]{
 --shoe-edge:#d9b455;--shoe-fill:#fff0bd;--shoe-ink:#8b681a;
 box-shadow:0 0 5px #e8c96888;
}
.mw-walking .mw-shoe .mw-shoe-image{
 border-color:var(--shoe-edge)!important;
 width:100%!important;
}
.mw-walking .mw-shoe .mw-shoe-caption{
 display:flex!important;
 flex-wrap:wrap!important;
 white-space:normal!important;
 overflow:visible!important;
 gap:2px!important;
}
.mw-walking .mw-shoe .mw-shoe-caption span{
 background:var(--shoe-fill)!important;
 color:var(--shoe-ink)!important;
 overflow:visible!important;
 white-space:normal!important;
 font-size:clamp(8px,2.2vw,11px)!important;
}
.mw-walking .mw-shoe .mw-shoe-name,
.mw-walking .mw-shoe .mw-shoe-id{
 white-space:normal!important;
 overflow-wrap:anywhere!important;
 overflow:visible!important;
 text-overflow:clip!important;
}

.mw-walking[data-walk-theme="pink"]{background:#f9e5e9 url("${walkingBackground}") center center / cover no-repeat;color:#69263e}
.mw-walking .mw-serif{font-family:system-ui,-apple-system,sans-serif;font-style:normal;font-weight:800;font-variant-numeric:tabular-nums}
.mw-walking .mw-shell{gap:clamp(7px,1.3cqh,12px);padding:8px 12px max(12px,env(safe-area-inset-bottom))}
.mw-walking[data-walk-theme="pink"] :is(.mw-panel,.mw-v3-dial){background:linear-gradient(145deg,#fffaf5df,#fce7efcf);border:1.5px solid #fff;box-shadow:0 0 8px #fffd,0 4px 12px #a75a7920;border-radius:19px}
.mw-walking[data-walk-theme="pink"] :is(.mw-back,.mw-theme-toggle,.mw-round:not(.mw-pause)){background:linear-gradient(145deg,#fff,#f9deeb);border:1.5px solid #fff;box-shadow:0 0 7px #fff,0 4px 9px #9b4b6d28}
.mw-walking[data-walk-theme="pink"] .mw-gps-inline{background:#e5faed;border-radius:20px;padding:5px 7px;color:#287657}
.mw-walking .mw-v3-top{min-height:112px;padding:10px 7px}
.mw-walking .mw-v3-top .mw-energy,.mw-walking .mw-walk-distance{border-color:#d7a3b744}
.mw-walking .mw-shoe-caption{border:0;gap:3px;font:800 clamp(8px,2.4vw,11px) system-ui;overflow:visible}
.mw-walking[data-walk-theme="pink"] .mw-shoe-caption span{background:#edf0f3;color:#69263e;border-radius:8px}
.mw-walking .mw-shoe-image{margin:3px auto;width:85%;border:1px solid #bfc3cc;border-radius:9px;overflow:hidden}
.mw-walking .mw-shoe-image img{object-fit:contain;filter:none}
.mw-shoe-name{font-size:clamp(10px,3vw,13px);font-weight:800;overflow-wrap:anywhere;line-height:1.2}
.mw-shoe-id{font-size:9px;line-height:1.2;overflow-wrap:anywhere}
.mw-walking .mw-v3-reward{flex:1 0 auto;min-height:90px;padding:8px 0;gap:14px;align-items:center}
.mw-walking .mw-v3-reward .mw-coin{width:clamp(60px,12cqh,82px);height:auto;aspect-ratio:1;display:block;object-fit:contain}
.mw-walking .mw-v3-amount{font-size:clamp(32px,12vw,61px);line-height:1;letter-spacing:-.035em;margin:0;font-weight:850}
.mw-walking[data-walk-theme="pink"] .mw-v3-amount{color:#b72f69;text-shadow:0 2px 0 #fff,0 4px 8px #c15b8b44}
.mw-walking .mw-v3-amount span{line-height:1;vertical-align:middle}
.mw-walking .mw-v3-meters{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:10px}
.mw-walking .mw-v3-dial-svg{height:clamp(78px,16cqh,135px);filter:drop-shadow(0 0 2px #fff)}
.mw-walking[data-walk-theme="pink"] .mw-v3-range{background:transparent}
.mw-walking .mw-v3-stats strong{font-size:clamp(23px,5cqh,31px)}
.mw-walking .mw-mini-coin{width:25px;height:25px;flex:none;object-fit:contain}
.mw-walking .mw-v3-balance{display:flex;align-items:center;gap:8px}.mw-walking .mw-v3-balance>span{margin-right:auto}
.mw-walking[data-walk-theme="pink"] .mw-track>div{background:linear-gradient(90deg,#db4e8b,#f69ab7);box-shadow:inset 0 1px 2px #fff9}
.mw-walking[data-walk-theme="pink"] .mw-dura .mw-track>div{background:linear-gradient(90deg,#a275db,#cba8f1)}
.mw-walking[data-walk-theme="pink"] .mw-controls{background:transparent}
.mw-walking .mw-controls{position:relative;bottom:auto;gap:clamp(15px,6vw,23px)}
.mw-walking .mw-controls .mw-round{aspect-ratio:1;height:auto;min-height:44px}
.mw-walking[data-walk-theme="pink"] .mw-controls .mw-pause{background:linear-gradient(145deg,#ffb6d0,#d7417e 55%,#a82d65);border:2px solid #fff;color:white;box-shadow:0 0 0 2px #e2abc4,0 0 13px #fff,0 5px 12px #a64a7044}
@container(max-height:620px){.mw-walking .mw-v3-top{min-height:96px}.mw-walking .mw-v3-reward{min-height:75px}.mw-walking .mw-shell{gap:6px}}

/* MKT NO130 approved shoe design */
.mw-walking .mw-v3-top .mw-shoe[data-rarity]{
 border:0!important;
 background:transparent!important;
 box-shadow:none!important;
 padding:0!important;
}
.mw-walking .mw-v3-top .mw-shoe[data-rarity] .mw-shoe-image{
 border:1.5px solid var(--shoe-edge)!important;
 border-radius:9px!important;
 box-shadow:none!important;
 width:100%!important;
}
.mw-walking .mw-v3-top .mw-shoe[data-rarity] .mw-shoe-caption{
 border:0!important;
 background:transparent!important;
}
.mw-walking .mw-v3-top .mw-shoe[data-rarity] .mw-shoe-caption span{
 background:transparent!important;
 color:var(--wt-ink,#69263e)!important;
 box-shadow:none!important;
 border:0!important;
}

/* No.275 Shoe image background only */
.mw-walking .mw-v3-top .mw-shoe[data-rarity] .mw-shoe-image:has(> img){
 background-color:#fce4f3!important;
}

`;

const RESULT_V19_CSS = `
.mw-result.mw-result-v19{padding:0;background:#fce3ed;color:#8e164e;overflow:auto;overscroll-behavior:contain}
.mw-result-v19 .mw-result-inner{max-width:500px;width:100%;gap:8px;padding:0 0 env(safe-area-inset-bottom);margin:0 auto}
.rv19-art{position:relative;width:100%;aspect-ratio:709/1536;container-type:inline-size;isolation:isolate}
.rv19-bg{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.rv19-value{position:absolute;display:flex;align-items:center;justify-content:center;color:#a71958;font:bold italic 7.1cqw Georgia,serif;line-height:1;white-space:nowrap;font-variant-numeric:tabular-nums;letter-spacing:-.045em}
.rv19-v0{left:33%;top:20.9%;width:49%;height:4.8%;font-size:8cqw}
.rv19-v1{left:8%;top:33.3%;width:39%;height:4.2%}
.rv19-v2{left:55%;top:33.3%;width:37%;height:4.2%}
.rv19-v3{left:8%;top:42.8%;width:39%;height:4.2%}
.rv19-v4{left:55%;top:43%;width:37%;height:4.2%;font-size:6.7cqw}
.rv19-v5{left:8%;top:52.7%;width:39%;height:4.2%}
.rv19-v6{left:55%;top:51.7%;width:37%;height:3.4%;font-size:6.4cqw}
.rv19-track{position:absolute;left:56.3%;top:55.2%;width:33.8%;height:1.3%;border-radius:99px;background:#ded6da;overflow:hidden;box-shadow:inset 0 1px 3px #8a6c7c55}
.rv19-track span{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#ffc578,#ee884d)}
.mw-result-v19 .rv19-art button{position:absolute;background:transparent;border:0;padding:0;min-height:0;border-radius:12px;box-shadow:none;cursor:pointer;touch-action:manipulation}
.mw-result-v19 .rv19-art button:focus-visible{outline:3px solid #a71958;outline-offset:2px}
.mw-result-v19 .rv19-art button:active{background:#ffffff40}
.mw-result-v19 .rv19-art button:disabled{background:#ffffff70;cursor:default}
.rv19-map{left:5.5%;top:59%;width:44%;height:12.3%}.rv19-share{left:4.5%;top:82%;width:44%;height:5.8%}.rv19-home{left:50%;top:82%;width:45%;height:5.8%}.rv19-history{left:10%;top:89.4%;width:80%;height:5.1%}
.mw-result-v19 .mw-result-history{margin:0 12px;background:#fff8fc}.mw-result-v19 textarea{margin:0 12px}
`;
