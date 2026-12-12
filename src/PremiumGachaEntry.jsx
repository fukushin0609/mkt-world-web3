import React,{useState,lazy,Suspense} from 'react';
import App from './App.jsx';

const PremiumGacha=lazy(()=>import('./PremiumGacha.jsx'));

export default function PremiumGachaEntry(props){
  const [open,setOpen]=useState(false);

  return <>
    <App {...props}/>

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
      <PremiumGacha onClose={()=>setOpen(false)}/>
    </Suspense>}
  </>;
}
