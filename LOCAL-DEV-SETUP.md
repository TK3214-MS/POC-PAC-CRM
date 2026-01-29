# ローカル開発環境での Copilot Studio セットアップ

このガイドでは、ローカル開発環境で Copilot Studio エージェントをテストする方法を説明します。

## 📋 前提条件

- Copilot Studio でエージェントが作成済み
- 接続文字列が取得済み: `https://1c94ed40927fed688fc030a64e9b2b.0f.environment.api.powerplatform.com/...`

---

## 🚀 セットアップ手順

### Step 1: Azure AD アプリ登録を作成

ローカル開発環境では、Azure AD 認証が必要です。

1. [Azure Portal](https://portal.azure.com) にアクセス
2. **Microsoft Entra ID** → **アプリの登録** → **新規登録**
3. 以下を設定:
   - **名前**: `POC-PAC-CRM Local Dev`
   - **サポートされているアカウントの種類**: 「この組織ディレクトリのみに含まれるアカウント」
   - **リダイレクト URI**: 
     - プラットフォーム: **シングルページアプリケーション (SPA)**
     - URI: `http://localhost:3000`
4. 「登録」をクリック

### Step 2: API アクセス許可を追加

1. 登録したアプリで「**API のアクセス許可**」を選択
2. 「**アクセス許可の追加**」をクリック
3. 「**組織で使用している API**」タブを選択
4. `Power Platform API` を検索
5. 「**委任されたアクセス許可**」を選択
6. `Copilot Studio.Copilots.Invoke` にチェック
7. 「**アクセス許可の追加**」をクリック
8. **「<組織名> に管理者の同意を付与します」をクリック**（重要❗）

### Step 3: アプリケーション情報を取得

1. 「概要」ページで以下をコピー:
   - **アプリケーション (クライアント) ID**: 例 `12345678-1234-1234-1234-123456789012`
   - **ディレクトリ (テナント) ID**: 例 `87654321-4321-4321-4321-210987654321`

### Step 4: .env.local を更新

プロジェクトのルートにある `.env.local` ファイルを開き、以下の値を更新してください：

```bash
# Copilot Studio 接続文字列（既に設定済み）
VITE_COPILOT_CONNECTION_STRING=endpoint=https://1c94ed40927fed688fc030a64e9b2b.0f.environment.api.powerplatform.com/copilotstudio/dataverse-backed/authenticated/bots/copilots_header_d0e01/conversations;botId=copilots_header_d0e01;tenantId=<Step3でコピーしたテナントID>

# Azure AD 設定（Step 3 で取得した値に置き換え）
VITE_COPILOT_ENTRA_CLIENT_ID=<Step3でコピーしたクライアントID>
VITE_COPILOT_ENTRA_AUTHORITY=https://login.microsoftonline.com/<Step3でコピーしたテナントID>
```

**例:**
```bash
VITE_COPILOT_CONNECTION_STRING=endpoint=https://1c94ed40927fed688fc030a64e9b2b.0f.environment.api.powerplatform.com/copilotstudio/dataverse-backed/authenticated/bots/copilots_header_d0e01/conversations;botId=copilots_header_d0e01;tenantId=87654321-4321-4321-4321-210987654321

VITE_COPILOT_ENTRA_CLIENT_ID=12345678-1234-1234-1234-123456789012
VITE_COPILOT_ENTRA_AUTHORITY=https://login.microsoftonline.com/87654321-4321-4321-4321-210987654321
```

### Step 5: 開発サーバーを起動

```bash
pnpm dev
```

### Step 6: ブラウザでテスト

1. ブラウザで http://localhost:3000 を開く
2. **初回アクセス時**、Azure AD サインインページが表示されます
3. 組織アカウントでサインイン
4. アクセス許可の同意を求められた場合は「承諾」をクリック
5. アプリが表示されたら、ヘッダー右側の **Copilot アイコン** をクリック
6. チャットサイドバーが開きます
7. 質問を入力してテスト:
   ```
   注意が必要なコミュニケーションをピックアップして
   ```

---

## 🔍 トラブルシューティング

### ❌ サインインエラー

**エラー**: `AADSTS7000215: Invalid client secret provided`
**解決策**: 
- リダイレクト URI が `http://localhost:3000` で、**SPA プラットフォーム**として登録されているか確認
- ブラウザのキャッシュをクリア

### ❌ API アクセス許可エラー

**エラー**: `AADSTS65001: The user or administrator has not consented`
**解決策**: 
- Azure Portal で「管理者の同意を付与」をクリック
- `Power Platform API` → `Copilot Studio.Copilots.Invoke` 権限が追加されているか確認

### ❌ Copilot 接続エラー

**エラー**: `401 Unauthorized` または `403 Forbidden`
**解決策**:
- `.env.local` のテナント ID が正しいか確認
- 接続文字列の `tenantId` パラメータが Azure AD のテナント ID と一致しているか確認
- Copilot Studio でエージェントが「Publish」されているか確認

### ❌ チャットが表示されない

**確認ポイント**:
1. ブラウザのコンソール (F12 → Console) でエラーを確認
2. `.env.local` の値が正しく設定されているか確認
3. 開発サーバーを再起動: `Ctrl+C` して `pnpm dev`

---

## 📝 よくある質問

### Q: テナント ID はどこで確認できますか？

**A**: Azure Portal → Microsoft Entra ID → 概要ページに表示されています。

### Q: 本番環境では Azure AD アプリ登録は不要ですか？

**A**: はい、Power Apps 環境では不要です。Power Apps SDK が自動的に認証を処理します（SSO）。

### Q: 複数人で開発する場合はどうすればいいですか？

**A**: 各開発者が自分の `.env.local` ファイルに同じ Azure AD アプリの情報を設定すれば共有できます。または、個別の Azure AD アプリ登録を作成することもできます。

---

## ✅ 動作確認チェックリスト

- [ ] Azure AD アプリ登録が完了
- [ ] API アクセス許可 `Copilot Studio.Copilots.Invoke` が追加済み
- [ ] 管理者の同意が付与済み
- [ ] `.env.local` にクライアント ID とテナント ID が設定済み
- [ ] 開発サーバーが起動中
- [ ] Azure AD サインインが成功
- [ ] Copilot アイコンをクリックしてチャットが表示される
- [ ] メッセージを送信して応答が返ってくる

---

**作成日**: 2026年1月29日  
**最終更新**: 2026年1月29日
