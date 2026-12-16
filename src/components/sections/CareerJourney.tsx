import Link from "next/link";
import { BrainCircuit, CodeXml, Server, Trophy, UsersRound } from "lucide-react";
import { JourneyMotion } from "@/components/motion/JourneyMotion";
import { HomeHeading, HomeLink } from "@/components/sections/HomeElements";
import { StackIcon } from "@/components/ui/StackIcon";
import { leadership } from "@/lib/data/achievements";
import { career } from "@/lib/data/career";
import { homePresentation } from "@/lib/data/homepage";
import { site } from "@/lib/site";

const markerIcons = [
  <StackIcon name="Shopify" key="shopify" />,
  <CodeXml key="code" aria-hidden="true" />,
  <BrainCircuit key="brain" aria-hidden="true" />,
  <Server key="server" aria-hidden="true" />,
];

const eraStats = [
  { value: career.counts.brands, label: site.home.stats.items[2].label },
  { value: career.counts.websites, label: homePresentation.websitesLabel },
  { value: career.counts.aiProjects, label: site.home.stats.items[3].label },
  { value: career.counts.contributions, label: site.home.stats.items[1].label },
];

type CareerJourneyProps = {
  /** `home` is the concise narrative. `about` adds tools and full recognition detail. */
  variant: "home" | "about";
  aboutLink?: { href: string; label: string };
};

/** Shared vertical career journey with one scroll-linked marker. */
export function CareerJourney({ variant, aboutLink }: CareerJourneyProps) {
  const { journey } = site.about;
  const full = variant === "about";

  return (
    <JourneyMotion className={`journey journey-${variant}`}>
      <div className="journey-header">
        <HomeHeading id={`journey-title-${variant}`} label={journey.eyebrow} title={journey.title} />
        <nav className="journey-nav" aria-label={homePresentation.journeyNavigation}>
          <ol className="year-links">
            {journey.items.map((era) => <li key={era.date}><a href={`#era-${variant}-${era.date}`}>{era.date}</a></li>)}
          </ol>
        </nav>
        {aboutLink && <HomeLink href={aboutLink.href} label={aboutLink.label} className="journey-about" />}
      </div>
      <div className="journey-story">
        <div className="journey-rail" aria-hidden="true">
          <div className="journey-marker">{markerIcons.map((icon, index) => <span key={index}>{icon}</span>)}</div>
        </div>
        <ol className="eras">
          {journey.items.map((era, index) => (
            <li className="era" key={era.date} id={`era-${variant}-${era.date}`} tabIndex={-1}>
              <div className="era-kicker">
                <time dateTime={era.date}>{era.date}</time>
                <span className="era-stop" aria-hidden="true" />
              </div>
              <h3 data-reveal="heading">{era.title}</h3>
              <p className="era-stat"><strong>{eraStats[index].value}</strong> {eraStats[index].label}</p>
              <p className="era-description" data-reveal="group">{era.description}</p>
              {full && <p className="era-tools">{era.tools}</p>}
              {leadership.items.filter((item) => item.era === era.date).map((item) => (
                <div className="era-recognition" key={item.id}>
                  {item.id === "ai-society" ? <UsersRound size={16} aria-hidden="true" /> : <Trophy size={16} aria-hidden="true" />}
                  <p>
                    <Link href={`#recognition-${item.id}`}>{item.title} · {item.period}</Link>
                    {full && <span>{item.organization}</span>}
                  </p>
                </div>
              ))}
              {era.work.length > 0 && (
                <div className="era-links">
                  {era.work.map((item) => <HomeLink key={item.href} href={item.href} label={item.label} />)}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </JourneyMotion>
  );
}
