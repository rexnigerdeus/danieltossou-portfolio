import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default async function NotFound() {
  // not-found pages don't receive params in Next 15; fall back to default locale.
  const locale = routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "notFound" });

  return (
    <main className="section">
      <div className="container-narrow text-center">
        <h1 className="heading-lg">{t("title")}</h1>
        <Link href="/projects" className="btn-primary mt-8">
          ← {t("back")}
        </Link>
      </div>
    </main>
  );
}