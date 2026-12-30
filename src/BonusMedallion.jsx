import React from 'react';
import BonusFlame from './BonusFlame.jsx';
// ホームの Bonus 表示。蓄積ゲージは持たない。倍率・確率は未確定のため数値は表示しない。
export default function BonusMedallion(){
 return <div className="v3-gauge mkt-bonus-medallion" role="img" aria-label="Bonus 準備中">
  <div className="mkt-bonus-face"><BonusFlame size="34%"/><small>Bonus</small><strong>準備中</strong></div>
 </div>;
}
