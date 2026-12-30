import React,{useEffect,useState} from 'react';
import {RefreshCw,CalendarDays,UserRound} from 'lucide-react';
import {gameApi} from './game-api.js';
import './royal-ranking.css';
import {validAvatar} from './PlayerProfile.jsx';

const periods=[
  ['daily','日間'],
  ['weekly','週間'],
  ['monthly','月間'],
  ['all','累計'],
  ['streak','継続']
];

function score(p,period){
  if(!p)return '—';
  return period==='streak'
    ?`${p.streak} 日`
    :`${(p.distanceMeters/1000).toFixed(2)} km`;
}

function Trend({player}){
  if(!player)return null;

  const labels={
    up:`▲ ${player.rankDelta}`,
    down:`▼ ${Math.abs(player.rankDelta)}`,
    same:'±0',
    new:'NEW'
  };

  return <span className={
    'rr-trend rr-'+player.trend
  }>{labels[player.trend]||'—'}</span>;
}

export default function RoyalRanking({session,serverUrl,getAuth}){
  const [period,setPeriod]=useState('weekly');
  const [metric,setMetric]=useState('mkw');
  const activeMetric=period==='streak'?'distance':metric;
  const [result,setResult]=useState(null);
  const [league,setLeague]=useState(null);
  const [status,setStatus]=useState('loading');
  const [refresh,setRefresh]=useState(0);

  useEffect(()=>{
    let disposed=false;

    setResult(null);
    setLeague(null);

    const auth=getAuth?.();

    if(!session?.wallet||
       auth?.wallet!==session.wallet||
       auth?.url!==serverUrl||
       !auth?.token||
       !Number.isFinite(auth.expires)||
       auth.expires<=Date.now()){
      setStatus('guest');
      return;
    }

    setStatus('loading');

    async function load(){
      try{
        const data=await gameApi(
          serverUrl,'/game/ranking',
          {period,metric:activeMetric},auth.token
        );

        if(disposed)return;

        if(!Array.isArray(data?.items)||
           data.period!==period||
           (activeMetric==='mkw'&&data.metric!=='mkw'))
          throw Error('Invalid ranking response');

        setResult(data);
        setStatus('ready');

      }catch{
        if(!disposed)setStatus('error');
      }
    }

    async function loadLeague(){
      try{
        const data=await gameApi(
          serverUrl,'/game/league',
          {},auth.token
        );

        if(!disposed&&typeof data?.league==='string')
          setLeague(data);

      }catch{
        if(!disposed)setLeague(null);
      }
    }

    void load();
    void loadLeague();

    return ()=>{disposed=true;};

  },[session,serverUrl,period,refresh,activeMetric]);

  const data=result?.period===period&&
    (result.metric||'distance')===activeMetric?result:null;
  const players=(data?.items||[]).slice(0,100);
  const me=data?.me;
  const art=import.meta.env.BASE_URL+'mkt-ranking-v5/';
  const label=periods.find(([id])=>id===period)?.[1];
  const coords=[{rank:2,x:42,y:247,ax:82,ay:95,aw:112},{rank:1,x:264,y:233,ax:290,ay:64,aw:138},{rank:3,x:481,y:254,ax:519,ay:108,aw:112}];
  const pos=(x,y,w,h)=>({left:`${x/709*100}%`,top:`${y/412*100}%`,width:`${w/709*100}%`,...(h?{height:`${h/412*100}%`}:{})});
  const days=p=>Number.isFinite(p?.streak)?`${p.streak}日`:'—';
  const hd=import.meta.env.BASE_URL+'ranking-v183/';
  // CSS変数内の相対URLはCSSの場所が基準になるため、ページ基準の絶対URLにする。
  const cssUrl=name=>typeof document==='undefined'?hd+name:new URL(hd+name,document.baseURI).href;
  const value=p=>activeMetric==='mkw'?
    (Number.isFinite(p?.earnedMKW)?
      p.earnedMKW.toLocaleString('en-US',{
        minimumFractionDigits:2,
        maximumFractionDigits:2
      })+' MKW':'—'):!p?'—':period==='streak'?days(p):Number.isFinite(p.distanceMeters)?`${(p.distanceMeters/1000).toFixed(2)} km`:'—';
  return <section className="rr-page rr-v5 rr-v198" style={{'--ranking-bg':`url(${cssUrl('background.webp')})`}}>
    <div className="rv-title"><img src={hd+'title.webp'} alt="RANKING MKT WORLD"/><button className="rv-refresh" onClick={()=>setRefresh(v=>v+1)} aria-label="ランキング更新"><RefreshCw size={17}/></button></div>
    <div className="rv-metric">
      <button aria-pressed={activeMetric==='mkw'}
        onClick={()=>{setMetric('mkw');if(period==='streak')setPeriod('weekly')}}>
        MKW獲得量
      </button>
      <button aria-pressed={activeMetric==='distance'}
        onClick={()=>setMetric('distance')}>
        歩行距離
      </button>
    </div>
    <div className="rv-period-background rv-hd-period"
       style={{'--ranking-tabs':`url(${cssUrl('tabs.webp')})`}}>
      <div className="rv-season">
      {period==='streak'?'継続日数':
       `${label} ${activeMetric==='mkw'?'MKW獲得':'歩行距離'}`}ランキング
    </div>
      <nav className="rv-tabs" aria-label="ランキング期間">{periods.map(([id,name])=><button key={id} aria-pressed={period===id} className={period===id?'active':''} onClick={()=>setPeriod(id)}>{name}</button>)}</nav>
    </div>
    {activeMetric==='mkw'?
    <div className="rv-hd-stage" aria-label="上位3名">
      <img src={hd+'podium.webp'} alt="金銀銅の表彰台"/>
      {players.filter(p=>p.rank<=3&&validAvatar(p.avatar)).map(p=><img key={p.rank} className={`mkt-podium-avatar rank-${p.rank}`} src={p.avatar} alt=""/>)}
      {[2,1,3].map(rank=>{
        const player=players.find(p=>p.rank===rank);
        return <div key={rank}
          className={`rv-hd-player rv-hd-place-${rank}`}>
          {player?.isMe&&<span className="rv-hd-you">あなた</span>}
          <span className="rv-hd-name">{player?.name||'—'}</span>
          <span className="rv-hd-score">
            {Number.isFinite(player?.earnedMKW)?
              player.earnedMKW.toLocaleString('en-US',{
                minimumFractionDigits:2,
                maximumFractionDigits:2
              }):'—'}
          </span>
          <span className="rv-hd-days">{days(player)}</span>
        </div>
      })}
    </div>:
    <div className="rv-stage" aria-label="上位3名">
      {['stage-background','podium-silver','podium-bronze','podium-gold'].map(n=><img key={n} className="layer" src={art+n+'.png'} alt=""/>)}
      {players.filter(p=>p.rank<=3&&validAvatar(p.avatar)).map(p=><img key={p.rank} className={`mkt-podium-avatar rank-${p.rank}`} src={p.avatar} alt=""/>)}
      {coords.map(c=>{const p=players.find(p=>p.rank===c.rank);return <div key={c.rank} className="rv-podium-data" style={pos(c.x,c.y,190)}><span className="pname">{p?.name||'—'}</span><div className="rv-score">{value(p)}</div><div className="rv-days"><CalendarDays className="rv-cal"/>{days(p)}</div></div>})}
    </div>}
    <div className="rv-summary"><div className="rv-stat"><label>あなたの順位</label><strong>{me?.rank??'—'}<small>位</small></strong><Trend player={me}/></div><div className="rv-stat"><label>{label}の記録</label><div className="rv-score">{value(me)}</div></div><div className="rv-stat"><label>継続日数</label><div className="rv-days"><CalendarDays className="rv-cal"/>{days(me)}</div></div></div>

    <div className="rv-list"><div className="rv-total">参加者 {data?.totalPlayers??'—'}人</div>
      {status==='loading'&&<p>ランキング取得中…</p>}
      {status==='guest'&&<p>ゲーム認証が必要です。ホームまたはウォレット画面でゲーム認証を完了してください。</p>}
      {status==='error'&&<p>ランキングを取得できません。更新ボタンで再試行してください。</p>}
      {status==='ready'&&!players.length&&<p>ランキング集計データ待機中</p>}
      {status==='ready'&&players.length>0&&!players.some(p=>p.rank>3)&&<p className="rv-empty">4位以降の参加者はまだいません</p>}
      {players.filter(p=>p.rank>3).map((p,i)=><React.Fragment key={p.rank??i}>{[11,51].includes(p.rank)&&<div className="rv-line">TOP{p.rank-1} ライン</div>}<div className={'rv-row'+(p.isMe?' me':'')}><span className="rv-rank">{p.rank}<small>位</small></span><span className="rv-avatar">{validAvatar(p.avatar)?<img src={p.avatar} alt=""/>:<UserRound/>}</span><span className="rv-namebox">{p.isMe&&<span className="rv-you">あなた</span>}<span className="rv-name">{p.name}</span><span className="rv-score">{value(p)}</span></span><span className="rv-days"><CalendarDays className="rv-cal"/>{days(p)}</span><Trend player={p}/></div></React.Fragment>)}
    </div>
  </section>;
}
