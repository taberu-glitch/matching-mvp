import { prisma } from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";
import { applyToProject } from "./actions";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      category: { include: { group: true } },
      city: { include: { prefecture: true } },
      applications: { include: { vendor: true } },
    },
  });

  if (!project) notFound();

  const yen = (n: number) => "¥" + n.toLocaleString();
  const fmt = (d: Date) => new Date(d).toLocaleDateString("ja-JP");

  return (
    <div>
      <Link href="/projects" className="text-xs text-ink-500 hover:text-brand-600 tracking-wider">
        ← 案件一覧に戻る
      </Link>

      <div className="bg-white border border-ink-100 rounded-md p-8 my-4">
        <div className="flex gap-1.5 flex-wrap mb-3">
          <span className="text-[11px] bg-brand-50 text-brand-700 px-2 py-0.5 rounded tracking-wider">
            {project.category.group.name} / {project.category.name}
          </span>
          {project.tags.map((tag) => (
            <span key={tag} className="text-[11px] bg-amber-50 text-amber-800 px-2 py-0.5 rounded tracking-wider">
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-xl font-medium text-ink-900 mb-6 tracking-wider leading-relaxed">
          {project.title}
        </h1>

        <dl className="grid grid-cols-[110px_1fr] gap-y-3 text-sm bg-brand-50 border-l-[3px] border-brand-500 p-5 mb-6">
          <dt className="text-ink-500 text-xs tracking-wider">予算</dt>
          <dd className="font-medium text-ink-900">
            {project.budgetMin && project.budgetMax
              ? `${yen(project.budgetMin)}〜${yen(project.budgetMax)}`
              : "要相談"}
          </dd>
          <dt className="text-ink-500 text-xs tracking-wider">エリア</dt>
          <dd className="text-ink-900">
            {project.city.prefecture.name} {project.city.name}
          </dd>
          {project.workDate && (
            <>
              <dt className="text-ink-500 text-xs tracking-wider">作業希望日</dt>
              <dd className="text-ink-900">{fmt(project.workDate)}</dd>
            </>
          )}
          {project.deadline && (
            <>
              <dt className="text-ink-500 text-xs tracking-wider">応募締切</dt>
              <dd className="text-ink-900">{fmt(project.deadline)}</dd>
            </>
          )}
          <dt className="text-ink-500 text-xs tracking-wider">応募者</dt>
          <dd className="text-ink-900">{project.applications.length}名</dd>
        </dl>

        <div className="text-sm leading-loose text-ink-700 whitespace-pre-wrap">
          {project.description}
        </div>
      </div>

      <div className="bg-white border border-ink-100 rounded-md p-8">
        <h2 className="text-base font-medium text-ink-900 mb-5 tracking-widest pb-2 border-b border-ink-100">
          この案件に応募する
        </h2>
        <form action={applyToProject} className="space-y-5">
          <input type="hidden" name="projectId" value={project.id} />
          <div>
            <label className="block text-xs text-ink-500 mb-2 tracking-wider">提案金額（円）</label>
            <input
              type="number"
              name="proposedPrice"
              required
              placeholder="22000"
              className="w-full max-w-xs border border-ink-100 rounded px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-ink-500 mb-2 tracking-wider">提案文</label>
            <textarea
              name="proposal"
              required
              rows={5}
              placeholder="実績や強みをアピールしてください"
              className="w-full border border-ink-100 rounded px-3 py-2 text-sm focus:border-brand-400 focus:outline-none resize-y"
            />
          </div>
          <button
            type="submit"
            className="bg-brand-500 hover:bg-brand-600 text-white px-7 py-2.5 rounded text-sm font-medium tracking-widest transition-colors"
          >
            応募を送信
          </button>
        </form>
      </div>
    </div>
  );
}
