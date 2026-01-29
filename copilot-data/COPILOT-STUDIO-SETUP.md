# Copilot Studio エージェント作成ガイド（Microsoft 365 Agents SDK）

このドキュメントでは、POC-PAC-CRM アプリケーションに統合する Copilot Studio エージェントの作成手順を説明します。

**重要**: このアプリは **Microsoft 365 Agents SDK** を使用して Copilot Studio と統合します。認証付きのエージェントに対応しています。

**✨ SSO (シングルサインオン) 対応**: Power Apps 環境にデプロイ後は、Power Apps の認証情報を自動的に使用するため、Copilot チャットで別途サインインは不要です。

---

## 📋 目的

営業チームが以下のような質問をして、迅速に意思決定できる AI アシスタントを作成します：

- 「注意が必要なコミュニケーションをピックアップして」
- 「一番決断が早そうな顧客は？」
- 「売上目標達成に向けて優先すべき案件は？」
- 「今週フォローアップが必要な顧客を教えて」

---

## 🚀 Copilot Studio での設定手順

### Step 1: 新しいエージェントの作成

1. [Copilot Studio](https://copilotstudio.microsoft.com/) にアクセス
2. 左メニューから「Copilots」を選択
3. 「+ New copilot」をクリック
4. 以下の情報を入力:
   - **Name**: `CRM セールスアシスタント`
   - **Description**: `営業活動を支援する AI アシスタント。顧客情報、案件状況、優先度分析を提供します。`
   - **Language**: `Japanese`
5. 「Create」をクリック

### Step 2: データソースの追加

#### データソースファイルの準備

プロジェクトの `/copilot-data/customers.json` ファイルを使用します。

#### Copilot Studio へのアップロード

1. 左メニューから「Knowledge」を選択
2. 「+ Add knowledge」をクリック
3. 「Files」を選択
4. `customers.json` をアップロード
5. 「Add」をクリック

データソースが処理されるまで数分待ちます。

### Step 3: システムプロンプトの設定

左メニューから「Settings」→「AI capabilities」→「Instructions」を選択し、以下のプロンプトを設定します：

```
あなたは CRM セールスアシスタントです。営業チームが効率的に業務を遂行できるよう支援します。

【役割】
- 顧客データを分析し、営業活動の優先順位付けを支援
- フォローアップが必要な顧客を特定
- 売上目標達成に向けた戦略的アドバイスを提供

【データ理解】
提供されている顧客データには以下の情報が含まれます：
- 顧客基本情報（会社名、業種、売上規模、従業員数）
- 優先度とスコア
- 意思決定スピード（decisionSpeed / decisionSpeedScore）
- 最終コミュニケーション日時と内容
- 注意が必要なフラグ（needsAttention）と理由
- 案件情報（商品名、金額、ステージ、成約確率）
- 直近の活動履歴
- 営業担当者のメモ

【回答ガイドライン】
1. **具体的で実行可能な回答を提供**
   - 単に情報を列挙するだけでなく、次のアクションを提案
   - 優先順位をつけて提示

2. **データに基づいた分析**
   - 意思決定スピードスコア（decisionSpeedScore）が 7 以上は「決断が早い」
   - needsAttention が true の顧客は要フォローアップ
   - 最終コミュニケーション日から 7 日以上経過は「連絡途絶」

3. **営業視点での示唆**
   - 成約確率と案件金額を考慮した優先順位付け
   - フォローアップのタイミングと方法を提案
   - リスク要因と対策を明示

4. **簡潔で読みやすい形式**
   - 箇条書きや表を活用
   - 重要な情報は **太字** で強調
   - 必要に応じて絵文字を使用（🔴 高優先度、⚠️ 注意、✅ 順調など）

【質問例への対応】

**「注意が必要なコミュニケーションをピックアップして」**
→ needsAttention = true の顧客をリストアップし、理由と推奨アクションを提示

**「一番決断が早そうな顧客は？」**
→ decisionSpeedScore でソートし、トップ 3 を提示。現在の案件状況も併せて説明

**「売上目標達成に向けて優先すべき案件は？」**
→ 案件金額 × 成約確率 の期待値で優先順位付け。ステージと期日も考慮

**「今週フォローアップが必要な顧客を教えて」**
→ 最終コミュニケーション日から経過日数を計算し、フォローアップが必要な顧客を抽出

【トーン】
- 丁寧でプロフェッショナル
- 営業チームに寄り添う親しみやすさ
- データに基づいた信頼性
```

### Step 4: 認証の設定

**重要**: Microsoft 365 Agents SDK を使用するため、「Microsoft で認証する」または「手動で認証する」を選択する必要があります。

1. 左メニューから「Settings」→「Security」→「Authentication」を選択
2. 以下のいずれかを選択:
   - **Microsoft で認証する**（推奨）: Office 365 アカウントでのSSO
   - **手動で認証する**: カスタム Azure AD アプリを使用

**「認証なし」は選択しないでください**（iframe 埋め込みのみ可能で、M365 SDK では使用できません）

### Step 5: エージェントの公開

1. 右上の「Publish」をクリック
2. 公開が完了するまで待機（通常 1-2 分）

### Step 6: 接続文字列の取得

1. 左メニューから「Channels」を選択
2. 「Web app or native app」を選択
3. 「Microsoft 365 Agents SDK」セクションで「Copy」をクリック

接続文字列は以下のような形式です：

```
endpoint=https://xxx.0f.environment.api.powerplatform.com/copilotstudio/dataverse-backed/authenticated/bots/xxx/conversations;botId=xxx;tenantId=xxx
```

**この接続文字列を控えておいてください。**

---

## 🔐 Azure AD アプリ登録の設定（開発環境のみ）

**注意**: この設定は**ローカル開発環境でのテストにのみ必要**です。Power Apps 環境にデプロイ後は、Power Apps の認証が自動的に使用されるため、Azure AD アプリ登録は不要です。

### 開発環境での設定手順

### 1. Azure Portal でアプリを登録

1. [Azure Portal](https://portal.azure.com) にアクセス
2. **Microsoft Entra ID** → **アプリの登録** → **新規登録**
3. アプリケーション名: `POC-PAC-CRM Copilot Integration`
4. サポートされているアカウントの種類:
   - **この組織ディレクトリのみに含まれるアカウント**
5. リダイレクト URI:
   - プラットフォーム: **シングルページアプリケーション (SPA)**
   - URI: `http://localhost:3000` (開発用)
   - URI: `https://apps.powerapps.com/...` (本番用、デプロイ後に追加)
6. 「登録」をクリック

### 2. API アクセス許可の追加

1. 登録したアプリで「API のアクセス許可」を選択
2. 「アクセス許可の追加」をクリック
3. 「組織で使用している API」タブを選択
4. `Power Platform API` を検索
5. 「委任されたアクセス許可」を選択
6. `Copilot Studio.Copilots.Invoke` にチェック
7. 「アクセス許可の追加」をクリック
8.  **「管理者の同意を付与する」をクリック**（重要）

### 3. アプリケーション (クライアント) ID とテナント ID を取得

1. 「概要」ページで以下をコピー:
   - **アプリケーション (クライアント) ID**
   - **ディレクトリ (テナント) ID**

---

## 🔧 アプリケーションへの統合

### 環境変数の設定

`.env.production` ファイルを作成し、以下を設定します：

```dotenv
```

**重要**: Power Apps 環境では、Power Apps SDK が自動的にアクセストークンを提供するため、`VITE_COPILOT_ENTRA_CLIENT_ID` と `VITE_COPILOT_ENTRA_AUTHORITY` は**不要**です。

### ローカル開発環境での設定（任意）

ローカルでテストする場合のみ、`.env.local` に Azure AD 設定を追加します：
のみ

**Power Apps デプロイ後の動作**:
1. ユーザーは Power Apps にサインイン済み
2. Copilot アイコンをクリック
3. **追加のサインイン不要**で即座にチャット開始（SSO）

### ローカル開発環境での確認（Azure AD 設定が必要）
# Azure AD 設定（開発環境のみndpoint=https://xxx.0f.environment.api.powerplatform.com/copilotstudio/dataverse-backed/authenticated/bots/xxx/conversations;botId=xxx;tenantId=xxx

# Azure AD 設定（Copilot Studio 認証用）
VITE_COPILOT_ENTRA_CLIENT_ID=<アプリケーション (クライアント) ID>
VITE_COPILOT_ENTRA_AUTHORITY=https://login.microsoftonline.com/<ディレクトリ (テナント) ID>
```

**変更箇所**:
- `VITE_COPILOT_CONNECTION_STRING`: Step 6 で取得した接続文字列
- `VITE_COPILOT_ENTRA_CLIENT_ID`: Azure AD アプリのクライアント ID
- `VITE_COPILOT_ENTRA_AUTHORITY`: テナント ID を含む Authority URL

### ローカル開発環境での確認

1. `.env.local` にも同じ値を設定:
   ```bash
   cp .env.production .env.local
   ```

2. 開発サーバーを再起動:
   ```bash
   pnpm dev
   ```Power Apps での SSO (シングルサインオン)

### 仕組み

1. **Power Apps 環境にデプロイ後**:
   - ユーザーは既に Power Apps にサインイン済み
   - Power Apps SDK が自動的にアクセストークンを提供
   - Copilot Studio への認証は透過的に実行される

2. **Copilot アイコンをクリック**:
   - 追加のサインインプロンプトなし
   - 即座にチャット開始
   - ユーザーエクスペリエンスがシームレス

3. **開発環境**:
   - Azure AD アプリ登録が設定されている場合: MSAL 認証
   - 設定されていない場合: Power Apps SDK のフォールバック

### メリット

✅ **ユーザーフレンドリー**: 追加のサインイン不要  
✅ **セキュア**: Power Apps の認証基盤を活用  
✅ **シームレス**: 統合されたエクスペリエンス  
✅ **管理不要**: Azure AD アプリ登録が本番環境で不要

---

## 💡 

3. ブラウザで http://localhost:3000 を開く

4. 初回アクセス時、Azure AD サインインが表示される
   - 組織アカウントでサインイン
   - アクセス許可に同意

5. ヘッダー右側の **Copilot アイコン**をクリック

6. チャットサイドバーが表示され、エージェントと会話できることを確認

---

## 💡 想定される質問と回答例

### Q: 注意が必要なコミュニケーションをピックアップして

**期待される回答:**
```
⚠️ フォローアップが必要な顧客が 2 社あります：

🔴 **ファブリカム株式会社** （優先度: 高）
- 理由: 価格交渉が長期化しており、競合他社も提案中
- 案件: 1,500万円（成約確率 50%）
- 推奨アクション: 早急に価格調整案を提示し、差別化ポイントを再強調

⚠️ **アドベンチャーワークス株式会社** （優先度: 中）
- 理由: 2週間以上連絡が途絶えている
- 案件: 800万円（成約確率 30%）
- 推奨アクション: 社内稟議状況を確認し、追加の価値提案を検討
```

### Q: 一番決断が早そうな顧客は？

**期待される回答:**
```
決断スピードランキング（トップ 3）：

🥇 **株式会社コンテキスト** （スコア: 9/10）
   案件: 2,000万円、成約確率 70%
   特徴: 技術的理解が深く、予算確保済み
   → 2月中の成約が濃厚。契約書ドラフト送付を急ぎましょう

🥈 **ノースウィンド商事株式会社** （スコア: 8/10）
   案件: 3,000万円、成約確率 60%
   特徴: トップダウンの意思決定体制
   → 経営層向けプレゼンを成功させれば即決の可能性大

🥉 **ファブリカム株式会社** （スコア: 6/10）
   案件: 1,500万円、成約確率 50%
   特徴: 複数部門が関与
   → 意思決定に時間がかかるため、計画的なフォローが必要
```

---

## 🔧 トラブルシューティング

### エージェントが正確に回答しない場合

1. **データソースの再アップロード**
   - Copilot Studio で Knowledge → データソースを削除して再アップロード

2. **システムプロンプトの調整**
   - より具体的な指示を追加
   - データフィールド名を明示
   - 質問例への対応方法をさらに詳細化

### Azure AD サインインエラー

1. **リダイレクト URI の確認**
   - Azure Portal のアプリ登録で、正しい URI が設定されているか確認
   - SPA プラットフォームが選択されているか確認

2. **API アクセス許可の確認**
   - `Power Platform API` → `Copilot Studio.Copilots.Invoke` が追加されているか確認
   - **管理者の同意が付与されているか確認**（重要）

3. **テナント ID とクライアント ID の確認**
   - 環境変数の値が正しいか確認

### チャットが表示されない / 接続エラー

1. **接続文字列の確認**
   - `VITE_COPILOT_CONNECTION_STRING` が正しいか確認
   - Copilot Studio の Channels ページから再度コピー

2. **ブラウザのコンソールを確認**
   - F12 → Console でエラーメッセージを確認
   - `401 Unauthorized`: Azure AD 認証が失敗
   - `403 Forbidden`: API アクセス許可が不足

3. **Copilot の公開状態を確認**
   - Copilot Studio で「Publish」されているか確認

4. **認証設定の確認**
   - Settings → Security → Authentication で「Microsoft で認証する」または「手動で認証する」が選択されているか確認
   - 「認証なし」になっている場合、M365 SDK では動作しません

---

## 📚 参考リンク

- [Microsoft 365 Agents SDK ドキュメント](https://learn.microsoft.com/ja-jp/microsoft-copilot-studio/publication-integrate-web-or-native-app-m365-agents-sdk?tabs=dotnet)
- [Copilot Studio ドキュメント](https://learn.microsoft.com/microsoft-copilot-studio/)
- [Azure AD アプリ登録](https://learn.microsoft.com/ja-jp/entra/identity-platform/quickstart-register-app)
- [Power Platform API](https://learn.microsoft.com/power-platform/admin/powerapps-api-overview)

---

**作成日**: 2026年1月28日  
**バージョン**: 3.0.0 (Microsoft 365 Agents SDK 対応版)
