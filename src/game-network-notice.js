const notices={
  offline:{
    icon:'!',
    color:'#ffc082',
    text:'ネットワーク接続が切断されました'
  },
  reconnecting:{
    icon:'↻',
    color:'#ffd37b',
    text:'サーバーに再接続しています…'
  },
  synced:{
    icon:'✓',
    color:'#8fe6ad',
    text:'歩行データの同期が完了しました'
  },
  stopped:{
    icon:'!',
    color:'#ffc082',
    text:'歩行セッションを確認してください'
  }
};

export function getNetworkNotice(
  previous,next
) {
  if(previous===next)
    return null;

  if(!Object.hasOwn(notices,next))
    return null;

  return {
    type:next,
    ...notices[next]
  };
}
