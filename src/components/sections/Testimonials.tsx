import Link from "next/link";
import { HomeHeading } from "@/components/sections/HomeElements";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { testimonialContent, testimonials, type Testimonial } from "@/lib/data/homepage";
import { getProjectBySlug } from "@/lib/data/projects";

/** Decorative opening quotation mark shared by every card. */
function QuoteMark() {
  return <span className="testimonial-quote-mark" aria-hidden="true">“</span>;
}

/** Approved quotations are marked up as quotes with a name; summaries are paraphrases with a role and context only. */
function FeedbackCard({ item }: { item: Testimonial }) {
  if (item.kind === "summary") {
    return (
      <figure className="testimonial frost" data-kind="summary">
        <div className="testimonial-body">
          <QuoteMark />
          <p className="testimonial-text">{item.text}</p>
        </div>
        <figcaption>
          <strong>{item.role}</strong>
          <span>{item.context}</span>
        </figcaption>
      </figure>
    );
  }

  const project = item.projectSlug ? getProjectBySlug(item.projectSlug) : undefined;
  return (
    <figure className="testimonial frost" data-kind="quote">
      <blockquote className="testimonial-body">
        <QuoteMark />
        <p className="testimonial-text">{item.text}</p>
      </blockquote>
      <figcaption>
        <strong>{item.name}</strong>
        <span>{item.role}, {item.organisation}</span>
        {project && <Link href={`/projects/${project.slug}`}>{project.title}</Link>}
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="section testimonials-section" aria-labelledby="testimonials-title">
      <div className="site-frame">
        <TestimonialCarousel
          heading={(
            <div className="testimonial-intro">
              <HomeHeading id="testimonials-title" title={testimonialContent.heading} />
              <p className="testimonial-note">{testimonialContent.note}</p>
            </div>
          )}
          headingId="testimonials-title"
          slides={testimonials.map((item) => ({
            label: item.kind === "quote" ? item.name : `${item.role}, ${item.context}`,
            card: <FeedbackCard item={item} />,
          }))}
        />
      </div>
    </section>
  );
}
