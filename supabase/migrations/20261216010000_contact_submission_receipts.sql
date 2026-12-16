-- The server action is the only contact writer. Returning visitors keep the same
-- submission ID after an uncertain response, so a retry cannot insert another row.
alter table public.leads
  add column submission_id uuid unique,
  add column notification_email_id text;

-- Public requests go through validation, the honeypot and the application rate limit.
drop policy if exists "Allow anonymous lead inserts" on public.leads;
revoke insert (name, email, message, company, budget, industry, industry_other)
  on public.leads from anon, authenticated;
revoke all on public.leads from anon, authenticated;
revoke all on sequence public.leads_id_seq from anon, authenticated;

grant select, insert, update on public.leads to service_role;
grant usage, select on sequence public.leads_id_seq to service_role;
