export type ProjectType = "B2B" | "B2C" | "Mobile" | "Web";

export interface ProjectMeta {
  slug: string;
  title: string;
  client: string;
  role: string;
  year: number;
  type: ProjectType[];
  /** Tools used — shown in the case study header (e.g. "Figma, Notion") */
  tools: string;
  tags: string[];
  result: string;
  /** Path to a key visual under /public — placeholder for now */
  cover: string;
  /** Optional external URL the cover links to (e.g. Figma file) */
  coverLink?: string;
  /** Short teaser shown on the card */
  summary: string;
  /** Locale-specific display strings */
  titleLocalized?: Record<string, string>;
  summaryLocalized?: Record<string, string>;
  resultLocalized?: Record<string, string>;
}

// NOTE: Cover images are placeholders — replace with real mockups later.
// Case study content lives in content/projects/<slug>.<locale>.mdx
export const projects: ProjectMeta[] = [
  {
    slug: "insight-hq",
    title: "Insight HQ",
    client: "Market Research & Intelligence — FMCG (Amstel, Heineken)",
    role: "Product Designer",
    year: 2023,
    type: ["B2C", "Mobile", "Web"],
    tags: ["B2C", "Mobile", "Web"],
    tools: "Figma",
    result: "Redesigned platform made data correspondence and discrepancies visible across a 3-role field-to-analysis pipeline.",
    cover: "/projects/insight-hq/cover.png",
    coverLink: "https://www.figma.com/design/5VKzxHyISK6BekloGnCYvx/trade-census?node-id=120-2&t=YKR0y5oH3SasPoUg-1",
    summary:
      "Modernizing a research & field-data platform through a full agent → verification → analysis pipeline.",
  },
  {
    slug: "dozzo",
    title: "Dozzo",
    client: "University life platform — universities, students, companies",
    role: "Product Designer",
    year: 2026,
    type: ["B2C", "Mobile", "Web"],
    tags: ["B2C", "Mobile", "Web"],
    tools: "Figma",
    result: "Delivered a multi-actor platform (web for universities, mobile for students & companies) heading into testing, with a V2 iteration planned.",
    cover: "/projects/dozzo/cover.png",
    coverLink: "https://www.figma.com/design/pJfHOF6PT2uv84aEjkyAtC/Projet-Dozzo?node-id=0-1&t=rgqiWbJl6IdbTJ56-1",
    summary:
      "Designing a platform connecting universities, students, and companies across West Africa — from enrollment to hiring.",
  },
  {
    slug: "hygie-haccp",
    title: "Hygie HACCP",
    client: "B2B SaaS — Hygiene & compliance",
    role: "Product Designer",
    year: 2024,
    type: ["B2B", "Mobile", "Web"],
    tags: ["B2B", "Mobile", "Web"],
    tools: "Figma, Lottiefiles",
    result: "Full discovery-to-iteration cycle on real user feedback.",
    cover: "/projects/hygie/cover.png",
    coverLink: "https://www.figma.com/design/AN51LI4cfRJdzfGEN9mDdT/hygie-audits?node-id=0-1&t=Xy2ZE8KI5mgYGV6L-1",
    summary:
      "Redesigning a mobile app and admin panel through a full discovery → iteration loop.",
  },
];

export function getProject(slug: string): ProjectMeta | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): ProjectMeta[] {
  // Featured = first three in priority order from the blueprint
  return projects.slice(0, 3);
}

export const allProjectTypes: ProjectType[] = ["B2B", "B2C", "Mobile", "Web"];