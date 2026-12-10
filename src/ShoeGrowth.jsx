import React from 'react';
export default function ShoeGrowth({profile:p,busy,onAction}){
 if(!p?.stats)return null;
 const button='rounded-xl bg-[#F5A3C7] px-3 py-2 font-bold disabled:opacity-40';
 return <section className="bg-[#FFF5F8] rounded-2xl border border-[#F5B8D0] p-3 space-y-2 text-[#793C5A]">
 <div className="flex justify-between font-bold"><span>{p.rarity} · Lv.{p.level}/30</span><span>HP {p.hp.toFixed(1)}%</span></div>
 <div className="text-sm">未配分ポイント：{p.points}</div>
 {Object.entries(p.stats).map(([k,v])=><div key={k} className="flex items-center justify-between"><span>{k} {v}（初期 {p.base[k]}）</span><button className={button} disabled={busy||p.points<1} onClick={()=>onAction('allocate',k)}>+1</button></div>)}
 <button className={button} disabled={busy||p.level>=30} onClick={()=>onAction('level')}>レベルアップ {p.level+1} MKW</button>{' '}
 <button className={button} disabled={busy||p.hp>=100} onClick={()=>onAction('heal')}>HP回復 {(Math.ceil((100-p.hp)*50)/100).toFixed(2)} MKW</button>
 </section>;
}
