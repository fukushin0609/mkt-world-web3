import React, {useEffect, useRef} from 'react';
import {soleProfile, shadowField, alphaBounds, fitShoe} from './shoe-shadow.mjs';

// Display-only: the selected NFT image and its metadata are never modified.
export default function HomeShoeVisual({src, alt, onClick}) {
  const buttonRef=useRef(null),imageRef=useRef(null),canvasRef=useRef(null);
  useEffect(()=>{
    const button=buttonRef.current,img=imageRef.current,canvas=canvasRef.current,stage=button?.parentElement;
    if(!button||!img||!canvas||!stage)return;
    let disposed=false,frame=0,analysis=null,analysisImage=null,attempted=false;
    const clear=()=>{canvas.getContext('2d')?.clearRect(0,0,canvas.width,canvas.height);delete stage.dataset.shadowReady;};
    const resetFit=()=>{delete img.dataset.fitted;for(const k of ['width','height','left','top'])img.style.removeProperty('--shoe-'+k);};
    const schedule=()=>{if(!disposed&&!frame)frame=requestAnimationFrame(draw);};
    const analyze=(source)=>{
      const w=180,h=Math.max(1,Math.round(source.naturalHeight/source.naturalWidth*w));
      const c=document.createElement('canvas');c.width=w;c.height=h;
      const ctx=c.getContext('2d',{willReadFrequently:true});if(!ctx)return;
      ctx.drawImage(source,0,0,w,h);
      const pixels=ctx.getImageData(0,0,w,h).data,bounds=alphaBounds(pixels,w,h),profile=soleProfile(pixels,w,h);
      if(!bounds||!profile)return;
      analysis={bounds,profile};schedule();
    };
    function load(){
      if(disposed||!img.complete||!img.naturalWidth)return;
      img.dataset.loaded='true';
      if(!attempted){
        attempted=true;
        try{analyze(img);}catch {
          // Some remote NFT hosts deny canvas readback. Keep the original image visible;
          // request a CORS-readable copy solely for optional silhouette analysis.
          analysisImage=new Image();analysisImage.crossOrigin='anonymous';
          analysisImage.onload=()=>{if(!disposed){try{analyze(analysisImage);}catch {/* soft CSS fallback */}}};
          analysisImage.onerror=()=>{};
          analysisImage.src=img.currentSrc||img.src;
        }
      }
      schedule();
    }
    function draw(){
      frame=0;clear();
      if(disposed||!img.complete||!img.naturalWidth||img.hidden)return;
      img.dataset.loaded='true';
      if(!analysis)return; // CSS fallback is conditional on successful image load.
      const a=stage.getBoundingClientRect(),b=button.getBoundingClientRect();
      if(!a.width||!a.height||!b.width||!b.height)return;
      const fit=fitShoe(analysis.bounds,img.naturalWidth,img.naturalHeight,b.width,b.height);
      if(!fit)return;
      for(const k of ['width','height','left','top'])img.style.setProperty('--shoe-'+k,fit[k]+'px');
      img.dataset.fitted='true';
      const ratio=Math.min(2,window.devicePixelRatio||1),ow=Math.round(a.width*ratio),oh=Math.round(a.height*ratio);
      if(!ow||!oh)return;
      canvas.width=ow;canvas.height=oh;const ctx=canvas.getContext('2d');if(!ctx)return;
      try{
        const data=shadowField(analysis.profile,ow,oh,{x:(b.left-a.left+fit.left)*ratio,y:(b.top-a.top+fit.top)*ratio,width:fit.width*ratio,height:fit.height*ratio,pixelRatio:ratio});
        ctx.putImageData(new ImageData(data,ow,oh),0,0);
        stage.dataset.shadowReady='true';
      }catch {/* soft fallback */}
    }
    function error(){clear();resetFit();delete img.dataset.loaded;}
    resetFit();clear();delete img.dataset.loaded;
    img.addEventListener('load',load);img.addEventListener('error',error);
    const ro=typeof ResizeObserver==='undefined'?null:new ResizeObserver(schedule);ro?.observe(stage);
    window.addEventListener('resize',schedule,{passive:true});load();
    return ()=>{disposed=true;cancelAnimationFrame(frame);ro?.disconnect();window.removeEventListener('resize',schedule);img.removeEventListener('load',load);img.removeEventListener('error',error);if(analysisImage){analysisImage.onload=null;analysisImage.onerror=null;}clear();resetFit();delete img.dataset.loaded;};
  },[src]);
  return <>
    <button ref={buttonRef} type="button" className="h27931-shoe-button" onClick={onClick} aria-label="シューズ変更・育成ステータス確認">
      <img ref={imageRef} className="h27931-shoe-art" src={src} alt={alt}/>
    </button>
    <canvas ref={canvasRef} className="mkt-adaptive-shadow" aria-hidden="true"/>
  </>;
}
