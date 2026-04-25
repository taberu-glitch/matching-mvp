import Link from "next/link";
import { prisma } from "@/lib/db";
import { getDemoUser } from "@/lib/auth";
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
  REJECTED: "bg-ink-100 text-ink-500",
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
  const vendor = await getDemoUser("vendor");
  const yen = (n: number) => "¥" + n.toLocaleString();

  const validStatus =
    status && ["APPLIED", "REVIEWING", "ACCEPTED", "REJECTED"].includes(status)
      ? (status as ApplicationStatus)
      : undefined;

  const applications = await prisma.application.findMany({
    where: {
      vendorId: vendor.id,
      ...(validStatus && { status: validStatus }),
    },
    orderBy: { createdAt: "desc" },
    include: {
      project: {
        include: {
          category: { include: { group: true } },
          city: { include: { prefecture: true } },
        },
      },
    },
  });

  return (
    <div>
      <Link href="/mypage" className="text-xs text-ink-500 hover:text-brand-600 tracking-wider">
        ← マイページに戻る
      </Link>

      <div className="my-4">
        <h1 className="text-xl font-medium text-ink-900 tracking-widest">応募履歴</h1>
      </div>

      {/* タブ */}
      <div className="flex gap-1 mb-6 border-b border-ink-100">
        {TABS.map((tab) => {
          const isActive = (status || "") === tab.key;
          const href = tab.key ? `?status=${tab.key}` : "/mypage/applications";
          return (
            <Link
              key={tab.key}
              href={href}
              className={`px-4 py-2.5 text-xs tracking-wider transition-colors ${
                isActive
                  ? "border-b-2 border-brand-500 text-ink-900 font-medium"
                  : "border-b-2 border-transparent text-ink-500 hover:text-ink-900"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
        <div className="ml-auto text-xs text-ink-500 tracking-wider py-2.5">
          {applications.length}件
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="text-center py-16 text-ink-500 bg-white rounded-md border border-ink-100 text-sm">
          該当する応募はありません
        </div>
      ) : (
        <div className="grid gap-3">
          {applications.map((app) => (
            <Link
              key={app.id}
              href={`/projects/${app.project.id}`}
              className="block bg-white border border-ink-100 rounded-md p-5 hover:border-brand-300 transition-all"
            >
              <div className="flex justify-between items-start gap-3 mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex gap-1.5 mb-1.5 flex-wrap">
                    <span className="text-[11px] bg-brand-50 text-brand-700 px-2 py-0.5 rounded tracking-wider">
                      {app.project.category.group.name}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-ink-900">{app.project.title}</div>
                  <div className="text-[11px] text-ink-500 tracking-wider mt-1">
                    {app.project.city.prefecture.name} {app.project.city.name}
                  </div>
                </div>
                <span
                  className={`text-[11px] px-2.5 py-0.5 rounded tracking-wider shrink-0 ${STATUS_COLOR[app.status]}`}
                >
                  {STATUS_LABEL[app.status]}
                </span>
              </div>

              <div className="flex gap-5 text-xs text-ink-500 tracking-wider pt-3 border-t border-ink-100">
                {app.proposedPrice && (
                  <span>
                    提案額{" "}
                    <span className="text-brand-700 font-medium">{yen(app.proposedPrice)}</span>
                  </span>
                )}
                <span>応募日 {new Date(app.createdAt).toLocaleDateString("ja-JP")}</span>
              </div>

              <div className="text-xs text-ink-700 mt-3 leading-relaxed bg-brand-50 border-l-[3px] border-brand-300 p-3 line-clamp-2">
                {app.proposal}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
