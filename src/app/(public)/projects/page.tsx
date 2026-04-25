import { prisma } from "@/lib/db";
import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";

type SearchParams = Promise<{ group?: string; pref?: string }>;

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const { group, pref } = params;

  const [projects, groups, prefectures] = await Promise.all([
    prisma.project.findMany({
      where: {
        status: "PUBLISHED",
        ...(group && { category: { groupId: group } }),
        ...(pref && { city: { prefectureId: pref } }),
      },
      include: {
        category: { include: { group: true } },
        city: { include: { prefecture: true } },
      },
      orderBy: { publishedAt: "desc" },
    }),
    prisma.categoryGroup.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.prefecture.findMany(),
  ]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-medium text-ink-900 tracking-widest mb-1">案件を探す</h1>
        <p className="text-xs text-ink-500 tracking-wider">カテゴリとエリアで絞り込めます</p>
      </div>

      <form className="bg-white border border-ink-100 rounded-md p-4 mb-6 flex gap-3 items-center flex-wrap">
        <select
          name="group"
          defaultValue={group || ""}
          className="border border-ink-100 rounded px-3 py-1.5 text-xs bg-white focus:border-brand-400 focus:outline-none"
        >
          <option value="">カテゴリ（全て）</option>
          {groups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
        <select
          name="pref"
          defaultValue={pref || ""}
          className="border border-ink-100 rounded px-3 py-1.5 text-xs bg-white focus:border-brand-400 focus:outline-none"
        >
          <option value="">エリア（全て）</option>
          {prefectures.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-1.5 rounded text-xs font-medium tracking-wider transition-colors"
        >
          絞り込む
        </button>
        {(group || pref) && (
          <Link href="/projects" className="text-xs text-ink-500 hover:text-brand-600 underline">
            条件をクリア
          </Link>
        )}
        <span className="ml-auto text-xs text-ink-500 tracking-wider">{projects.length}件</span>
      </form>

      <div className="grid gap-3">
        {projects.length === 0 ? (
          <div className="text-center py-16 text-ink-500 bg-white rounded-md border border-ink-100 text-sm">
            条件に合う案件がありません
          </div>
        ) : (
          projects.map((project) => <ProjectCard key={project.id} project={project} />)
        )}
      </div>
    </div>
  );
}
