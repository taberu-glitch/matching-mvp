import { prisma } from "@/lib/db";
import AdminTopBar from "@/components/AdminTopBar";
import { createCategory } from "./actions";

export default async function CategoriesPage() {
  const groups = await prisma.categoryGroup.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      categories: {
        orderBy: { sortOrder: "asc" },
        include: { _count: { select: { projects: true } } },
      },
    },
  });

  const inputClass =
    "w-full border border-slate-200 rounded px-3 py-2 text-sm focus:border-brand-400 focus:outline-none";

  return (
    <>
      <AdminTopBar breadcrumb="管理画面" title="カテゴリ管理" />

      <div className="p-7">
        {/* 新規カテゴリ追加フォーム */}
        <div className="bg-white border border-slate-200 rounded-md p-5 mb-6 max-w-4xl">
          <h2 className="text-sm font-medium text-slate-700 mb-3 tracking-widest">
            新しいカテゴリを追加
          </h2>
          <form action={createCategory} className="grid grid-cols-[1fr_1fr_1fr_auto] gap-3 items-end">
            <div>
              <label className="block text-[11px] text-slate-500 mb-1.5 tracking-wider">
                カテゴリグループ
              </label>
              <select name="groupId" required className={inputClass}>
                {groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-slate-500 mb-1.5 tracking-wider">
                カテゴリ名
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="例：風呂釜洗浄"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-500 mb-1.5 tracking-wider">
                スラッグ（URL用英字）
              </label>
              <input
                type="text"
                name="slug"
                required
                placeholder="bath-boiler-cleaning"
                pattern="[a-z0-9-]+"
                className={inputClass}
              />
            </div>
            <button
              type="submit"
              className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2 rounded text-xs font-medium tracking-widest transition-colors whitespace-nowrap"
            >
              ＋ 追加
            </button>
          </form>
        </div>

        {/* カテゴリ一覧 */}
        <div className="grid gap-4 max-w-4xl">
          {groups.map((g) => (
            <div
              key={g.id}
              className="bg-white border border-slate-200 rounded-md overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                <div className="text-sm font-medium text-slate-800 tracking-wider">
                  {g.name}
                </div>
                <span className="text-[11px] text-slate-500 tracking-wider">
                  {g.categories.length}件
                </span>
              </div>
              {g.categories.length === 0 ? (
                <div className="px-4 py-6 text-center text-slate-500 text-xs tracking-wider">
                  このグループのカテゴリはまだありません
                </div>
              ) : (
                <div className="grid grid-cols-3">
                  {g.categories.map((c) => (
                    <div
                      key={c.id}
                      className="px-4 py-2.5 border-b border-slate-100 border-r last:border-r-0 [&:nth-child(3n)]:border-r-0 flex justify-between items-center"
                    >
                      <div>
                        <div className="text-sm text-slate-800">{c.name}</div>
                        <div className="text-[10px] text-slate-400 tracking-wider mt-0.5 font-mono">
                          {c.slug}
                        </div>
                      </div>
                      {c._count.projects > 0 && (
                        <span className="text-[10px] bg-brand-100 text-brand-800 px-1.5 py-0.5 rounded tracking-wider">
                          {c._count.projects}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
