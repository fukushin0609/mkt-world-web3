export function soleProfile(pixels,w,h){
 const bottom=new Array(w).fill(-1);let ground=-1;
 for(let x=0;x<w;x++)for(let y=h-1;y>=0;y--){if(pixels[(y*w+x)*4+3]>140){bottom[x]=y;ground=Math.max(ground,y);break}}
 if(ground<0)return null;
 const smooth=bottom.map((v,x)=>{if(v<0)return -1;let a=0,n=0;for(let k=-2;k<=2;k++){const y=bottom[x+k];if(y>=0){a+=y;n++}}return a/n});
 return {bottom:smooth,ground,w,h};
}
export function shadowField(profile,outW,outH,placement){
 const {bottom,ground,w,h}=profile,{x,y,width,height,pixelRatio=1}=placement;
 const rgba=new Uint8ClampedArray(outW*outH*4),groundY=y+(ground+.5)/h*height;
 const rowStart=Math.max(0,Math.ceil(groundY)),rowEnd=Math.min(outH,Math.ceil(groundY+12*pixelRatio));
 // Use the visible sole span, not the transparent padding around the NFT.
 const first=bottom.findIndex(v=>v>=0),last=bottom.findLastIndex(v=>v>=0);
 const span=Math.max(1,last-first);

 for(let px=0;px<outW;px++){
  const u=(px-x)/width*w;
  if(u< -5||u>w+5)continue;
  // Average across the sole to avoid isolated jagged pixels. Farther parts cast broader, weaker shadows.
  let strength=0,spread=0,weight=0;
  for(let k=-5;k<=5;k++){
   const j=Math.round(u+k);
   const edgeWeight=Math.exp(-(k*k)/12);
   if(j<0||j>=w||bottom[j]<0){weight+=edgeWeight;continue}
   const gap=Math.max(0,(ground-bottom[j])/h*height);
   const contact=Math.exp(-gap/Math.max(2,height*.025));
   // The outer sole (heel and toe) receives a small, distance-sensitive
   // contact reinforcement; the arch/central shadow is unchanged.
   const edgeBand=Math.max(0,Math.min(1,(Math.abs(2*(j-first)/span-1)-.46)/.44));
   const endContact=edgeBand*Math.exp(-gap/Math.max(3*pixelRatio,height*.10));
   strength+=edgeWeight*(.035+.34*contact+.055*endContact);
   spread+=edgeWeight*((2.5+Math.min(gap/pixelRatio*.12,2.0)+.3*endContact)*pixelRatio);
   weight+=edgeWeight;
  }
  if(!weight||!strength)continue;
  const intensity=strength/weight,sigma=Math.max(2.5*pixelRatio,spread/weight);
  for(let py=rowStart;py<rowEnd;py++){
   const dy=py-groundY-3.8*pixelRatio,opacity=intensity*Math.exp(-dy*dy/(2*sigma*sigma))*Math.min(1,(py-groundY+.5)/pixelRatio);
   const i=(py*outW+px)*4;rgba[i]=112;rgba[i+1]=65;rgba[i+2]=49;rgba[i+3]=Math.round(255*opacity);
  }
 }
 return rgba;
}

// Fractional bounds from the same alpha sample used for the sole.
// Keeping the original image pixels avoids resampling or changing NFT art.
export function alphaBounds(pixels,w,h){
 let left=w,top=h,right=-1,bottom=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(pixels[(y*w+x)*4+3]>140){
  left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
 }
 if(right<left||bottom<top)return null;
 return {left:left/w,top:top/h,right:(right+1)/w,bottom:(bottom+1)/h};
}
export function fitShoe(bounds,naturalWidth,naturalHeight,boxWidth,boxHeight){
 if(!bounds||![naturalWidth,naturalHeight,boxWidth,boxHeight].every(n=>Number.isFinite(n)&&n>0))return null;
 const visibleW=(bounds.right-bounds.left)*naturalWidth,visibleH=(bounds.bottom-bounds.top)*naturalHeight;
 if(visibleW<=0||visibleH<=0)return null;
 const scale=Math.min(boxWidth*.96/visibleW,boxHeight*.96/visibleH),width=naturalWidth*scale,height=naturalHeight*scale;
 return {width,height,left:(boxWidth-visibleW*scale)/2-bounds.left*width,top:boxHeight*.985-bounds.bottom*height};
}
