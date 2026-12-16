import Link from "next/link";
import { HomeHeading } from "@/components/sections/HomeElements";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { testimonialContent, testimonials, type Testimonial } from "@/lib/data/homepage";
import { getProjectBySlug } from "@/lib/data/projects";

/** Approved quotations carry quotation marks and a name; summaries are labelled paraphrases without either. */
function FeedbackCard({ item }: { item: Testimonial }) {
  if (item.kind === "summary") {
    return (
      <figure className="testimonial frost" data-kind="summary">
        <div className="testimonial-body">
          <p className="testimonial-label">{testimonialContent.summaryLabel}</p>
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
        <span className="testimonial-quote-mark" aria-hidden="true">“</span>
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
          heading={<HomeHeading id="testimonials-title" title={testimonialContent.heading} />}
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
