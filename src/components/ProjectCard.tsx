import { useTranslations } from "next-intl";
import Image from "next/image";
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

        <p className="text-sm font-semibold text-accent-yellow group-hover:underline">
          {t("viewCaseStudy")} →
        </p>
      </div>
    </Link>
  );
}

function ProjectCover({ project }: { project: ProjectMeta }) {
  const initials = project.title.slice(0, 2).toUpperCase();
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-bg-secondary to-bg-primary">
      <Image
        src={project.cover}
        alt={`${project.title} — cover`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover"
      />
      {/* Fallback initials layer — hidden once the image loads */}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-5xl font-bold text-accent-yellow/40">
        {initials}
      </span>
    </div>
  );
}