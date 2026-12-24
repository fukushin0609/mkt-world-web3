const prefix='data:image/webp;base64,';
// Chrome may attach ICC metadata (VP8X + ICCP). Keep only the opaque image chunk.
export function normalizeCanvasWebp(data){
  if(typeof data!=='string'||!data.startsWith(prefix))throw Error('WebP圧縮非対応');
  const raw=Uint8Array.from(atob(data.slice(prefix.length)),c=>c.charCodeAt(0));
  const view=new DataView(raw.buffer);
  const four=(i)=>String.fromCharCode(...raw.subarray(i,i+4));
  if(raw.length<20||four(0)!=='RIFF'||four(8)!=='WEBP'||view.getUint32(4,true)!==raw.length-8)throw Error('WebP形式エラー');
  let payload=null;
  for(let i=12;i<raw.length;){
    if(i+8>raw.length)throw Error('WebP形式エラー');
    const tag=four(i),n=view.getUint32(i+4,true),end=i+8+n+(n%2);
    if(end>raw.length)throw Error('WebP形式エラー');
    if(tag==='VP8 '||tag==='VP8L'){
      if(payload)throw Error('WebP形式エラー');
      payload=raw.slice(i,end);
    }else if(!['VP8X','ICCP','EXIF','XMP '].includes(tag))throw Error('静止画像を選択してください。');
    i=end;
  }
  if(!payload)throw Error('WebP形式エラー');
  const out=new Uint8Array(12+payload.length);out.set(raw.subarray(0,12));out.set(payload,12);new DataView(out.buffer).setUint32(4,out.length-8,true);
  let text='';for(const n of out)text+=String.fromCharCode(n);
  return prefix+btoa(text);
}
