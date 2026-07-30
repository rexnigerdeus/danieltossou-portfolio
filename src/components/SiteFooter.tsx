import { useTranslations } from "next-intl";

export function SiteFooter() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-10 text-sm text-text-secondary md:flex-row">
        <p>
          © {year} Daniel Tossou. {t("rights")}
        </p>
        <p>{t("builtWith")}</p>
      </div>
    </footer>
  );
}