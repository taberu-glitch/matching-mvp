import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b border-ink-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="19" stroke="var(--color-brand-500)" strokeWidth="1.5" />
            <path
              d="M13 22 L18 27 L28 14"
              stroke="var(--color-brand-500)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-sm font-medium text-ink-900 tracking-widest">MATCHING</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm text-ink-700">
          <Link href="/projects" className="hover:text-brand-600 transition-colors">
            案件を探す
          </Link>
          <Link href="/mypage" className="hover:text-brand-600 transition-colors">
            マイページ
          </Link>
          <Link
            href="/register"
            className="border border-brand-200 text-brand-700 hover:bg-brand-50 px-4 py-1.5 rounded text-xs font-medium tracking-wider transition-colors"
          >
            新規登録
          </Link>
          <Link
            href="/login"
            className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-1.5 rounded text-xs font-medium tracking-wider transition-colors"
          >
            ログイン
          </Link>
        </nav>
      </div>
    </header>
  );
}
