-- Adds screenshots to the Building Project, Tecno Costruzioni and Webuild Group cards.
-- Safe to run more than once in Supabase -> SQL Editor.
update public.projects set screenshot = '/projects/building-project.webp' where slug = 'building-project';
update public.projects set screenshot = '/projects/tecno-costruzioni.webp' where slug = 'tecno-costruzioni';
update public.projects set screenshot = '/projects/webuild-group.webp' where slug = 'webuild-group';
