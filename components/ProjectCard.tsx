import Link from "next/link";
import type { Project } from "@/lib/types";
import Cover from "./Cover";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <li className="card">
      <Link href={`/projects/${project.slug}`} className="card-hit" aria-label={`Read about ${project.title}`} />
      <Cover project={project} />
      <div className="card-body">
        <div className="card-top">
          <span className="card-num">{String(index + 1).padStart(2, "0")}</span>
          {project.year && <span className="muted small">{project.year}</span>}
        </div>
        <h4>{project.title}</h4>
        <p className="muted">{project.summary}</p>
        <ul className="tags">
          {project.tech.slice(0, 4).map((t) => (
            <li key={t}>{t}</li>
          ))}
          {project.tech.length > 4 && <li>+{project.tech.length - 4}</li>}
        </ul>
        <span className="card-more">
          Read case study <span aria-hidden="true">→</span>
        </span>
      </div>
    </li>
  );
}
