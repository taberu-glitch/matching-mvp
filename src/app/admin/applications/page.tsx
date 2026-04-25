import Link from "next/link";
import { prisma } from "@/lib/db";
import AdminTopBar from "@/components/AdminTopBar";
import type { ApplicationStatus } from "@prisma/client";

type SearchParams = Promise<{ status?: string }>;

const STATUS_LABEL: Record<ApplicationStatus, string> = {
  APPLIED: "応募中",
  REVIEWING: "選考中",
  ACCEPTED: "採用",
  REJECTED: "見送り",
};

const STATUS_COLOR: Record<ApplicationStatus, string> = {
  APPLIED: "bg-blue-50 text-blue-700",
  REVIEWING: "bg-amber-50 text-amber-800",
  ACCEPTED: "bg-brand-100 text-brand-800",
  REJECTED: "bg-slate-100 text-slate-500",
};

const TABS: Array<{ key: string; label: string }> = [
  { key: "", label: "すべて" },
  { key: "APPLIED", label: "応募中" },
  { key: "REVIEWING", label: "選考中" },
  { key: "ACCEPTED", label: "採用" },
  { key: "REJECTED", label: "見送り" },
];

export default async function ApplicationsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { status } = await searchParams;
  const yen = (n: number) => "¥" + n.toLocaleString();

  const validStatus =
    status && ["APPLIED", "REVIEWING", "ACCEPTED", "REJECTED"].includes(status)
      ? (status as ApplicationStatus)
      : undefined;

  const [applications, counts] = await Promise.all([
    prisma.application.findMany({
      where: validStatus ? { status: validStatus } : undefined,
      orderBy: { createdAt: "desc" },
      include: {
        vendor: true,
        project: {
          include: {
            category: { include: { group: true } },
            city: { include: { prefecture: true } },
          },
        },
      },
    }),
    prisma.application.groupBy({
      by: ["status"],
      _count: true,
    }),
  ]);

  const countByStatus = Object.fromEntries(counts.map((c) => [c.status, c._count]));
  const totalCount = counts.reduce((sum, c) => sum + c._count, 0);

  return (
    <>
      <AdminTopBar breadcrumb="管理画面" title="応募管理" />

      <div className="p-7">
        {/* タブ */}
        <div className="flex gap-1 mb-5 border-b border-slate-200 bg-white rounded-t-md">
          {TABS.map((tab) => {
            const isActive = (status || "") === tab.key;
            const href = tab.key ? `?status=${tab.key}` : "/admin/applications";
            const count =
              tab.key === "" ? totalCount : countByStatus[tab.key as ApplicationStatus] || 0;
            return (
              <Link
                key={tab.key}
                href={href}
                className={`px-5 py-3 text-xs tracking-wider transition-colors ${
                  isActive
                    ? "border-b-2 border-brand-500 text-slate-800 font-medium"
                    : "border-b-2 border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                {tab.label}
                <span className="ml-2 text-[10px] text-slate-400">({count})</span>
              </Link>
            );
          })}
        </div>

        {applications.length === 0 ? (
          <div className="text-center py-16 text-slate-500 bg-white rounded-md border border-slate-200 text-sm">
            該当する応募はありません
          </div>
        ) : (
          <div className="grid gap-3">
            {applications.map((app) => (
              <div
                key={app.id}
                className="bg-white border border-slate-200 rounded-md p-5 hover:border-brand-300 transition-all"
              >
                <div className="flex justify-between items-start gap-4 mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex gap-1.5 mb-1.5 flex-wrap">
                      <span className="text-[11px] bg-brand-50 text-brand-700 px-2 py-0.5 rounded tracking-wider">
                        {app.project.category.group.name}
                      </span>
                    </div>
                    <Link
                      href={`/admin/projects/${app.project.id}/applications`}
                      className="text-sm font-medium text-slate-800 hover:text-brand-700 transition-colors"
                    >
                      {app.project.title}
                    </Link>
                    <div className="text-[11px] text-slate-500 tracking-wider mt-0.5">
                      {app.project.city.prefecture.name} {app.project.city.name}
                    </div>
                  </div>
                  <span
                    className={`text-[11px] px-2.5 py-0.5 rounded tracking-wider shrink-0 ${STATUS_COLOR[app.status]}`}
                  >
                    {STATUS_LABEL[app.status]}
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                  <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-medium shrink-0">
                    {(app.vendor.companyName || app.vendor.name).charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/admin/vendors/${app.vendor.id}`}
                      className="text-xs font-medium text-slate-800 hover:text-brand-700 transition-colors"
                    >
                      {app.vendor.companyName || app.vendor.name}
                    </Link>
                    <div className="text-[11px] text-slate-500 tracking-wider mt-0.5">
                      {app.proposedPrice && (
                        <span className="text-brand-700 font-medium mr-3">
                          提案額 {yen(app.proposedPrice)}
                        </span>
                      )}
                      <span>応募日 {new Date(app.createdAt).toLocaleDateString("ja-JP")}</span>
                    </div>
                  </div>
                  <Link
                    href={`/admin/projects/${app.project.id}/applications`}
                    className="text-xs text-brand-600 hover:text-brand-700 tracking-wider shrink-0"
                  >
                    管理 →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
