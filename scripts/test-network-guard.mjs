// テスト中の実通信を遮断する。fetch をモックするテストはこの関数を差し替えて使う。
globalThis.fetch = async input => {
  throw new Error('テスト中の実通信は禁止です: ' + String(input?.url ?? input));
};
