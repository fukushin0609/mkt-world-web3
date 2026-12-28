// No.497: normal item stat preview. Does not mutate shoe points, rewards or awakening data.
const fixed=Object.freeze([2,4,6,9,12,16,22,30,40,55,75,100,140,200,300]);
const rate=Object.freeze([5,10,20,30,45,60,80,100,130,170,220,300,400,550,750]);
const types=Object.freeze(['boost','radar','vitality','ward']);
const attrs=Object.freeze(['efficiency','luck','comfort','resilience']);
const labels=Object.freeze(['Efficiency','Luck','Comfort','Resilience']);
function index(item){return types.indexOf(item?.type);}
function valid(item){return index(item)>=0&&Number.isInteger(item.level)&&item.level>=1&&item.level<=15;}
export function statItemLabel(item){if(!valid(item))return '能力未確認';const n=item.level-1;return `${labels[index(item)]} +${fixed[n]} / 基礎 +${rate[n]}%`;}
export function equipmentStatBonuses(profile,data){
 const out={};
 if(!profile||typeof profile.assetId!=='string'||!profile.assetId||data?.shoeAssetId!==profile.assetId||!Array.isArray(data.items))return out;
 const seen=new Set();
 for(const item of data.items){
  if(!valid(item))continue;
  const i=index(item),k=attrs[i],b=profile.base?.[k];
  if(item.slot!==i||item.shoe_asset_id!==profile.assetId||seen.has(i)||!Number.isFinite(b)||b<0||!Number.isFinite(profile.stats?.[k]))continue;
  seen.add(i);const n=item.level-1;out[k]=Math.round((fixed[n]+b*rate[n]/100)*100)/100;
 }
 return out;
}
