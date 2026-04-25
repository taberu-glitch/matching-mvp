import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import AdminTopBar from "@/components/AdminTopBar";
import type { ApplicationStatus } from "@prisma/client";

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

export default async function VendorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const vendor = await prisma.user.findUnique({
    where: { id },
    include: {
      applications: {
        orderBy: { createdAt: "desc" },
        include: {
          project: {
            include: {
              category: { include: { group: true } },
              city: { include: { prefecture: true } },
            },
          },
        },
      },
    },
  });

  if (!vendor || vendor.role !== "VENDOR") notFound();

  const yen = (n: number) => "¥" + n.toLocaleString();

  const stats = {
    total: vendor.applications.length,
    accepted: vendor.applications.filter((a) => a.status === "ACCEPTED").length,
    active: vendor.applications.filter((a) => ["APPLIED", "REVIEWING"].includes(a.status)).length,
  };

  return (
    <>
      <AdminTopBar breadcrumb="管理画面 / 業者管理" title={vendor.companyName || vendor.name}>
        <Link
          href="/admin/vendors"
          className="text-xs text-slate-500 hover:text-brand-600 tracking-wider"
        >
          ← 一覧に戻る
        </Link>
      </AdminTopBar>

      <div className="p-7">
        {/* 業者情報 */}
        <div className="bg-white border border-slate-200 rounded-md p-6 mb-6 max-w-4xl">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-medium text-2xl shrink-0">
              {(vendor.companyName || vendor.name).charAt(0)}
            </div>
            <div className="flex-1">
              <div className="text-lg font-medium text-slate-800 tracking-wider">
                {vendor.companyName || "(未設定)"}
              </div>
              <div className="text-xs text-slate-500 tracking-wider mt-0.5">
                登録日: {new Date(vendor.createdAt).toLocaleDateString("ja-JP")}
              </div>
            </div>
          </div>

          <dl className="grid grid-cols-[110px_1fr] gap-y-2.5 text-sm pt-4 border-t border-slate-100">
            <dt className="text-slate-500 text-xs tracking-wider">担当者</dt>
            <dd className="text-slate-800">{vendor.name}</dd>
            <dt className="text-slate-500 text-xs tracking-wider">メール</dt>
            <dd className="text-slate-800">{vendor.email}</dd>
            <dt className="text-slate-500 text-xs tracking-wider">電話番号</dt>
            <dd className="text-slate-800">{vendor.phone || "(未登録)"}</dd>
          </dl>
        </div>

        {/* 応募実績 */}
        <div className="grid grid-cols-3 gap-3 mb-6 max-w-4xl">
          <div className="bg-white border border-slate-200 rounded-md p-4">
            <div className="text-[11px] text-slate-500 tracking-widest mb-1.5">応募総数</div>
            <div className="text-2xl font-medium text-slate-800">{stats.total}<span className="text-sm ml-1 text-slate-500">件</span></div>
          </div>
          <div className="bg-white border border-slate-200 rounded-md p-4">
            <div className="text-[11px] text-slate-500 tracking-widest mb-1.5">進行中</div>
            <div className="text-2xl font-medium text-slate-800">{stats.active}<span className="text-sm ml-1 text-slate-500">件</span></div>
          </div>
          <div className="bg-white border border-slate-200 rounded-md p-4">
            <div className="text-[11px] text-slate-500 tracking-widest mb-1.5">成約数</div>
            <div className="text-2xl font-medium text-slate-800">{stats.accepted}<span className="text-sm ml-1 text-slate-500">件</span></div>
          </div>
        </div>

        {/* 応募履歴 */}
        <h2 className="text-xs font-medium text-slate-700 mb-3 tracking-widest">
          応募履歴 ({vendor.applications.length}件)
        </h2>
        <div className="grid gap-3 max-w-4xl">
          {vendor.applications.length === 0 ? (
            <div className="text-center py-12 text-slate-500 bg-white rounded-md border border-slate-200 text-sm">
              応募履歴はありません
            </div>
          ) : (
            vendor.applications.map((app) => (
              <Link
                key={app.id}
                href={`/admin/projects/${app.project.id}/applications`}
                className="block bg-white border border-slate-200 rounded-md p-4 hover:border-brand-300 transition-all"
              >
                <div className="flex justify-between items-start gap-3 mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-800">{app.project.title}</div>
                    <div className="text-[11px] text-slate-500 tracking-wider mt-0.5">
                      {app.project.category.group.name} ・{" "}
                      {app.project.city.prefecture.name} {app.project.city.name}
                    </div>
                  </div>
                  <span
                    className={`text-[11px] px-2.5 py-0.5 rounded tracking-wider shrink-0 ${STATUS_COLOR[app.status]}`}
                  >
                    {STATUS_LABEL[app.status]}
                  </span>
                </div>
                <div className="flex gap-4 text-xs text-slate-500 tracking-wider pt-2 border-t border-slate-100">
                  {app.proposedPrice && (
                    <span className="text-brand-700 font-medium">
                      提案額 {yen(app.proposedPrice)}
                    </span>
                  )}
                  <span>{new Date(app.createdAt).toLocaleDateString("ja-JP")}</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </>
  );
}
