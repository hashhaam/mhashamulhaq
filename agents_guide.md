# Portfolio contributor guide

The application uses Next.js App Router, TypeScript and the approved Aqua design. GitHub pull requests target `main`. Vercel publishes that branch to [the portfolio](https://mhashamulhaq.vercel.app/).

Install with `npm ci` and run `npm run dev`. Before merging, run `git diff --check`, `npx eslint . --max-warnings 0`, `npx tsc --noEmit`, and `npm run build`. Validate the public routes, selected project media, both themes, mobile navigation, and contact behavior on the preview.

The shared HUH mark lives in `public/images/brand/`. Keep the owner-supplied source bytes intact when updating the derived mark, social preview and square icons. Keep icon metadata in the Next.js app files. Use the local 4:3 industry illustrations with meaningful alt text and retain the page disclosure. Record future sources and usage terms in the [industry image provenance record](docs/phase-9-1-image-provenance.md).

The form validates inputs and saves the enquiry before sending a notification. The Supabase client and Resend credentials are server-only. Keep pending reviewer statements, client identities and original capture files outside the public repository.

Homepage feedback lives in `src/lib/data/homepage.ts`. A `summary` entry is a faithful, anonymous paraphrase with a role and context only, never a name or company. One section note identifies the feedback as paraphrased; the opening quotation mark on each card is decorative and hidden from assistive technology. Change an entry to `quote` with the reviewer's own words and attribution only after that reviewer approves both. The carousel starts a 700 ms slide every 2 seconds, start to start, and loops seamlessly. Only real mouse movement over the cards and keyboard focus pause it, both only while they last; content scrolling under a resting cursor, mouse clicks and taps do not. A manual step holds for 4 seconds. The previous and next arrows are the only buttons beside the heading; a discreet "Pause rotation" text control appears on hover, focus or interaction. Reduced motion keeps it still.

The hero copy and portrait share the first grid row and the statistics dock owns the second, so the portrait cannot overlap the statistics. The portrait figure is sized from its cell with container query units, and `--hero-nav`, `--hero-gap` and `--figure-ratio` set the clearance below the navigation and the visible crop. On phones the hero stacks navigation, portrait, copy and statistics, and the portrait width follows `svh` so the actions stay near the first viewport. Avoid offset patches; adjust those variables instead.

All nine industries share one entry layout on `/industries`: a 4:3 photographic illustration, heading, approved name, one description, up to three short capability tags, "Discuss a project" and, where one exists, a quiet case-study text link. The page uses a three-column grid on desktop, two columns on tablets and one on phones, and shows no dashboard previews; those stay on the homepage, Work page and case studies. Add an illustration to `public/images/industries/` and the provenance record; the AI disclosure appears once below the industry index. Scroll reveals sharpen before the reading area, finish at the end of the page, and skip the blur filter on touch and low-power devices.

Check hero, Industries and testimonial changes in Chromium and WebKit at phone, tablet and laptop sizes in both themes before release.

[Portfolio V2 plan](docs/portfolio-v2-plan.md) · [Production runbook](docs/portfolio-v2-release-readiness.md)
