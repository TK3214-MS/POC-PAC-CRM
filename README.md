# POC-PAC-CRM

Power Apps Code Apps として構成された CRM アプリケーションのプロトタイプ。Microsoft 365 Copilot の Meeting Insights 機能を統合しています。

## 🎯 主な機能

- **ダッシュボード**: KPI、グラフ、最近のコミュニケーション履歴
- **顧客管理**: 顧客一覧、詳細ページ、コミュニケーション履歴
- **Meeting Insights**: Microsoft 365 Copilot による会議内容の自動入力
- **Copilot Studio エージェント**: 営業活動を支援する AI チャットアシスタント
  - 「注意が必要なコミュニケーションをピックアップして」
  - 「一番決断が早そうな顧客は？」
  - カスタマイズ可能な Copilot Studio エージェント統合
- **多機能メニュー**: 取引先担当者、営業案件、見積、活動、売上予測、レポート、設定
- **Power Apps 統合**: Power Apps SDK によるユーザー認証

## 🚀 クイックスタート

### 開発環境

```bash
# 依存関係のインストール
pnpm install

# 開発サーバーの起動
pnpm dev

# ブラウザで http://localhost:3000 を開く
```

### 本番環境へのデプロイ（Power Apps Code Apps）

このアプリケーションは **Power Apps Code Apps** として Canvas App にデプロイします。  
**`pac code push`** コマンドを使用するシンプルな方法です。

**最速デプロイ（10分）**: [QUICKSTART-DEPLOY.md](./QUICKSTART-DEPLOY.md) - pac code push 方式  
**詳細な手順**: [DEPLOYMENT.md](./DEPLOYMENT.md) - 全デプロイ方法を網羅

#### デプロイ手順（概要）

```bash
# 1. 認証
pac auth create

# 2. 初期化（初回のみ）
pnpm pac:init

# 3. ワンコマンドデプロイ（チェック + ビルド + プッシュ）
pnpm deploy

# または個別実行
pnpm build:prod
pnpm pac:push
```

Power Apps Studio でコンポーネントとして使用できます。

#### デプロイ方法の選択

| 方法 | 難易度 | 推奨度 | 説明 |
|------|--------|--------|------|
| pac code push | 簡単 | ⭐⭐⭐⭐⭐ | 最推奨。Power Apps Code Apps の標準方式。`pnpm deploy` で完了 |
| Custom Page + Azure Static Web Apps | 普通 | ⭐⭐⭐ | CI/CD が必要な場合。外部ホスティング |
| Power Apps Studio インポート | 普通 | ⭐⭐ | pac CLI が使用できない場合の代替手段 |

## 📁 プロジェクト構成

```
POC-PAC-CRM/
├── src/
│   ├── components/         # React コンポーネント
│   │   ├── Layout.tsx      # レイアウト（サイドバー、ヘッダー）
│   │   ├── CommunicationHistoryModal.tsx  # コミュニケーション履歴モーダル
│   │   └── MeetingInsightsPanel.tsx       # Meeting Insights パネル
│   ├── pages/              # ページコンポーネント
│   │   ├── Dashboard.tsx   # ダッシュボード
│   │   ├── AccountList.tsx # 顧客一覧
│   │   ├── AccountDetail.tsx # 顧客詳細
│   │   └── ...             # その他のページ
│   ├── services/           # ビジネスロジック
│   │   ├── repository.ts   # データリポジトリ
│   │   └── meetingInsightsService.ts  # Meeting Insights サービス
│   ├── data/               # MOCK データ
│   │   └── mockData.ts
│   ├── config/             # 環境設定
│   │   └── environment.ts  # 環境変数の管理
│   ├── types/              # TypeScript 型定義
│   │   └── index.ts
│   ├── PowerProvider.tsx   # Power Apps コンテキストプロバイダー
│   ├── App.tsx             # ルーティング設定
│   └── main.tsx            # エントリーポイント
├── public/
│   └── icons/              # アイコン画像
│       ├── logo.png
│       └── Copilot.jpeg
├── .env.example            # 環境変数のテンプレート
├── .env.local.example      # ローカル開発用設定例
├── .env.production.example # 本番環境用設定例
├── DEPLOYMENT.md           # 詳細なデプロイガイド
├── QUICKSTART-DEPLOY.md    # クイックデプロイガイド
└── package.json
```

