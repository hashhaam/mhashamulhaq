# Portfolio V2 production runbook

The public origin is [mhashamulhaq.vercel.app](https://mhashamulhaq.vercel.app/). Use a pull request into `main` for the existing Vercel project.

## Configure the backend

1. Confirm the target Supabase project. Run `supabase db push --dry-run` against that target and apply the three repository migrations in timestamp order. They create the leads table, add industry fields, and restrict writes to the server while adding unique submission IDs and notification receipts.
2. Verify RLS remains enabled and anonymous users cannot read or insert enquiries. Check the server can save the complete form payload and record the notification receipt.
3. Configure `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in Vercel. The two keys are server-only. An existing deployment can use the legacy `SUPABASE_SERVICE_ROLE_KEY` fallback. [Environment template](../.env.example)
4. Verify the sender in Resend. The testing sender can deliver only to the Resend account’s registered address. The customer’s address goes in Reply-To. [Resend testing sender](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain)
5. Verify one controlled preview submission in the leads table and inbox before merging. A lead with a submission ID and no notification receipt is retained for follow-up. Check Resend activity before a manual retry.

## Verify and release

- Run the whitespace, ESLint, TypeScript and build checks. Confirm the production hostname across canonicals, sitemap, robots, social previews and structured data.
- Check all 17 public pages, the six selected project thumbnails, the three flagship galleries, the portrait, both themes, mobile navigation and the career journey. Verify that every public testimonial and client disclosure is cleared.
- Record a successful prior Vercel deployment for rollback. Merge to `main` after verifying the backend and protected preview. Check the live alias, production commit, public routes and contact diagnostics.
- If a critical regression occurs, use **Instant Rollback** in Vercel to restore the prior successful deployment and verify the live alias. Keep the new database and enquiries. [Vercel rollback](https://vercel.com/docs/instant-rollback)
