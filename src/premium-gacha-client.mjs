export function createPremiumClient({
  api,
  getAuth
}){
  async function request(path,body={}){
    const auth=getAuth();

    if(!auth||
       typeof auth.url!=='string'||
       !/^[a-f0-9]{64}$/.test(auth.token)||
       !Number.isFinite(auth.expires)||
       Date.now()>=auth.expires){
      throw Error('ゲームへのログインが必要です');
    }

    const result=await api(
      auth.url,path,body,auth.token
    );

    if(getAuth()!==auth){
      throw Error('ログイン状態が変わりました');
    }

    if(result?.ok!==true){
      throw Error('ガチャ通信エラー');
    }

    return result.data;
  }

  return Object.freeze({
    status:()=>request('/gacha/status'),

    draw:kind=>{
      if(!['shoe','part'].includes(kind)){
        throw Error('INVALID_KIND');
      }

      return request('/gacha/draw',{kind});
    },

    inventory:()=>request(
      '/gacha/inventory',
      {limit:50,offset:0}
    )
  });
}
