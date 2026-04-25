import Link from "next/link";

type IconProps = { className?: string };

const HouseIcon = ({ className }: IconProps) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12 L12 3 L21 12" />
    <path d="M5 10 V20 H19 V10" />
  </svg>
);

const AirconIcon = ({ className }: IconProps) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="6" width="18" height="10" rx="1" />
    <path d="M3 11 H21" />
    <path d="M7 19 L7 17 M12 19 L12 17 M17 19 L17 17" />
  </svg>
);

const ReformIcon = ({ className }: IconProps) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="1" />
    <path d="M8 8 V16 M8 12 H16 M16 8 V16" />
  </svg>
);

const GardenIcon = ({ className }: IconProps) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20 V8" />
    <path d="M8 14 L12 10 L16 14" />
    <path d="M6 10 Q6 6 12 6 Q18 6 18 10" />
  </svg>
);

const KeyIcon = ({ className }: IconProps) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="11" width="14" height="9" rx="1" />
    <path d="M8 11 V8 a4 4 0 0 1 8 0 V11" />
  </svg>
);

const ApplianceIcon = ({ className }: IconProps) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="14" rx="1" />
    <path d="M7 20 L7 18 M17 20 L17 18" />
    <path d="M8 10 L11 13 L16 8" />
  </svg>
);

const MovingIcon = ({ className }: IconProps) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="8" width="12" height="9" rx="1" />
    <path d="M14 11 H19 L21 14 V17 H14" />
    <circle cx="7" cy="19" r="1.5" />
    <circle cx="17" cy="19" r="1.5" />
  </svg>
);

const PlumbingIcon = ({ className }: IconProps) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3 Q8 9 8 13 a4 4 0 0 0 8 0 Q16 9 12 3 Z" />
  </svg>
);

const categories = [
  { slug: "cleaning", name: "ハウスクリーニング", Icon: HouseIcon },
  { slug: "appliance", name: "エアコン取付", Icon: AirconIcon },
  { slug: "reform", name: "リフォーム", Icon: ReformIcon },
  { slug: "gardening", name: "剪定・造園", Icon: GardenIcon },
  { slug: "security", name: "鍵・防犯", Icon: KeyIcon },
  { slug: "plumbing", name: "水道工事", Icon: PlumbingIcon },
  { slug: "moving", name: "引越し", Icon: MovingIcon },
  { slug: "other", name: "その他", Icon: ApplianceIcon },
];

export default function CategoryBar() {
  return (
    <div className="bg-brand-500">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-4">
        <div className="text-white text-xs font-medium tracking-widest pr-4 border-r border-white/30 leading-tight">
          人気の
          <br />
          カテゴリ
        </div>
        <div className="flex-1 grid grid-cols-8 gap-1">
          {categories.map(({ slug, name, Icon }) => (
            <Link
              key={slug}
              href={`/projects?group=${slug}`}
              className="flex flex-col items-center text-white py-2 rounded hover:bg-white/10 transition-colors"
            >
              <Icon className="mb-1" />
              <span className="text-[11px] tracking-wider">{name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
