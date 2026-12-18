import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import ProjectCover from "./ProjectCover";

type Props = { project: Project; index: number };

export default function ProjectCard({ project, index }: Props) {
  const soon = project.status === "coming-soon";

  const body = (
    <>
      <div className="relative">
        <ProjectCover project={project} index={index} />
        {soon && (
          <span className="absolute right-3 top-3 rounded-full bg-foreground px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-background">
            Coming soon
          </span>
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">{project.role}</p>
          <h2 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight md:text-[1.7rem]">
            {project.title}
          </h2>
        </div>
        {!soon && (
          <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition-colors group-hover:bg-foreground group-hover:text-background">
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
      </div>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>
      {project.techStack.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
              {t}
            </li>
          ))}
        </ul>
      )}
    </>
  );

  if (soon) {
    return (
      <div data-card role="group" aria-disabled="true" aria-label={`${project.title} (coming soon)`} className="block cursor-not-allowed opacity-70">
        {body}
      </div>
    );
  }

  return (
    <article data-card>
      <Link
        href={`/projects/${project.slug}`}
        className="group block rounded-2xl transition-transform duration-300 hover:-translate-y-1.5 focus-visible:-translate-y-1.5"
      >
        {body}
      </Link>
    </article>
  );
}
