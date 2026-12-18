import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const ROLES = ["Software Developer", "Fullstack Developer", "Frontend Developer", "AI Engineer"];

export default function RoleRotator() {
  const root = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-role]", root.current);
      if (items.length < 2) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(items.slice(1), { yPercent: 110, opacity: 0 });
        const tl = gsap.timeline({ repeat: -1, delay: 1.2 });
        items.forEach((el, i) => {
          const next = items[(i + 1) % items.length];
          tl.to(el, { yPercent: -110, opacity: 0, duration: 0.7, ease: "power3.inOut" }, "+=1.9").fromTo(
            next,
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.7, ease: "power3.inOut" },
            "<",
          );
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(items, { opacity: 0 });
        gsap.set(items[0], { opacity: 1 });
        let i = 0;
        const id = window.setInterval(() => {
          gsap.set(items[i], { opacity: 0 });
          i = (i + 1) % items.length;
          gsap.set(items[i], { opacity: 1 });
        }, 2800);
        return () => window.clearInterval(id);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <>
      <span className="sr-only">{ROLES.join(", ")}</span>
      <span
        ref={root}
        aria-hidden
        className="inline-grid overflow-hidden pb-[0.18em] pr-[0.1em] font-serif text-[clamp(1.9rem,5.2vw,3.6rem)] italic leading-[1.1] text-accent"
      >
        {ROLES.map((r, i) => (
          <span key={r} data-role className={`col-start-1 row-start-1 whitespace-nowrap ${i === 0 ? "" : "opacity-0"}`}>
            {r}
          </span>
        ))}
      </span>
    </>
  );
}
