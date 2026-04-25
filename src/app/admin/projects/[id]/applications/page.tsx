import { prisma } from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";
import { updateApplicationStatus } from "./actions";
import AdminTopBar from "@/components/AdminTopBar";

const STATUS_LABEL = {
  APPLIED: "応募中",
  REVIEWING: "選考中",
  ACCEPTED: "採用",
  REJECTED: "見送り",
} as const;

const STATUS_COLOR = {
  APPLIED: "bg-blue-50 text-blue-700",
  REVIEWING: "bg-amber-50 text-amber-800",
  ACCEPTED: "bg-brand-100 text-brand-800",
  REJECTED: "bg-slate-100 text-slate-500",
} as const;

export default async function ApplicationsPage({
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
      applications: {
        include: { vendor: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!project) notFound();

  const yen = (n: number) => "¥" + n.toLocaleString();

  return (
    <>
      <AdminTopBar breadcrumb="管理画面 / 案件管理" title={project.title}>
        <Link
          href="/admin"
          className="text-xs text-slate-500 hover:text-brand-600 tracking-wider"
        >
          ← 一覧に戻る
        </Link>
      </AdminTopBar>

      <div className="p-7">
        <div className="flex gap-2 mb-6 text-xs text-slate-600 tracking-wider">
          <span className="bg-brand-50 text-brand-700 px-2 py-0.5 rounded">
            {project.category.group.name}
          </span>
          <span className="px-2 py-0.5">
            {project.city.prefecture.name} {project.city.name}
          </span>
          {project.budgetMax && <span className="px-2 py-0.5">〜{yen(project.budgetMax)}</span>}
        </div>

        <h2 className="text-xs font-medium text-slate-700 mb-3 tracking-widest">
          応募者 ({project.applications.length}件)
        </h2>

        <div className="grid gap-3 max-w-4xl">
          {project.applications.length === 0 ? (
            <div className="text-center py-16 text-slate-500 bg-white rounded-md border border-slate-200 text-sm">
              まだ応募はありません
            </div>
          ) : (
            project.applications.map((a) => (
              <div
                key={a.id}
                className="bg-white border border-slate-200 rounded-md p-5 hover:border-brand-300 transition-colors"
              >
                <div className="flex justify-between items-start mb-3 gap-3">
                  <div>
                    <div className="font-medium text-slate-800 text-sm">
                      {a.vendor.companyName || a.vendor.name}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 tracking-wider">
                      {a.vendor.name} ・ 応募日:{" "}
                      {new Date(a.createdAt).toLocaleDateString("ja-JP")}
                    </div>
                  </div>
                  <span className={`text-[11px] px-2.5 py-0.5 rounded tracking-wider ${STATUS_COLOR[a.status]}`}>
                    {STATUS_LABEL[a.status]}
                  </span>
                </div>

                {a.proposedPrice && (
                  <div className="text-sm mb-2 text-slate-700">
                    提案額:{" "}
                    <span className="font-medium text-brand-700 text-base">
                      {yen(a.proposedPrice)}
                    </span>
                  </div>
                )}

                <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap mb-4 bg-brand-50 border-l-[3px] border-brand-300 p-3">
                  {a.proposal}
                </div>

                {(a.status === "APPLIED" || a.status === "REVIEWING") && (
                  <form action={updateApplicationStatus} className="flex gap-2 flex-wrap">
                    <input type="hidden" name="applicationId" value={a.id} />
                    <input type="hidden" name="projectId" value={project.id} />
                    {a.status === "APPLIED" && (
                      <button
                        type="submit"
                        name="status"
                        value="REVIEWING"
                        className="text-xs border border-slate-200 hover:border-brand-300 px-3 py-1.5 rounded tracking-wider transition-colors"
                      >
                        選考中にする
                      </button>
                    )}
                    <button
                      type="submit"
                      name="status"
                      value="ACCEPTED"
                      className="text-xs bg-brand-500 hover:bg-brand-600 text-white px-4 py-1.5 rounded tracking-wider transition-colors"
                    >
                      採用
                    </button>
                    <button
                      type="submit"
                      name="status"
                      value="REJECTED"
                      className="text-xs border border-slate-200 hover:border-brand-300 px-3 py-1.5 rounded tracking-wider transition-colors"
                    >
                      見送り
                    </button>
                  </form>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
