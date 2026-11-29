import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProjectCard from "@/components/ProjectCard";
import ProjectFilter from "@/components/ProjectFilter";
import JsonLd from "@/components/JsonLd";
import { projectListSchema, webPageSchema } from "@/lib/schema";
import { FULL_NAME } from "@/lib/config";
import { PROJECT_CATEGORIES, categorySlug, getProjects } from "@/lib/projects";

const description = `Projects by ${FULL_NAME}: MotorWise, Home237, Merit Leaders, FoodieExpress, Cushman Golf Carts SA and more, with case studies.`;

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title: `Projects by ${FULL_NAME}`, description, url: "/projects" },
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getProjects();
  const categories = PROJECT_CATEGORIES.map((name) => ({
    name,
    slug: categorySlug(name),
    count: projects.filter((p) => p.category === name).length,
  })).filter((c) => c.count > 0);
  const items = projects.map((project) => ({
    key: project.slug,
    category: project.category ? categorySlug(project.category) : null,
    node: <ProjectCard project={project} />,
  }));
  return (
    <>
      <JsonLd data={[webPageSchema({ type: "CollectionPage", path: "/projects", name: `Projects by ${FULL_NAME}`, description }), projectListSchema(projects)]} />
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]}
      />
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
        Projects by {FULL_NAME}
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
        Products and platforms I founded, co-founded or built, each with a
        full case study. More background on the{" "}
        <Link
          href="/about"
          className="font-medium text-sky-700 underline-offset-4 hover:underline dark:text-sky-400"
        >
          about page
        </Link>
        .
      </p>
      <ProjectFilter categories={categories} items={items} />
    </>
  );
}
