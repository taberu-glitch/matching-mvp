# 今回の追加機能まとめ

## コード変更

### ユーザー画面（`(public)` 側）

| ファイル | 内容 |
|---------|------|
| `src/components/Header.tsx` | 「マイページ」リンク追加 |
| `src/app/(public)/mypage/page.tsx` | 業者マイページ（統計＋最近の応募） |
| `src/app/(public)/mypage/applications/page.tsx` | 応募履歴一覧（ステータス別タブ） |
| `src/app/(public)/mypage/profile/page.tsx` | プロフィール編集フォーム |
| `src/app/(public)/mypage/profile/actions.ts` | プロフィール更新 Server Action |
| `src/app/(public)/forgot-password/page.tsx` | パスワード再設定フォーム |

### 管理画面（`admin` 側）

| ファイル | 内容 |
|---------|------|
| `src/app/admin/projects/page.tsx` | 案件一覧ページ（フィルタ付き） |
| `src/app/admin/applications/page.tsx` | 応募横断管理ページ |
| `src/app/admin/vendors/page.tsx` | 業者一覧ページ |
| `src/app/admin/vendors/[id]/page.tsx` | 業者詳細ページ |
| `src/app/admin/categories/page.tsx` | カテゴリ管理ページ |
| `src/app/admin/categories/actions.ts` | カテゴリ作成 Server Action |

## セットアップガイド（別途）

### `docs/AUTH_GUIDE.md`
Clerk による認証統合の手順書。アカウント作成 → Claude Code への指示 → 動作確認まで。

### `docs/DEPLOY_GUIDE.md`
GitHub + Vercel での本番デプロイ手順書。初回セットアップ〜自動デプロイ運用まで。

## 適用手順

### ステップ1：サーバー停止

```cmd
（Ctrl+C で npm run dev を停止）
```

### ステップ2：ZIPを解凍して上書き

1. `full-update.zip` を右クリック → すべて展開
2. 展開された `src` フォルダを `C:\Users\tkino\OneDrive\Desktop\angel_match\matching-mvp\` にドラッグ＆ドロップ
3. 「すべて置き換え」を選択
4. `docs` フォルダもプロジェクト直下にコピー

### ステップ3：再起動

```cmd
npm run dev
```

### ステップ4：動作確認

以下のURLが正常に表示されることを確認：

**ユーザー画面**
- http://localhost:3000/mypage
- http://localhost:3000/mypage/applications
- http://localhost:3000/mypage/profile
- http://localhost:3000/forgot-password

**管理画面**
- http://localhost:3000/admin/projects
- http://localhost:3000/admin/applications
- http://localhost:3000/admin/vendors
- http://localhost:3000/admin/categories

## 完成したMVPの全URL

### ユーザー向け
- `/` トップ
- `/projects` 案件一覧
- `/projects/[id]` 案件詳細＋応募
- `/mypage` マイページ
- `/mypage/applications` 応募履歴
- `/mypage/profile` プロフィール編集
- `/login` ログイン
- `/register` 新規登録
- `/forgot-password` パスワード再設定

### 管理者向け
- `/admin` ダッシュボード
- `/admin/projects` 案件一覧
- `/admin/projects/new` 新規案件作成
- `/admin/projects/[id]/applications` 個別案件の応募管理
- `/admin/applications` 応募横断管理
- `/admin/vendors` 業者一覧
- `/admin/vendors/[id]` 業者詳細
- `/admin/categories` カテゴリ管理

## 次のステップ

1. **認証統合**: `docs/AUTH_GUIDE.md` に沿って Clerk を導入
2. **本番デプロイ**: `docs/DEPLOY_GUIDE.md` に沿って Vercel に公開

この2つを済ませれば、実際のユーザーに使ってもらえる本番サービスになります。
