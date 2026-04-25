import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function Home() {
  const [projectCount, vendorCount, applicationCount, latestProjects] = await Promise.all([
    prisma.project.count({ where: { status: "PUBLISHED" } }),
    prisma.user.count({ where: { role: "VENDOR" } }),
    prisma.application.count(),
    prisma.project.findMany({
      where: { status: "PUBLISHED" },
      take: 3,
      orderBy: { publishedAt: "desc" },
      include: {
        category: { include: { group: true } },
        city: { include: { prefecture: true } },
      },
    }),
  ]);

  const yen = (n: number) => "¥" + n.toLocaleString();

  return (
    <div>
      {/* Hero */}
      <section className="bg-white rounded-md border border-ink-100 mb-8 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-10 items-center">
          <div>
            <h1 className="text-3xl font-medium text-ink-900 leading-relaxed mb-4 tracking-wider">
              お探しですか？
              <br />
              ぴったりの案件
            </h1>
            <p className="text-sm text-ink-500 leading-loose mb-6">
              あなたの技術を活かせる地元案件を、
              <br />
              管理者が厳選してお届けします。
            </p>
            <div className="flex gap-3">
              <Link
                href="/projects"
                className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-2.5 rounded text-sm font-medium tracking-wider transition-colors"
              >
                案件を探す →
              </Link>
            </div>
          </div>

          <div className="hidden md:flex justify-center">
            <svg viewBox="0 0 300 220" className="w-full max-w-xs text-brand-500">
              <g opacity="0.3" fill="currentColor">
                <circle cx="30" cy="20" r="1.5" />
                <circle cx="60" cy="35" r="1.5" />
                <circle cx="90" cy="20" r="1.5" />
                <circle cx="120" cy="35" r="1.5" />
                <circle cx="40" cy="50" r="1.5" />
              </g>
              <rect x="40" y="50" width="180" height="110" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <line x1="130" y1="50" x2="130" y2="160" stroke="currentColor" strokeWidth="1" />
              <path
                d="M65 90 Q72 82 82 90 Q90 86 95 93 Q98 100 90 102 L72 102 Q62 100 65 90 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <path d="M155 140 V125" stroke="currentColor" strokeWidth="1" />
              <ellipse cx="150" cy="120" rx="5" ry="9" fill="none" stroke="currentColor" strokeWidth="1" />
              <ellipse cx="160" cy="120" rx="5" ry="9" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M148 144 H162 V155 H148 Z" fill="none" stroke="currentColor" strokeWidth="1" />
              <line x1="20" y1="175" x2="280" y2="175" stroke="currentColor" strokeWidth="1.5" />
              <ellipse cx="75" cy="175" rx="14" ry="4" fill="white" stroke="currentColor" strokeWidth="1" />
              <path
                d="M61 175 V162 Q61 157 68 157 H82 Q89 157 89 162 V175"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <path d="M89 160 Q96 160 96 164 Q96 168 89 168" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="200" cy="115" r="11" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M178 150 Q178 128 200 128 Q222 128 222 150" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-4 mb-10">
        <StatCard label="公開中の案件" value={projectCount} unit="件" />
        <StatCard label="登録業者数" value={vendorCount} unit="社" />
        <StatCard label="累計応募数" value={applicationCount} unit="件" />
      </section>

      <section className="mb-8">
        <div className="flex items-end justify-between mb-4 pb-2 border-b border-ink-100">
          <h2 className="text-base font-medium text-ink-900 tracking-widest">新着案件</h2>
          <Link href="/projects" className="text-xs text-brand-600 hover:text-brand-700 tracking-wider">
            一覧を見る →
          </Link>
        </div>
        <div className="grid gap-3">
          {latestProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="block bg-white border border-ink-100 rounded-md p-4 hover:border-brand-300 transition-all"
            >
              <div className="flex gap-1.5 mb-2">
                <span className="text-[11px] bg-brand-50 text-brand-700 px-2 py-0.5 rounded">
                  {project.category.group.name}
                </span>
                {project.tags.slice(0, 2).map((t) => (
                  <span key={t} className="text-[11px] bg-amber-50 text-amber-800 px-2 py-0.5 rounded">
                    {t}
                  </span>
                ))}
              </div>
              <div className="text-sm font-medium text-ink-900 mb-1">{project.title}</div>
              <div className="text-xs text-ink-500">
                {project.budgetMin && project.budgetMax && `${yen(project.budgetMin)}〜${yen(project.budgetMax)} / `}
                {project.city.prefecture.name} {project.city.name}
              </div>
            </Link>
          ))}
        </div>
      </section>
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
