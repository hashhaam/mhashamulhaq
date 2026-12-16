import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RevealScope } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageIntro } from "@/components/sections/PageIntro";
import { Button } from "@/components/ui/Button";
import { IndustryIcon } from "@/components/ui/IndustryIcon";
import { hasPendingDisclosure, industries, industriesContent, industryBusinessName, type Industry } from "@/lib/data/industries";
import { getProjectBySlug, type Project } from "@/lib/data/projects";
import { projectThumbnail } from "@/lib/portfolio-media";
import { isLocalReview } from "@/lib/review";
import { breadcrumbSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import "./industries.css";

export const metadata: Metadata = createPageMetadata({
  title: industriesContent.metadata.title,
  description: industriesContent.metadata.description,
  path: "/industries",
  keywords: industriesContent.metadata.keywords,
});

const { labels } = industriesContent;

function contactHref(industry: Industry) {
  return `/contact?industry=${industry.contactValue}`;
}

function BusinessLine({ industry }: { industry: Industry }) {
  const name = industryBusinessName(industry);
  return (
    <p className="industry-business">
      {name && industry.business ? <><span>{labels.business[industry.business.kind]}</span> {name}</> : industry.anonymous}
    </p>
  );
}

function Services({ industry }: { industry: Industry }) {
  return (
    <p className="industry-services"><span className="sr-only">{labels.services}: </span>{industry.services.join(" · ")}</p>
  );
}

function RelatedProject({ project, note }: { project: Project; note?: string }) {
  const thumbnail = projectThumbnail(project);
  return (
    <div className="industry-related">
      <p className="eyebrow">{labels.caseStudy}</p>
      <Link href={`/projects/${project.slug}`} className="project-media industry-related-media" aria-label={`${project.title} case study`}>
        {thumbnail.pending ? <span className="industry-related-pending"><IndustryIcon name="services" /></span> : (
          <Image src={thumbnail.src} alt={thumbnail.alt} width={1600} height={1000}
            sizes="(max-width: 680px) 86vw, (max-width: 1100px) 40vw, 470px" />
        )}
      </Link>
      <Link href={`/projects/${project.slug}`} className="text-link">{project.title}<ArrowUpRight size={16} aria-hidden="true" /></Link>
      {note && <p className="industry-note">{note}</p>}
    </div>
  );
}

function IndustryIllustration({ industry }: { industry: Industry }) {
  return (
    <div className="industry-illustration">
      <Image
        src={`/images/industries/${industry.slug}.webp`}
        alt={industry.illustrationAlt}
        width={960}
        height={720}
        loading="lazy"
        sizes="(max-width: 520px) 30vw, (max-width: 1050px) 210px, 180px"
      />
    </div>
  );
}

export default function IndustriesPage() {
  const { intro, overview, systems, commerce, illustrations, closing } = industriesContent;
  const featureRows = industries.filter((industry) => industry.focus === "systems");
  const compact = industries.filter((industry) => industry.focus === "commerce");
  const reviewing = isLocalReview() && hasPendingDisclosure();

  return (
    <RevealScope className="aqua aqua-page industries-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: site.seo.breadcrumbs.home, path: "/" },
          { name: industriesContent.metadata.title, path: "/industries" },
        ])}
      />
      <PageIntro eyebrow={intro.eyebrow} title={intro.title} lead={intro.lead} backdrop="INDUSTRIES">
        {reviewing && <p className="review-note">{labels.reviewNotice}</p>}
      </PageIntro>

      <section className="section site-frame industry-overview" aria-labelledby="industry-index-title">
        <div className="section-heading">
          <p className="eyebrow">{overview.label}</p>
          <h2 id="industry-index-title" data-reveal="heading">{overview.title}</h2>
        </div>
        <ol className="industry-index">
          {industries.map((industry, index) => (
            <li key={industry.id} data-reveal="group" data-stagger={index % 3}>
              <a href={`#${industry.slug}`}>
                <IndustryIcon name={industry.icon} size={26} />
                <span className="industry-index-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="industry-index-name">{industry.name}</span>
                <span className="industry-index-business">{industryBusinessName(industry) ?? industry.anonymous}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="section industry-systems" aria-labelledby="industry-systems-title">
        <div className="site-frame">
          <div className="section-heading">
            <p className="eyebrow">{systems.label}</p>
            <h2 id="industry-systems-title" data-reveal="heading">{systems.title}</h2>
            <p className="section-description">{systems.description}</p>
          </div>
          <div className="industry-features">
            {featureRows.map((industry) => {
              const project = industry.relatedProjects.map(getProjectBySlug).find(Boolean);
              return (
                <article key={industry.id} id={industry.slug} className="industry-feature" aria-labelledby={`${industry.slug}-title`}>
                  <div className="industry-feature-copy" data-reveal="group">
                    <IndustryIcon name={industry.icon} size={30} className="dim-orb industry-feature-icon" />
                    <h3 id={`${industry.slug}-title`}>{industry.name}</h3>
                    <BusinessLine industry={industry} />
                    <p className="industry-description">{industry.description}</p>
                    <p className="industry-contribution"><strong>{labels.contribution}.</strong> {industry.contribution}</p>
                    <ul className="industry-scope">{industry.scope.map((item) => <li key={item}>{item}</li>)}</ul>
                    <Services industry={industry} />
                    <Link href={contactHref(industry)} className="text-link">{labels.discuss} {industry.name}<ArrowUpRight size={16} aria-hidden="true" /></Link>
                  </div>
                  {project && <div data-reveal="group" data-stagger="1"><RelatedProject project={project} note={industry.relatedNote} /></div>}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section site-frame industry-commerce" aria-labelledby="industry-commerce-title">
        <div className="section-heading">
          <p className="eyebrow">{commerce.label}</p>
          <h2 id="industry-commerce-title" data-reveal="heading">{commerce.title}</h2>
          <p className="section-description">{commerce.description}</p>
          <p className="industry-illustration-note">{illustrations.note}</p>
        </div>
        <div className="industry-entries">
          {compact.map((industry, index) => {
            const project = industry.relatedProjects.map(getProjectBySlug).find(Boolean);
            return (
              <article key={industry.id} id={industry.slug} className="industry-entry" aria-labelledby={`${industry.slug}-title`}
                data-reveal="group" data-stagger={index % 2}>
                <div className="industry-entry-heading">
                  <h3 id={`${industry.slug}-title`}>{industry.name}</h3>
                  <BusinessLine industry={industry} />
                </div>
                <IndustryIllustration industry={industry} />
                <div className="industry-entry-copy">
                  <p className="industry-contribution">{industry.contribution}</p>
                  <ul className="industry-scope">{industry.scope.map((item) => <li key={item}>{item}</li>)}</ul>
                  <Services industry={industry} />
                  {project && (
                    <p className="industry-note">
                      {industry.relatedNote} <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </p>
                  )}
                  <Link href={contactHref(industry)} className="text-link">{labels.discuss} {industry.name}<ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
              </article>
            );
          })}
        </div>
        <div className="industry-illustrated-systems" role="group" aria-labelledby="industry-illustrated-systems-title">
          <h3 id="industry-illustrated-systems-title">{illustrations.systemsTitle}</h3>
          <div className="industry-entries">
            {featureRows.map((industry) => (
              <article key={industry.id} className="industry-entry" aria-labelledby={`${industry.slug}-illustration-title`}
                data-reveal="group">
                <div className="industry-entry-heading">
                  <h4 id={`${industry.slug}-illustration-title`}>{industry.name}</h4>
                </div>
                <IndustryIllustration industry={industry} />
                <div className="industry-entry-copy">
                  <p className="industry-contribution">{industry.description}</p>
                  <a href={`#${industry.slug}`} className="text-link">{labels.caseStudy}<ArrowUpRight size={16} aria-hidden="true" /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section closing" aria-labelledby="industries-closing">
        <div className="site-frame closing-inner">
          <div className="section-heading">
            <p className="eyebrow">{closing.eyebrow}</p>
            <h2 id="industries-closing" data-reveal="heading">{closing.title}</h2>
            <p className="section-description">{closing.description}</p>
          </div>
          <div className="actions">
            <Button href="/contact" className="button primary">{closing.cta}<ArrowUpRight size={17} aria-hidden="true" /></Button>
          </div>
        </div>
      </section>
    </RevealScope>
  );
}
