import React,{useEffect,useState,useRef} from 'react';
import {gameApi} from './game-api.js';
import {UserRound,Camera} from 'lucide-react';
import './player-profile.css';
import {normalizeCanvasWebp} from './profile-image.mjs';
export function validAvatar(v){return typeof v==='string'&&v.startsWith('data:image/webp;base64,')&&v.length<=32791;}
export function usePlayerProfile(session,getAuth,serverUrl){
  const [loaded,setLoaded]=useState(null);
  const [error,setError]=useState('');
  const [revision,setRevision]=useState(0);
  const auth=getAuth();
  const token=auth?.wallet===session?.wallet&&auth?.url===serverUrl&&auth?.expires>Date.now()?auth.token:null;
  useEffect(()=>{
    let alive=true;setError('');setLoaded(null);
    if(token)gameApi(serverUrl,'/game/player-profile/get',{},token).then(data=>{if(alive&&getAuth()?.token===token)setLoaded({token,data});}).catch(()=>{if(alive)setError('プロフィールを取得できません。');});
    return()=>{alive=false;};
  },[token,serverUrl,revision]);
  const profile=token&&loaded?.token===token?loaded.data:null;
  async function save(data){
    if(!token||getAuth()?.token!==token)throw Error('ゲーム認証を確認してください。');
    const result=await gameApi(serverUrl,'/game/player-profile/save',data,token);
    if(getAuth()?.token!==token)throw Error('アカウントが変更されました。');
    setLoaded({token,data:result});return result;
  }
  return {profile,error,ready:!!token&&!!profile,authenticated:!!token,save,retry:()=>setRevision(v=>v+1)};
}
async function resizeAvatar(file){
  if(!file||!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>12*1024*1024)throw Error('12MB以下のJPEG・PNG・WebP画像を選択してください。');
  const url=URL.createObjectURL(file);
  try{
    const img=new Image();img.src=url;await img.decode();
    if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>40000000)throw Error('画像サイズが大きすぎます。');
    const side=Math.min(img.naturalWidth,img.naturalHeight);
    const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
    const ctx=canvas.getContext('2d',{alpha:false});ctx.fillStyle='#fff5fa';ctx.fillRect(0,0,256,256);
    ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,256,256);
    for(const quality of [.86,.72,.58,.44,.3,.18]){
      const data=normalizeCanvasWebp(canvas.toDataURL('image/webp',quality));
      if(validAvatar(data))return data;
    }
    throw Error('画像を圧縮できませんでした。');
  }finally{URL.revokeObjectURL(url);}
}
export function PlayerProfileEditor({controller}){
  const {profile,ready,error,save,retry}=controller;
  const [name,setName]=useState(''),[avatar,setAvatar]=useState(null),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
  const lock=useRef(false), fileInput=useRef(null);
  useEffect(()=>{setName(profile?.nickname||'');setAvatar(profile?.avatar||null);},[profile]);
  async function run(fn){if(lock.current)return;lock.current=true;setBusy(true);setMessage('');try{await fn();}catch(e){setMessage(e.message||'処理に失敗しました。');}finally{lock.current=false;setBusy(false);}}
  return <div className="mkt-profile-editor mkt250-editor">
    <div className="mkt250-avatar-area">
      <button type="button" className="mkt250-avatar-button" aria-label="写真を変更" disabled={!ready||busy} onClick={()=>fileInput.current?.click()}>
        <span className="mkt-profile-photo">{validAvatar(avatar)?<img src={avatar} alt="プロフィール写真"/>:<UserRound aria-hidden="true"/>}</span>
        <span className="mkt250-camera"><Camera aria-hidden="true"/></span>
      </button>
      <span className="mkt250-photo-hint">タップして写真を変更</span>
    </div>
    {!ready?<><p role="status">{error||'プロフィール取得中…'}</p>{error&&<button type="button" onClick={retry}>再取得</button>}</>:<>
    <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" hidden disabled={busy} onChange={e=>{const file=e.target.files?.[0];e.target.value='';if(file)void run(async()=>setAvatar(await resizeAvatar(file)));}}/>
    <label className="mkt250-name">プレイヤー名<input value={name} maxLength={40} disabled={busy} onChange={e=>setName(e.target.value)} placeholder="プレイヤー名を入力"/></label>
    <p className="mkt250-privacy">保存した名前と写真はランキング参加者に表示されます。</p>
    <button type="button" className="mkt-profile-save" disabled={busy||!name.trim()} onClick={()=>void run(async()=>{await save({nickname:name,avatar});setMessage('プロフィールを保存しました。');})}>{busy?'処理中…':'保存する'}</button>
    <button type="button" className="mkt250-remove" disabled={busy||!avatar} onClick={()=>setAvatar(null)}>写真を削除</button></>}
    {message&&<p role="status">{message}</p>}
  </div>;
}
