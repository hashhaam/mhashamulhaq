import { existsSync } from "node:fs";
import { join } from "node:path";
import { selectedProjects, type Project } from "@/lib/data/projects";

export const projectPlaceholder = "/projects/project-placeholder.svg";

export function hasPublicAsset(src: string) {
  return existsSync(join(process.cwd(), "public", src));
}

/**
 * Selected projects pick up an owner-supplied `thumbnail.webp` automatically.
 * Without one, cards render a token-styled pending panel instead of the legacy placeholder.
 */
export function projectThumbnail(project: Project) {
  const src = `/projects/${project.slug}/thumbnail.webp`;
  if (src !== project.image && selectedProjects.includes(project) && hasPublicAsset(src)) {
    return { src, alt: `${project.title} project preview`, pending: false };
  }
  return { src: project.image, alt: project.imageAlt, pending: project.image === projectPlaceholder };
}
