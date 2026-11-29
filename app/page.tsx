import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ProjectCard from "@/components/ProjectCard";
import ReviewCard from "@/components/ReviewCard";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { techLogos } from "@/lib/tech-logos";
import CountUp from "@/components/CountUp";
import ServiceIcon from "@/components/ServiceIcon";
import { services } from "@/lib/services";
import { getAllPosts } from "@/lib/blog";
import {
  EDUCATION,
  EMAIL,
  EMPLOYER,
  FULL_NAME,
  HOME_TITLE,
  HOME_DESCRIPTION,
  LOCATIONS_LABEL,
  WHATSAPP_URL,
} from "@/lib/config";
import { getProjects } from "@/lib/projects";
import { displayFont } from "@/lib/fonts";
import { getApprovedReviews } from "@/lib/reviews";
import { personSchema, webSiteSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: HOME_TITLE, description: HOME_DESCRIPTION, url: "/" },
  twitter: { title: HOME_TITLE, description: HOME_DESCRIPTION },
};

export const revalidate = 60;

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function ArrowRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const reasons = [
  {
    title: "A clear process",
    body: "We agree the goal first, then I plan, design and build in stages, and launch with search engine setup done. You always know what happens next.",
    icon: <path d="M4 6h10M4 12h16M4 18h7M17 4l3 2-3 2M14 16l3 2-3 2" />,
  },
  {
    title: "Regular communication",
    body: "Progress updates on WhatsApp or email, and working previews you can click through and comment on before anything goes live.",
    icon: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
  },
  {
    title: "Built to bring in customers",
    body: "Fast pages on everyday phones, search engine setup and clear WhatsApp and contact buttons, so visitors can find you and get in touch.",
    icon: <path d="M3 17l6-6 4 4 8-8M14 7h7v7" />,
  },
  {
    title: "Support after launch",
    body: "I stay available after your site goes live for fixes, updates and ongoing maintenance as your business grows.",
    icon: <path d="M12 3a9 9 0 1 0 9 9M12 7v5l3 2M21 3v6h-6" />,
  },
  {
    title: "Secure and dependable",
    body: "Customer data is protected with proper database rules and secure sign-in, and sites run on reliable hosting with HTTPS.",
    icon: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4" />,
  },
  {
    title: "Proven on real products",
    body: "Founder of MotorWise and Home237, with websites built for businesses in Cameroon, South Africa and the United States.",
    icon: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z" />,
  },
];

const sectionTitle =
  "text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50";
const eyebrow =
  "text-sm font-semibold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-400";

