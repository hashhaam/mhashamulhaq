import Link from "next/link";
import { HomeHeading } from "@/components/sections/HomeElements";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { testimonialContent, testimonials } from "@/lib/data/homepage";
import { getProjectBySlug } from "@/lib/data/projects";
import { isLocalReview } from "@/lib/review";

export function Testimonials() {
  // Production renders approved entries only. `next dev` shows pending drafts for owner review (see lib/review.ts).
  const draftReview = isLocalReview();
  const entries = testimonials.filter((entry) =>
    entry.publicationStatus === "approved" || (draftReview && entry.publicationStatus === "pending")
  );
  if (entries.length === 0) return null;

  return (
    <section id="testimonials" className="section testimonials-section" aria-labelledby="testimonials-title">
      <div className="site-frame">
        <TestimonialCarousel
          heading={<HomeHeading id="testimonials-title" title={testimonialContent.heading} />}
          headingId="testimonials-title"
          slides={entries.map((item) => {
            const project = item.projectSlug ? getProjectBySlug(item.projectSlug) : undefined;
            return {
              author: item.clientName,
              card: (
                <figure className="testimonial frost">
                  <blockquote>
                    <span className="testimonial-quote-mark" aria-hidden="true">“</span>
                    <p>{item.text}</p>
                  </blockquote>
                  <figcaption>
                    <strong>{item.clientName}</strong>
                    <span>{item.designation}, {item.company}</span>
                    {item.location && <span>{item.location}</span>}
                    {project ? <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                      : item.projectName && <span>{item.projectName}</span>}
                  </figcaption>
                </figure>
              ),
            };
          })}
        />
      </div>
    </section>
  );
}
