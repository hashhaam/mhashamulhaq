import { CareerJourney } from "@/components/sections/CareerJourney";
import { HomeHeading, HomeLink } from "@/components/sections/HomeElements";
import { career } from "@/lib/data/career";
import { homePresentation } from "@/lib/data/homepage";
import { site } from "@/lib/site";

export function HomeAbout() {
  const { about } = site.home;
  const { experience } = site.about;
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="site-frame about-intro">
        <HomeHeading id="about-title" label={homePresentation.aboutLabel} title={about.title} description={about.description} />
        <p>{about.secondary}</p>
      </div>
      <div className="site-frame">
        <CareerJourney variant="home" aboutLink={about.cta} />
      </div>
      <div className="site-frame employment">
        <div><h3>{experience.title}</h3><p>{experience.summary}</p></div>
        <div className="employment-companies">
          {[career.webix, career.current].map((role) => (
            <p key={role.company}><strong>{role.company}</strong><span>{role.dates}</span></p>
          ))}
          <HomeLink href={about.cta.href} label={homePresentation.employmentLink} />
        </div>
      </div>
    </section>
  );
}
