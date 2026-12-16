-- Phase 8C: optional industry on contact leads.
-- Backward compatible: both columns are nullable, existing rows and inserts that
-- omit them keep working. Apply this migration BEFORE deploying the application
-- release that writes these columns, otherwise new lead inserts will fail.

alter table public.leads
  add column if not exists industry text,
  add column if not exists industry_other text;

alter table public.leads drop constraint if exists leads_industry_check;
alter table public.leads
  add constraint leads_industry_check check (
    industry is null or industry in (
      'fitness-wellness', 'fashion-apparel', 'bpo-business-services', 'import-export',
      'real-estate-property', 'home-textiles', 'nutrition-supplements', 'food-hospitality',
      'beauty-skincare', 'other', 'recruitment', 'prefer-not-to-say'
    )
  );

alter table public.leads drop constraint if exists leads_industry_other_check;
alter table public.leads
  add constraint leads_industry_other_check check (
    industry_other is null or (industry = 'other' and char_length(industry_other) <= 80)
  );

-- Keep the existing anonymous insert-only access in step with the new columns.
-- RLS, the insert policy and the absence of read access are unchanged.
grant insert (industry, industry_other) on table public.leads to anon;
