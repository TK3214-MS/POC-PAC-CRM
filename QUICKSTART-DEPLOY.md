# POC-PAC-CRM クイックデプロイガイド

Power Apps Code Apps 環境へのデプロイを最短で行うためのクイックスタートガイドです。

## 🎯 デプロイ先

このアプリケーションは **Power Apps Code Apps** として Canvas App にデプロイします。  
`pac code push` コマンドを使用するシンプルな方法です。

## 📋 事前準備（5分）

### 1. 必要な情報を収集

Power Apps ポータルから以下の情報を取得してください：

```
□ Environment ID: ________________________________
□ Environment URL: https://________________________.crm7.dynamics.com
□ Tenant ID: _____________________________________
```

### 2. ツールのインストール確認

```bash
# Node.js 確認
node --version  # v18+ 必須

# pnpm 確認
pnpm --version  # v10+ 必須

# Power Platform CLI 確認
pac --version

# インストールされていない場合
brew install dotnet-sdk
dotnet tool install --global Microsoft.PowerApps.CLI.Tool
export PATH="$PATH:$HOME/.dotnet/tools"
```

### 3. Entra ID アプリ登録（Meeting Insights を使用する場合）

1. [Azure Portal](https://portal.azure.com) → Microsoft Entra ID → アプリの登録
2. 新規登録:
   - アプリ名: `POC-PAC-CRM`
   - アカウントの種類: 組織内のみ
3. API のアクセス許可を追加:
   - Microsoft Graph → 委任されたアクセス許可
   - `OnlineMeetings.Read`, `Calendars.Read`
   - 管理者の同意を付与
4. 以下をコピー:
```
□ Client ID: _____________________________________
```

### 4. Copilot Studio エージェント（任意 - デモを魅力的にする場合）

営業支援 AI エージェントを統合したい場合：

**✨ SSO 対応**: Power Apps デプロイ後は追加のサインイン不要！

1. [copilot-data/COPILOT-STUDIO-SETUP.md](copilot-data/COPILOT-STUDIO-SETUP.md) を参照
2. Copilot Studio で「CRM セールスアシスタント」を作成
3. データソースとして `copilot-data/customers.json` をアップロード
4. Settings → Authentication で「Microsoft で認証する」を選択
5. Channels → Web app or native app → 接続文字列をコピー
6. 接続文字列を記録:
```
□ Connection String: endpoint=https://...;botId=...;tenantId=...
```

**質問例:**
- 「注意が必要なコミュニケーションをピックアップして」
- 「一番決断が早そうな顧客は？」

**注意**: Power Apps 環境では Azure AD アプリ登録は不要です（SSO 自動対応）

詳細な設定手順は後でも可能です。

---

## 🚀 最速デプロイ手順（pac code push - 推奨）

この方法は最もシンプルで、Power Apps Code Apps の標準的なデプロイ方法です。

### Step 1: 認証

```bash
# Power Platform に認証
pac auth create

# 認証確認
pac auth list
```

### Step 2: 本番環境設定ファイルの作成

```bash
# プロジェクトルートで実行
cd /Users/tk3214/GitHub/POC-PAC-CRM

# 本番環境設定ファイルをコピー
cp .env.production.example .env.production
```

### Step 3: 環境変数を編集

`.env.production` ファイルを開いて、以下の値を実際の環境に合わせて更新：

```dotenv
# 必須項目
VITE_ENVIRONMENT_ID=<上記で取得した Environment ID>
VITE_POWER_APPS_ENV_URL=<上記で取得した Environment URL>

# Meeting Insights を使用する場合
VITE_ENTRA_CLIENT_ID=<上記で取得した Client ID>
VITE_ENTRA_TENANT_ID=<上記で取得した Tenant ID>

# Copilot Studio エージェント（任意、SSO 対応）
VITE_COPILOT_CONNECTION_STRING=<上記で取得した接続文字列>

# 注意: Power Apps 環境では Azure AD 設定は不要です（自動 SSO）

# 本番環境では MOCK データを無効化
VITE_USE_MOCK_DATA=false
```

### Step 4: Code Apps として初期化（初回のみ）

```bash
# Code Apps プロジェクトとして初期化
pac code init

# プロンプトに従って入力:
# - Name: POC-PAC-CRM
# - Entry point: dist/index.html
# - Framework: React
```

`.pac/` フォルダが作成されます（Git には含めない）。

### Step 5: ビルド

```bash
# 型チェックとリント
pnpm deploy:check

# 本番環境用ビルド
pnpm build:prod
```

✅ ビルドが成功すると、`dist/` フォルダに成果物が出力されます。

### Step 6: Power Apps 環境にプッシュ

```bash
# Power Apps 環境にコードをプッシュ
pac code push

# 初回は環境を指定
pac code push --environment <environment-id>
```

これだけで完了です！自動的に以下が行われます:
- ビルド成果物のアップロード
- Code Component としての登録
- Power Apps Studio で使用可能に

### Step 7: Power Apps Studio で使用

1. [Power Apps ポータル](https://make.powerapps.com) にアクセス
2. Canvas App を作成または既存のアプリを開く
3. Power Apps Studio で:
   - 「挿入」→「カスタム」→「Code components」
   - 「POC-PAC-CRM」を選択
4. コンポーネントを配置:
   - Width: `Parent.Width`
   - Height: `Parent.Height`
5. 保存して公開

---

## 🔄 更新手順

コードを修正した後の再デプロイ：

```bash
# 方法1: 個別コマンド
pnpm deploy:check   # 型チェック + リント
pnpm build:prod     # 再ビルド
pac code push       # 再プッシュ

# 方法2: ワンライナー
pnpm deploy         # 上記3つを自動実行
```

Power Apps Studio でアプリを開いている場合、コンポーネントが自動的に更新されます。

---

## 📦 代替デプロイ方法（参考）

### 方法: Custom Page + Azure Static Web Apps

`pac code push` が使用できない環境や、外部ホスティングが必要な場合の代替方法です。

#### 手順（15分）

**1. Azure Static Web Apps を作成**

[Azure Portal](https://portal.azure.com) にアクセスし、Static Web Apps リソースを作成：

- リソース名: `poc-pac-crm`
- プラン: Free
- リージョン: East Asia
- デプロイソース: 
  - **GitHub 連携**: リポジトリを選択（自動デプロイ）
  - **手動**: ローカルからアップロード

**2. ビルド設定（GitHub 連携の場合）**

自動生成される workflow ファイルを確認：

```yaml
app_location: "/"
api_location: ""
output_location: "dist"
```

**3. 手動デプロイの場合**

```bash
# Azure Static Web Apps CLI をインストール
npm install -g @azure/static-web-apps-cli

# デプロイ
cd dist
swa deploy --app-name poc-pac-crm
```

**4. デプロイ URL を取得**

```bash
# Azure CLI で URL を取得
az staticwebapp show \
  --name poc-pac-crm \
  --resource-group your-resource-group \
  --query "defaultHostname" \
  --output tsv
```

出力例: `https://poc-pac-crm-abc123.azurestaticapps.net`

**5. CORS 設定**

`dist/` フォルダに `staticwebapp.config.json` を作成（次回ビルド前に `public/` に移動）：

```json
{
  "navigationFallback": {
    "rewrite": "/index.html"
  },
  "globalHeaders": {
    "Access-Control-Allow-Origin": "https://apps.powerapps.com",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization"
  }
}
```

**6. Power Apps で Custom Page を作成**

1. [Power Apps ポータル](https://make.powerapps.com) にアクセス
2. 「+ 作成」→「Canvas app from blank」
3. アプリ名: `POC PAC CRM`、形式: タブレット
4. Power Apps Studio で:
   - 「新しい画面」→「空白」
   - 画面名: `Dashboard`
5. コントロールを追加:
   - 「挿入」→「メディア」→「IFrame」
   - IFrame の URL プロパティ: `"https://poc-pac-crm-abc123.azurestaticapps.net"`
   - Width: `Parent.Width`
   - Height: `Parent.Height`
6. 保存して公開

---

### 🅱️ 代替: Power Apps Studio で直接インポート

Azure へのデプロイが不要な場合の方法です。

#### 手順（5分）

**1. ビルドとパッケージング**

```bash
# 本番環境用ビルド
pnpm build:prod

# dist フォルダを zip に圧縮
cd dist
zip -r ../poc-pac-crm.zip .
cd ..
```

**2. Power Apps Studio でコンポーネントとして追加**

1. [Power Apps ポータル](https://make.powerapps.com) でアプリを作成
2. Power Apps Studio で:
   - 「挿入」→「カスタム」→「Import component」
   - `poc-pac-crm.zip` をアップロード
3. インポートされたコンポーネントをキャンバスに配置
4. プロパティ設定:
   - Width: `Parent.Width`
   - Height: `Parent.Height`
5. 保存して公開

**注意**: この方法は、Power Apps の制限によりファイルサイズが大きい場合に失敗する可能性があります。

---

### 🅲 pac CLI を使用（上級者向け）

#### 手順（15分）

**1. 認証**

```bash
# Power Platform に認証
pac auth create

# 認証確認
pac auth list
```

**2. Canvas App を作成**

```bash
# アプリを作成
pac canvas create --name "POC PAC CRM"
```

**3. パッケージ化とデプロイ**

```bash
# ビルド
pnpm build:prod

# .msapp ファイルに変換（エラーが出る場合あり）
pac canvas pack --sources ./dist --msapp ./poc-pac-crm.msapp
```

**注意**: `pac canvas` コマンドは現在、特定のディレクトリ構造を要求するため、エラーが発生する場合は Custom Page 方式を推奨します。

---

## ✅ デプロイ後の確認

### 1. アプリケーションの動作確認

ブラウザでデプロイした URL を開き、以下を確認：

- [ ] ダッシュボードが表示される
- [ ] サイドメニューが正しく表示される
- [ ] ユーザー情報がヘッダーに表示される（Power Apps 環境の場合）
- [ ] 顧客一覧が表示される
- [ ] Copilot ボタンが動作する

### 2. Power Apps での確認

Power Apps アプリに統合した後：

- [ ] アプリが正常に起動する
- [ ] Power Apps のユーザー情報が表示される
- [ ] ナビゲーションが動作する

### 3. トラブルシューティング

**問題**: ユーザー情報が表示されない

```bash
# .env.production を確認
cat .env.production | grep USE_MOCK_DATA

# false になっているか確認
VITE_USE_MOCK_DATA=false
```

**問題**: Meeting Insights が動作しない

```bash
# Entra ID の設定を確認
cat .env.production | grep ENTRA

# Client ID と Tenant ID が正しく設定されているか確認
```

---

## 🔄 更新手順

コードを修正した後の再デプロイ手順：

```bash
# 1. コードを修正

# 2. 型チェックとリント
pnpm deploy:check

# 3. 再ビルド
pnpm build:prod

# 4. デプロイ
# Azure Static Web Apps の場合: git push するだけ
# または手動でアップロード
```

---

## 📞 サポート

詳細な手順は [DEPLOYMENT.md](./DEPLOYMENT.md) を参照してください。

---

**所要時間**: 約15分（Azure リソース作成含む）  
**前提**: Node.js 18+, pnpm 10+ がインストール済み
