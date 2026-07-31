import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getFeaturedProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "hero" });
  const tProof = await getTranslations({ locale, namespace: "proof" });
  const tProjects = await getTranslations({ locale, namespace: "projects" });
  const tProcess = await getTranslations({ locale, namespace: "process" });
  const tAbout = await getTranslations({ locale, namespace: "about" });
  const tContact = await getTranslations({ locale, namespace: "contact" });

  const featured = getFeaturedProjects();

  return (
    <main>
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative">
        <div className="container-page grid min-h-[80vh] grid-cols-1 items-center gap-12 py-24 lg:grid-cols-[1.4fr_1fr]">
          {/* Text column */}
          <div className="flex flex-col justify-center">
            <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-borderStrong px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-text-secondary">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent-yellow" />
              {t("location")}
            </div>
            <h1 className="heading-xl max-w-4xl">
              {t.rich("title", {
                highlight: (chunks) => (
                  <span className="relative inline-block">
                    <span className="relative z-10">{chunks}</span>
                    <span className="absolute inset-x-[-0.12em] bottom-[0.1em] -z-0 h-[0.34em] rounded bg-accent-yellow/80" />
                  </span>
                ),
              })}
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-text-secondary">
              {t("subtitle")}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {t.raw("tags").map((tag: string) => (
                <span
                  key={tag}
                  className="rounded-full border border-border px-3 py-1 text-sm text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/projects" className="btn-primary">
                {t("ctaProjects")}
              </Link>
              <Link href="/#contact" className="btn-secondary">
                {t("ctaContact")}
              </Link>
            </div>
          </div>

          {/* Photo column */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border bg-bg-secondary lg:aspect-[3/4]">
            {/*
              Hero photo. Replace /public/hero-portrait.svg with your real
              portrait as /public/hero-portrait.jpg and update the `src` below.
              Recommended: ~800×1000px, portrait orientation, 4:5 ratio.
            */}
            <Image
              src="/hero-portrait.jpg"
              alt="Daniel Tossou — Product Designer"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── Proof bar ──────────────────────────────────────────────────────── */}
      <section className="border-y border-border/60 bg-bg-secondary/40">
        <div className="container-page grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {tProof.raw("metrics").map((m: { value: string; label: string }, i: number) => (
            <div key={i} className="text-center md:text-left">
              <div className="metric text-accent-yellow">{m.value}</div>
              <div className="mt-2 text-sm text-text-secondary">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Selected work ─────────────────────────────────────────────────── */}
      <section className="section">
        <div className="container-page">
          <div className="mb-12">
            <p className="eyebrow">{tProjects("sectionTitle")}</p>
            <p className="mt-3 max-w-xl text-lg text-text-secondary">
              {tProjects("sectionLead")}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── How I work ────────────────────────────────────────────────────── */}
      <section className="section border-t border-border/60 bg-bg-secondary/40">
        <div className="container-page">
          <p className="eyebrow">{tProcess("sectionTitle")}</p>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {tProcess.raw("steps").map(
              (step: { title: string; description: string }, i: number) => (
                <div key={i} className="flex flex-col gap-3">
                  <span className="font-display text-3xl font-bold text-accent-yellow/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg font-semibold">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-secondary">{step.description}</p>
                </div>
              )
            )}
          </div>
          <p className="mt-12 max-w-2xl border-l-2 border-accent-yellow pl-4 text-text-secondary">
            {tProcess("closing")}
          </p>
        </div>
      </section>

      {/* ── About ─────────────────────────────────────────────────────────── */}
      <section id="about" className="section scroll-mt-20">
        <div className="container-narrow">
          <p className="eyebrow">{tAbout("sectionTitle")}</p>
          <p className="mt-6 text-lg leading-relaxed text-text-primary">
            {tAbout("bio")}
          </p>
          <p className="mt-4 text-base text-text-secondary">{tAbout("personal")}</p>
        </div>
      </section>

      {/* ── Contact CTA ──────────────────────────────────────────────────── */}
      <section id="contact" className="section scroll-mt-20 border-t border-border/60">
        <div className="container-narrow text-center">
          <h2 className="heading-lg">{tContact("title")}</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="mailto:tossdaniel@outlook.com" className="btn-primary">
              {tContact("primary")}
            </a>
            <a href="/resume.pdf" className="btn-secondary" download>
              {tContact("secondary")}
            </a>
            <a href="/portfolio-ui.pdf" className="btn-secondary" download>
              {tContact("portfolioUi")}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}