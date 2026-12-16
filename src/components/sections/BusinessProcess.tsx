import { Braces, DraftingCompass, PackageCheck, Search } from "lucide-react";
import { HomeHeading } from "@/components/sections/HomeElements";
import { businessApproach } from "@/lib/data/homepage";

const icons = [Search, DraftingCompass, Braces, PackageCheck];

export function BusinessProcess() {
  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="site-frame">
        <HomeHeading id="process-title" title={businessApproach.heading} label={businessApproach.label}
          description={businessApproach.description} />
        <ol className="process-list">
          {businessApproach.steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <li key={step.title}>
                <span className="step-icon" aria-hidden="true"><Icon size={24} /></span>
                <div className="step-copy" data-reveal="group" data-stagger={index}><h3>{step.title}</h3><p>{step.description}</p></div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
