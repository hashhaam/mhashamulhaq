import Link from "next/link";
import { HomeHeading, HomeLink } from "@/components/sections/HomeElements";
import { IndustryIcon } from "@/components/ui/IndustryIcon";
import { industries, industriesContent } from "@/lib/data/industries";

/** Compact homepage industries band that links to the full Industries page. */
export function IndustriesPreview() {
  const { home, labels } = industriesContent;
  return (
    <section id="industries" className="section industries-band" aria-labelledby="industries-title">
      <div className="site-frame">
        <div className="work-heading">
          <HomeHeading id="industries-title" label={home.label} title={home.title} description={home.description} />
          <HomeLink href="/industries" label={labels.explore} />
        </div>
        <ul className="industry-ribbon">
          {industries.map((industry, index) => (
            <li key={industry.id} data-reveal="group" data-stagger={index % 3}>
              <Link href={`/industries#${industry.slug}`}>
                <IndustryIcon name={industry.icon} size={22} />
                <span>{industry.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
