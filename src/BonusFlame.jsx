import React from 'react';
// Bonus の共通アイコン(オレンジの炎)。
export default function BonusFlame({size='1em'}){
 return <svg className="mkt-bonus-flame" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
  <path d="M12.4 2c.6 3.6 6.6 6 6.6 12.2A7 7 0 0 1 5 14.4c0-3.3 2-5.3 3.3-6.3 0 1.9.8 3 1.8 3.5C9.6 8 10.6 4.5 12.4 2z" fill="#f28a2e"/>
  <path d="M12.3 11.6c2.3 2.2 3.4 3.7 3.4 5.5a3.6 3.6 0 0 1-7.2 0c0-1.7 1-3 2-3.8.1 1 .5 1.6 1 1.8 0-1.2.2-2.4.8-3.5z" fill="#ffd27a"/>
 </svg>;
}
