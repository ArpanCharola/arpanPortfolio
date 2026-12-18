import Head from "next/head";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, getProject, type Project } from "@/data/projects";
import ProjectCover from "@/components/projects/ProjectCover";

type Props = { project: Project; index: number; prev: Project; next: Project };

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: projects.map((p) => ({ params: { slug: p.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const project = getProject(slug);
  if (!project) return { notFound: true };
  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { props: { project, index, prev, next } };
};

const btn =
  "inline-flex items-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium transition-transform duration-200 hover:-translate-y-0.5";

export default function ProjectPage({ project, index, prev, next }: Props) {
  const soon = project.status === "coming-soon";
  return (
    <>
      <Head>
        <title>{`${project.title} | Arpan Charola`}</title>
        <meta name="description" content={project.summary} />
      </Head>
      <article className="pt-28 pb-24 md:pt-32">
        <div className="mx-auto max-w-[1240px] px-5 md:px-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
          </Link>

          <h1 className="mt-8 max-w-5xl font-display text-5xl font-bold leading-[0.98] tracking-tight md:text-7xl lg:text-8xl">
            {project.title}
          </h1>

          <ul className="mt-6 flex flex-wrap gap-2">
            <li className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{project.role}</li>
            <li className="rounded-full bg-foreground px-3 py-1 font-mono text-xs text-background">
              {soon ? "Coming soon" : "Live"}
            </li>
          </ul>

          <div className="mt-10">
            <ProjectCover
              project={project}
              index={index}
              priority
              sizes="(min-width:1240px) 1160px, 100vw"
              className="!aspect-[16/10] md:!aspect-[16/8]"
            />
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Overview</p>
            <div>
              <p className="text-xl leading-relaxed md:text-2xl">{project.description}</p>

              {project.techStack.length > 0 && (
                <div className="mt-10">
                  <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Tech stack</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.map((t) => (
                      <li key={t} className="rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-xs">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-10 flex flex-wrap gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btn} bg-accent text-accent-on`}
                  >
                    View on GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <Link href="/projects" className={`${btn} border border-line hover:bg-surface`}>
                  Back to projects
                </Link>
              </div>
            </div>
          </div>

          <nav aria-label="More projects" className="mt-20 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            <Link href={`/projects/${prev.slug}`} className="group rounded-2xl p-4 transition-colors hover:bg-surface">
              <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous
              </span>
              <span className="mt-2 block font-display text-xl font-semibold md:text-2xl">{prev.title}</span>
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className="group rounded-2xl p-4 transition-colors hover:bg-surface sm:text-right"
            >
              <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted sm:justify-end">
                Next <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="mt-2 block font-display text-xl font-semibold md:text-2xl">{next.title}</span>
            </Link>
          </nav>
        </div>
      </article>
    </>
  );
}
