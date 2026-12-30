import {PremiumGachaConnection} from './premium-gacha-connection.js';
import React,{useState,useEffect,lazy,Suspense} from 'react';
import App from './App.jsx';

const PremiumGacha=lazy(()=>import('./PremiumGacha.jsx'));

export default function PremiumGachaEntry(props){
  const [open,setOpen]=useState(false);
  const [connection,setConnection]=useState(null);
  useEffect(()=>{
    const show=()=>setOpen(true);
    window.addEventListener('mkt:open-gacha',show);
    return ()=>window.removeEventListener('mkt:open-gacha',show);
  },[]);

  const liveEnabled=
    import.meta.env.VITE_MKT_PREMIUM_GACHA_ENABLED==='1';

  return <>
    <PremiumGachaConnection.Provider value={setConnection}>
      <App {...props}/>
    </PremiumGachaConnection.Provider>

    {open&&<Suspense fallback={
      <button type="button" className="mkt-loading" onClick={()=>setOpen(false)}>
        読み込み中…（タップで閉じる）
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
