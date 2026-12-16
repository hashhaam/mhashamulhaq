/**
 * Local owner review. In `next dev`, pending testimonials and pending client
 * names are visible by default so the owner can review them. Production builds
 * never include them. Set `PORTFOLIO_LOCAL_REVIEW=0` to preview the production
 * selection while running the development server.
 */
export function isLocalReview() {
  return process.env.NODE_ENV === "development" && process.env.PORTFOLIO_LOCAL_REVIEW !== "0";
}

/** Publication approval for owner-reported client or business names, testimonials and media. */
export type Disclosure = "approved" | "pending";

export function isPublishable(disclosure: Disclosure) {
  return disclosure === "approved" || isLocalReview();
}
