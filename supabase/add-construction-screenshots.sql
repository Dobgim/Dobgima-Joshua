-- Adds screenshots to the Building Project and Tecno Costruzioni cards.
-- Run once in Supabase -> SQL Editor.
update public.projects set screenshot = '/projects/building-project.webp' where slug = 'building-project';
update public.projects set screenshot = '/projects/tecno-costruzioni.webp' where slug = 'tecno-costruzioni';
