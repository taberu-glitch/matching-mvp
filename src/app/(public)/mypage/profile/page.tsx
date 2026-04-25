import Link from "next/link";
import { getDemoUser } from "@/lib/auth";
import { updateProfile } from "./actions";

export default async function ProfilePage() {
  const vendor = await getDemoUser("vendor");

  const inputClass =
    "w-full border border-ink-100 rounded px-3 py-2 text-sm focus:border-brand-400 focus:outline-none";
  const labelClass = "block text-xs text-ink-500 mb-1.5 tracking-wider";

  return (
    <div>
      <Link href="/mypage" className="text-xs text-ink-500 hover:text-brand-600 tracking-wider">
        ← マイページに戻る
      </Link>

      <div className="my-4">
        <h1 className="text-xl font-medium text-ink-900 tracking-widest">プロフィール編集</h1>
      </div>

      <form
        action={updateProfile}
        className="bg-white border border-ink-100 rounded-md p-8 space-y-5 max-w-2xl"
      >
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>
              会社名 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="companyName"
              required
              defaultValue={vendor.companyName || ""}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>
              担当者名 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              required
              defaultValue={vendor.name}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>電話番号</label>
          <input
            type="tel"
            name="phone"
            defaultValue={vendor.phone || ""}
            placeholder="090-0000-0000"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>メールアドレス</label>
          <input
            type="email"
            value={vendor.email}
            disabled
            className={`${inputClass} bg-ink-100/30 text-ink-500 cursor-not-allowed`}
          />
          <p className="text-[11px] text-ink-500 tracking-wider mt-1">
            ※ メールアドレスの変更はサポートまでお問い合わせください
          </p>
        </div>

        <div className="flex gap-3 pt-4 border-t border-ink-100">
          <button
            type="submit"
            className="bg-brand-500 hover:bg-brand-600 text-white px-7 py-2.5 rounded text-sm font-medium tracking-widest transition-colors"
          >
            保存する
          </button>
          <Link
            href="/mypage"
            className="border border-ink-100 hover:border-brand-300 text-ink-700 px-7 py-2.5 rounded text-sm tracking-widest transition-colors"
          >
            キャンセル
          </Link>
        </div>
      </form>
    </div>
  );
}
