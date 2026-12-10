
"use client";

import { useMemo, useState } from "react";
import type { PortfolioProject } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";

export function ProjectGrid({
  projects,
  kind,
}: {
  projects: PortfolioProject[];
  kind: "engineering" | "creative";
}) {
  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(projects.map((project) => project.category))
      ),
    ],
    [projects]
  );

  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <>
      {/* Category Filters */}
      <div
        className={`filter-row ${
          kind === "creative" ? "creative-filter-row" : ""
        }`}
        aria-label="Filter projects by category"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-button ${
              activeCategory === category ? "selected" : ""
            }`}
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div
        className={`project-grid ${
          kind === "creative"
            ? "creative-project-grid"
            : "engineering-project-grid"
        }`}
        style={{
          gridTemplateColumns:
            kind === "engineering"
              ? "repeat(auto-fit, minmax(min(100%, 500px), 1fr))"
              : undefined,
          gap: 24,
          width: "100%",
          maxWidth: "100%",
          minWidth: 0,
          alignItems: "stretch",
        }}
      >
        {filtered.map((project) => (
          <div
            key={project.slug}
            className="project-grid-item"
            style={{
              width: "100%",
              minWidth: 0,
              height: "100%",
            }}
          >
            <ProjectCard project={project} kind={kind} />
          </div>
        ))}
      </div>
    </>
  );
}
