import Link from "next/link";
import { prisma } from "@/lib/db";
import { getDemoUser } from "@/lib/auth";

export default async function MyPage() {
  const vendor = await getDemoUser("vendor");

  const [totalApplications, activeApplications, acceptedApplications] = await Promise.all([
    prisma.application.count({ where: { vendorId: vendor.id } }),
    prisma.application.count({
      where: { vendorId: vendor.id, status: { in: ["APPLIED", "REVIEWING"] } },
    }),
    prisma.application.count({
      where: { vendorId: vendor.id, status: "ACCEPTED" },
    }),
  ]);

  const recentApplications = await prisma.application.findMany({
    where: { vendorId: vendor.id },
    take: 5,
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
      <div className="mb-6">
        <h1 className="text-xl font-medium text-ink-900 tracking-widest mb-1">マイページ</h1>
        <p className="text-xs text-ink-500 tracking-wider">
          {vendor.companyName || vendor.name} 様
        </p>
      </div>

      {/* プロフィールカード */}
      <div className="bg-white border border-ink-100 rounded-md p-6 mb-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-medium text-lg">
              {(vendor.companyName || vendor.name).charAt(0)}
            </div>
            <div>
              <div className="text-base font-medium text-ink-900 tracking-wider">
                {vendor.companyName || vendor.name}
              </div>
              <div className="text-xs text-ink-500 tracking-wider mt-0.5">
                {vendor.name} ・ {vendor.email}
              </div>
              {vendor.phone && (
                <div className="text-xs text-ink-500 tracking-wider mt-0.5">
                  TEL: {vendor.phone}
                </div>
              )}
            </div>
          </div>
          <Link
            href="/mypage/profile"
            className="text-xs text-brand-600 hover:text-brand-700 tracking-wider border border-brand-200 hover:bg-brand-50 px-4 py-1.5 rounded transition-colors"
          >
            プロフィール編集 →
          </Link>
        </div>
      </div>

      {/* 統計 */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard label="応募総数" value={totalApplications} unit="件" />
        <StatCard label="進行中" value={activeApplications} unit="件" />
        <StatCard label="成約数" value={acceptedApplications} unit="件" />
      </div>

      {/* 最近の応募 */}
      <div className="flex items-end justify-between mb-4 pb-2 border-b border-ink-100">
        <h2 className="text-base font-medium text-ink-900 tracking-widest">最近の応募</h2>
        <Link
          href="/mypage/applications"
          className="text-xs text-brand-600 hover:text-brand-700 tracking-wider"
        >
          すべて見る →
        </Link>
      </div>

      {recentApplications.length === 0 ? (
        <div className="text-center py-16 text-ink-500 bg-white rounded-md border border-ink-100 text-sm">
          まだ応募履歴はありません
          <div className="mt-4">
            <Link
              href="/projects"
              className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2 rounded text-xs font-medium tracking-widest transition-colors"
            >
              案件を探す →
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-3">
          {recentApplications.map((app) => (
            <ApplicationRow key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, unit }: { label: string; value: number; unit: string }) {
  return (
    <div className="bg-brand-50 border-l-[3px] border-brand-500 p-5">
      <div className="text-[11px] text-ink-500 tracking-widest mb-1">{label}</div>
      <div className="text-3xl font-medium text-ink-900">
        {value}
        <span className="text-sm ml-1 text-ink-700">{unit}</span>
      </div>
    </div>
  );
}

function ApplicationRow({ app }: { app: any }) {
  const yen = (n: number) => "¥" + n.toLocaleString();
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
    REJECTED: "bg-ink-100 text-ink-500",
  } as const;

  return (
    <Link
      href={`/projects/${app.project.id}`}
      className="block bg-white border border-ink-100 rounded-md p-4 hover:border-brand-300 transition-all"
    >
      <div className="flex justify-between items-start gap-3 mb-2">
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-ink-900 truncate">
            {app.project.title}
          </div>
          <div className="text-[11px] text-ink-500 tracking-wider mt-0.5">
            {app.project.category.group.name} ・ {app.project.city.prefecture.name}{" "}
            {app.project.city.name}
          </div>
        </div>
        <span
          className={`text-[11px] px-2.5 py-0.5 rounded tracking-wider ${STATUS_COLOR[app.status as keyof typeof STATUS_COLOR]}`}
        >
          {STATUS_LABEL[app.status as keyof typeof STATUS_LABEL]}
        </span>
      </div>
      <div className="flex gap-4 text-xs text-ink-500 tracking-wider">
        {app.proposedPrice && (
          <span className="text-brand-700 font-medium">提案額 {yen(app.proposedPrice)}</span>
        )}
        <span>応募日 {new Date(app.createdAt).toLocaleDateString("ja-JP")}</span>
      </div>
    </Link>
  );
}
