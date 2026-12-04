# MKT WORLD – 開発プレビュー PWA

## GitHub Pages で公開
1. GitHubで `mkt-world` という Public リポジトリを作成し、READMEで初期化してください。
2. ZIPを解凍し、中の index.html、package.json、設定ファイル、src/、public/、.github/ を構造を維持したままアップロードし main にコミットします。READMEと.gitignoreも同梱しています。
3. Settings → Pages → Build and deployment → Source → GitHub Actions を選択します。
4. Actions → Deploy MKT WORLD to Pages → Run workflow → main → Run workflow。成功後、Settings → Pages の Visit site を開きます。
5. Android Chromeで公開URLを開き、右上の ⋮ → アプリをインストール（またはホーム画面に追加）を選びます。

スマホで .github フォルダをアップロードできないときは Add file → Create new file で `.github/workflows/deploy.yml` を作成し、同梱の deploy.yml の内容を貼り付けてコミットします。ソースはZIPのままアップロードしないでください。src と public の階層を維持します。

## PCローカル
Node.js 22を使用。`npm install` → `npm run dev`。`npm run build` → `npm run preview` でPWAビルドを確認できます。

## 注意
- 元のReact UIを保持し、Vite、Tailwind CSS、PWAマニフェスト・アイコン・サービスワーカーのビルド設定を追加しました。
- 初期ネットワークはDevnet。実際の資金を送らないでください。
- Wallet Standardレジストリと対応注入プロバイダを検出し、Ed25519署名を端末内で検証します。サーバー認証ではありません。通常のAndroid Chrome/PWAでMetaMaskが検出されない場合、公式MetaMask Connect SDKの追加実装が必要です。
- NFT発行・所有権取得・売買・送金・報酬配布・アカウントDB・データ永続化・ランキングは未実装です。GPSはNFT装備とエナジーが必要なため現状開始できません。画面消灯時のGPS計測も未対応です。
- 10万のデザインIDはNFTではなく、見た目の完全重複なしを保証していません。
- 公開用ソースはJSX構文検査済み。作業環境からnpmレジストリに接続できず依存取得、実ビルド、実機・ウォレット接続テストは未実施です。GitHub Actionsでビルド結果を確認してください。
- GitHub Pagesは試験公開向けです。商用取引を開始する前に適切なホスティングへ移行し、セキュリティ監査と法令確認を行ってください。
- 秘密鍵、シードフレーズ、秘密のAPIキーをGitHubやフロントエンドへ入れないでください。
