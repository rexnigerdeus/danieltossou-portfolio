import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { ProjectMeta } from "@/lib/projects";

export function ProjectCard({ project }: { project: ProjectMeta }) {
  const t = useTranslations("projects");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card group flex flex-col overflow-hidden p-0"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-lg bg-bg-primary">
        <ProjectCover project={project} />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <span>{project.client}</span>
            <span aria-hidden>·</span>
            <span>{project.year}</span>
          </div>
          <h3 className="mt-1 font-display text-xl font-semibold">{project.title}</h3>
        </div>

        <p className="text-sm text-text-secondary">{project.summary}</p>

        <div className="mt-auto flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-border px-2 py-1 text-xs text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-sm font-medium text-accent-blue group-hover:underline">
          {t("viewCaseStudy")} →
        </p>
      </div>
    </Link>
  );
}

function ProjectCover({ project }: { project: ProjectMeta }) {
  // Placeholder visual — gradient block with project initials.
  // Replace with <Image src={project.cover} /> when assets exist.
  const initials = project.title.slice(0, 2).toUpperCase();
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-bg-secondary to-bg-primary">
      <span className="font-display text-5xl font-bold text-accent-blue/40">
        {initials}
      </span>
    </div>
  );
}