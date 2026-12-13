// MKT WORLD art v2: deterministic DISPLAY artwork, not NFT metadata.
const palettes = [
 ['#fff4f8','#f4a3c5','#d9689d'],['#fff8ef','#e9aa8e','#b96b5c'],['#f6faff','#95bce9','#416bb5'],['#effcf7','#9ed9c3','#398b82'],['#fcf5ff','#c6a9ed','#805bb9'],['#fef9e8','#eed28a','#b08838'],['#343b50','#586582','#34cbe2'],['#353342','#68617e','#bc8df3'],['#333b42','#59666b','#ef785d'],['#e7eef2','#9aafbe','#49677b'],['#faf5f0','#c4aa96','#806253'],['#fff8fb','#e9a7b2','#a84065'],['#eef2ff','#9ba4f0','#4b54ab'],['#263e3d','#4c7971','#8be0b5'],['#f5f6fa','#afb4c2','#535d70'],['#fff8ed','#e9b8a1','#d28446'],['#f0fcff','#83c8d9','#287a9a'],['#312b39','#655067','#e78db8'],['#fff8e4','#d4be76','#78602e'],['#eaf5ec','#b2cb8f','#587b38']
];
const silhouettes = [ // heel height, tongue height, toe height, toe curvature, heel x
 [75,55,119,20,37],[62,42,122,15,34],[46,28,119,23,38],[82,62,111,30,33],[66,48,108,25,43],[52,37,126,13,31],[78,43,125,17,40],[60,31,114,26,36],[89,65,126,12,32],[43,35,109,30,41]
];
const panels = [
 'M57 142 Q100 101 170 131 L202 145Z','M65 145 L95 95 L127 103 L107 145Z','M57 144 Q87 117 127 111 Q162 112 193 143Z','M64 144 L79 105 L119 130 L155 108 L199 145Z','M53 145 Q79 85 112 119 T199 145Z','M70 144 L96 112 L158 112 L202 144Z','M52 145 L70 124 L152 103 L192 145Z','M68 144 Q86 132 102 99 L124 109 L156 144Z','M54 143 Q88 108 120 123 T206 136 L206 146Z','M63 143 L95 121 L123 103 L160 124 L193 143Z'
];
const motifs = [
 '<path d="M112 123 C104 110 89 120 99 132 L112 142 125 130 C134 117 120 111 112 123Z"/>',
 '<path d="M89 139 L109 112 L121 112 L102 139Z M114 139 L134 112 L146 112 L127 139Z"/>',
 '<g transform="translate(122 127)">'+Array.from({length:5},(_,i)=>`<ellipse cy="-9" rx="5" ry="9" transform="rotate(${i*72})"/>`).join('')+'<circle r="3" fill="#fff"/></g>',
 '<path d="M82 132 L128 111 118 125 157 122 110 145 121 132Z"/>',
 '<path d="M84 135 Q108 111 133 128 T172 128 L167 134 Q144 146 123 133 T84 140Z"/>',
 '<path d="M120 110 L125 122 138 123 128 131 131 144 120 137 109 144 112 131 102 123 115 122Z"/>',
 '<path d="M91 127 L104 114 117 127 104 140Z M123 127 L136 114 149 127 136 140Z"/>',
 '<path d="M86 140 L112 114 138 140 128 140 112 124 96 140Z M139 140 L153 126 167 140Z"/>',
 '<path d="M85 130 Q103 111 123 130 T161 130" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="123" cy="139" r="4"/>',
 '<path d="M99 119 L110 128 121 115 132 128 143 119 138 139 H104Z"/>'
];
const permutation = Uint32Array.from({length:100000},(_,i)=>i);
let seed=0x72a19f34;
for(let i=99999;i>0;i--){ seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;const j=(seed>>>0)%(i+1);[permutation[i],permutation[j]]=[permutation[j],permutation[i]]; }
export function artTraits(id){
 if(!Number.isInteger(id)||id<1||id>100000) throw Error('Invalid design ID');
 let x=permutation[id-1];
 const digits=Array.from({length:5},()=>{const d=x%10;x=Math.floor(x/10);return d});
 const rank=id<=40000?0:id<=70000?1:id<=90000?2:id<=99000?3:4;
 const color=(Math.imul(id,0x45d9f3b)>>>0)%palettes.length;
 return {digits,rank,color};
}
export function shoeSvg(id,neutral=false){
 const {digits:[a,b,c,d,e],rank:actualRank,color}=artTraits(id);
 const rank=neutral?0:actualRank;
 const [main,sub,accent]=neutral?palettes[0]:palettes[color];
 const dark= !neutral && [6,7,8,13,17].includes(color);
 const [heel,tongue,toe,curve,hx]=silhouettes[a];
 const h=heel-2, t=tongue+4, toeY=toe+5, left=hx, bottom=149, sole=163+d, lift=d%2*3;
 const line=dark?'#303143':accent, metal=rank===4?'url(#gold)':rank===3?'url(#silver)':accent;
 const upper=`M${left} 149 C${left-5} 120 ${left+2} ${h+12} ${left+10} ${h} Q${left+14} ${h-6} ${left+23} ${h+4} C80 ${h+29} 98 ${h+13} 119 ${t+19} Q132 ${t+10} 146 ${t+22} C170 ${toeY-19} 188 ${toeY-8} 210 ${toeY-5} Q${250-curve/3} ${toeY-1} 254 144 L254 149Z`;
 const collar=`M${left+10} ${h} Q${left+14} ${h-6} ${left+23} ${h+4} C80 ${h+29} 98 ${h+13} 119 ${t+19} Q132 ${t+10} 146 ${t+22}`;
 const tonguePath=`M113 ${t+25} Q112 ${t+7} 131 ${t-3} Q141 ${t-9} 151 ${t+4} L177 ${toeY-10} L151 ${toeY-7}Z`;
 const heelPanel=`M${left+9} ${h+8} C${left+30} ${h+16} ${left+39} 119 ${left+42} 151 L20 151 L20 ${h}Z`;
 const toePanel=`M${190+b*2} 151 Q${198+b} ${toeY+5} ${233+b} ${toeY+2} Q260 ${toeY+4} 264 151Z`;
 const side=panels[b];
 const outsole=`M${left-2} 148 Q${left-7} 151 ${left-5} ${sole-5} Q${left-4} ${sole+2} ${left+10} ${sole+3} L235 ${sole+3} Q258 ${sole+1} 259 ${sole-7-lift} L259 148 Q250 145 242 148Z`;
 const laceCount=3+Math.floor(e/2), laceWidth=12+(e%2)*5;
 const laces=Array.from({length:laceCount},(_,i)=>{const f=(i+.4)/(laceCount+.2);const x=119+f*69,y=t+35+f*(toeY-t-23);return `<path d="M${x.toFixed(2)} ${y.toFixed(2)} q${laceWidth*.55} -5 ${laceWidth} -3"/>`}).join('');
 const stitch=rank>=1?`<path d="${side}" stroke="${line}" stroke-opacity=".30" stroke-width=".7" stroke-dasharray="2.2 2.8" transform="translate(0 -2)" fill="none"/>`:'';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290 205" fill="none"><defs>
 <linearGradient id="body" x1="15%" y1="0%" x2="72%" y2="100%"><stop stop-color="${dark?sub:'#fff'}"/><stop offset=".35" stop-color="${main}"/><stop offset=".78" stop-color="${main}"/><stop offset="1" stop-color="${sub}"/></linearGradient>
 <linearGradient id="panel" x1="10%" y1="0%" x2="85%" y2="100%"><stop stop-color="${sub}"/><stop offset=".48" stop-color="${sub}"/><stop offset="1" stop-color="${accent}"/></linearGradient>
 <linearGradient id="lace" x2="0%" y2="100%"><stop stop-color="${dark?accent:'#fff'}"/><stop offset=".7" stop-color="${sub}"/><stop offset="1" stop-color="${accent}"/></linearGradient>
 <linearGradient id="sole" x2="0%" y2="100%"><stop stop-color="#fff"/><stop offset=".24" stop-color="#fff"/><stop offset=".74" stop-color="#fff6fa"/><stop offset="1" stop-color="#dfc9d5"/></linearGradient>
 <linearGradient id="gold" x2="0%" y2="100%"><stop stop-color="#fff5cf"/><stop offset=".22" stop-color="#e0ae60"/><stop offset=".47" stop-color="#fff3b5"/><stop offset=".73" stop-color="#d59a45"/><stop offset="1" stop-color="#a76b32"/></linearGradient>
 <linearGradient id="silver" x2="0%" y2="100%"><stop stop-color="#fff"/><stop offset=".4" stop-color="#d4cfdf"/><stop offset=".63" stop-color="#fff"/><stop offset="1" stop-color="#a6a0bb"/></linearGradient>
 <radialGradient id="shadow"><stop stop-color="#8c506c" stop-opacity=".23"/><stop offset="1" stop-color="#8c506c" stop-opacity="0"/></radialGradient>
 <clipPath id="clip"><path d="${upper}"/></clipPath></defs>
 <ellipse cx="145" cy="${sole+10}" rx="125" ry="10" fill="url(#shadow)"/>
 <path d="${tonguePath}" fill="url(#body)" stroke="${line}" stroke-width="1.35" stroke-linejoin="round"/>
 <path d="${upper}" fill="url(#body)" stroke="${line}" stroke-width="1.35" stroke-linejoin="round"/>
 <g clip-path="url(#clip)">
 <path d="${heelPanel}" fill="url(#panel)" stroke="${line}" stroke-width="1.1"/>
 <path d="${side}" fill="url(#panel)" stroke="${metal}" stroke-width="${rank>=3?2.3:1.1}" stroke-linejoin="round"/>
 <path d="${toePanel}" fill="url(#panel)" stroke="${line}" stroke-width="1.05"/>
 <g fill="${rank===4?'url(#gold)':dark?accent:main}" color="${dark?accent:main}" stroke="${line}" stroke-width=".35">${motifs[c]}</g>
 ${stitch}
 <path d="M${left+12} ${h+13} Q${left+22} ${h+29} ${left+25} 132" stroke="#fff" opacity=".39" stroke-width="1.6" stroke-linecap="round"/>
 <path d="M${205+b} 143 Q224 ${toeY+8} 246 ${toeY+11}" stroke="#fff" opacity=".42" stroke-width="1.5" stroke-linecap="round"/>
 <path d="${collar}" stroke="${rank>=3?metal:sub}" stroke-width="5.5" stroke-linecap="round"/>
 <path d="${collar}" stroke="#fff" stroke-opacity=".75" stroke-width="2.2" stroke-linecap="round"/>
 ${rank>=3?`<path d="${heelPanel}" stroke="${metal}" stroke-width="2" fill="none"/><path d="${toePanel}" stroke="${metal}" stroke-width="1.6" fill="none"/>`:''}
 <g stroke="${line}" stroke-opacity=".5" stroke-width="6.8" stroke-linecap="round">${laces}</g><g stroke="url(#lace)" stroke-width="5.3" stroke-linecap="round">${laces}</g><g stroke="#fff" stroke-opacity=".42" stroke-width="1.2" stroke-linecap="round" transform="translate(0 -1.5)">${laces}</g></g>
 <path d="${outsole}" fill="url(#sole)" stroke="${line}" stroke-width="1.25"/>
 <path d="M${left+1} 151 Q145 155 251 150" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
 <path d="M${left+3} ${sole-4} Q145 ${sole-1} 251 ${sole-4-lift}" stroke="${rank>=3?metal:accent}" stroke-width="${2+(d%3)*.4}" stroke-linecap="round"/>
 ${d%2?`<path d="M${left+10} ${sole-9} H${left+33+d} M210 ${sole-9} H242" stroke="${accent}" opacity=".45" stroke-width="1.4" stroke-linecap="round"/>`:''}
 ${rank===4?`<path d="${collar}" stroke="url(#gold)" stroke-width="2.2" stroke-linecap="round"/>`:''}</svg>`;
}
