import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { projectThumbnail } from "@/lib/portfolio-media";
import { RevealScope } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { StackIcon } from "@/components/ui/StackIcon";
import { getProjectBySlug, projects, projectsContent } from "@/lib/data/projects";
import { projectPageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    keywords: project.stack,
    socialImage: {
      url: `/projects/${project.slug}/opengraph-image`,
      alt: projectsContent.metadata.socialAlt,
    },
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const isClient = project.type === "client";
  const { labels } = projectsContent;
  const { heroImage, screenshots = [] } = project;
  const { implemented = [], engineering = [], release, deferred = [] } = project.caseStudy ?? {};
  const overview = [
    { label: labels.problem, value: project.problem },
    { label: labels.role, value: project.role },
    { label: labels.outcome, value: project.outcome, fullWidth: true },
    {
      label: labels.release,
      value: release?.status,
      detail: release?.detail,
      fullWidth: Boolean(project.role || project.outcome),
    },
  ].filter((item) => item.value);
  const workflowSections = [
    { label: labels.implemented, items: implemented },
    { label: labels.deferred, items: deferred },
  ].filter(({ items }) => items.length > 0);

  const thumbnail = projectThumbnail(project);
  const media = heroImage?.src ?? (thumbnail.pending ? undefined : thumbnail.src);

  return (
    <RevealScope className="aqua aqua-page">
      <JsonLd data={projectPageSchema(project, media)} />
      <section className="page-intro case-intro" aria-labelledby="page-title">
        <div className="site-frame">
          <Link href="/projects" className="text-link back-link">
            <ArrowLeft size={16} aria-hidden="true" />{labels.back}
          </Link>
          <div className="page-intro-grid">
            <div>
              <p className="eyebrow">{isClient ? labels.client : labels.personal}</p>
              <h1 id="page-title">{project.title}</h1>
            </div>
            <div>
              <p className="lead">{project.summary}</p>
              {(project.github || project.live) && (
                <div className="actions case-actions">
                  {project.github && (
                    <Button href={project.github} variant="outline" className="button secondary">
                      <Github size={17} aria-hidden="true" />{labels.github}
                    </Button>
                  )}
                  {project.live && (
                    <Button href={project.live} variant="outline" className="button secondary">
                      <ArrowUpRight size={17} aria-hidden="true" />{labels.live}
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {media && (
        <div className="site-frame">
          <figure className="case-hero">
            <div className="project-media">
              {heroImage ? (
                <Image src={heroImage.src} alt={heroImage.alt} width={heroImage.width} height={heroImage.height} priority
                  sizes="(max-width: 680px) calc(100vw - 68px), (max-width: 1300px) calc(100vw - 180px), 1144px" />
              ) : (
                <Image src={thumbnail.src} alt={thumbnail.alt} width={1600} height={1000} priority
                  sizes="(max-width: 680px) calc(100vw - 68px), (max-width: 1300px) calc(100vw - 180px), 1144px" />
              )}
            </div>
            <figcaption>{heroImage?.caption ?? project.imageCaption ?? (thumbnail.pending ? labels.screenshot : labels.designedThumbnail)}</figcaption>
          </figure>
        </div>
      )}

      <section className="section site-frame case-body" aria-label={labels.details}>
        <dl className="case-overview">
          {overview.map((item) => (
            <div key={item.label} data-reveal="group">
              <dt className="eyebrow">{item.label}</dt>
              <dd>
                <p>{item.value}</p>
                {item.detail && <p className="case-detail">{item.detail}</p>}
              </dd>
            </div>
          ))}
          {workflowSections.map(({ label, items }) => (
            <div key={label} data-reveal="group">
              <dt className="eyebrow">{label}</dt>
              <dd><ul className="case-list">{items.map((item) => <li key={item}>{item}</li>)}</ul></dd>
            </div>
          ))}
          {engineering.length > 0 && (
            <div data-reveal="group">
              <dt className="eyebrow">{labels.engineering}</dt>
              <dd>
                <dl className="case-engineering">
                  {engineering.map(({ title, detail }) => (
                    <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
                  ))}
                </dl>
              </dd>
            </div>
          )}
          <div data-reveal="group">
            <dt className="eyebrow">{labels.stack}</dt>
            <dd>
              <ul className="case-stack">
                {project.stack.map((item) => (
                  <li key={item}><span className="tech-orb" aria-hidden="true"><StackIcon name={item} brandColor /></span>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </section>

      {screenshots.length > 0 && (
        <section className="section case-gallery" aria-labelledby="gallery-title">
          <div className="site-frame">
            <h2 id="gallery-title" data-reveal="heading">{labels.screenshots}</h2>
            <div className="case-gallery-grid">
              {screenshots.map((capture) => {
                const portrait = capture.height > capture.width;
                return (
                  <figure key={capture.src} className={portrait ? "is-portrait" : undefined} data-reveal="group">
                    <a href={capture.src} aria-label={`${labels.fullSizeImage} — ${capture.alt}`}>
                      <Image src={capture.src} alt={capture.alt} width={capture.width} height={capture.height}
                        sizes={portrait
                          ? "(max-width: 495px) calc(100vw - 48px), 448px"
                          : "(max-width: 680px) calc(100vw - 44px), (max-width: 1300px) calc((100vw - 170px) / 2), 590px"} />
                    </a>
                    <figcaption>{capture.caption}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="section closing" aria-labelledby="case-closing">
        <div className="site-frame closing-inner">
          <div className="section-heading">
            <p className="eyebrow">{projectsContent.closing.eyebrow}</p>
            <h2 id="case-closing" data-reveal="heading">{projectsContent.closing.title}</h2>
          </div>
          <div className="actions">
            <Button href={projectsContent.closing.href} className="button primary">
              {projectsContent.closing.cta}<ArrowUpRight size={17} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </RevealScope>
  );
}
