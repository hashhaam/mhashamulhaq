import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatsBar } from "@/components/sections/StatsBar";
import { StackIcon } from "@/components/ui/StackIcon";
import { hasPublicAsset } from "@/lib/portfolio-media";
import { site } from "@/lib/site";

export function Hero() {
  const { hero } = site;
  const [lead, emphasis] = hero.headline.split(/ (?=[^ ]+$)/);
  const portrait = hasPublicAsset(hero.portrait.src) ? hero.portrait : undefined;

  return (
    <section className="hero" aria-labelledby="intro-title" data-hero-depth>
      <div className="hero-ambient depth-layer" data-depth="light" aria-hidden="true" />
      <p className="hero-name depth-layer" data-depth="name" aria-hidden="true">
        {hero.backdropName.map((word) => <span key={word}>{word}</span>)}
      </p>
      <div className="site-frame hero-inner">
        {/* The stage is the portrait's own grid cell; the figure keeps the cropped portrait ratio inside it. */}
        <div className="hero-stage" aria-hidden={portrait ? undefined : true}>
          <div className="hero-figure">
            <div className="hero-portrait depth-layer" data-depth="portrait">
              <div className="portrait-light" aria-hidden="true" />
              {portrait && (
                <div className="portrait-media">
                  <Image src={portrait.src} alt={portrait.alt} width={1122} height={1402} priority
                    sizes="(max-width: 680px) 76vw, (max-width: 1050px) 44vw, 620px" />
                </div>
              )}
            </div>
            <ul className="hero-symbols depth-layer" data-depth="symbols" aria-hidden="true">
              {hero.symbols.map((name) => (
                <li key={name} className="tech-orb" data-symbol={name}><StackIcon name={name} brandColor /></li>
              ))}
            </ul>
            <div className="hero-glints depth-layer" data-depth="accents" aria-hidden="true"><span /><span /><span /></div>
          </div>
        </div>
        <div className="hero-copy">
          <p className="eyebrow hero-role">{site.role}</p>
          <h1 id="intro-title">{lead} <span>{emphasis}</span></h1>
          <p className="hero-deck">{hero.supportingHeadline}</p>
          <p className="hero-description">{hero.description}</p>
          <div className="actions">
            <Button href="#work" className="button primary">{site.cta.work.label}<ArrowDown size={17} aria-hidden="true" /></Button>
            <Button href={site.cta.primary.href} variant="outline" className="button secondary">
              {site.cta.primary.label}<ArrowUpRight size={17} aria-hidden="true" />
            </Button>
          </div>
        </div>
        <StatsBar />
      </div>
    </section>
  );
}
