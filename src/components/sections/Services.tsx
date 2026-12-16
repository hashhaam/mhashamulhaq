import { ChartNoAxesCombined, PanelsTopLeft, ScanEye, Workflow } from "lucide-react";
import { HomeHeading } from "@/components/sections/HomeElements";
import { homePresentation } from "@/lib/data/homepage";
import { site } from "@/lib/site";

const icons = [Workflow, PanelsTopLeft, ScanEye, ChartNoAxesCombined];

export function Services() {
  const { services } = site.home;
  return (
    <section id="services" className="section site-frame split" aria-labelledby="services-title">
      <HomeHeading id="services-title" label={homePresentation.servicesLabel} title={services.title} description={services.description} />
      <div className="service-list">
        {services.items.map((service, index) => {
          const Icon = icons[index];
          return (
            <article className="service" key={service.title}>
              <span className="service-icon dim-stand"><Icon className="dim-glyph" size={30} strokeWidth={1.8} aria-hidden="true" /></span>
              <div data-reveal="group" data-stagger={index % 2}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <p className="service-deliverables">{service.deliverables.join(" · ")}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
