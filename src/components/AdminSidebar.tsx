"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
  icon: React.ReactNode;
};

const DashboardIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="9" />
    <rect x="14" y="3" width="7" height="5" />
    <rect x="14" y="12" width="7" height="9" />
    <rect x="3" y="16" width="7" height="5" />
  </svg>
);

const ProjectsIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 2 H15 V4 H21 V22 H3 V4 H9 Z" />
    <line x1="7" y1="10" x2="17" y2="10" />
    <line x1="7" y1="14" x2="17" y2="14" />
  </svg>
);

const ApplicationsIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 6 L12 11 L20 6 V18 H4 Z" />
  </svg>
);

const VendorsIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="7" r="4" />
    <path d="M3 21 Q3 14 9 14 Q15 14 15 21" />
    <circle cx="17" cy="8" r="3" />
    <path d="M15 21 Q15 16 21 16" />
  </svg>
);

const CategoriesIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="8" height="8" />
    <rect x="13" y="3" width="8" height="8" />
    <rect x="3" y="13" width="8" height="8" />
    <rect x="13" y="13" width="8" height="8" />
  </svg>
);

const navItems: NavItem[] = [
  { href: "/admin", label: "ダッシュボード", icon: DashboardIcon },
  { href: "/admin/projects", label: "案件管理", icon: ProjectsIcon },
  { href: "/admin/applications", label: "応募管理", icon: ApplicationsIcon },
  { href: "/admin/vendors", label: "業者管理", icon: VendorsIcon },
  { href: "/admin/categories", label: "カテゴリ管理", icon: CategoriesIcon },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-56 bg-[#2a3541] text-white flex flex-col shrink-0">
      <div className="px-5 py-5 border-b border-white/10">
        <Link href="/admin" className="flex items-center gap-2.5">
          <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="19" stroke="var(--color-brand-500)" strokeWidth="1.5" />
            <path
              d="M13 22 L18 27 L28 14"
              stroke="var(--color-brand-500)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div>
            <div className="text-xs font-medium tracking-widest">MATCHING</div>
            <div className="text-[10px] text-white/50 tracking-wider">ADMIN PANEL</div>
          </div>
        </Link>
      </div>

      <nav className="py-3 flex-1">
        <div className="px-5 pb-2 text-[10px] text-white/40 tracking-[3px]">MENU</div>
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-5 py-2.5 text-xs tracking-wider transition-colors ${
                active
                  ? "bg-brand-500/15 border-l-2 border-brand-500 text-white"
                  : "text-white/70 hover:bg-white/5 hover:text-white border-l-2 border-transparent"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-5 border-t border-white/10 text-[11px]">
        <div className="text-white/80 mb-1">管理者</div>
        <div className="text-white/50 text-[10px] mb-3">admin@example.com</div>
        <Link
          href="/"
          className="text-brand-400 hover:text-brand-300 text-[11px] tracking-wider"
        >
          ↗ サイトを見る
        </Link>
      </div>
    </aside>
  );
}
