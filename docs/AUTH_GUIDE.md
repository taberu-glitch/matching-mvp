# Clerk 認証統合ガイド

現在のデモモード（`getDemoUser`）を Clerk による本物の認証に置き換える手順です。

## なぜ Clerk を選ぶのか

- 日本語UIに対応
- Google / GitHub / メール+パスワード 等をUI込みで提供
- Next.js 15 App Router に完全対応
- 無料枠で月10,000 MAU（月間アクティブユーザー）まで利用可能
- Prisma との統合がシンプル

## セットアップ手順

### ステップ1: Clerk アカウント作成

1. https://clerk.com にアクセスしてサインアップ
2. ダッシュボードで「Create application」
3. アプリケーション名：`matching-mvp`
4. 認証方式の選択：
   - ✅ Email
   - ✅ Password
   - ✅ Google（推奨）
5. 「Create application」をクリック

### ステップ2: API キーの取得

ダッシュボードの「API Keys」ページから以下の2つをコピー：
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`（pk_で始まる）
- `CLERK_SECRET_KEY`（sk_で始まる）

### ステップ3: .envに追加

プロジェクトの `.env` に以下を追加：

```
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL="/mypage"
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL="/mypage"
```

### ステップ4: パッケージインストール

```cmd
npm install @clerk/nextjs svix
```

### ステップ5: Claude Code に依頼

プロジェクトディレクトリで `claude` を起動し、以下のプロンプトを投入：

```
このプロジェクトに Clerk 認証を統合してください。

# 要件
1. src/middleware.ts を作成し、以下のルートを保護:
   - /mypage/* → ログイン必須
   - /admin/* → ログイン必須 + role=ADMIN 必須
   - /, /projects/*, /login, /register, /forgot-password → 誰でもアクセス可

2. ClerkProvider を src/app/layout.tsx の <body> 内に追加

3. src/lib/auth.ts を書き換え:
   - getDemoUser を getCurrentUser に置き換え
   - Clerk の auth() と currentUser() を使用
   - Prisma の User テーブルと Clerk ユーザーを同期する関数を追加
   - Clerk の userId を Prisma の User.clerkId として保存

4. prisma/schema.prisma の User モデルに clerkId フィールドを追加
   (String, @unique, optional)

5. Webhook エンドポイントを作成: src/app/api/webhooks/clerk/route.ts
   - Clerk から user.created / user.updated イベントを受け取って
     Prisma の User テーブルに同期する
   - svix で署名検証

6. 既存の /login, /register ページを Clerk の SignIn, SignUp コンポーネントに置き換え

7. src/app/(public)/layout.tsx と admin/layout.tsx で
   現在のユーザー情報を表示（Clerk の UserButton コンポーネント使用）

8. すべての Server Actions から getDemoUser を getCurrentUser に置き換える

# 追加の .env 項目
CLERK_WEBHOOK_SECRET="whsec_..." （次のステップで設定）

テスト手順もまとめて教えてください。
```

### ステップ6: Webhook の設定

1. Clerk ダッシュボードで「Webhooks」→「Add Endpoint」
2. 開発中は ngrok などでローカルを公開：
   ```cmd
   npx ngrok http 3000
   ```
3. エンドポイントURL：`https://xxx.ngrok.io/api/webhooks/clerk`
4. 購読するイベント：
   - `user.created`
   - `user.updated`
5. Signing Secret を `.env` の `CLERK_WEBHOOK_SECRET` に設定

### ステップ7: 初回管理者の設定

Clerk でサインアップした後、そのユーザーのロールを ADMIN に変更：

```cmd
npx prisma studio
```

User テーブルで自分のメールアドレスを検索し、`role` を `ADMIN` に変更。

### ステップ8: 動作確認

1. `npm run dev` で起動
2. http://localhost:3000/login でログイン試行
3. `/mypage` へアクセスできることを確認
4. `/admin` へアクセスできることを確認（ADMIN ロール必要）
5. ログアウトして保護ルートにアクセスできないことを確認

## トラブルシューティング

### Webhook が動かない
- ngrok の URL が Clerk に正しく登録されているか確認
- Signing Secret が .env と一致しているか確認

### 型エラーが出る
- `npx prisma generate` を実行

### サインイン後にリダイレクトループ
- `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL` が正しいか確認
- middleware.ts のマッチャが適切か確認

## 本番環境での注意

- Clerk の Development キーと Production キーは別です
- 本番デプロイ時は Vercel に Production キーを設定
- Webhook も本番URLで再設定が必要
