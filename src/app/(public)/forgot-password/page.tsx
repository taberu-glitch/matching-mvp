import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <div className="max-w-md mx-auto py-8">
      <div className="bg-white border border-ink-100 rounded-md p-10">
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
          パスワードの再設定
        </h1>
        <p className="text-xs text-center text-ink-500 tracking-wider mb-6 leading-relaxed">
          登録時のメールアドレスを入力してください。
          <br />
          パスワード再設定用のリンクをお送りします。
        </p>

        <form className="space-y-4" action="/login">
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

          <button
            type="submit"
            className="w-full bg-brand-500 hover:bg-brand-600 text-white py-2.5 rounded text-sm font-medium tracking-widest transition-colors"
          >
            再設定リンクを送信
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-ink-100 text-center text-xs text-ink-500 tracking-wider">
          <Link href="/login" className="text-brand-600 hover:text-brand-700">
            ← ログインに戻る
          </Link>
        </div>
      </div>

      <div className="mt-4 bg-amber-50 border border-amber-200 rounded-md p-3 text-[11px] text-amber-900 leading-relaxed tracking-wider">
        <strong className="font-medium">デモモード</strong>：認証機能は未実装です。実際にメール送信は行われません。
      </div>
    </div>
  );
}
