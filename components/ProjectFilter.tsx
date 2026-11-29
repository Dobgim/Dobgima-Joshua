"use client";

import { useEffect, useState, type ReactNode } from "react";

export interface FilterCategory {
  name: string;
  slug: string;
  count: number;
}

export interface FilterItem {
  key: string;
  /** Category slug, or null when the project has no category yet. */
  category: string | null;
  node: ReactNode;
}

const ALL = "all";

/**
 * Industry pills above the projects grid. Every card is rendered on the
 * server, so all projects stay in the HTML for search engines; the filter
 * only hides cards. The choice is kept in ?category= so it can be linked to.
 */
export default function ProjectFilter({
  categories,
  items,
}: {
  categories: FilterCategory[];
  items: FilterItem[];
}) {
  const [active, setActive] = useState(ALL);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("category");
    if (fromUrl && categories.some((c) => c.slug === fromUrl)) setActive(fromUrl);
  }, [categories]);

  function choose(slug: string) {
    setActive(slug);
    const url = new URL(window.location.href);
    if (slug === ALL) url.searchParams.delete("category");
    else url.searchParams.set("category", slug);
    window.history.replaceState(null, "", url);
  }

  const pills = [{ name: "All", slug: ALL, count: items.length }, ...categories];

  return (
    <>
      <nav aria-label="Filter projects by industry" className="mt-8">
        <ul className="-mx-4 flex gap-1 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:rounded-[2rem] sm:border sm:border-zinc-200 sm:bg-white sm:p-2 sm:shadow-[0_10px_30px_-12px_rgb(0_0_0/0.18)] dark:sm:border-zinc-800 dark:sm:bg-zinc-900">
          {pills.map((c) => {
            const on = active === c.slug;
            return (
              <li key={c.slug} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(c.slug)}
                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    on
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                      : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  }`}
                >
                  {c.name}
                  <span className={`text-xs tabular-nums ${on ? "text-red-500" : "text-zinc-400 dark:text-zinc-500"}`}>
                    {c.count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div data-reveal-group className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.key} hidden={active !== ALL && item.category !== active} className="h-full">
            {item.node}
          </div>
        ))}
      </div>
    </>
  );
}
