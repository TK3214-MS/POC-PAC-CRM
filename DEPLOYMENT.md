# POC-PAC-CRM デプロイメントガイド

このドキュメントでは、POC-PAC-CRM アプリケーションを **Power Apps Code Apps** として環境にデプロイする手順を説明します。

## 目次

1. [前提条件](#前提条件)
2. [環境設定](#環境設定)
3. [ビルド](#ビルド)
4. [Power Apps Code Apps へのデプロイ](#power-apps-code-apps-へのデプロイ) ⭐ 推奨
5. [代替デプロイ方法](#代替デプロイ方法)
6. [トラブルシューティング](#トラブルシューティング)

---

## 前提条件

### 必要なツール

1. **Node.js** (v18 以上)
   ```bash
   node --version  # v18.0.0 以上を確認
   ```

2. **pnpm** (v10 以上)
   ```bash
   pnpm --version  # インストールされていない場合は brew install pnpm
   ```

3. **Power Platform CLI** (pac CLI) ⭐ 必須
   ```bash
   # インストール確認
   pac --version
   
   # macOS の場合
   # 1. .NET SDK をインストール
   brew install dotnet-sdk
   
   # 2. Power Platform CLI をインストール
   dotnet tool install --global Microsoft.PowerApps.CLI.Tool
   
   # 3. PATH を設定（必要に応じて）
   export PATH="$PATH:$HOME/.dotnet/tools"
   ```

4. **Power Apps 環境へのアクセス権限**
   - システム管理者またはシステムカスタマイザーロール
   - アプリの作成・公開権限

### Power Apps 環境情報

以下の情報を事前に取得してください：

- **Environment ID**: Power Apps 環境の GUID
- **Environment URL**: Power Apps 環境の URL (例: `https://your-org.crm7.dynamics.com`)
- **Entra ID Client ID**: Azure AD アプリ登録のクライアントID（Meeting Insights 使用時）
- **Tenant ID**: Azure AD のテナントID

---

## 環境設定

### 1. 環境変数ファイルの作成

#### ローカル開発環境

```bash
# ローカル開発用の環境変数ファイルを作成
cp .env.local.example .env.local
```

`.env.local` を編集して、開発環境の設定を行います（MOCK データを使用）。

#### 本番環境（Power Apps デプロイ用）

```bash
# 本番環境用の環境変数ファイルを作成
cp .env.production.example .env.production
```

`.env.production` を編集して、以下の値を実際の環境に合わせて設定します：

```dotenv
# Power Platform Environment
VITE_ENVIRONMENT_ID=<your-environment-id>
VITE_APP_ID=<your-app-id>
VITE_POWER_APPS_ENV_URL=https://your-org.crm7.dynamics.com

# Power Apps Base URL
VITE_POWERAPPS_BASE_URL=https://apps.powerapps.com/play/e/<environment-id>/a/<app-id>

# Application Settings
VITE_APP_NAME=POC PAC CRM
VITE_APP_VERSION=1.0.0

# 本番環境では MOCK データを無効化
VITE_USE_MOCK_DATA=false

# API Settings (実際のバックエンド API URL)
VITE_API_BASE_URL=https://your-api.azurewebsites.net/api
VITE_API_TIMEOUT=30000

# Meeting Insights
VITE_MEETING_INSIGHTS_ENABLED=true
VITE_MEETING_INSIGHTS_DAYS_BACK=30
VITE_ENTRA_CLIENT_ID=<your-client-id>
VITE_ENTRA_TENANT_ID=<your-tenant-id>
VITE_ENTRA_REDIRECT_URI=https://apps.powerapps.com/play/e/<environment-id>/a/<app-id>

# Feature Flags
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_TELEMETRY=true

# Copilot Studio (営業支援 AI エージェント - Microsoft 365 Agents SDK)
VITE_COPILOT_CONNECTION_STRING=endpoint=https://xxx.0f.environment.api.powerplatform.com;botId=xxx;tenantId=xxx

# 注意: Power Apps 環境では SSO が自動的に有効になるため、Azure AD 設定は不要です
```

### 2. 環境変数の取得方法

#### Environment ID の取得

1. [Power Apps ポータル](https://make.powerapps.com) にアクセス
2. 右上の環境セレクターから対象環境を選択
3. 設定（歯車アイコン）→ セッションの詳細 → 環境 ID をコピー

#### Entra ID クライアント ID の取得（Meeting Insights 使用時）

1. [Azure Portal](https://portal.azure.com) にアクセス
2. Microsoft Entra ID → アプリの登録 → 新規登録
3. アプリケーション名: `POC-PAC-CRM`
4. サポートされているアカウントの種類: 組織内のみ
5. リダイレクト URI: `https://apps.powerapps.com/play/e/<environment-id>/a/<app-id>`
6. API のアクセス許可:
   - Microsoft Graph → 委任されたアクセス許可
   - `OnlineMeetings.Read`
   - `Calendars.Read`
7. アプリケーション (クライアント) ID をコピー

#### Copilot Studio 接続文字列の取得（営業支援エージェント - 任意）

**注意**: この設定は任意です。Copilot Studio エージェントを統合する場合のみ必要です。

**✨ SSO 対応**: Power Apps 環境では、Power Apps の認証情報を自動的に使用するため、Copilot チャットで別途サインインは不要です。

1. [Copilot Studio](https://copilotstudio.microsoft.com/) にアクセス
2. 「CRM セールスアシスタント」エージェントを作成（詳細は [copilot-data/COPILOT-STUDIO-SETUP.md](copilot-data/COPILOT-STUDIO-SETUP.md) 参照）
3. データソースとして `copilot-data/customers.json` をアップロード
4. システムプロンプトを設定
5. Settings → Security → Authentication で「Microsoft で認証する」を選択
6. 左メニューから「Channels」→「Web app or native app」を選択
7. 「Microsoft 365 Agents SDK」セクションで接続文字列をコピー

接続文字列の例:
```
endpoint=https://xxx.0f.environment.api.powerplatform.com/copilotstudio/dataverse-backed/authenticated/bots/xxx/conversations;botId=xxx;tenantId=xxx
```

**重要ポイント**:
- Power Apps 環境では**Azure AD アプリ登録は不要**
- Power Apps SDK が自動的に認証を処理（SSO）
- ユーザーは追加のサインインなしで Copilot を利用可能

詳細な設定手順: [copilot-data/COPILOT-STUDIO-SETUP.md](copilot-data/COPILOT-STUDIO-SETUP.md)

---

## ビルド

### 1. 依存関係のインストール

```bash
# プロジェクトルートで実行
cd /Users/tk3214/GitHub/POC-PAC-CRM

# 依存関係をインストール
pnpm install
```

### 2. 本番環境用ビルド

```bash
# 本番環境用にビルド（.env.production を使用）
pnpm build --mode production

# ビルド成果物は dist/ フォルダに出力されます
```

### 3. ビルドの確認

```bash
# ビルド成果物のプレビュー
pnpm preview

# ブラウザで http://localhost:4173 を開いて確認
```

---

## Power Apps Code Apps へのデプロイ

Power Apps Code Apps は、`pac code` コマンドを使用して React/TypeScript アプリケーションを直接 Power Apps 環境にプッシュします。

### ⭐ 推奨方法: pac code push を使用

#### Step 1: Power Platform CLI で認証

```bash
# Power Platform に認証（ブラウザで認証画面が開きます）
pac auth create

# 認証確認
pac auth list

# 使用する環境を選択
pac auth select --index 1
```

#### Step 2: Code Apps プロジェクトの初期化（初回のみ）

```bash
# プロジェクトルートで実行
cd /Users/tk3214/GitHub/POC-PAC-CRM

# Code Apps として初期化
pac code init

# プロンプトに従って入力:
# - Name: POC-PAC-CRM
# - Entry point: dist/index.html
# - Framework: React
```

これにより `.pac/` フォルダと設定ファイルが作成されます。

#### Step 3: アプリケーションをビルド

```bash
# 本番環境用ビルド
pnpm build:prod

# dist/ フォルダにビルド成果物が出力される
```

#### Step 4: Power Apps 環境にプッシュ

```bash
# Power Apps 環境にコードをプッシュ
pac code push

# 初回プッシュ時は環境を指定
pac code push --environment <environment-id>
```

コマンド実行後、以下が自動的に行われます:
- ビルド成果物が Power Apps 環境にアップロード
- Code Component として登録
- Power Apps Studio で使用可能になる

#### Step 5: Power Apps Studio で使用

1. [Power Apps ポータル](https://make.powerapps.com) にアクセス
2. 既存の Canvas App を開く、または新規作成
3. Power Apps Studio で:
   - 「挿入」→ 「カスタム」→ 「Code components」
   - アップロードした「POC-PAC-CRM」を選択
4. コンポーネントをキャンバスに配置:
   - Width: `Parent.Width`
   - Height: `Parent.Height`
5. 保存して公開

---

### pac code の主要コマンド

```bash
# 初期化（初回のみ）
pac code init

# コードをプッシュ
pac code push

# 特定の環境にプッシュ
pac code push --environment <environment-id>

# プッシュ履歴を確認
pac code list

# Code Component を削除
pac code delete --id <component-id>
```

---

### デプロイの更新

コードを更新した後の再デプロイ手順:

```bash
# 1. コードを修正

# 2. 型チェックとリント
pnpm deploy:check

# 3. 再ビルド
pnpm build:prod

# 4. 再プッシュ
pac code push
```

Power Apps Studio でアプリを開いている場合、コンポーネントが自動的に更新されます。

---

### .pac/ フォルダの構成

`pac code init` 実行後、以下のファイルが作成されます:

```
.pac/
├── config.json       # Code Apps の設定
└── manifest.json     # コンポーネントのマニフェスト
```

**config.json の例:**
```json
{
  "name": "POC-PAC-CRM",
  "version": "1.0.0",
  "entry": "dist/index.html",
  "framework": "React"
}
```

---

## 代替デプロイ方法

### 方法1: Custom Page として外部ホスティング（参考）

`pac code push` が使用できない環境や、外部ホスティングが必要な場合の代替方法です。

#### Azure Static Web Apps にホスティング

```bash
# Azure CLI でログイン
az login

# Static Web Apps を作成
az staticwebapp create \
  --name poc-pac-crm \
  --resource-group your-resource-group \
  --source https://github.com/your-org/POC-PAC-CRM \
  --location "East Asia" \
  --branch main \
  --app-location "/" \
  --output-location "dist"

# デプロイ完了後、URL を取得
az staticwebapp show \
  --name poc-pac-crm \
  --query "defaultHostname" \
  --output tsv
```

デプロイ URL: `https://poc-pac-crm-xxx.azurestaticapps.net`

**オプション B: Azure App Service**

```bash
# App Service を作成
az webapp create \
  --name poc-pac-crm \
  --resource-group your-resource-group \
  --plan your-app-service-plan \
  --runtime "NODE:18-lts"

# ビルド成果物をデプロイ
cd dist
az webapp deploy \
  --name poc-pac-crm \
  --resource-group your-resource-group \
  --src-path ../poc-pac-crm-dist.zip \
  --type zip
```

#### Step 2: Power Apps で Custom Page を作成

1. [Power Apps ポータル](https://make.powerapps.com) にアクセス
2. 既存の Canvas App を開く、または新規作成
3. Power Apps Studio で:
   - 「新しい画面」→「カスタムページ」
   - ページ名: `CRM Dashboard`
   - ページタイプ: `Custom`
4. カスタムページの設定:
   - URL: `https://poc-pac-crm-xxx.azurestaticapps.net`
   - 全画面表示: `On`
5. 保存して公開

#### Step 3: CORS 設定

ホスティング先で CORS を設定:

```bash
# Azure Static Web Apps の場合
# staticwebapp.config.json を作成
{
  "navigationFallback": {
    "rewrite": "/index.html"
  },
  "globalHeaders": {
    "Access-Control-Allow-Origin": "https://apps.powerapps.com",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  }
}
```

---

### 方法の比較

| 方法 | 難易度 | メンテナンス性 | パフォーマンス | 推奨度 |
|------|--------|--------------|-------------|--------|
| pac canvas (直接) | 高 | 中 | 高 | ⭐⭐ |
| Power Apps Studio インポート | 中 | 低 | 高 | ⭐⭐⭐ |
| Custom Page (Azure Static Web Apps) | 低 | 高 | 中 | ⭐⭐⭐⭐⭐ |
| Custom Page (App Service) | 中 | 高 | 中 | ⭐⭐⭐⭐ |

**推奨**: Custom Page + Azure Static Web Apps の組み合わせが最も簡単で、CI/CD も容易です。

---

## 代替デプロイ方法

### SharePoint でホスティング（Custom Page として使用）

#### Step 1: SharePoint サイトを準備

1. `pnpm build --mode production` を実行
2. `dist/` フォルダの内容を zip ファイルに圧縮

#### Step 2: Power Apps ポータルでアプリを作成

1. [Power Apps ポータル](https://make.powerapps.com) にアクセス
2. 左メニューから「アプリ」→「+ 新しいアプリ」→「キャンバス アプリ」を選択
3. アプリ名: `POC PAC CRM`
4. 形式: タブレット（または電話）
5. 「作成」をクリック

#### Step 3: ホスティングの設定

Power Apps Code Apps として展開する場合、以下のいずれかの方法でホスティングします：

**オプションA: Azure Static Web Apps**

1. [Azure Portal](https://portal.azure.com) で Static Web Apps リソースを作成
2. GitHub リポジトリと連携
3. ビルド設定:
   - App location: `/`
   - Api location: `(空)`
   - Output location: `dist`
4. デプロイ完了後、Static Web Apps の URL を取得
5. Power Apps で Custom Page として URL を設定

**オプションB: SharePoint にホスティング**

1. SharePoint サイトでドキュメントライブラリを作成
2. `dist/` フォルダの内容をアップロード
3. `index.html` の URL を取得
4. Power Apps で IFrame または Custom Page として埋め込み

#### Step 4: Power Apps アプリに統合

1. Power Apps Studio で作成したアプリを開く
2. 挿入 → カスタム → Power Apps Component Framework
3. ホスティング URL を設定
4. 保存して公開

---

## デプロイ後の設定

### 1. アプリケーション ID の更新

デプロイ後、Power Apps で生成されたアプリ ID を取得し、`.env.production` を更新します：

```bash
# アプリ ID を確認
pac canvas list --environment <environment-id>

# .env.production を更新
VITE_APP_ID=<新しいアプリID>

# 再ビルド＆再デプロイ
pnpm build --mode production
```

### 2. ユーザーへの共有

1. Power Apps ポータルでアプリを選択
2. 「共有」をクリック
3. ユーザーまたはセキュリティグループを追加
4. アクセス許可を設定（使用者 or 編集可能）

### 3. 接続の設定

Power Apps で以下のコネクタを有効化：

- **Microsoft Dataverse** (顧客データ用)
- **Microsoft 365 Outlook** (Meeting Insights 用)
- **Microsoft Graph** (ユーザー情報用)

---

## トラブルシューティング

### ビルドエラー

**エラー**: `pnpm: command not found`

```bash
# pnpm をインストール
brew install pnpm
```

**エラー**: TypeScript コンパイルエラー

```bash
# node_modules を削除して再インストール
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### デプロイエラー

**エラー**: `pac: command not found`

```bash
# Power Platform CLI をインストール
dotnet tool install --global Microsoft.PowerApps.CLI.Tool

# PATH を確認
export PATH="$PATH:$HOME/.dotnet/tools"
```

**エラー**: 認証エラー

```bash
# 既存の認証を削除して再認証
pac auth clear
pac auth create --environment <environment-id>
```

### ランタイムエラー

**問題**: ユーザー情報が表示されない

- `.env.production` で `VITE_USE_MOCK_DATA=false` になっているか確認
- Power Apps 環境で認証が正しく設定されているか確認
- ブラウザのコンソールでエラーを確認

**問題**: Meeting Insights が動作しない

- Entra ID の API アクセス許可が正しく設定されているか確認
- `VITE_ENTRA_CLIENT_ID` と `VITE_ENTRA_TENANT_ID` が正しいか確認
- Graph API のスコープが付与されているか確認

---

## 継続的デプロイ (CI/CD) - 代替方法

**注意**: Power Apps Code Apps への標準的なデプロイは `pac code push` コマンドを使用します。  
以下の CI/CD 設定は、**Custom Page + Azure Static Web Apps** を使用する場合のみ必要です。

### GitHub Actions Workflow

`.github/workflows/azure-static-web-apps.yml` に Azure Static Web Apps への自動デプロイワークフローが設定されています。

#### 自動デプロイの有効化

**Step 1: Azure Static Web Apps を作成**

```bash
# Azure CLI でログイン
az login

# リソースグループを作成（存在しない場合）
az group create --name poc-pac-crm-rg --location eastasia

# Static Web Apps を作成
az staticwebapp create \
  --name poc-pac-crm \
  --resource-group poc-pac-crm-rg \
  --source https://github.com/your-org/POC-PAC-CRM \
  --location "East Asia" \
  --branch main \
  --app-location "/" \
  --output-location "dist" \
  --login-with-github
```

**Step 2: デプロイトークンを取得**

```bash
# デプロイトークンを取得
az staticwebapp secrets list \
  --name poc-pac-crm \
  --resource-group poc-pac-crm-rg \
  --query "properties.apiKey" \
  --output tsv
```

出力されたトークンをコピーします。

**Step 3: GitHub Secrets を設定**

GitHub リポジトリで以下の Secrets を設定:

1. リポジトリページで「Settings」→「Secrets and variables」→「Actions」
2. 「New repository secret」をクリックして以下を追加:

| Secret 名 | 値 | 説明 |
|-----------|---|------|
| `AZURE_STATIC_WEB_APPS_API_TOKEN` | （上記で取得したトークン） | Azure Static Web Apps のデプロイトークン |
| `VITE_ENVIRONMENT_ID` | `00000000-0000-0000-0000-000000000000` | Power Apps 環境 ID |
| `VITE_APP_ID` | `00000000-0000-0000-0000-000000000000` | Power Apps アプリ ID |
| `VITE_POWER_APPS_ENV_URL` | `https://your-org.crm7.dynamics.com` | Power Apps 環境 URL |
| `VITE_POWERAPPS_BASE_URL` | `https://apps.powerapps.com/play/e/<env-id>/a/<app-id>` | Power Apps アプリの URL |
| `VITE_ENTRA_CLIENT_ID` | `00000000-0000-0000-0000-000000000000` | Entra ID クライアント ID |
| `VITE_ENTRA_TENANT_ID` | `00000000-0000-0000-0000-000000000000` | Entra ID テナント ID |
| `VITE_ENTRA_REDIRECT_URI` | `https://poc-pac-crm-xxx.azurestaticapps.net` | リダイレクト URI |
| `VITE_API_BASE_URL` | `https://your-api.azurewebsites.net/api` | バックエンド API URL（任意） |
| `VITE_USE_MOCK_DATA` | `false` | 本番環境では false |

**Step 4: デプロイを実行**

```bash
# main ブランチにプッシュすると自動デプロイが実行される
git add .
git commit -m "Setup deployment"
git push origin main
```

GitHub Actions タブでデプロイの進行状況を確認できます。

### 手動デプロイ（Workflow Dispatch）

GitHub Actions の UI から手動でデプロイを実行することもできます：

1. GitHub リポジトリの「Actions」タブを開く
2. 「Deploy to Azure Static Web Apps」ワークフローを選択
3. 「Run workflow」ボタンをクリック
4. ブランチを選択して「Run workflow」

### デプロイ後の確認

デプロイが成功したら、以下を確認：

```bash
# デプロイされた URL を取得
az staticwebapp show \
  --name poc-pac-crm \
  --resource-group poc-pac-crm-rg \
  --query "defaultHostname" \
  --output tsv
```

ブラウザで URL を開いて動作確認。

---

## デプロイ後の設定

### 1. アプリケーション ID の更新

デプロイ後、Power Apps で生成されたアプリ ID を取得し、GitHub Secrets を更新します。

### 2. ユーザーへの共有

1. Power Apps ポータルでアプリを選択
2. 「共有」をクリック
3. ユーザーまたはセキュリティグループを追加
4. アクセス許可を設定（使用者 or 編集可能）

### 3. 接続の設定

Power Apps で以下のコネクタを有効化：

- **Microsoft Dataverse** (顧客データ用)
- **Microsoft 365 Outlook** (Meeting Insights 用)
- **Microsoft Graph** (ユーザー情報用)

### 4. Custom Page の URL 更新

Power Apps Studio で Custom Page の URL を Azure Static Web Apps の URL に更新：

1. Power Apps Studio でアプリを開く
2. IFrame または Custom Page コントロールを選択
3. URL プロパティを更新: `"https://poc-pac-crm-xxx.azurestaticapps.net"`
4. 保存して公開

---

## サポート

問題が発生した場合は、以下を確認してください：

1. [Power Apps ドキュメント](https://docs.microsoft.com/power-apps/)
2. [Power Platform CLI リファレンス](https://docs.microsoft.com/power-platform/developer/cli/introduction)
3. プロジェクトの Issues セクション

---

**更新日**: 2026年1月28日  
**バージョン**: 1.0.0
