import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RevealScope } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageIntro } from "@/components/sections/PageIntro";
import { Button } from "@/components/ui/Button";
import { IndustryIcon } from "@/components/ui/IndustryIcon";
import { industries, industriesContent, industryBusinessName, type Industry } from "@/lib/data/industries";
import { getProjectBySlug, type Project } from "@/lib/data/projects";
import { projectThumbnail } from "@/lib/portfolio-media";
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

/** Shown only for an approved client, employer or project name. */
function BusinessLine({ industry }: { industry: Industry }) {
  const name = industryBusinessName(industry);
  if (!name || !industry.business) return null;
  return <p className="industry-business"><span>{labels.business[industry.business.kind]}</span> {name}</p>;
}

function Capabilities({ industry }: { industry: Industry }) {
  if (!industry.capabilities.length) return null;
  return (
    <ul className="industry-scope" aria-label={`${industry.name} ${labels.capabilities.toLowerCase()}`}>
      {industry.capabilities.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function DiscussLink({ industry }: { industry: Industry }) {
  return (
    <Link href={contactHref(industry)} className="text-link">
      {labels.discuss}<span className="sr-only"> in {industry.name}</span><ArrowUpRight size={16} aria-hidden="true" />
    </Link>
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
        sizes="(max-width: 560px) 120px, (max-width: 1050px) 200px, 180px"
      />
    </div>
  );
}

/** Illustration, heading and approved business name: the shared head of every industry entry. */
function EntryHead({ industry }: { industry: Industry }) {
  return (
    <div className="industry-entry-head">
      <IndustryIllustration industry={industry} />
      <div className="industry-entry-heading">
        <h3 id={`${industry.slug}-title`}>{industry.name}</h3>
        <BusinessLine industry={industry} />
      </div>
    </div>
  );
}

function CaseStudy({ project }: { project: Project }) {
  const thumbnail = projectThumbnail(project);
  return (
    <div className="industry-related">
      <p className="eyebrow">{labels.caseStudy}</p>
      <Link href={`/projects/${project.slug}`} className="project-media industry-related-media" aria-label={`${project.title} case study`}>
        {thumbnail.pending ? <span className="industry-related-pending"><IndustryIcon name="services" /></span> : (
          <Image src={thumbnail.src} alt={thumbnail.alt} width={1600} height={1000}
            sizes="(max-width: 760px) 92vw, (max-width: 1100px) 44vw, 520px" />
        )}
      </Link>
      <p className="industry-related-title">{project.title}</p>
      <Link href={`/projects/${project.slug}`} className="text-link">
        Explore the case study<span className="sr-only">: {project.title}</span><ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}

export default function IndustriesPage() {
  const { intro, overview, systems, commerce, illustrations, closing } = industriesContent;
  const featureRows = industries.filter((industry) => industry.focus === "systems");
  const compact = industries.filter((industry) => industry.focus === "commerce");

  return (
    <RevealScope className="aqua aqua-page industries-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: site.seo.breadcrumbs.home, path: "/" },
          { name: industriesContent.metadata.title, path: "/industries" },
        ])}
      />
      <PageIntro eyebrow={intro.eyebrow} title={intro.title} lead={intro.lead} backdrop="INDUSTRIES" />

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
        <p className="industry-illustration-note">{illustrations.note}</p>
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
                    <EntryHead industry={industry} />
                    <p className="industry-description">{industry.description}</p>
                    <Capabilities industry={industry} />
                    <DiscussLink industry={industry} />
                  </div>
                  {project && <div data-reveal="group" data-stagger="1"><CaseStudy project={project} /></div>}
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
        </div>
        <div className="industry-entries">
          {compact.map((industry, index) => {
            const related = industry.related && getProjectBySlug(industry.related.slug);
            return (
              <article key={industry.id} id={industry.slug} className="industry-entry" aria-labelledby={`${industry.slug}-title`}
                data-reveal="group" data-stagger={index % 2}>
                <EntryHead industry={industry} />
                <div className="industry-entry-copy">
                  <p className="industry-description">{industry.description}</p>
                  <Capabilities industry={industry} />
                  <div className="industry-entry-links">
                    <DiscussLink industry={industry} />
                    {related && industry.related && (
                      <Link href={`/projects/${related.slug}`} className="industry-related-link">{industry.related.label}</Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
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
