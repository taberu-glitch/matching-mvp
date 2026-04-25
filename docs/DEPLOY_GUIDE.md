# Vercel デプロイガイド

ローカルで動いているアプリを本番公開する手順です。Vercelは Next.js の開発元と同じ会社が運営しているので相性抜群です。

## 全体フロー

```
GitHub にコード公開 → Vercel にリポジトリ連携 → 環境変数設定 → デプロイ
```

## 前提条件

- Supabase のプロジェクトが動いていること（ローカル開発と同じDBをそのまま使います）
- GitHub アカウントを持っていること

## ステップ1: Git の初期化とコミット

プロジェクトディレクトリで：

```cmd
cd C:\Users\tkino\OneDrive\Desktop\angel_match\matching-mvp

git init
git add .
git commit -m "Initial commit: MVP 完成版"
```

**⚠️ 重要**: `.env` ファイルが Git に含まれていないことを確認してください（`.gitignore` で除外済み）。

## ステップ2: GitHub にリポジトリを作成

1. https://github.com/new にアクセス
2. リポジトリ名：`matching-mvp`（任意）
3. **Private** を選択（推奨）
4. README、gitignore、license は追加しない（既にあるため）
5. 「Create repository」

表示されるコマンドを実行：

```cmd
git branch -M main
git remote add origin https://github.com/あなたのユーザー名/matching-mvp.git
git push -u origin main
```

初回はGitHub へのログイン認証を求められます。

## ステップ3: Vercel アカウント作成 & 連携

1. https://vercel.com/signup にアクセス
2. **Continue with GitHub** でサインアップ
3. ダッシュボードで「Add New」→「Project」
4. GitHub との連携を許可
5. `matching-mvp` リポジトリを選択 → 「Import」

## ステップ4: プロジェクト設定

Import時の設定画面で：

### Build & Development Settings
- **Framework Preset**: Next.js（自動検出されるはず）
- **Build Command**: `prisma generate && next build`
  （デフォルトの `next build` だと Prisma Client が生成されないため変更）
- **Install Command**: `npm install`
- **Output Directory**: `.next`（デフォルトのまま）

### Environment Variables（重要）

「Environment Variables」セクションを展開し、`.env` の中身を1つずつ追加：

| Name | Value |
|------|-------|
| `DATABASE_URL` | Supabase の接続文字列 |

**注意**: ローカルと本番でDBを分けたい場合は、Supabaseで新しいプロジェクトを作って別のDATABASE_URLを使ってください。同じでも動きます。

（Clerk を導入済みなら、以下も追加）

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerkの本番キー |
| `CLERK_SECRET_KEY` | Clerkの本番シークレット |
| `CLERK_WEBHOOK_SECRET` | 本番WebhookのSigning Secret |

## ステップ5: デプロイ実行

「Deploy」ボタンをクリック。2〜3分待ちます。

成功すると：
```
🎉 Your project has been successfully deployed!
https://matching-mvp-xxx.vercel.app
```

## ステップ6: 動作確認

公開されたURL（`https://matching-mvp-xxx.vercel.app`）にアクセスして動作確認：

1. トップページが表示される ✓
2. `/projects` で案件一覧が表示される ✓
3. 案件詳細ページにアクセスできる ✓
4. `/admin` で管理画面が表示される ✓

## カスタムドメインの設定（任意）

独自ドメイン（例: `matching.example.com`）を使いたい場合：

1. Vercel のプロジェクトダッシュボード → 「Settings」→「Domains」
2. ドメイン名を入力して「Add」
3. 表示されるDNSレコードを、ドメイン管理サービス（お名前.com等）で設定
4. 数分〜数時間で反映

## 自動デプロイの仕組み

Git の `main` ブランチに push すると、Vercel が自動的にビルド＆デプロイします：

```cmd
# ローカルで変更
git add .
git commit -m "新機能追加"
git push origin main
# → 自動的に本番に反映（2〜3分後）
```

プルリクエストを作ると、自動的にプレビュー環境も作られます。

## トラブルシューティング

### ビルドが失敗する：`Prisma Client is not generated`
- Build Command が `prisma generate && next build` になっているか確認

### ビルドが失敗する：`Can't reach database`
- Environment Variables の `DATABASE_URL` が正しいか確認
- Supabase 側でIP制限がかかっていないか確認

### 本番でデータが空
- 本番DBにシードを実行していない可能性
- Supabase Studio で直接データを入れるか、一時的に `npm run db:seed` 相当を動かす
- 最も簡単：ローカルの `.env.local` を本番用の DATABASE_URL に一時変更して `npm run db:seed` → 戻す

### 500エラーが出る
- Vercel ダッシュボード → 「Deployments」→ 該当デプロイ → 「Logs」タブ
- エラーログを確認

### ログインできない（Clerk統合後）
- Clerk で本番ドメインを許可リストに追加
- Environment Variables が Production キーになっているか確認

## 料金について

- **Vercel Hobby プラン**: 個人開発・小規模MVPは無料
- **Vercel Pro プラン**: 月20ドル、商用利用・チーム開発
- 月100GB帯域 / 100時間ビルド時間 の制限あり（Hobby）

中規模のマッチングサービスなら、初期は無料枠で十分です。

## ドメイン有効化後のチェックリスト

- [ ] Supabase の本番DB に切り替え済み
- [ ] Clerk 本番キーに切り替え済み（統合している場合）
- [ ] .env.example を最新に更新済み
- [ ] README.md に本番URL を記載
- [ ] ログインして管理画面で案件を1件作成してみる
- [ ] 別のブラウザ/シークレットタブで業者としてログインし応募できることを確認

以上で本番運用開始です。何かあればログを見つつデバッグしてください。
