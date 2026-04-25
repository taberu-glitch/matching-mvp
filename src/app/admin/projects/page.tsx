import Link from "next/link";
import { prisma } from "@/lib/db";
import AdminTopBar from "@/components/AdminTopBar";
import type { ProjectStatus } from "@prisma/client";

type SearchParams = Promise<{ status?: string; group?: string }>;

const STATUS_LABEL: Record<ProjectStatus, string> = {
  DRAFT: "下書き",
  PUBLISHED: "公開中",
  CLOSED: "締切済",
};

const STATUS_COLOR: Record<ProjectStatus, string> = {
  DRAFT: "bg-slate-100 text-slate-600",
  PUBLISHED: "bg-brand-100 text-brand-800",
  CLOSED: "bg-amber-50 text-amber-800",
};

export default async function AdminProjectsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { status, group } = await searchParams;
  const yen = (n: number) => "¥" + n.toLocaleString();

  const validStatus =
    status && ["DRAFT", "PUBLISHED", "CLOSED"].includes(status)
      ? (status as ProjectStatus)
      : undefined;

  const [projects, groups] = await Promise.all([
    prisma.project.findMany({
      where: {
        ...(validStatus && { status: validStatus }),
        ...(group && { category: { groupId: group } }),
      },
      include: {
        _count: { select: { applications: true } },
        category: { include: { group: true } },
        city: { include: { prefecture: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.categoryGroup.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  const inputClass =
    "border border-slate-200 rounded px-3 py-1.5 text-xs bg-white focus:border-brand-400 focus:outline-none";

  return (
    <>
      <AdminTopBar breadcrumb="管理画面" title="案件管理">
        <Link
          href="/admin/projects/new"
          className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2 rounded text-xs font-medium tracking-widest transition-colors"
        >
          ＋ 新規案件を作成
        </Link>
      </AdminTopBar>

      <div className="p-7">
        {/* フィルタ */}
        <form className="bg-white border border-slate-200 rounded-md p-4 mb-5 flex gap-3 items-center flex-wrap">
          <select name="status" defaultValue={status || ""} className={inputClass}>
            <option value="">ステータス（全て）</option>
            <option value="PUBLISHED">公開中</option>
            <option value="DRAFT">下書き</option>
            <option value="CLOSED">締切済</option>
          </select>
          <select name="group" defaultValue={group || ""} className={inputClass}>
            <option value="">カテゴリ（全て）</option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-1.5 rounded text-xs tracking-wider transition-colors"
          >
            絞り込む
          </button>
          {(status || group) && (
            <Link
              href="/admin/projects"
              className="text-xs text-slate-500 hover:text-brand-600 underline"
            >
              クリア
            </Link>
          )}
          <span className="ml-auto text-xs text-slate-500 tracking-wider">
            {projects.length}件
          </span>
        </form>

        <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
          {projects.length === 0 ? (
            <div className="text-center py-16 text-slate-500 text-sm">
              該当する案件はありません
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr className="text-left text-xs text-slate-600 tracking-wider">
                  <th className="px-4 py-2.5 font-medium">案件</th>
                  <th className="px-4 py-2.5 font-medium">予算</th>
                  <th className="px-4 py-2.5 font-medium">ステータス</th>
                  <th className="px-4 py-2.5 font-medium">応募</th>
                  <th className="px-4 py-2.5 font-medium">作成日</th>
                  <th className="px-4 py-2.5"></th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-4 py-3 max-w-xs">
                      <div className="font-medium text-slate-800 text-sm truncate">
                        {p.title}
                      </div>
                      <div className="text-[11px] text-slate-500 tracking-wider mt-0.5 truncate">
                        {p.category.group.name} ・ {p.city.prefecture.name} {p.city.name}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700 tracking-wider whitespace-nowrap">
                      {p.budgetMin && p.budgetMax
                        ? `${yen(p.budgetMin)}〜${yen(p.budgetMax)}`
                        : "要相談"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded tracking-wider ${STATUS_COLOR[p.status]}`}
                      >
                        {STATUS_LABEL[p.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {p._count.applications > 0 ? (
                        <span className="bg-brand-100 text-brand-800 px-2 py-0.5 rounded text-[11px] tracking-wider">
                          {p._count.applications}件
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[11px]">0件</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-[11px] text-slate-500 tracking-wider whitespace-nowrap">
                      {new Date(p.createdAt).toLocaleDateString("ja-JP")}
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <Link
                        href={`/admin/projects/${p.id}/applications`}
                        className="text-brand-600 hover:text-brand-700 text-xs tracking-wider"
                      >
                        管理 →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}
