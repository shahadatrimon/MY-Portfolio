import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/data/projects";
import { ProjectVisual } from "@/components/project-visual";

export function ProjectCard({ project, kind }: { project: PortfolioProject; kind: "engineering" | "creative" }) {
  return (
    <article className="project-card">
      <Link href={`/${kind}/${project.slug}`} className="project-card-link" aria-label={`View ${project.title}`}>
        <ProjectVisual project={project} />
        <div className="project-card-content">
          <div className="project-meta"><span>{project.number} / {project.category}</span><span>{project.year}</span></div>
          <div className="project-title-row">
            <h3>{project.title}</h3>
            <span className="project-arrow"><ArrowUpRight size={18} /></span>
          </div>
          <p>{project.summary}</p>
          <div className="tag-list">
             {(project.tools ?? []).map((tool) => (
  <span key={tool} className="tag">
    {tool}
  </span>
))}
          </div>
          {project.placeholder ? <span className="placeholder-note">Starter slot · replace with your real work</span> : null}
        </div>
      </Link>
    </article>
  );
}
