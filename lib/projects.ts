export interface Project {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  liveUrl: string | null;
  liveUrlNote?: string;
  featured: boolean;
  /** "SoftwareApplication" gets SoftwareApplication JSON-LD, otherwise CreativeWork. */
  schemaType: "SoftwareApplication" | "CreativeWork";
  applicationCategory?: string;
  techStack: string[];
  problem: string;
  whatIBuilt: string;
  myRole: string;
  keyFeatures: string[];
  result: string;
  /** Honest label: whose project it is. Left out until confirmed. */
  kind?: ProjectKind;
  /** Screenshot of the finished product in /public/projects. */
  screenshot?: string;
  /** Extra screenshots of inner pages and app screens. */
  gallery?: { src: string; caption: string }[];
  /** Industry, used by the filter on /projects. */
  category?: ProjectCategory;
}

export const PROJECT_KINDS = ["Own product", "Co-founded startup", "Client project", "Personal project", "Demo"] as const;
export type ProjectKind = (typeof PROJECT_KINDS)[number];

/** Industries shown as filters on /projects, in display order. */
export const PROJECT_CATEGORIES = [
  "Automotive",
  "Construction & Engineering",
  "Education",
  "E-commerce & Retail",
  "Real Estate",
  "Logistics",
  "Business Tools",
] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

/** Used until a project has a category saved in the database. */
const DEFAULT_CATEGORIES: Record<string, ProjectCategory> = {
  motorwise: "Automotive",
  "cushman-golf-carts": "Automotive",
  "best-golf-carts-usa": "Automotive",
  "building-project": "Construction & Engineering",
  "tecno-costruzioni": "Construction & Engineering",
  "webuild-group": "Construction & Engineering",
  "merit-leaders": "Education",
  welearn: "Education",
  "school-management-system": "Education",
  "yadims-fabrics": "E-commerce & Retail",
  foodieexpress: "E-commerce & Retail",
  home237: "Real Estate",
  "logistics-tracking-platform": "Logistics",
  "booking-system": "Business Tools",
};

function resolveCategory(slug: string, saved?: string | null): ProjectCategory | undefined {
  const valid = PROJECT_CATEGORIES.find((c) => c === saved);
  return valid ?? DEFAULT_CATEGORIES[slug];
}

/** URL-friendly form, e.g. "E-commerce & Retail" -> "e-commerce-and-retail". */
export function categorySlug(category: string): string {
  return category.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

import { SUPABASE_URL, supabaseHeaders } from "./supabase-public";
import { seedProjects } from "./projects-seed";

/** Row shape of public.projects (snake_case columns). */
export interface ProjectRow {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  kind: ProjectKind | null;
  live_url: string | null;
  live_url_note: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  schema_type: "SoftwareApplication" | "CreativeWork";
  application_category: string | null;
  tech_stack: string[];
  problem: string;
  what_i_built: string;
  my_role: string;
  key_features: string[];
  result: string;
  screenshot: string | null;
  gallery: { src: string; caption: string }[];
  /** Absent until supabase/project-categories.sql has been run. */
  category?: string | null;
}

export function rowToProject(r: ProjectRow): Project {
  return {
    slug: r.slug,
    name: r.name,
    tagline: r.tagline,
    role: r.role,
    liveUrl: r.live_url || null,
    liveUrlNote: r.live_url_note || undefined,
    featured: r.featured,
    schemaType: r.schema_type,
    applicationCategory: r.application_category || undefined,
    techStack: r.tech_stack ?? [],
    problem: r.problem,
    whatIBuilt: r.what_i_built,
    myRole: r.my_role,
    keyFeatures: r.key_features ?? [],
    result: r.result,
    kind: r.kind ?? undefined,
    screenshot: r.screenshot || undefined,
    gallery: r.gallery?.length ? r.gallery : undefined,
    category: resolveCategory(r.slug, r.category),
  };
}

/** Pages refresh within this many seconds; admin changes refresh instantly. */
export const PROJECTS_REVALIDATE_SECONDS = 60;

/** Published projects in display order, from Supabase (managed in /admin). */
export async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/projects?select=*&published=eq.true&order=sort_order.asc,created_at.asc`,
      { headers: supabaseHeaders(), next: { revalidate: PROJECTS_REVALIDATE_SECONDS, tags: ["projects"] } },
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return ((await res.json()) as ProjectRow[]).map(rowToProject);
  } catch {
    // The database is the source of truth; the snapshot only keeps builds working offline.
    return seedProjects.map((p) => ({ ...p, category: p.category ?? resolveCategory(p.slug) }));
  }
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug);
}
