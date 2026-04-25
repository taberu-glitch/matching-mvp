import Link from "next/link";
import type { Project, Category, City, Prefecture, CategoryGroup } from "@prisma/client";

type ProjectWithRelations = Project & {
  category: Category & { group: CategoryGroup };
  city: City & { prefecture: Prefecture };
};

export default function ProjectCard({ project }: { project: ProjectWithRelations }) {
  const yen = (n: number) => "¥" + n.toLocaleString();

  return (
    <Link
      href={`/projects/${project.id}`}
      className="block bg-white border border-ink-100 rounded-md p-5 hover:border-brand-300 hover:shadow-sm transition-all group"
    >
      <div className="flex gap-1.5 flex-wrap mb-2.5">
        <span className="text-[11px] bg-brand-50 text-brand-700 px-2 py-0.5 rounded tracking-wider">
          {project.category.group.name}
        </span>
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] bg-amber-50 text-amber-800 px-2 py-0.5 rounded tracking-wider"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="text-base font-medium text-ink-900 mb-3 group-hover:text-brand-700 transition-colors">
        {project.title}
      </div>
      <div className="flex gap-5 text-xs text-ink-500 flex-wrap tracking-wider">
        {project.budgetMin && project.budgetMax && (
          <span className="font-medium text-ink-700">
            {yen(project.budgetMin)}〜{yen(project.budgetMax)}
          </span>
        )}
        <span>
          {project.city.prefecture.name} {project.city.name}
        </span>
        {project.deadline && (
          <span>〆切 {new Date(project.deadline).toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" })}</span>
        )}
      </div>
    </Link>
  );
}
