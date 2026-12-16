# Portfolio contributor guide

The application uses Next.js App Router, TypeScript and the approved Aqua design. GitHub pull requests target `main`. Vercel publishes that branch to [the portfolio](https://mhashamulhaq.vercel.app/).

Install with `npm ci` and run `npm run dev`. Before merging, run `git diff --check`, `npx eslint . --max-warnings 0`, `npx tsc --noEmit`, and `npm run build`. Validate the public routes, selected project media, both themes, mobile navigation, and contact behavior on the preview.

The shared HUH mark lives in `public/images/brand/`. Keep the owner-supplied source bytes intact when updating the derived mark, social preview and square icons. Keep icon metadata in the Next.js app files. Use the local 4:3 industry illustrations with meaningful alt text and retain the page disclosure. Record future sources and usage terms in the [industry image provenance record](docs/phase-9-1-image-provenance.md).

The form validates inputs and saves the enquiry before sending a notification. The Supabase client and Resend credentials are server-only. Keep pending reviewer statements, client identities and original capture files outside the public repository. Publish testimonials individually after the reviewer approves the wording and attribution.

[Portfolio V2 plan](docs/portfolio-v2-plan.md) · [Production runbook](docs/portfolio-v2-release-readiness.md)
