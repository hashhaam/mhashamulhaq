import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/lib/data/projects";

type ProjectsGridProps = {
  projects: readonly Project[];
  priorityFirst?: boolean;
};

export function ProjectsGrid({ projects, priorityFirst = false }: ProjectsGridProps) {
  return (
    <ol className="project-grid">
      {projects.map((project, index) => (
        <li key={project.slug} data-reveal="group" data-stagger={index % 3}>
          <ProjectCard project={project} index={index} priority={priorityFirst && index === 0} />
        </li>
      ))}
    </ol>
  );
}