## 🔧 環境設定

### GitHub Copilot エージェント

このプロジェクトには、Power Apps Code Apps 開発を支援する専門エージェント「**PAC Agent**」が統合されています。

#### 利用方法

**方法1: 推奨プロンプトから選択（推奨）**
1. **VS Code で GitHub Copilot Chat を開く**（Cmd/Ctrl + I）
2. **チャット開始画面で推奨プロンプトから選択**
   - 📋 総合的なレビューを実施
   - 🏗️ アーキテクチャレビュー
   - 🛡️ セキュリティアドバイザリ
   - 🎨 UI/UXアドバイザリ

**方法2: エージェントから選択**
1. **エージェント一覧から「PAC Agent」を選択**
2. **表示される4つのボタンから選択**

**方法3: スラッシュコマンド**
- `/pac.review` と入力
- `/pac.architecture` と入力
- `/pac.security` と入力
- `/pac.uiux` と入力

#### 各レビュータイプの機能

**📋 総合的なレビューを実施**
- プロジェクト全体を4つの専門家視点で包括的にレビュー
- 開発エンジニア、セキュリティアナリスト、UI/UXデザイナー、ドキュメンテーションスペシャリスト
- 優先順位付きの改善提案（High/Medium/Low）
- サマリー、詳細分析、次のステップを構造化マークダウンで出力

**🏗️ アーキテクチャレビュー**
- 設計パターンとコード品質の詳細分析
- TypeScript型安全性、コンポーネント設計、状態管理
- 保守性と拡張性の評価
- パフォーマンス最適化の提案（useMemo/useCallback等）

**🛡️ セキュリティアドバイザリ**
- セキュリティ脆弱性の自動検出
- 環境変数管理、APIキー保護
- CSP設定、CORS設定のチェック
- 依存関係の脆弱性スキャン（`pnpm audit`）
- GitHub Dependabot設定の推奨

**🎨 UI/UXアドバイザリ**
- WCAG 2.1 AA アクセシビリティ評価
- レスポンシブデザインチェック
- Fluent UI準拠の確認
- カラーコントラスト比、キーボードナビゲーション
- Chrome Lighthouseスコア測定の推奨

### 環境変数

プロジェクトでは、環境に応じて異なる設定を使用できます。

#### ローカル開発環境

```bash
# .env.local.example をコピー
cp .env.local.example .env.local

# MOCK データを使用（デフォルト）
VITE_USE_MOCK_DATA=true
```

#### 本番環境（Power Apps）

```bash
# .env.production.example をコピー
cp .env.production.example .env.production

# 実際の環境情報を設定
VITE_ENVIRONMENT_ID=your-environment-id
VITE_POWER_APPS_ENV_URL=https://your-org.crm7.dynamics.com
VITE_USE_MOCK_DATA=false
```

詳細は [.env.example](./.env.example) を参照してください。

## 📦 ビルド

```bash
# 開発用ビルド
pnpm build:dev

# 本番用ビルド
pnpm build:prod

# ビルド成果物のプレビュー
pnpm preview:prod
```

## 🧪 開発コマンド

```bash
# 開発サーバー起動
pnpm dev

# 型チェック
pnpm type-check

# リント
pnpm lint

# デプロイ前チェック（型チェック + リント）
pnpm deploy:check

# ワンコマンドデプロイ（チェック + ビルド + プッシュ）
pnpm deploy

# Power Apps Code Apps コマンド
pnpm pac:init       # 初期化（初回のみ）
pnpm pac:push       # プッシュ
pnpm pac:list       # コンポーネント一覧

# クリーンビルド
pnpm clean
pnpm install
pnpm build:prod
```

## 🏗️ 技術スタック

- **フレームワーク**: React 18.3.1 + TypeScript 5.9.3
- **ビルドツール**: Vite 6.4.1
- **パッケージマネージャー**: pnpm 10.26.2
- **UI ライブラリ**: Fluent UI v9.54.0
- **アイコン**: Lucide React 0.363.0
- **ルーティング**: React Router DOM 6.30.3
- **フォーム**: React Hook Form 7.53.2 + Zod 3.25.76
- **グラフ**: Recharts 3.7.0
- **Power Apps SDK**: @microsoft/power-apps 0.3.21
- **Graph Client**: @microsoft/microsoft-graph-client 3.0.7
- **認証**: @azure/msal-browser 4.28.1

