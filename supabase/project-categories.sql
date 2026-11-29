-- Adds an industry category to each project, used by the filter on /projects.
-- Run once in Supabase -> SQL Editor. Safe to re-run.
alter table public.projects add column if not exists category text;

alter table public.projects drop constraint if exists projects_category_check;
alter table public.projects add constraint projects_category_check check (
  category is null or category in (
    'Automotive', 'Construction & Engineering', 'Education', 'E-commerce & Retail',
    'Real Estate', 'Logistics', 'Business Tools'
  )
);

update public.projects set category = c.category
from (values
  ('motorwise', 'Automotive'),
  ('cushman-golf-carts', 'Automotive'),
  ('best-golf-carts-usa', 'Automotive'),
  ('building-project', 'Construction & Engineering'),
  ('tecno-costruzioni', 'Construction & Engineering'),
  ('webuild-group', 'Construction & Engineering'),
  ('merit-leaders', 'Education'),
  ('welearn', 'Education'),
  ('school-management-system', 'Education'),
  ('yadims-fabrics', 'E-commerce & Retail'),
  ('foodieexpress', 'E-commerce & Retail'),
  ('home237', 'Real Estate'),
  ('logistics-tracking-platform', 'Logistics'),
  ('booking-system', 'Business Tools')
) as c(slug, category)
where public.projects.slug = c.slug and public.projects.category is null;
