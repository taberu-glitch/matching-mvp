import Link from "next/link";
import { prisma } from "@/lib/db";
import AdminTopBar from "@/components/AdminTopBar";

export default async function VendorsPage() {
  const vendors = await prisma.user.findMany({
    where: { role: "VENDOR" },
    orderBy: { createdAt: "desc" },
    include: {
      _count: { select: { applications: true } },
    },
  });

  return (
    <>
      <AdminTopBar breadcrumb="管理画面" title="業者管理" />

      <div className="p-7">
        <div className="flex gap-4 mb-5">
          <StatCard label="登録業者数" value={vendors.length} unit="社" />
          <StatCard
            label="今月の新規登録"
            value={
              vendors.filter((v) => {
                const now = new Date();
                const regDate = new Date(v.createdAt);
                return (
                  regDate.getFullYear() === now.getFullYear() &&
                  regDate.getMonth() === now.getMonth()
                );
              }).length
            }
            unit="社"
          />
          <StatCard
            label="応募あり"
            value={vendors.filter((v) => v._count.applications > 0).length}
            unit="社"
          />
        </div>

        <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 tracking-widest">
            業者一覧 ({vendors.length}件)
          </div>
          <table className="w-full text-sm">
            <thead className="border-b border-slate-200">
              <tr className="text-left text-xs text-slate-600 tracking-wider">
                <th className="px-4 py-2.5 font-medium">業者名</th>
                <th className="px-4 py-2.5 font-medium">担当者</th>
                <th className="px-4 py-2.5 font-medium">メールアドレス</th>
                <th className="px-4 py-2.5 font-medium">応募数</th>
                <th className="px-4 py-2.5 font-medium">登録日</th>
                <th className="px-4 py-2.5"></th>
              </tr>
            </thead>
            <tbody>
              {vendors.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-500 text-sm">
                    登録業者はまだありません
                  </td>
                </tr>
              ) : (
                vendors.map((v) => (
                  <tr
                    key={v.id}
                    className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-medium">
                          {(v.companyName || v.name).charAt(0)}
                        </div>
                        <div className="font-medium text-slate-800 text-sm">
                          {v.companyName || "(未設定)"}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-700 text-xs">{v.name}</td>
                    <td className="px-4 py-3 text-slate-700 text-xs">{v.email}</td>
                    <td className="px-4 py-3">
                      {v._count.applications > 0 ? (
                        <span className="bg-brand-100 text-brand-800 px-2 py-0.5 rounded text-[11px] tracking-wider">
                          {v._count.applications}件
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[11px]">0件</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-[11px] tracking-wider">
                      {new Date(v.createdAt).toLocaleDateString("ja-JP")}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/vendors/${v.id}`}
                        className="text-brand-600 hover:text-brand-700 text-xs tracking-wider"
                      >
                        詳細 →
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function StatCard({ label, value, unit }: { label: string; value: number; unit: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-md p-4 flex-1">
      <div className="text-[11px] text-slate-500 tracking-widest mb-1.5">{label}</div>
      <div className="text-2xl font-medium text-slate-800">
        {value}
        <span className="text-sm ml-1 text-slate-500">{unit}</span>
      </div>
    </div>
  );
}
