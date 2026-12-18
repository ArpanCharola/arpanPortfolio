import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { groupedSkills } from "@/data/skills";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const tints = [
  "bg-card-1 text-[var(--card-1-on)]",
  "bg-card-2 text-[var(--card-2-on)]",
  "bg-card-3 text-[var(--card-3-on)]",
  "bg-card-4 text-[var(--card-4-on)]",
  "bg-card-5 text-[var(--card-5-on)]",
];

export default function SkillsGrid() {
  const root = useRef<HTMLDivElement>(null);
  const groups = Object.entries(groupedSkills);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero]", { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12 });
        gsap.utils.toArray<HTMLElement>("[data-card]").forEach((el, i) => {
          gsap.from(el, {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            delay: (i % 3) * 0.08,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-chip]").forEach((el, i) => {
          gsap.to(el, { y: -4, duration: 2 + (i % 4) * 0.35, ease: "sine.inOut", yoyo: true, repeat: -1, delay: (i % 5) * 0.25 });
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} className="max-w-[1240px] mx-auto px-5 md:px-10 pt-28 md:pt-32 pb-32">
      <p data-hero className="font-mono text-sm text-muted">Skills</p>
      <h1 data-hero className="mt-4 font-display font-bold tracking-tight text-[clamp(2.75rem,8vw,7rem)] leading-[0.98]">
        Tools I <span className="font-serif italic font-normal text-accent">ship</span> with.
      </h1>
      <p data-hero className="mt-5 text-lg md:text-xl text-muted max-w-[44ch]">
        The stack I reach for, from first commit to deployment.
      </p>

      <div className="mt-14 md:mt-20 grid gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map(([group, skills], i) => (
          <section
            key={group}
            data-card
            className={`rounded-[28px] p-5 md:p-7 transition-transform duration-300 hover:-translate-y-1.5 ${tints[i % tints.length]}`}
          >
            <header className="flex items-baseline justify-between">
              <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight">{group}</h2>
              <span className="font-mono text-xs opacity-80">{String(skills.length).padStart(2, "0")}</span>
            </header>
            <ul className="mt-6 grid grid-cols-3 gap-x-3 gap-y-5">
              {skills.map((s) => (
                <li key={s.name} className="flex flex-col items-center text-center gap-2">
                  <span data-chip className="grid place-items-center h-14 w-14 md:h-16 md:w-16 rounded-2xl bg-white shadow-sm">
                    <Image src={s.iconPath} alt={s.name} width={36} height={36} className="h-8 w-8 md:h-9 md:w-9 object-contain" />
                  </span>
                  <span className="text-xs md:text-sm font-medium leading-tight">{s.name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
