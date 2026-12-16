import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { RevealScope } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageIntro } from "@/components/sections/PageIntro";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { Button } from "@/components/ui/Button";
import { projectsContent, selectedProjects } from "@/lib/data/projects";
import { breadcrumbSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: projectsContent.metadata.title,
  description: projectsContent.metadata.description,
  path: "/projects",
  keywords: projectsContent.metadata.keywords,
});

export default function ProjectsPage() {
  const { intro, closing } = projectsContent;
  return (
    <RevealScope className="aqua aqua-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: site.seo.breadcrumbs.home, path: "/" },
          { name: projectsContent.metadata.title, path: "/projects" },
        ])}
      />
      <PageIntro eyebrow={intro.eyebrow} title={intro.title} lead={intro.description} backdrop="WORK" />
      <section className="section site-frame" aria-label={projectsContent.metadata.title}>
        <ProjectsGrid projects={selectedProjects} priorityFirst />
      </section>
      <section className="section closing" aria-labelledby="projects-closing">
        <div className="site-frame closing-inner">
          <div className="section-heading">
            <p className="eyebrow">{closing.eyebrow}</p>
            <h2 id="projects-closing" data-reveal="heading">{closing.title}</h2>
          </div>
          <div className="actions">
            <Button href={closing.href} className="button primary">{closing.cta}<ArrowUpRight size={17} aria-hidden="true" /></Button>
          </div>
        </div>
      </section>
    </RevealScope>
  );
}
