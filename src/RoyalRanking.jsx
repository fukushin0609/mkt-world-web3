import React,{useEffect,useState} from 'react';
import {Trophy,Crown,RefreshCw} from 'lucide-react';
import {gameApi} from './game-api.js';
import './royal-ranking.css';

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
          {period},auth.token
        );

        if(disposed)return;

        if(!Array.isArray(data?.items)||
           data.period!==period)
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

  },[session,serverUrl,period,refresh]);

  const data=result?.period===period?result:null;
  const players=data?.items||[];
  const me=data?.me;
  const podium=[1,0,2];

  return (
    <section className="rr-page">
      <header className="rr-header">
        <Crown size={30}/>
        <h2>ROYAL RANKING</h2>
        <small>SAKURA LEAGUE</small>
        <button className="rr-refresh"
          aria-label="ランキング更新"
          onClick={()=>setRefresh(v=>v+1)}>
          <RefreshCw size={17}/>
        </button>
      </header>

      <nav className="rr-tabs"
        aria-label="ランキング期間">
        {periods.map(([id,label])=>(
          <button key={id}
            aria-pressed={period===id}
            className={period===id?'selected':''}
            onClick={()=>setPeriod(id)}>
            {label}
          </button>
        ))}
      </nav>

      <div className="rr-podium">
        {podium.map(i=>{
          const player=players[i];

          return (
            <div key={i}
              className={'rr-podium-slot rr-place-'+i}>
              <div className="rr-avatar">
                {i===0?<Crown/>:<Trophy/>}
              </div>

              <strong>{player?.name||'—'}</strong>
              <small>{score(player,period)}</small>

              <div className="rr-podium-base">
                {player?.rank??i+1}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rr-personal">
        <div>
          <small>MY LEAGUE</small>
          <strong>{league?.league||'未確認'}</strong>
        </div>

        <div>
          <small>YOUR RANK</small>
          <strong>{me?`${me.rank} 位`:'— 位'}</strong>
          <Trend player={me}/>
        </div>

        <div>
          <small>MY SCORE</small>
          <strong>{score(me,period)}</strong>
        </div>
      </div>

      <div className="rr-list">
        <div className="rr-list-title">
          <strong>RANKING</strong>
          <small>{data?`${data.totalPlayers} 人`:'—'}</small>
        </div>

        {status==='loading'&&
          <p>ランキング取得中…</p>}

        {status==='guest'&&
          <p>ゲーム認証が必要です。ホームまたはウォレット画面でゲーム認証を完了してください。</p>}

        {status==='error'&&
          <p>ランキングを取得できません。更新ボタンで再試行してください。</p>}

        {status==='ready'&&!players.length&&
          <p>ランキング集計データ待機中</p>}

        {players.map((p,i)=>(
          <div key={i}
            className={'rr-player'+(p.isMe?' rr-me':'')}>
            <b>{p.rank}</b>
            <span>{p.name}{p.isMe?' (YOU)':''}</span>
            <strong>{score(p,period)}</strong>
            <Trend player={p}/>
          </div>
        ))}
      </div>

      {league&&
        <div className="rr-league-info">
          <strong>LEAGUE RULES</strong>
          <p>上位20% 昇格・下位20% 降格</p>
          <small>毎週月曜日更新・日本時間</small>
          <small>最低参加人数10人</small>
        </div>}
    </section>
  );
}
