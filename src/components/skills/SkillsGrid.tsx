import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { groupedSkills } from "@/data/skills";

gsap.registerPlugin(useGSAP, ScrollTrigger);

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
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} className="max-w-[1240px] mx-auto px-5 md:px-10 pt-28 md:pt-32 pb-32">
      <h1 data-hero className="font-display font-bold tracking-tight text-[clamp(2.75rem,8vw,7rem)] leading-[0.98]">
        Tools I <span className="font-serif italic font-normal text-accent-text">ship</span> with.
      </h1>
      <p data-hero className="mt-5 text-lg md:text-xl text-muted max-w-[44ch]">
        The stack I reach for, from first commit to deployment.
      </p>

      <div className="mt-14 md:mt-20 border-t border-line">
        {groups.map(([group, skills]) => (
          <section key={group} data-card className="grid gap-6 border-b border-line py-8 md:grid-cols-[220px_1fr] md:gap-10 md:py-10">
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{group}</h2>
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
              {skills.map((s) => (
                <li
                  key={s.name}
                  className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-surface px-2 py-4 text-center transition-colors hover:border-foreground/40"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-[#f4f2fb]">
                    <Image src={s.iconPath} alt="" width={32} height={32} className="size-7 object-contain" />
                  </span>
                  <span className="text-xs font-medium leading-tight md:text-sm">{s.name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
