import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HomeHeading, HomeLink } from "@/components/sections/HomeElements";
import { site } from "@/lib/site";

export function ContactCta() {
  const { closing } = site.home;
  return (
    <section id="contact" className="section closing" aria-labelledby="closing-title">
      <div className="site-frame closing-inner">
        <HomeHeading id="closing-title" label={closing.eyebrow} title={closing.title} description={closing.description} />
        <div className="actions">
          <Button className="button primary" href={closing.primary.href}>{closing.primary.label}<ArrowUpRight size={17} aria-hidden="true" /></Button>
          <HomeLink href={closing.secondary.href} label={closing.secondary.label} />
          <HomeLink href={`mailto:${site.links.email}`} label={site.links.email} />
        </div>
      </div>
    </section>
  );
}
