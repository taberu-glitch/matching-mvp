import { prisma } from "@/lib/db";
import Link from "next/link";
import { createProject } from "./actions";
import AdminTopBar from "@/components/AdminTopBar";

export default async function NewProjectPage() {
  const [categories, cities] = await Promise.all([
    prisma.category.findMany({
      include: { group: true },
      orderBy: [{ group: { sortOrder: "asc" } }, { sortOrder: "asc" }],
    }),
    prisma.city.findMany({
      include: { prefecture: true },
      orderBy: { prefectureId: "asc" },
    }),
  ]);

  const inputClass =
    "w-full border border-slate-200 rounded px-3 py-2 text-sm focus:border-brand-400 focus:outline-none bg-white";
  const labelClass = "block text-xs text-slate-600 mb-1.5 tracking-wider";

  return (
    <>
      <AdminTopBar breadcrumb="管理画面 / 案件管理" title="新規案件を作成" />

      <div className="p-7">
        <form
          action={createProject}
          className="bg-white border border-slate-200 rounded-md p-7 space-y-5 max-w-3xl"
        >
          <div>
            <label className={labelClass}>
              タイトル <span className="text-red-500">*</span>
            </label>
            <input
              name="title"
              required
              placeholder="例：エアコンクリーニング 壁掛け3台"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>
                カテゴリ <span className="text-red-500">*</span>
              </label>
              <select name="categoryId" required className={inputClass}>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.group.name} / {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>
                エリア <span className="text-red-500">*</span>
              </label>
              <select name="cityId" required className={inputClass}>
                {cities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.prefecture.name} {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>予算下限（円）</label>
              <input name="budgetMin" type="number" placeholder="20000" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>予算上限（円）</label>
              <input name="budgetMax" type="number" placeholder="25000" className={inputClass} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>作業希望日</label>
              <input name="workDate" type="date" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>応募締切</label>
              <input name="deadline" type="date" className={inputClass} />
            </div>
          </div>

          <div>
            <label className={labelClass}>タグ（カンマ区切り）</label>
            <input name="tags" placeholder="急募, 土日対応可" className={inputClass} />
          </div>

          <div>
            <label className={labelClass}>
              案件詳細 <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              required
              rows={5}
              placeholder="作業内容・条件などを記載してください"
              className={`${inputClass} resize-y`}
            />
          </div>

          <div className="flex gap-3 pt-2 border-t border-slate-200">
            <button
              type="submit"
              className="bg-brand-500 hover:bg-brand-600 text-white px-7 py-2.5 rounded text-sm font-medium tracking-widest transition-colors"
            >
              公開する
            </button>
            <Link
              href="/admin"
              className="border border-slate-200 hover:border-slate-300 text-slate-700 px-7 py-2.5 rounded text-sm tracking-widest transition-colors"
            >
              キャンセル
            </Link>
          </div>
        </form>
      </div>
    </>
  );
}
