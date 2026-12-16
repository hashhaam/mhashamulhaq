import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { RevealScope } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageIntro } from "@/components/sections/PageIntro";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactIcon } from "@/components/ui/ContactIcon";
import { breadcrumbSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: site.contact.metadata.title,
  description: site.contact.metadata.description,
  path: "/contact",
  keywords: site.contact.metadata.keywords,
});

const hrefs = {
  Email: `mailto:${site.links.email}`,
  LinkedIn: site.links.linkedin,
  GitHub: site.links.github,
  WhatsApp: `https://wa.me/${site.links.phone.replace(/\D/g, "")}`,
} as const;

export default function ContactPage() {
  const { eyebrow, title, lead, channels, form } = site.contact;

  return (
    <RevealScope className="aqua aqua-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: site.seo.breadcrumbs.home, path: "/" },
          { name: site.contact.metadata.title, path: "/contact" },
        ])}
      />
      <PageIntro eyebrow={eyebrow} title={title} lead={lead} backdrop="CONTACT">
        <p className="availability"><span aria-hidden="true" />{site.availability}</p>
      </PageIntro>

      <section className="section site-frame contact-layout" aria-label={form.eyebrow}>
        <div className="contact-channels" data-reveal="group">
          <p className="eyebrow">{channels.eyebrow}</p>
          <h2>{channels.title}</h2>
          <ul>
            {channels.items.map((item) => {
              const href = hrefs[item.label];
              const external = href.startsWith("http");
              return (
                <li key={item.label}>
                  <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                    <span className="dim-orb contact-orb" aria-hidden="true"><ContactIcon name={item.label} className="h-[18px] w-[18px]" /></span>
                    <span className="contact-channel-text">
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="contact-location">{site.location}</p>
        </div>

        <div className="contact-form-column">
          <ContactForm />
          <p className="contact-fallback">
            {form.fallbackPrefix} <a href={`mailto:${site.links.email}`}>{site.links.email}</a>
          </p>
        </div>
      </section>
    </RevealScope>
  );
}
