import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BrainCircuit, BriefcaseBusiness, Github, UserRound } from "lucide-react";
import type { Project } from "@/lib/data/projects";
import { projectThumbnail } from "@/lib/portfolio-media";
import { projectsContent } from "@/lib/data/projects";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
  index?: number;
};

const aiTags = ["Computer Vision", "Deep Learning", "face_recognition", "TensorFlow"];

export function ProjectCard({ project, priority = false, index }: ProjectCardProps) {
  const thumbnail = projectThumbnail(project);
  const isClient = project.type === "client";
  const isAi = !isClient && project.tags.some((tag) => aiTags.includes(tag));
  const { labels } = projectsContent;
  const href = `/projects/${project.slug}`;
  const TypeIcon = isClient ? BriefcaseBusiness : isAi ? BrainCircuit : UserRound;

  return (
    <article className="project-card">
      <Link href={href} aria-label={`${labels.details}: ${project.title}`} className="project-card-media">
        {thumbnail.pending ? (
          <span className="project-card-pending" aria-hidden="true">
            <span className="dim-orb"><TypeIcon size={26} /></span>
            <span className="project-card-pending-title">{project.title}</span>
          </span>
        ) : (
          <Image src={thumbnail.src} alt={thumbnail.alt} fill priority={priority}
            sizes="(max-width: 680px) 92vw, (max-width: 1100px) 46vw, 380px" />
        )}
      </Link>
      <div className="project-card-body">
        <p className="project-card-type">
          {index !== undefined && <span className="project-card-index">{String(index + 1).padStart(2, "0")}</span>}
          <TypeIcon size={15} aria-hidden="true" />
          {isClient ? labels.client : isAi ? labels.aiProject : labels.personal}
          {isClient && project.nda !== false && <span className="project-card-nda">{labels.nda}</span>}
        </p>
        <h2><Link href={href}>{project.title}</Link></h2>
        <p className="project-card-summary">{project.summary}</p>
        <p className="project-card-tags" aria-label={labels.stack}>{project.tags.join(" · ")}</p>
        <div className="project-card-links">
          <Link href={href} className="text-link">{labels.details}<ArrowUpRight size={16} aria-hidden="true" /></Link>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-link muted-link">
              <Github size={16} aria-hidden="true" />{labels.github}
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-link muted-link">
              <ArrowUpRight size={16} aria-hidden="true" />{labels.live}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
