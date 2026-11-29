-- Adds the Building Project, Tecno Costruzioni and Webuild Group websites.
-- Run once in Supabase -> SQL Editor. Safe to re-run: existing rows are updated.
insert into public.projects
  (slug, name, tagline, role, kind, live_url, featured, published, sort_order, schema_type,
   tech_stack, problem, what_i_built, my_role, key_features, result)
values
  ('building-project', 'Building Project', 'Bilingual website for an Italian steel-structure engineering firm.', 'Developer', 'Client project',
   'https://buildingproject.it/en', true, true, 200, 'CreativeWork',
   '{}'::text[],
   'Building Project S.r.l., an engineering company in Conegliano, Italy, designs steel structures for industrial and commercial buildings, infrastructure and bulk material handling plants. It needed a professional website to present its services and portfolio to clients in Italy and abroad.',
   'A bilingual English and Italian company website for Building Project, presenting the company profile, its engineering, drawing and management services, and a portfolio organised by sector.',
   'Dobgima Joshua Foncham developed the website: page structure, the EN/IT language switch, the portfolio sections and contact details.',
   array['English and Italian versions with a language switcher', 'Services pages for engineering projects, drawing and management', 'Portfolio grouped by sector: industrial, residential and commercial, bulk material handling, infrastructure, and stackers, reclaimers and quay machinery', 'Company profile and contact information']::text[],
   'Live at buildingproject.it.'),
  ('tecno-costruzioni', 'Tecno Costruzioni', 'Website for an Italian construction company, built on Wix.', 'Developer', 'Client project',
   'https://davide19cross.wixsite.com/tecnocotruzioni', true, true, 201, 'CreativeWork',
   array['Wix']::text[],
   'Tecno Costruzioni, a construction company in Italy, needed an online presence to show its services and let customers find and contact the business.',
   'An Italian-language website for Tecno Costruzioni on Wix, with an about page and dedicated pages for each of its services.',
   'Dobgima Joshua Foncham designed and built the site on Wix.',
   array['Service pages for renovations, earthworks, scaffolding and carpentry', 'About page presenting the company', 'Links to the company''s Facebook and LinkedIn', 'Mobile-friendly layout']::text[],
   'Live on Wix.'),
  ('webuild-group', 'Webuild Group', 'Corporate website for a global construction and infrastructure group.', 'Developer', 'Client project',
   'https://www.webuildgroup.com/en/', true, true, 202, 'CreativeWork',
   array['Next.js']::text[],
   'Webuild, an Italian construction and infrastructure group working in more than 100 countries, needs a corporate website that serves clients, investors, job seekers and the press in one place.',
   'Work on the Webuild Group corporate website, which presents the group, its business areas, projects, sustainability, investor relations, governance and careers.',
   'Dobgima Joshua Foncham worked as a developer on the website.',
   array['Project gallery covering mobility, hydro-energy, green buildings and clean water', 'Investor relations, governance and sustainability sections', 'Careers section and job board links', 'Press releases, video hub and newsletter sign-up', 'English and Italian versions']::text[],
   'Live at webuildgroup.com.')
on conflict (slug) do update set
  name = excluded.name, tagline = excluded.tagline, role = excluded.role, kind = excluded.kind,
  live_url = excluded.live_url, featured = excluded.featured, published = excluded.published,
  schema_type = excluded.schema_type, tech_stack = excluded.tech_stack, problem = excluded.problem,
  what_i_built = excluded.what_i_built, my_role = excluded.my_role,
  key_features = excluded.key_features, result = excluded.result;
