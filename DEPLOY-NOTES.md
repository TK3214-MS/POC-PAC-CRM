# Power Apps Code Apps デプロイメモ

## デプロイ先

このアプリケーションは **Power Apps Code Apps** として Canvas App にデプロイします。

## デプロイ方式

### ✅ 推奨: pac code push

**理由:**
- 最もシンプル（10分で完了）
- Power Apps Code Apps の標準的な方法
- コマンド一発でデプロイ完了

**手順概要:**
```bash
# 1. 認証
pac auth create

# 2. 初期化（初回のみ）
pac code init

# 3. ビルド
pnpm build:prod

# 4. プッシュ
pac code push --environment <environment-id>
```

**詳細:** [QUICKSTART-DEPLOY.md](QUICKSTART-DEPLOY.md)

## pac code の主要コマンド

```bash
# Code Apps として初期化
pac code init

# Power Apps 環境にプッシュ
pac code push

# 特定の環境にプッシュ
pac code push --environment <environment-id>

# プッシュ履歴を確認
pac code list

# Code Component を削除
pac code delete --id <component-id>
```

## .pac/ フォルダ

`pac code init` 実行後、`.pac/` フォルダが作成されます：

```
.pac/
├── config.json       # Code Apps の設定
└── manifest.json     # コンポーネントのマニフェスト
```

**重要**: `.pac/` フォルダは `.gitignore` に追加してください。

## その他の方式（参考）

### Custom Page + Azure Static Web Apps

`pac code push` が使用できない環境や、CI/CD が必要な場合の代替方法。

**手順:**
1. React アプリをビルド (`pnpm build:prod`)
2. Azure Static Web Apps にデプロイ
3. Power Apps で Custom Page として URL を設定

**詳細:** [DEPLOYMENT.md](DEPLOYMENT.md) の「代替デプロイ方法」セクション

### Power Apps Studio 直接インポート

**手順:**
1. `pnpm build:prod`
2. `dist/` フォルダを zip に圧縮
3. Power Apps Studio で「Import component」
4. zip ファイルをアップロード

**制限:** ファイルサイズが大きいと失敗する可能性あり

## 環境変数

本番環境では `.env.production` に以下を設定：

```dotenv
# 必須
VITE_USE_MOCK_DATA=false
VITE_ENVIRONMENT_ID=<your-environment-id>
VITE_POWER_APPS_ENV_URL=https://your-org.crm7.dynamics.com

# Meeting Insights を使用する場合
VITE_ENTRA_CLIENT_ID=<your-client-id>
VITE_ENTRA_TENANT_ID=<your-tenant-id>
```

## 更新手順

コードを修正した後の再デプロイ：

```bash
# 方法1: 個別コマンド
pnpm deploy:check   # 型チェック + リント
pnpm build:prod     # 再ビルド
pac code push       # 再プッシュ

# 方法2: ワンライナー（推奨）
pnpm deploy         # 上記3つを自動実行
```

## 便利なスクリプト

```bash
# 開発サーバー
pnpm dev

# デプロイ前チェック（型チェック + リント）
pnpm deploy:check

# ワンコマンドデプロイ
pnpm deploy

# Power Apps Code Apps コマンド
pnpm pac:init       # 初期化
pnpm pac:push       # プッシュ
pnpm pac:list       # 一覧表示
```

## トラブルシューティング

### ユーザー情報が表示されない

- `.env.production` で `VITE_USE_MOCK_DATA=false` になっているか確認
- Power Apps 環境で認証が正しく設定されているか確認

### Meeting Insights が動作しない

- Entra ID の API アクセス許可が正しく設定されているか確認
- `OnlineMeetings.Read` と `Calendars.Read` のスコープが付与されているか確認

### CORS エラー

- `public/staticwebapp.config.json` で CORS 設定が正しいか確認
- Azure Static Web Apps の場合、設定が反映されているか確認

## 参考リンク

- [Power Apps Code Apps ドキュメント](https://learn.microsoft.com/power-apps/maker/canvas-apps/code-components-overview)
- [Azure Static Web Apps ドキュメント](https://learn.microsoft.com/azure/static-web-apps/)
- [Power Platform CLI リファレンス](https://learn.microsoft.com/power-platform/developer/cli/introduction)
