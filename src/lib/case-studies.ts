// Static import map for case-study MDX content.
// Turbopack/webpack need statically analyzable imports, so we enumerate them
// here once and reference them by key from the case-study page.
// Add a new project: import its MDX files and add entries below.

import * as gladuxEn from "@/content/projects/gladux.en.mdx";
import * as gladuxFr from "@/content/projects/gladux.fr.mdx";
import * as mtnEn from "@/content/projects/mtn-cote-divoire.en.mdx";
import * as mtnFr from "@/content/projects/mtn-cote-divoire.fr.mdx";
import * as hygieEn from "@/content/projects/hygie-haccp.en.mdx";
import * as hygieFr from "@/content/projects/hygie-haccp.fr.mdx";

type MdxModule = { default: React.ComponentType };

export const caseStudies: Record<string, Record<string, MdxModule>> = {
  gladux: { en: gladuxEn, fr: gladuxFr },
  "mtn-cote-divoire": { en: mtnEn, fr: mtnFr },
  "hygie-haccp": { en: hygieEn, fr: hygieFr },
};

export function getCaseStudy(
  slug: string,
  locale: string
): React.ComponentType | null {
  const byLocale = caseStudies[slug];
  if (!byLocale) return null;
  const mod = byLocale[locale] ?? byLocale.en;
  return mod?.default ?? null;
}