import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Block = { title: string; body: string };

const blocks: Block[] = [
  { title: "Education", body: "B.Tech IT — Marwadi University, Rajkot. 8.25 CGPA, graduating 2026."},
  { title: "Why", body: "Solving real problems for real people — full-stack, motion, and AI where it helps."},
  { title: "Now", body: "Fullstack Developer with 4+ months production experience — building software and motion-driven sites."},
];

export default function AboutTimeline() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero]", { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12 });
        gsap.utils.toArray<HTMLElement>("[data-item]").forEach((el) => {
          gsap.from(el, {
            y: 48,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
        gsap.from("[data-line]", {
          scaleY: 0,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: { trigger: "[data-timeline]", start: "top 70%", end: "bottom 80%", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} className="max-w-[1240px] mx-auto px-5 md:px-10 pt-28 md:pt-32 pb-32">
      <h1 data-hero className="font-display font-bold tracking-tight text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.98] max-w-[16ch]">
        From idea to production —{" "}
        <span className="font-serif italic font-normal text-accent-text">I build software that works.</span>
      </h1>

      <div data-timeline className="relative mt-16 md:mt-24 ml-1 md:ml-2">
        <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />
        <span data-line aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-accent" />
        <ol className="space-y-14 md:space-y-20">
          {blocks.map((b) => (
            <li key={b.title} data-item className="relative pl-10 md:pl-16 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-3 md:gap-12">
              <span aria-hidden className={`absolute left-0 top-2 h-4 w-4 rounded-full ring-4 ring-background bg-accent`} />
              <div>
                <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight">{b.title}</h2>
              </div>
              <p className="text-lg md:text-2xl leading-snug text-foreground/90 max-w-[34ch]">{b.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div data-item className="mt-20 md:mt-28 flex flex-wrap gap-3">
        <Link href="/projects" className="inline-flex items-center rounded-full bg-accent text-accent-on px-6 py-3 font-medium transition-transform hover:-translate-y-0.5">
          See my projects
        </Link>
        <Link href="/contact" className="inline-flex items-center rounded-full border border-line px-6 py-3 font-medium transition-transform hover:-translate-y-0.5 hover:bg-surface">
          Get in touch
        </Link>
      </div>
    </div>
  );
}
