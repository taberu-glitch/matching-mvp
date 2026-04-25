import { prisma } from "@/lib/db";
import Link from "next/link";
import AdminTopBar from "@/components/AdminTopBar";

export default async function AdminDashboard() {
  const [projects, applications] = await Promise.all([
    prisma.project.findMany({
      include: {
        _count: { select: { applications: true } },
        category: { include: { group: true } },
        city: { include: { prefecture: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.application.findMany(),
  ]);

  const publishedCount = projects.filter((p) => p.status === "PUBLISHED").length;
  const appliedCount = applications.filter((a) => a.status === "APPLIED").length;
  const acceptedCount = applications.filter((a) => a.status === "ACCEPTED").length;

  return (
    <>
      <AdminTopBar breadcrumb="管理画面" title="ダッシュボード">
        <Link
          href="/admin/projects/new"
          className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2 rounded text-xs font-medium tracking-widest transition-colors"
        >
          ＋ 新規案件を作成
        </Link>
      </AdminTopBar>

      <div className="p-7">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <StatCard label="公開中案件" value={publishedCount} unit="件" />
          <StatCard label="未処理応募" value={appliedCount} unit="件" />
          <StatCard label="成約数" value={acceptedCount} unit="件" />
        </div>

        <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 tracking-widest">
            案件一覧
          </div>
          {projects.map((p, idx) => (
            <Link
              key={p.id}
              href={`/admin/projects/${p.id}/applications`}
              className={`px-4 py-3 flex justify-between items-center text-sm hover:bg-slate-50 transition-colors ${
                idx !== projects.length - 1 ? "border-b border-slate-100" : ""
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="font-medium text-slate-800 truncate">{p.title}</div>
                <div className="text-xs text-slate-500 mt-0.5 tracking-wider">
                  {p.category.group.name} ・ {p.city.prefecture.name} {p.city.name}
                </div>
              </div>
              <div className="flex gap-4 items-center ml-4 shrink-0">
                <span
                  className={
                    p._count.applications > 0
                      ? "bg-brand-100 text-brand-800 px-2 py-0.5 rounded text-[11px] tracking-wider"
                      : "text-slate-400 text-[11px]"
                  }
                >
                  応募 {p._count.applications}件
                </span>
                <span className="text-brand-600 text-xs tracking-wider">管理 →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

function StatCard({ label, value, unit }: { label: string; value: number; unit: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-md p-4">
      <div className="text-[11px] text-slate-500 tracking-widest mb-1.5">{label}</div>
      <div className="text-2xl font-medium text-slate-800">
        {value}
        <span className="text-sm ml-1 text-slate-500">{unit}</span>
      </div>
    </div>
  );
}
