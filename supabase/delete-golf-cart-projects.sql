-- Removes the Cushman Golf Carts SA and Best Golf Carts USA projects.
-- Run once in Supabase -> SQL Editor. This cannot be undone.
delete from public.projects where slug in ('cushman-golf-carts', 'best-golf-carts-usa');
