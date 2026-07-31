import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
  // Ignore the browser's Accept-Language header so the site always opens
  // in English by default, regardless of the visitor's locale.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];