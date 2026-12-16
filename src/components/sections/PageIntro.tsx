import type { CSSProperties, ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  /** Decorative oversized page name behind the heading. Hidden from assistive technology. */
  backdrop?: string;
  children?: ReactNode;
  titleId?: string;
};

/**
 * Shared secondary-page hero. More compact than the homepage hero, with the
 * decorative page name sized from its length so it never clips. Above the fold,
 * so it paints at final clarity.
 */
export function PageIntro({ eyebrow, title, lead, backdrop, children, titleId }: PageIntroProps) {
  const id = titleId ?? "page-title";
  return (
    <section className="page-intro" aria-labelledby={id}>
      {backdrop && (
        <span className="page-backdrop" aria-hidden="true" style={{ "--chars": backdrop.length } as CSSProperties}>
          {backdrop}
        </span>
      )}
      <span className="page-intro-depth" aria-hidden="true"><span /><span /></span>
      <div className="site-frame page-intro-grid">
        <div className="page-intro-heading">
          <p className="eyebrow">{eyebrow}</p>
          <h1 id={id}>{title}</h1>
        </div>
        {(lead || children) && (
          <div className="page-intro-aside">
            {lead && <p className="lead">{lead}</p>}
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