## 📝 主要機能の詳細

### Meeting Insights 統合

コミュニケーション履歴の追加時に、Copilot アイコンをクリックすることで：

1. 直近30日間の会議一覧を取得
2. 特定の会議を選択
3. 会議の要約、主要トピック、決定事項、アクションアイテム、次回ステップが自動的にフォームに入力される

**環境による動作**:
- 開発環境（`VITE_USE_MOCK_DATA=true`）: MOCK データを使用
- 本番環境（`VITE_USE_MOCK_DATA=false`）: Microsoft Graph API を使用（要実装）

### Copilot Studio エージェント統合

ヘッダー右側の Copilot アイコンをクリックすると、AI チャットアシスタントが表示されます：

**主な機能:**
- 顧客データを基にした自然言語での質問応答
- 優先度の高い顧客の特定
- フォローアップが必要な案件の抽出
- 営業戦略のアドバイス

**質問例:**
- 「注意が必要なコミュニケーションをピックアップして」
- 「一番決断が早そうな顧客は？」
- 「売上目標達成に向けて優先すべき案件は？」
- 「今週フォローアップが必要な顧客を教えて」

**設定方法:**
1. [copilot-data/COPILOT-STUDIO-SETUP.md](copilot-data/COPILOT-STUDIO-SETUP.md) の手順に従って Copilot Studio でエージェントを作成
2. データソースとして [copilot-data/customers.json](copilot-data/customers.json) をアップロード
3. Channels から Microsoft 365 Agents SDK の接続文字列を取得
4. 接続文字列を環境変数 `VITE_COPILOT_CONNECTION_STRING` に設定
5. アプリをビルド・デプロイ

**Power Apps 環境での動作:**
- Power Apps にサインイン済みのユーザーは、Copilot チャットで**追加のサインイン不要**（SSO）
- Power Apps SDK が自動的に認証を処理
- シームレスなユーザーエクスペリエンス

詳細な設定手順とシステムプロンプトは [COPILOT-STUDIO-SETUP.md](copilot-data/COPILOT-STUDIO-SETUP.md) を参照してください。

### Power Apps SDK 統合

- Power Apps 環境で実行時、認証済みユーザー情報を自動取得
- ユーザー名とメールアドレスをヘッダーに表示
- 開発環境では MOCK ユーザー（山田 太郎）を使用
- `getContext()` でタイムアウト（2秒）を設定し、開発環境で自動的に MOCK データにフォールバック

### Power Apps Code Apps としての特徴

このアプリケーションは **Power Apps Code Apps** として動作します：

1. **デプロイ**: `pac code push` コマンドで Power Apps 環境に直接プッシュ
2. **統合**: Canvas App の Code Component として使用
3. **認証**: Power Apps SDK を通じてユーザー情報を取得
4. **データ**: 開発環境では MOCK データ、本番環境では Dataverse や Graph API と連携可能

### デプロイ方法

**標準方式（推奨）**:
```bash
pac code init        # 初回のみ
pnpm build:prod
pac code push        # Power Apps 環境にプッシュ
```

**代替方式**: Custom Page + 外部ホスティング（Azure Static Web Apps など）
- pac CLI が使用できない環境向け
- CI/CD が必要な場合
- GitHub Actions による自動デプロイをサポート（`.github/workflows/` に設定済み）

### レスポンシブデザイン

- デスクトップ、タブレット、モバイルに対応
- Fluent UI のデザインシステムに準拠

## 🔐 セキュリティ

- 環境変数ファイル（`.env`, `.env.local`, `.env.production`）は `.gitignore` に含まれています
- センシティブ情報（Client ID, Tenant ID など）はリポジトリにコミットしないでください
- 本番環境では必ず `.env.production` を作成し、実際の値を設定してください

## 📄 ライセンス

このプロジェクトは POC（Proof of Concept）デモ用です。

## 🙋 サポート

問題が発生した場合:

1. [DEPLOYMENT.md](./DEPLOYMENT.md) のトラブルシューティングセクションを確認
2. [QUICKSTART-DEPLOY.md](./QUICKSTART-DEPLOY.md) のよくある問題を確認
3. ブラウザのコンソール（F12）でエラーログを確認
4. Power Apps ポータルの接続設定を確認

---

**バージョン**: 1.0.0  
**最終更新**: 2026年1月28日
