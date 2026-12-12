import {PremiumGachaConnection} from './premium-gacha-connection.js';
import React,{useState,lazy,Suspense} from 'react';
import App from './App.jsx';

const PremiumGacha=lazy(()=>import('./PremiumGacha.jsx'));

export default function PremiumGachaEntry(props){
  const [open,setOpen]=useState(false);
  const [connection,setConnection]=useState(null);

  const liveEnabled=
    import.meta.env.VITE_MKT_PREMIUM_GACHA_ENABLED==='1';

  return <>
    <PremiumGachaConnection.Provider value={setConnection}>
      <App {...props}/>
    </PremiumGachaConnection.Provider>

    {!open&&<button
      type="button"
      onClick={()=>setOpen(true)}
      style={{
        position:'fixed',
        right:14,
        bottom:'calc(92px + env(safe-area-inset-bottom,0px))',
        zIndex:40,
        border:'1px solid #edc9a5',
        borderRadius:25,
        padding:'10px 18px',
        background:'linear-gradient(135deg,#fff4dc,#e7adae)',
        color:'#513443',
        fontWeight:800,
        boxShadow:'0 4px 18px #37212a35'
      }}>
      ✦ ガチャ
    </button>}

    {open&&<Suspense fallback={
      <button onClick={()=>setOpen(false)}
        style={{
          position:'fixed',inset:0,zIndex:9999,
          background:'#211724',color:'#fff'
        }}>
        読み込み中… ×
      </button>
    }>
      <PremiumGacha
        key={connection ? 'connected':'disconnected'}
        liveEnabled={liveEnabled}
        connection={connection}
        onClose={()=>setOpen(false)}
      />
    </Suspense>}
  </>;
}
