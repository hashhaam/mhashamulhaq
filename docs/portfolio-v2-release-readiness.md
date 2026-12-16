# Portfolio V2 production runbook

The public origin is [mhashamulhaq.vercel.app](https://mhashamulhaq.vercel.app/). Release from `codex/portfolio-v2-release` with a pull request into `main` for the existing Vercel project.

## Database and contact configuration

1. The owner confirmed that all three reviewed migrations are applied to `portfolio` (`pxnfbhttujuenqcglqst`). They create the leads table, add industry fields, and restrict writes to the server while adding unique submission IDs and notification receipts. Preserve the migration history, RLS policies and saved enquiries.
2. Verify these five assignments in Vercel Production by name. The Phase 9.1 dashboard check found all five. `SUPABASE_URL`, `SUPABASE_SECRET_KEY` and `CONTACT_FROM_EMAIL` were scoped to Production. `RESEND_API_KEY` and `CONTACT_TO_EMAIL` were scoped to Production and Preview.
3. Configure `SUPABASE_URL` and `SUPABASE_SECRET_KEY` together for the same Supabase project. The server prefers the current secret key and uses `SUPABASE_SERVICE_ROLE_KEY` only as a legacy fallback. Retain that legacy key and the pre-existing `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` until compatibility and rollback have been reviewed. Verify the target through a controlled submission and a matching row in the intended project. [Environment template](../.env.example)
4. Set `CONTACT_FROM_EMAIL` explicitly. The Resend testing sender can deliver only to the Resend account’s registered address. The customer’s address goes in Reply-To. [Resend testing sender](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain)
5. Submit one clearly labelled contact enquiry on a protected deployment with the Production configuration. Verify its industry, unique submission ID and notification ID in the target leads table, then check delivery to the configured inbox. The form saves first and duplicate submission IDs prevent an additional insert or send. A lead with a submission ID and no notification receipt is retained for follow-up. Check Resend activity before a manual retry.

## Verify and release

- Run the whitespace, ESLint, TypeScript and production build checks. Confirm the production hostname across canonicals, sitemap, robots, social previews and structured data.
- Check all 17 public pages, the six selected project thumbnails, the flagship galleries, the portrait, both themes, mobile navigation and the career journey. Verify that every public testimonial and client disclosure is cleared.
- Check browser favicon variants at 16 and 32 px, the 180 px Apple touch icon, the 512 px app icon, and HUH in desktop and mobile navigation, the footer and social previews. Verify all nine illustrations and the authentic dashboard imagery on `/industries` at desktop, tablet and phone widths. [Image provenance](phase-9-1-image-provenance.md)
- Record a prior successful deployment for rollback. Use a staged Production deployment or a protected Preview with branch-scoped, project-matched credentials. The current regular Preview uses a different variable set and validates the frontend only. [Vercel staging and promotion](https://vercel.com/docs/deployments/promoting-a-deployment)
- Complete the hosted contact check before assigning the live alias. Merge the verified release into `main` and check the alias, deployed commit, public routes and contact diagnostics.
- If a critical regression occurs, use **Instant Rollback** to restore the prior successful deployment and verify the live alias. Keep the new database and enquiries. [Vercel rollback](https://vercel.com/docs/instant-rollback)
