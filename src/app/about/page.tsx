import type { Metadata } from "next";
import { ArrowUpRight, Building2, GraduationCap, Layers3, Route, ShieldCheck, Sparkles, Workflow, Briefcase } from "lucide-react";
import { RevealScope } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { CareerJourney } from "@/components/sections/CareerJourney";
import { Leadership } from "@/components/sections/Leadership";
import { PageIntro } from "@/components/sections/PageIntro";
import { Button } from "@/components/ui/Button";
import { career } from "@/lib/data/career";
import { breadcrumbSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: site.about.metadata.title,
  description: site.about.metadata.description,
  path: "/about",
  keywords: site.about.metadata.keywords,
});

const capabilityIcons = [Building2, Sparkles, Layers3, Route];
const approachIcons = [Workflow, ShieldCheck, Route];

export default function AboutPage() {
  const { intro, experience, capabilities, approach, closing } = site.about;
  const { current, webix, education } = career;

  return (
    <RevealScope className="aqua aqua-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: site.seo.breadcrumbs.home, path: "/" },
          { name: site.about.metadata.title, path: "/about" },
        ])}
      />
      <PageIntro eyebrow={intro.eyebrow} title={intro.title} lead={intro.lead} backdrop="ABOUT">
        <p className="about-body">{intro.body}</p>
      </PageIntro>

      <section className="section about-journey" aria-label={site.about.journey.eyebrow}>
        <div className="site-frame">
          <CareerJourney variant="about" />
        </div>
      </section>

      <section className="section site-frame split" aria-labelledby="experience-title">
        <div className="section-heading">
          <p className="eyebrow">{experience.eyebrow}</p>
          <h2 id="experience-title" data-reveal="heading">{experience.title}</h2>
          <p className="section-description">{experience.summary}</p>
        </div>
        <div className="roles">
          <article className="role" data-reveal="group">
            <span className="dim-orb role-icon" aria-hidden="true"><Briefcase size={22} /></span>
            <div>
              <p className="eyebrow">{current.dates}</p>
              <h3>{current.company}</h3>
              <p className="role-title">{current.title}</p>
              <p className="role-detail">{current.description}</p>
            </div>
          </article>
          <article className="role" data-reveal="group" data-stagger="1">
            <span className="dim-orb role-icon" aria-hidden="true"><Briefcase size={22} /></span>
            <div>
              <p className="eyebrow">{webix.dates}</p>
              <h3>{webix.company}</h3>
              <p className="role-detail">{webix.detail}</p>
              <ol className="role-steps">
                {webix.roles.map((role) => (
                  <li key={role.dates}><span>{role.dates}</span>{role.title}</li>
                ))}
              </ol>
            </div>
          </article>
          <article className="role" data-reveal="group" data-stagger="2">
            <span className="dim-orb role-icon" aria-hidden="true"><GraduationCap size={22} /></span>
            <div>
              <p className="eyebrow">{experience.educationTitle} · {education.dates}</p>
              <h3>{education.degree}</h3>
              <p className="role-detail">{education.institution}, {education.location}</p>
            </div>
          </article>
        </div>
      </section>

      <Leadership />

      <section className="section about-capabilities" aria-labelledby="capabilities-title">
        <div className="site-frame">
          <div className="split">
            <div className="section-heading">
              <p className="eyebrow">{capabilities.eyebrow}</p>
              <h2 id="capabilities-title" data-reveal="heading">{capabilities.title}</h2>
            </div>
            <p className="section-description capability-intro">{capabilities.intro}</p>
          </div>
          <div className="capability-areas">
            {capabilities.areas.map((area, index) => {
              const Icon = capabilityIcons[index];
              return (
                <article key={area.title} data-reveal="group" data-stagger={index % 2}>
                  <span className="dim-stand"><Icon className="dim-glyph" size={30} strokeWidth={1.8} aria-hidden="true" /></span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <p className="capability-tags">{area.tags.join(" · ")}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section site-frame" aria-labelledby="approach-title">
        <div className="section-heading">
          <p className="eyebrow">{approach.eyebrow}</p>
          <h2 id="approach-title" data-reveal="heading">{approach.title}</h2>
        </div>
        <ol className="approach-steps">
          {approach.values.map((value, index) => {
            const Icon = approachIcons[index];
            return (
              <li key={value.title} data-reveal="group" data-stagger={index}>
                <span className="dim-orb" aria-hidden="true"><Icon size={22} /></span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="section closing" aria-labelledby="about-closing">
        <div className="site-frame closing-inner">
          <div className="section-heading">
            <p className="eyebrow">{closing.eyebrow}</p>
            <h2 id="about-closing" data-reveal="heading">{closing.title}</h2>
            <p className="section-description">{closing.description}</p>
          </div>
          <div className="actions">
            <Button href={closing.href} className="button primary">{closing.cta}<ArrowUpRight size={17} aria-hidden="true" /></Button>
          </div>
        </div>
      </section>
    </RevealScope>
  );
}
