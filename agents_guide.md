# Portfolio contributor guide

The application uses Next.js App Router, TypeScript and the approved Aqua design. GitHub pull requests target `main`. Vercel publishes that branch to [the portfolio](https://mhashamulhaq.vercel.app/).

Install with `npm ci` and run `npm run dev`. Before merging, run `git diff --check`, `npx eslint . --max-warnings 0`, `npx tsc --noEmit`, and `npm run build`. Validate the public routes, selected project media, both themes, mobile navigation, and contact behavior on the preview.

The shared HUH mark lives in `public/images/brand/`. Keep the owner-supplied source bytes intact when updating the derived mark, social preview and square icons. Keep icon metadata in the Next.js app files. Use the local 4:3 industry illustrations with meaningful alt text and retain the page disclosure. Record future sources and usage terms in the [industry image provenance record](docs/phase-9-1-image-provenance.md).

The form validates inputs and saves the enquiry before sending a notification. The Supabase client and Resend credentials are server-only. Keep pending reviewer statements, client identities and original capture files outside the public repository.

Homepage feedback lives in `src/lib/data/homepage.ts`. A `summary` entry is a faithful, anonymous paraphrase with a role and context only: no names, company names or quotation marks. Change an entry to `quote` with the reviewer's own words and attribution only after that reviewer approves both. The carousel advances every 3 seconds, pauses on hover, focus, touch and the pause control, and stays still under reduced motion.

The hero copy and portrait share the first grid row and the statistics dock owns the second, so the portrait cannot overlap the statistics. The portrait figure is sized from its cell with container query units, and `--hero-nav`, `--hero-gap` and `--figure-ratio` set the clearance below the navigation and the visible crop. On phones the hero stacks navigation, portrait, copy and statistics, and the portrait width follows `svh` so the actions stay near the first viewport. Avoid offset patches; adjust those variables instead.

Industry entries use one description, up to three short capability tags and one action. Add an industry illustration to `public/images/industries/` and the provenance record; the AI disclosure appears once below the industry index. Scroll reveals sharpen before the reading area, finish at the end of the page, and skip the blur filter on touch and low-power devices.

Check hero, Industries and testimonial changes in Chromium and WebKit at phone, tablet and laptop sizes in both themes before release.

[Portfolio V2 plan](docs/portfolio-v2-plan.md) · [Production runbook](docs/portfolio-v2-release-readiness.md)
