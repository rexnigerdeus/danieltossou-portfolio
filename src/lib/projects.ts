export type ProjectType = "B2B" | "B2C" | "Mobile" | "Web";

export interface ProjectMeta {
  slug: string;
  title: string;
  client: string;
  role: string;
  year: number;
  type: ProjectType[];
  tags: string[];
  result: string;
  /** Path to a key visual under /public — placeholder for now */
  cover: string;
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
    slug: "gladux",
    title: "Gladux",
    client: "Classifieds platform",
    role: "Lead UI/UX Designer",
    year: 2023,
    type: ["B2C", "Mobile", "Web"],
    tags: ["B2C", "Mobile", "Web"],
    result: "A B2C classifieds platform shipped across mobile and web.",
    cover: "/projects/gladux/cover.svg",
    summary:
      "A consumer classifieds platform designed end-to-end for mobile and web.",
  },
  {
    slug: "mtn-cote-divoire",
    title: "MTN Côte d'Ivoire",
    client: "Telecom — field agents",
    role: "Lead UX/UI Designer",
    year: 2022,
    type: ["B2B", "Mobile"],
    tags: ["B2B", "Mobile"],
    result: "Unified apps used daily by field agents across the network.",
    cover: "/projects/mtn/cover.svg",
    summary:
      "Consolidating fragmented field-agent apps into a single, daily-use B2B tool.",
  },
  {
    slug: "hygie-haccp",
    title: "Hygie HACCP",
    client: "Healthtech — HACCP compliance",
    role: "UI/UX Designer",
    year: 2024,
    type: ["B2B", "Mobile", "Web"],
    tags: ["B2B", "Mobile", "Web"],
    result: "Full discovery-to-iteration cycle on real user feedback.",
    cover: "/projects/hygie/cover.svg",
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