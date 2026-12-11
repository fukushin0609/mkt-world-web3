import React,{
  useEffect,
  useRef,
  useState
} from 'react';

import {createPortal}
from 'react-dom';

import {getNetworkNotice}
from './game-network-notice.js';

export default function NetworkNotice({
  active,
  recovering,
  recoveryStatus
}) {
  const [notice,setNotice]=useState(null);
  const [offline,setOffline]=useState(
    ()=>navigator.onLine===false
  );

  const last=useRef(null);
  const timer=useRef(null);

  useEffect(()=>{
    const update=()=>{
      setOffline(navigator.onLine===false);
    };

    window.addEventListener('online',update);
    window.addEventListener('offline',update);

    update();

    return ()=>{
      window.removeEventListener('online',update);
      window.removeEventListener('offline',update);
    };
  },[]);

  useEffect(()=>{
    if(!active){
      last.current=null;
      clearTimeout(timer.current);
      setNotice(null);
      return;
    }

    const next=offline
      ? 'offline'
      : recovering
        ? 'reconnecting'
        : recoveryStatus;

    if(!next)return;

    const message=getNetworkNotice(
      last.current,next
    );

    if(!message)return;

    last.current=next;

    clearTimeout(timer.current);

    setNotice(message);

    timer.current=setTimeout(()=>{
      setNotice(null);
    },3000);

  },[active,offline,recovering,recoveryStatus]);

  useEffect(()=>{
    return ()=>clearTimeout(timer.current);
  },[]);

  if(!active || !notice)return null;

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      style={{
        position:'fixed',
        zIndex:2147483000,
        bottom:'calc(env(safe-area-inset-bottom, 0px) + 100px)',
        left:'50%',
        transform:'translateX(-50%)',
        maxWidth:'calc(100vw - 30px)',
        width:'max-content',
        padding:'12px 18px',
        borderRadius:'28px',
        background:'rgba(55,48,55,0.94)',
        color:'#ffffff',
        display:'flex',
        alignItems:'center',
        gap:'10px',
        fontSize:'12px',
        fontWeight:700,
        boxShadow:'0 4px 18px rgba(0,0,0,0.18)',
        pointerEvents:'none'
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width:24,
          height:24,
          borderRadius:'50%',
          flexShrink:0,
          display:'grid',
          placeItems:'center',
          background:notice.color,
          color:'#40353e',
          fontSize:16
        }}
      >
        {notice.icon}
      </span>

      <span>{notice.text}</span>
    </div>,
    document.body
  );
}
