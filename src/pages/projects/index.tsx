import Head from "next/head";
import ProjectsGrid from "@/components/projects/ProjectsGrid";

export default function ProjectsPage() {
  return (
    <>
      <Head>
        <title>Projects | Arpan Charola</title>
        <meta name="description" content="Selected projects by Arpan Charola: full-stack web apps, machine learning and more." />
      </Head>
      <div className="pt-28 pb-24 md:pt-32">
        <div className="mx-auto max-w-[1240px] px-5 md:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Work</p>
          <h1 className="mt-4 font-display text-6xl font-bold leading-[0.95] tracking-tight md:text-8xl lg:text-[9rem]">
            Projects<span className="font-serif font-normal italic text-accent">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            A few things I have built, from full-stack apps to deep learning experiments.
          </p>
          <ProjectsGrid />
        </div>
      </div>
    </>
  );
}
