import { ChevronDown } from "lucide-react";
import { HomeHeading } from "@/components/sections/HomeElements";
import { StackIcon } from "@/components/ui/StackIcon";
import { homePresentation } from "@/lib/data/homepage";
import { site } from "@/lib/site";

export function Skills() {
  const { skills } = site.home;
  return (
    <section id="capabilities" className="section site-frame split" aria-labelledby="capabilities-title">
      <HomeHeading id="capabilities-title" label={homePresentation.capabilityLabel} title={skills.title} description={skills.description} />
      <div className="capabilities-list">
        {skills.groups.map((group, index) => (
          <details key={group.label} open={index < 2 || undefined}>
            <summary><span>{group.label}</span><ChevronDown size={20} aria-hidden="true" /></summary>
            <ul>
              {group.items.map((item) => <li key={item}><span className="tech-orb" aria-hidden="true"><StackIcon name={item} brandColor /></span>{item}</li>)}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
