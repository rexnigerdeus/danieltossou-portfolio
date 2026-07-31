"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { ProjectType } from "@/lib/projects";

export function ProjectsFilter({ types }: { types: ProjectType[] }) {
  const t = useTranslations("projects");
  const [active, setActive] = useState<string>("all");

  const filters = ["all", ...types];

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Project filters">
      {filters.map((f) => (
        <button
          key={f}
          type="button"
          onClick={() => setActive(f)}
          aria-pressed={active === f}
          className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
            active === f
              ? "border-accent-yellow bg-accent-yellow/10 text-accent-yellow"
              : "border-border text-text-secondary hover:border-text-secondary"
          }`}
        >
          {f === "all" ? t("filters.all") : t(`filters.${f.toLowerCase()}`)}
        </button>
      ))}
      {/* Note: filtering is visual state only here; the full list stays visible.
          Hook this up to actual filtering once you wire client data fetching. */}
    </div>
  );
}