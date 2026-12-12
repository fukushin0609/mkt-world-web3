import React from 'react';

const colors={
  COMMON:'#b4becb',
  UNCOMMON:'#65db9b',
  RARE:'#68caff',
  'SUPER RARE':'#d4a0ff',
  LEGENDARY:'#ffe08a'
};

const attributes=[
  ['efficiency','効率','✦'],
  ['luck','幸運','◇'],
  ['resilience','耐久性','◆']
];

export default function GachaItemStats({item}){
  if(!item||
     !Object.hasOwn(colors,item.rarity)||
     !Number.isInteger(item.level)||
     item.level<1||
     item.level>30||
     !item.stats||
     attributes.some(([key])=>
       !Number.isInteger(item.stats[key])||
       item.stats[key]<0||
       item.stats[key]>100
     )){
    return null;
  }

  return <article
    className={
      'mktpg-statcard '+
      (item.rarity==='LEGENDARY'
        ?'legendary':'')
    }
    style={{'--item-color':colors[item.rarity]}}>

    <header className="mktpg-statheader">
      <span>
        {item.kind==='shoe'
          ?'👟 シューズ':'💎 パーツ'}
      </span>

      <strong>Lv.{item.level}</strong>
    </header>

    <h3>{item.rarity}</h3>

    {attributes.map(([key,label,symbol])=>
      <section
        className="mktpg-statline"
        key={key}>

        <div className="mktpg-statlabel">
          <span>{symbol} {label}</span>
          <strong>{item.stats[key]}</strong>
        </div>

        <div
          className="mktpg-statbar"
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={item.stats[key]}>

          <span style={{
            width:item.stats[key]+'%'
          }}/>

        </div>
      </section>
    )}

    <footer>
      最大Lv.30・テストアイテム
    </footer>

  </article>;
}
