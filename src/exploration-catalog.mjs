import {explorationArt,EXPLORATION_NAMES} from './exploration-equipment.mjs';
export const TYPES=Object.freeze(['boost','radar','vitality','ward']);
export function catalog(type='all',level=0){return TYPES.filter(t=>type==='all'||t===type).flatMap(t=>Array.from({length:15},(_,i)=>({type:t,level:i+1}))).filter(x=>level===0||x.level===level).map(x=>({...x,name:EXPLORATION_NAMES[x.type],art:explorationArt(x)}));}
export function effectLabel(type,level){if(!TYPES.includes(type)||!Number.isInteger(level)||level<1||level>15)return '';return ({boost:`MKW +${level}%`,radar:`探索値 +${level*2}`,vitality:`最大HP +${level*5}`,ward:`消耗軽減 ${level}%`})[type];}
