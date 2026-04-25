export default function AdminTopBar({
  breadcrumb,
  title,
  children,
}: {
  breadcrumb?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-white px-7 py-3.5 border-b border-slate-200 flex justify-between items-center">
      <div className="min-w-0">
        {breadcrumb && (
          <div className="text-[11px] text-slate-500 tracking-wider mb-0.5">{breadcrumb}</div>
        )}
        <div className="text-base font-medium text-slate-800 tracking-wider truncate">
          {title}
        </div>
      </div>
      {children && <div className="shrink-0 ml-4">{children}</div>}
    </div>
  );
}
