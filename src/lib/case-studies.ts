// Static import map for case-study MDX content.
// Turbopack/webpack need statically analyzable imports, so we enumerate them
// here once and reference them by key from the case-study page.
// Add a new project: import its MDX files and add entries below.

import * as insightHqEn from "@/content/projects/insight-hq.en.mdx";
import * as insightHqFr from "@/content/projects/insight-hq.fr.mdx";
import * as dozzoEn from "@/content/projects/dozzo.en.mdx";
import * as dozzoFr from "@/content/projects/dozzo.fr.mdx";
import * as hygieEn from "@/content/projects/hygie-haccp.en.mdx";
import * as hygieFr from "@/content/projects/hygie-haccp.fr.mdx";

type MdxModule = { default: React.ComponentType };

export const caseStudies: Record<string, Record<string, MdxModule>> = {
  "insight-hq": { en: insightHqEn, fr: insightHqFr },
  dozzo: { en: dozzoEn, fr: dozzoFr },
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