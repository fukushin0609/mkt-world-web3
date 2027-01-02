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
 assert(alpha(30,line)>0&&alpha(30,line)<140); assert(alpha(30,Math.round(ground))>alpha(30,line));
 for(let y=0;y<Math.max(0,Math.floor(ground-4));y++)for(let x=0;x<160;x++)assert.equal(alpha(x,y),0);
});
test('alpha fitting keeps visible shoe contained despite transparent padding',()=>{
 const p=new Uint8ClampedArray(100*100*4);
 for(let y=40;y<90;y++)for(let x=15;x<85;x++)p[(y*100+x)*4+3]=255;
 const b=alphaBounds(p,100,100),f=fitShoe(b,1000,1000,300,150);
 assert(f.left+b.left*f.width>=0);assert(f.left+b.right*f.width<=300);
 assert(f.top+b.top*f.height>=0);assert(Math.abs(f.top+b.bottom*f.height-147.75)<.001);
});

test('raised heel and toe get subtle extra shadow while the centre stays lighter when raised',()=>{
 const w=180,h=80,p=sample(w,h,x=>x<40||x>139||x>=75&&x<=104?65:71);
 const b=soleProfile(p,w,h),placement={x:10,y:10,width:180,height:80,pixelRatio:1};
 const f=shadowField(b,220,120,placement),ground=10+(b.ground+.5)/h*80;
 const line=Math.round(ground+4),alpha=x=>f[(line*220+x)*4+3];
 assert(alpha(27)>alpha(100),'raised heel should retain more shadow than equally raised centre');
 assert(alpha(173)>alpha(100),'raised toe should retain more shadow than equally raised centre');
 assert(alpha(27)<alpha(65),'raised heel should remain weaker than contact');
 assert(alpha(173)<alpha(135),'raised toe should remain weaker than contact');
 assert(alpha(0)===0&&alpha(219)===0,'no shadow beyond the shoe span');
 assert(alpha(27)<112&&alpha(173)<112,'soft opacity cap');
});
