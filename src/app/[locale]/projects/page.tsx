import { getTranslations, setRequestLocale } from "next-intl/server";
import { projects, allProjectTypes, type ProjectType } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectsFilter } from "@/components/ProjectsFilter";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "projects" });

  return (
    <main className="section">
      <div className="container-page">
        <div className="mb-12">
          <p className="eyebrow">{t("listTitle")}</p>
          <h1 className="mt-3 heading-lg">{t("sectionTitle")}</h1>
        </div>

        <ProjectsFilter types={allProjectTypes as ProjectType[]} />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </main>
  );
}