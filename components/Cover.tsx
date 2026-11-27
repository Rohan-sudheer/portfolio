import type { Project } from "@/lib/types";

/** Project image, or a pixel-style placeholder when none has been uploaded. */
export default function Cover({ project, className = "" }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <div className={`cover ${className}`}>
        <img src={`/media/${project.image}`} alt={`${project.title} preview`} loading="lazy" />
      </div>
    );
  }
  const initials = project.title
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  return (
    <div className={`cover cover-empty ${className}`} aria-hidden="true">
      <span>{initials}</span>
    </div>
  );
}
