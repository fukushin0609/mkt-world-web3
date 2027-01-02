import test from 'node:test';
import assert from 'node:assert/strict';
import {soleProfile,shadowField,alphaBounds,fitShoe} from './shoe-shadow.mjs';
function sample(w,h,sole) {
 const pixels=new Uint8ClampedArray(w*h*4);
 for(let x=0;x<w;x++)for(let y=2;y<=sole(x);y++)pixels[(y*w+x)*4+3]=255;
 return pixels;
}
test('transparent image creates no shoe bounds or shadow profile',()=>{
 const p=new Uint8ClampedArray(40*20*4);
 assert.equal(soleProfile(p,40,20),null);assert.equal(alphaBounds(p,40,20),null);
});
test('variable sole produces stronger contact shadow than its raised arch',()=>{
 const w=60,h=30,p=sample(w,h,x=>x<20||x>40?27:15);
 const b=soleProfile(p,w,h),placement={x:10,y:10,width:120,height:60,pixelRatio:1};
 const f=shadowField(b,160,100,placement),ground=10+(b.ground+.5)/h*60;
 const alpha=(x,y)=>f[(y*160+x)*4+3],line=Math.round(ground+4);
 assert(alpha(30,line)>alpha(70,line)*2);
 assert(alpha(30,line)>0&&alpha(30,line)<100);
 for(let y=0;y<Math.ceil(ground);y++)for(let x=0;x<160;x++)assert.equal(alpha(x,y),0);
});
test('alpha fitting keeps visible shoe contained despite transparent padding',()=>{
 const p=new Uint8ClampedArray(100*100*4);
 for(let y=40;y<90;y++)for(let x=15;x<85;x++)p[(y*100+x)*4+3]=255;
 const b=alphaBounds(p,100,100),f=fitShoe(b,1000,1000,300,150);
 assert(f.left+b.left*f.width>=0);assert(f.left+b.right*f.width<=300);
 assert(f.top+b.top*f.height>=0);assert(Math.abs(f.top+b.bottom*f.height-147.75)<.001);
});
