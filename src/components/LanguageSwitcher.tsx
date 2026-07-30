"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/i18n/routing";
import { useState, useEffect } from "react";
import Link from "next/link";

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("nav");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const otherLocale = locale === "en" ? "fr" : "en";

  const switchTo = (next: Locale) => {
    const segments = pathname.split("/").filter(Boolean);
    // segments[0] is current locale — replace it
    if (segments[0] === locale) {
      segments[0] = next;
    } else {
      segments.unshift(next);
    }
    router.push("/" + segments.join("/"));
  };

  if (!mounted) {
    return <span className="text-sm text-text-secondary">{t("languageLabel")}</span>;
  }

  return (
    <button
      type="button"
      onClick={() => switchTo(otherLocale)}
      aria-label={`Switch to ${otherLocale === "fr" ? "French" : "English"}`}
      className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
    >
      {t("languageLabel")}
    </button>
  );
}