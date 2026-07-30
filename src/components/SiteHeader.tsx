import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function SiteHeader() {
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-bg-primary/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-lg font-bold tracking-tight">
          Daniel Tossou
        </Link>

        <nav className="flex items-center gap-8">
          <Link
            href="/projects"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            {t("work")}
          </Link>
          <Link
            href="/#about"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            {t("about")}
          </Link>
          <Link
            href="/#contact"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            {t("contact")}
          </Link>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}