import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto py-8">
      <div className="bg-white border border-ink-100 rounded-md p-10">
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <svg width="42" height="42" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="19" stroke="var(--color-brand-500)" strokeWidth="1.5" />
            <path
              d="M13 22 L18 27 L28 14"
              stroke="var(--color-brand-500)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1 className="text-xl font-medium text-center text-ink-900 tracking-widest mb-1">
          ログイン
        </h1>
        <p className="text-xs text-center text-ink-500 tracking-wider mb-6">
          業者アカウントでログイン
        </p>

        <form className="space-y-4" action="/">
          <div>
            <label className="block text-xs text-ink-500 mb-1.5 tracking-wider">
              メールアドレス
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="your@email.com"
              className="w-full border border-ink-100 rounded px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-ink-500 mb-1.5 tracking-wider">
              パスワード
            </label>
            <input
              type="password"
              name="password"
              required
              placeholder="••••••••"
              className="w-full border border-ink-100 rounded px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
            />
          </div>

          <div className="text-right">
            <Link
              href="#"
              className="text-xs text-brand-600 hover:text-brand-700 tracking-wider"
            >
              パスワードを忘れた方 →
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-500 hover:bg-brand-600 text-white py-2.5 rounded text-sm font-medium tracking-widest transition-colors"
          >
            ログイン
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-ink-100 text-center text-xs text-ink-500 tracking-wider">
          アカウントをお持ちでない方は{" "}
          <Link href="/register" className="text-brand-600 hover:text-brand-700">
            新規登録 →
          </Link>
        </div>
      </div>

      <div className="mt-4 bg-amber-50 border border-amber-200 rounded-md p-3 text-[11px] text-amber-900 leading-relaxed tracking-wider">
        <strong className="font-medium">デモモード</strong>：認証機能は未実装です。フォーム送信してもトップへ遷移するだけです。本番では Clerk / NextAuth.js を統合してください。
      </div>
    </div>
  );
}
