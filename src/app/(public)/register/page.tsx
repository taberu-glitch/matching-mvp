import Link from "next/link";

export default function RegisterPage() {
  const inputClass =
    "w-full border border-ink-100 rounded px-3 py-2 text-sm focus:border-brand-400 focus:outline-none";
  const labelClass = "block text-xs text-ink-500 mb-1.5 tracking-wider";

  return (
    <div className="max-w-lg mx-auto py-8">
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
          新規登録
        </h1>
        <p className="text-xs text-center text-ink-500 tracking-wider mb-6">
          業者アカウントを作成
        </p>

        <form className="space-y-4" action="/">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>
                会社名 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="companyName"
                required
                placeholder="○○クリーニング"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>
                担当者名 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="contactName"
                required
                placeholder="山田太郎"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>
              電話番号 <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              required
              placeholder="090-0000-0000"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              メールアドレス <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="your@email.com"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>
                パスワード <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                name="password"
                required
                placeholder="••••••••"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>
                パスワード確認 <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                name="passwordConfirm"
                required
                placeholder="••••••••"
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex items-start gap-2 text-xs text-ink-500 tracking-wider pt-2">
            <input type="checkbox" required className="mt-0.5" />
            <span>
              <Link href="#" className="text-brand-600 hover:text-brand-700 underline">
                利用規約
              </Link>
              および
              <Link href="#" className="text-brand-600 hover:text-brand-700 underline">
                プライバシーポリシー
              </Link>
              に同意します
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-500 hover:bg-brand-600 text-white py-2.5 rounded text-sm font-medium tracking-widest transition-colors mt-2"
          >
            登録する
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-ink-100 text-center text-xs text-ink-500 tracking-wider">
          既にアカウントをお持ちの方は{" "}
          <Link href="/login" className="text-brand-600 hover:text-brand-700">
            ログイン →
          </Link>
        </div>
      </div>

      <div className="mt-4 bg-amber-50 border border-amber-200 rounded-md p-3 text-[11px] text-amber-900 leading-relaxed tracking-wider">
        <strong className="font-medium">デモモード</strong>：認証機能は未実装です。フォーム送信してもトップへ遷移するだけです。本番では Clerk / NextAuth.js を統合してください。
      </div>
    </div>
  );
}
