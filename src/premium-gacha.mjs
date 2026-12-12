export const RATES = Object.freeze([
  Object.freeze({name:'COMMON',weight:6960,color:'#b4becb'}),
  Object.freeze({name:'UNCOMMON',weight:2500,color:'#65db9b'}),
  Object.freeze({name:'RARE',weight:400,color:'#68caff'}),
  Object.freeze({name:'SUPER RARE',weight:100,color:'#d4a0ff'}),
  Object.freeze({name:'LEGENDARY',weight:40,color:'#ffe08a'})
]);

export function selectRarity(n){
  if(!Number.isInteger(n)||n<0||n>=10000){
    throw new RangeError('Invalid draw');
  }
  for(const item of RATES){
    if(n<item.weight)return item;
    n-=item.weight;
  }
  throw new Error('Invalid probability');
}

export function previewDraw(){
  const a=new Uint32Array(1);
  do{
    globalThis.crypto.getRandomValues(a);
  }while(a[0]>=4294960000);
  return selectRarity(a[0]%10000);
}
