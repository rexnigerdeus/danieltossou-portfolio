import { notFound } from "next/navigation";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getProject, projects } from "@/lib/projects";
import { getCaseStudy } from "@/lib/case-studies";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug }))
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "caseStudy" });
  const project = getProject(slug);

  if (!project) notFound();

  const MDXContent = getCaseStudy(slug, locale);

  return (
    <main className="section">
      <div className="container-narrow">
        <Link
          href="/projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary"
        >
          ← {t("backToWork")}
        </Link>

        {/* Header */}
        <header className="mb-16">
          <h1 className="heading-lg">{project.title}</h1>
          <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
            <Meta label={t("client")} value={project.client} />
            <Meta label={t("role")} value={project.role} />
            <Meta label={t("type")} value={project.type.join(", ")} />
            <Meta label={t("tools")} value={project.tools} />
          </dl>
        </header>

        {/* Cover — links to external project file (e.g. Figma) if coverLink is set */}
        {project.coverLink ? (
          <a
            href={project.coverLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} in Figma`}
            className="group/cover mb-16 block aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-bg-secondary transition-opacity duration-300 hover:opacity-95"
          >
            <div className="relative h-full w-full">
              <Image
                src={project.cover}
                alt={`${project.title} — cover`}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
              <span className="absolute bottom-4 right-4 rounded-full bg-bg-primary/80 px-3 py-1.5 text-xs font-medium text-text-primary opacity-0 backdrop-blur transition-opacity duration-300 group-hover/cover:opacity-100">
                Open Figma file ↗
              </span>
            </div>
          </a>
        ) : (
          <div className="relative mb-16 aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-bg-secondary">
            <Image
              src={project.cover}
              alt={`${project.title} — cover`}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        {/* MDX body — empty case studies show a placeholder scaffold */}
        {MDXContent ? (
          <div className="prose-case-study">
            <MDXContent />
          </div>
        ) : (
          <CaseStudyScaffold t={t} />
        )}
      </div>
    </main>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-text-secondary">{label}</dt>
      <dd className="mt-1 text-sm font-medium text-text-primary">{value}</dd>
    </div>
  );
}

function CaseStudyScaffold({ t }: { t: (k: string) => string }) {
  const sections = [
    "context",
    "problem",
    "approach",
    "process",
    "decisions",
    "result",
    "takeaway",
  ];
  return (
    <div className="space-y-12">
      <p className="rounded-md border border-dashed border-border p-6 text-sm text-text-secondary">
        {/* eslint-disable-next-line react/no-unescaped-entities */}
        Case study content will be written here. Add{" "}
        <code className="rounded bg-bg-secondary px-1.5 py-0.5 text-accent-blue">
          content/projects/&lt;slug&gt;.&lt;locale&gt;.mdx
        </code>{" "}
        to populate this page.
      </p>
      {sections.map((s) => (
        <section key={s} className="border-t border-border/60 pt-8">
          <h2 className="heading-md mb-4">{t(s)}</h2>
          <div className="space-y-2">
            <div className="h-4 w-full max-w-md rounded bg-bg-secondary/60" />
            <div className="h-4 w-full max-w-lg rounded bg-bg-secondary/60" />
            <div className="h-4 w-full max-w-sm rounded bg-bg-secondary/60" />
          </div>
        </section>
      ))}
    </div>
  );
}