export default async function HomePage() {
  const reviews = await getApprovedReviews();
  const [mainService, ...extraServices] = services;
  const latestPosts = getAllPosts().filter((p) => !p.draft).slice(0, 3);
  const projects = await getProjects();
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <>
      <JsonLd data={[personSchema(), webSiteSchema()]} />

      {/* ───────── Hero ───────── */}
      {/* Full-bleed dark stage: giant name split around the photo. */}
      <section className="relative -mt-10 mx-[calc(50%-50vw)] overflow-hidden bg-[#0b0c0f] text-white">
        <div className="relative mx-auto h-[118vw] max-w-[1440px] sm:h-[96vw] lg:h-[min(90vh,880px)] lg:min-h-[640px]">
          {/* Soft light behind the head */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[2%] h-[80%] w-[95%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(186_222_243/0.42),rgb(186_222_243/0.12)_55%,transparent)] lg:w-[70%]"
          />

          <h1 className={`${displayFont.className} select-none`}>
            <span className="sr-only">Dobgima Joshua Foncham, software engineer in {LOCATIONS_LABEL}</span>
            <span
              aria-hidden="true"
              className="reveal pointer-events-none absolute left-[3%] top-[4%] z-20 text-[19vw] leading-[0.8] tracking-[-0.065em] text-[#bcdcf0] lg:top-[5%] lg:text-[min(11.5vw,11rem)]"
              style={d(0)}
            >
              Dobgima
            </span>
            <span
              aria-hidden="true"
              className="reveal pointer-events-none absolute bottom-[3%] right-[3%] z-20 bg-gradient-to-b from-[#c6e3f5] via-[#a9cbe0] to-[#a9cbe0]/30 bg-clip-text pb-[0.08em] text-[19vw] leading-[0.8] tracking-[-0.065em] text-transparent lg:bottom-auto lg:top-[46%] lg:text-[min(11.5vw,11rem)]"
              style={d(160)}
            >
              Joshua<span aria-hidden="true" className="ml-[0.05em] inline-block h-[0.17em] w-[0.17em] rounded-full bg-red-600" />
            </span>
          </h1>

          {/* Photo, edges faded into the page */}
          <picture
            className="reveal group absolute bottom-0 left-1/2 z-10 block aspect-square h-[86%] -translate-x-[46%] [mask-image:radial-gradient(ellipse_62%_62%_at_58%_46%,black_45%,transparent_100%)] lg:h-[100%]"
            style={d(80)}
          >
            <source srcSet="/dobgima-joshua-foncham-hero.webp" type="image/webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/dobgima-joshua-foncham.png"
              alt="Dobgima Joshua Foncham working on a laptop"
              width={1080}
              height={1080}
              fetchPriority="high"
              className="h-full w-full object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-5 group-hover:scale-[1.06] group-hover:brightness-125 motion-reduce:transition-none"
            />
          </picture>

          <p className="absolute right-[4%] top-6 z-30 hidden text-sm font-medium text-zinc-400 lg:block">
            Software Engineer · {LOCATIONS_LABEL}
          </p>
        </div>

        {/* Intro and actions: below the photo on phones, overlaid along the bottom on desktop */}
        <div className="relative z-30 mx-auto flex max-w-[1440px] flex-col gap-8 px-5 pb-14 pt-2 lg:absolute lg:inset-x-0 lg:bottom-10 lg:flex-row lg:items-end lg:justify-between lg:pl-[4%] lg:pr-32 lg:pb-0">
          <div className="reveal max-w-md" style={d(240)}>
            <p className="text-sm font-medium text-sky-300 lg:hidden">Software Engineer · {LOCATIONS_LABEL}</p>
            <p className="mt-2 text-lg leading-relaxed text-zinc-300 lg:mt-0">
              I help small and medium-sized businesses build professional websites and web
              applications that attract customers and improve their operations. Founder of{" "}
              <strong className="font-semibold text-white">MotorWise</strong>.
            </p>
          </div>
          <div className="reveal flex flex-wrap gap-3" style={d(320)}>
            <Link
              href="/projects"
              className="btn-lift inline-flex items-center justify-center rounded-full bg-[#bcdcf0] px-7 py-3.5 text-base font-semibold text-zinc-950 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              See the work
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className="btn-lift inline-flex items-center justify-center gap-2.5 rounded-full border border-zinc-600 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              Let&apos;s talk
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 pb-16 pt-14 dark:border-zinc-800">
        <dl className="reveal mx-auto grid max-w-2xl grid-cols-3 divide-x divide-zinc-200 text-center dark:divide-zinc-800">
          <div className="flex flex-col-reverse justify-end px-4">
            <dt className="mt-1 text-xs font-medium uppercase leading-snug tracking-wider text-zinc-500 dark:text-zinc-400">Projects</dt>
            <dd className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
              <CountUp to={projects.length} suffix="+" />
            </dd>
          </div>
          <div className="flex flex-col-reverse justify-end px-4">
            <dt className="mt-1 text-xs font-medium uppercase leading-snug tracking-wider text-zinc-500 dark:text-zinc-400">Businesses founded</dt>
            <dd className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white"><CountUp to={2} /></dd>
          </div>
          <div className="flex flex-col-reverse justify-end px-4">
            <dt className="mt-1 text-xs font-medium uppercase leading-snug tracking-wider text-zinc-500 dark:text-zinc-400">Available worldwide</dt>
            <dd className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">Remote</dd>
          </div>
        </dl>

        {/* Technologies */}
        <div className="reveal mt-16 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            Technologies I work with
          </p>
          <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {techLogos.map((logo) => (
              <li
                key={logo.key}
                className="group flex items-center gap-2.5 text-zinc-400 transition-colors duration-300 dark:text-zinc-500"
                style={{ "--brand": logo.color } as CSSProperties}
              >
                <svg
                  role="img"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-6 w-6 transition-colors duration-300 group-hover:text-[var(--brand)] dark:group-hover:text-zinc-100"
                >
                  <path d={logo.d} />
                </svg>
                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">{logo.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── Services ───────── */}
      <section aria-labelledby="services-heading" data-reveal className="py-16 text-center">
        <p className={eyebrow}>What I do</p>
        <h2 id="services-heading" className={`mt-3 ${sectionTitle}`}>
          Websites and web applications for growing businesses
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          My main focus is building websites and web apps that bring in customers
          and make day-to-day work easier. Mobile apps and AI automation are
          available when your business needs them.
        </p>

        {/* Main offer */}
        <article
          data-reveal
          className="lift mt-12 grid gap-8 rounded-2xl border border-zinc-200 bg-white p-8 text-left md:grid-cols-[1fr_1.1fr] md:p-10 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-800 dark:bg-sky-950 dark:text-sky-300">
              Main service
            </span>
            <span className="mt-5 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-400">
              <ServiceIcon icon={mainService.icon} />
            </span>
            <h3 className="mt-5 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{mainService.name}</h3>
            <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">{mainService.summary}</p>
            <Link
              href={`/services#${mainService.slug}`}
              className="group mt-6 inline-flex items-center gap-1.5 font-semibold text-sky-700 dark:text-sky-400"
            >
              <span className="link-draw">See what you get</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <ul className="space-y-3 self-center">
            {mainService.deliverables.map((d) => (
              <li key={d} className="flex gap-3 text-zinc-700 dark:text-zinc-300">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 h-4 w-4 shrink-0 text-sky-700 dark:text-sky-400">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {d}
              </li>
            ))}
          </ul>
        </article>

        {/* Additional services */}
        <p className="mt-12 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Also available</p>
        <div data-reveal-group className="mt-5 grid gap-6 text-left md:grid-cols-2">
          {extraServices.map((svc) => (
            <article
              key={svc.slug}
              data-reveal
              className="lift flex gap-5 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                <ServiceIcon icon={svc.icon} />
              </span>
              <div className="flex flex-col">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{svc.name}</h3>
                <p className="mt-1.5 flex-1 leading-relaxed text-zinc-600 dark:text-zinc-400">{svc.summary}</p>
                <Link
                  href={`/services#${svc.slug}`}
                  className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 dark:text-sky-400"
                >
                  <span className="link-draw">Learn more</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── About ───────── */}
      <section aria-labelledby="about-heading" data-reveal className="py-16 text-center">
        <p className={eyebrow}>About</p>
        <h2 id="about-heading" className={`mt-3 ${sectionTitle}`}>
          About {FULL_NAME}
        </h2>
        <div className="mx-auto mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          <p>
            {FULL_NAME} is a Cameroonian software engineer working from{" "}
            {LOCATIONS_LABEL}. He is a final-year Software Engineering student at {EDUCATION.school}{" "}
            and works as {EMPLOYER.role.replace("Remote", "remote")} at {EMPLOYER.name}, an
            Africa-to-Japan education and travel consultancy.
          </p>
          <p>
            He is the founder of MotorWise and Home237, and has built platforms such
            as Merit Leaders and FoodieExpress, taking each one from
            idea to a live product people use.
          </p>
        </div>
        <Link
          href="/about"
          className="mt-8 inline-flex items-center gap-1 font-semibold text-sky-700 underline-offset-4 hover:underline dark:text-sky-400"
        >
          More about me <ArrowRight />
        </Link>
      </section>

      {/* ───────── Projects ───────── */}
      <section aria-labelledby="projects-heading" data-reveal className="py-16 text-center">
        <p className={eyebrow}>Selected work</p>
        <h2 id="projects-heading" className={`mt-3 ${sectionTitle}`}>
          Featured projects
        </h2>
        <div data-reveal-group className="mt-12 grid gap-6 text-left sm:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <h3 className="mt-14 text-xl font-semibold text-zinc-900 dark:text-zinc-50">More projects</h3>
        <ul className="mx-auto mt-4 max-w-2xl space-y-2 text-zinc-600 dark:text-zinc-400">
          {others.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="font-semibold text-sky-700 underline-offset-4 hover:underline dark:text-sky-400"
              >
                {project.name}
              </Link>: {project.tagline}
            </li>
          ))}
        </ul>
        <Link
          href="/projects"
          className="mt-8 inline-flex items-center gap-1 font-semibold text-sky-700 underline-offset-4 hover:underline dark:text-sky-400"
        >
          All projects <ArrowRight />
        </Link>
      </section>

      {/* ───────── Why work with me ───────── */}
      <section aria-labelledby="why-heading" data-reveal className="py-16 text-center">
        <p className={eyebrow}>Why work with me?</p>
        <h2 id="why-heading" className={`mt-3 ${sectionTitle}`}>
          A clear process, honest communication and support after launch
        </h2>
        <div data-reveal-group className="mt-12 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <article
              key={r.title}
              data-reveal
              className="lift rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-400">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  {r.icon}
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">{r.title}</h3>
              <p className="mt-2 leading-relaxed text-zinc-600 dark:text-zinc-400">{r.body}</p>
            </article>
          ))}
        </div>
        <Link
          href="/contact#enquiry"
          className="btn-lift mt-10 inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-6 py-3.5 font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          Start a project enquiry <ArrowRight />
        </Link>
      </section>

      {/* ───────── Reviews (shown only once real reviews are approved) ───────── */}
      {reviews.length > 0 && (
      <section aria-labelledby="reviews-heading" data-reveal className="py-16 text-center">
        <p className={eyebrow}>Testimonials</p>
        <h2 id="reviews-heading" className={`mt-3 ${sectionTitle}`}>
          What clients say
        </h2>
                    <div data-reveal-group className="mt-12 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
              {reviews.slice(0, 3).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
            <Link
              href="/reviews"
              className="mt-8 inline-flex items-center gap-1 font-semibold text-sky-700 underline-offset-4 hover:underline dark:text-sky-400"
            >
              Read all reviews <ArrowRight />
            </Link>
      </section>
      )}

      {/* ───────── Latest articles ───────── */}
      {latestPosts.length > 0 && (
        <section aria-labelledby="articles-heading" data-reveal className="py-16 text-center">
          <p className={eyebrow}>From the blog</p>
          <h2 id="articles-heading" className={`mt-3 ${sectionTitle}`}>
            Latest articles
          </h2>
          <div data-reveal-group className="mt-12 grid gap-6 text-left md:grid-cols-3">
            {latestPosts.map((post) => (
              <article
                key={post.slug}
                data-reveal
                className="lift flex flex-col rounded-2xl border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {post.tags[0]} · {post.readingMinutes} min read
                </p>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
                  <Link href={`/blog/${post.slug}`} className="hover:text-sky-700 dark:hover:text-sky-400">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{post.description}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 dark:text-sky-400"
                >
                  <span className="link-draw">Read article</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
          <Link
            href="/blog"
            className="mt-10 inline-flex items-center gap-1 font-semibold text-sky-700 underline-offset-4 hover:underline dark:text-sky-400"
          >
            All articles <ArrowRight />
          </Link>
        </section>
      )}

      {/* ───────── Call to action ───────── */}
      <section aria-labelledby="cta-heading" data-reveal className="py-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-600 via-sky-700 to-indigo-700 px-6 py-14 text-center text-white shadow-2xl shadow-sky-900/20 sm:px-12">
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div aria-hidden="true" className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-amber-300/20 blur-2xl" />
          <h2 id="cta-heading" className="relative text-3xl font-bold tracking-tight sm:text-4xl">
            Have a project in mind?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-sky-100">
            Tell me about it on WhatsApp or by email. Available for freelance and
            remote work in Cameroon and internationally.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe5a] sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex w-full items-center justify-center rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
            >
              Send an email
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
