import Image from "next/image";
import Link from "next/link";
import { BriefcaseBusiness } from "lucide-react";
import { HomeHeading, HomeLink } from "@/components/sections/HomeElements";
import { featuredProjects, projectsContent } from "@/lib/data/projects";
import { projectThumbnail } from "@/lib/portfolio-media";

export function FeaturedProjects() {
  const { featured, labels } = projectsContent;
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="site-frame">
        <div className="work-heading">
          <HomeHeading id="work-title" label={featured.eyebrow} title={featured.title} description={featured.description} />
          <HomeLink href={featured.href} label={featured.cta} />
        </div>
        <div className="work-list">
          {featuredProjects.map((project) => {
            const href = `/projects/${project.slug}`;
            const thumbnail = projectThumbnail(project);
            return (
              <article className="work-item" key={project.slug}>
                <Link className="project-media" href={href} aria-label={`${labels.details} for ${project.title}`}>
                  {thumbnail.pending ? (
                    <span className="project-card-pending" aria-hidden="true">
                      <span className="dim-orb"><BriefcaseBusiness size={26} /></span>
                      <span className="project-card-pending-title">{project.title}</span>
                    </span>
                  ) : (
                    <Image src={thumbnail.src} alt={thumbnail.alt} width={1600} height={1000}
                      sizes="(max-width: 680px) 90vw, (max-width: 1350px) 51vw, 675px" />
                  )}
                </Link>
                <div className="project-description" data-reveal="group">
                  <p className="project-type frost">{labels.client}</p>
                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <p className="project-stack">{project.tags.slice(0, 3).join(" · ")}</p>
                  <HomeLink className="case-link" href={href} label={labels.details} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
