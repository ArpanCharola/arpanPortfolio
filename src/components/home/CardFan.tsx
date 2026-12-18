import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { willLoaderPlay } from "@/components/layout/loaderState";
import { RESUME_HREF } from "@/components/layout/navLinks";
import { AboutArt, ContactArt, ProjectsArt, ResumeArt, SkillsArt } from "./CardArt";

gsap.registerPlugin(useGSAP);

type CardDef = {
  n: number;
  label: string;
  href: string;
  bg: string;
  art: ReactNode;
  download?: boolean;
  rotate: string;
  lift: string;
};

const artClass = "absolute inset-x-[12%] top-[16%] h-[52%] w-[76%]";

const CARDS: CardDef[] = [
  { n: 1, label: "About", href: "/about", bg: "bg-card-1", art: <AboutArt className={artClass} />, rotate: "-9deg", lift: "26px" },
  { n: 2, label: "Skills", href: "/skills", bg: "bg-card-2", art: <SkillsArt className={artClass} />, rotate: "-4.5deg", lift: "8px" },
  { n: 3, label: "Projects", href: "/projects", bg: "bg-card-3", art: <ProjectsArt className={artClass} />, rotate: "0deg", lift: "0px" },
  { n: 4, label: "Contact", href: "/contact", bg: "bg-card-4", art: <ContactArt className={artClass} />, rotate: "4.5deg", lift: "8px" },
  { n: 5, label: "Resume", href: RESUME_HREF, bg: "bg-card-5", art: <ResumeArt className={artClass} />, download: true, rotate: "9deg", lift: "26px" },
];

type Vars = CSSProperties & Record<`--${string}`, string>;

const cardClass =
  "relative block h-[300px] w-[220px] overflow-hidden rounded-[28px] p-5 shadow-[0_22px_44px_-22px_rgba(20,22,28,.45)] " +
  "scale-[var(--s,1)] transition-[translate,rotate,scale,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] " +
  "sm:h-[190px] sm:w-[132px] sm:scale-100 sm:translate-y-[var(--y)] sm:rotate-[var(--r)] sm:rounded-[22px] sm:p-4 " +
  "md:h-[216px] md:w-[156px] lg:h-[260px] lg:w-[190px] lg:rounded-[26px] lg:p-5 xl:h-[280px] xl:w-[210px] " +
  "sm:hover:-translate-y-5 sm:hover:rotate-0 sm:hover:scale-[1.05] sm:focus-visible:-translate-y-5 sm:focus-visible:rotate-0 sm:focus-visible:scale-[1.05]";

export default function CardFan() {
  const list = useRef<HTMLUListElement>(null);

  // Entrance: cards deal out of a stack (animates the <li>, so card hover transforms stay CSS).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-card-item]", {
          y: 90,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.09,
          delay: willLoaderPlay() ? 1.3 : 0.35,
        });
      });
      return () => mm.revert();
    },
    { scope: list },
  );

  // Mobile carousel: start on the middle card and emphasise whichever is centred.
  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const mq = window.matchMedia("(max-width: 639px)");
    const cards = Array.from(ul.querySelectorAll<HTMLElement>("[data-card]"));
    let raf = 0;

    const update = () => {
      const mid = ul.scrollLeft + ul.clientWidth / 2;
      cards.forEach((c) => {
        const d = Math.min(1, Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) / (c.offsetWidth * 1.1));
        c.style.setProperty("--s", String(1 - 0.1 * d));
        c.style.opacity = String(1 - 0.4 * d);
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    const reset = () => {
      cards.forEach((c) => {
        c.style.removeProperty("--s");
        c.style.opacity = "";
      });
    };
    const apply = () => {
      if (mq.matches) {
        const c = cards[2];
        ul.scrollLeft = c.offsetLeft + c.offsetWidth / 2 - ul.clientWidth / 2;
        update();
        ul.addEventListener("scroll", onScroll, { passive: true });
      } else {
        ul.removeEventListener("scroll", onScroll);
        reset();
      }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", apply);
      ul.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <ul
      ref={list}
      aria-label="Explore"
      className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc(50%-110px)] py-6 [scrollbar-width:none] sm:mx-0 sm:snap-none sm:justify-center sm:gap-0 sm:overflow-visible sm:px-0 sm:pb-8 sm:pt-4 [&::-webkit-scrollbar]:hidden"
    >
      {CARDS.map((c) => {
        const style: Vars = { "--r": c.rotate, "--y": c.lift, color: `var(--card-${c.n}-on)` };
        const inner = (
          <>
            {c.art}
            <span className="absolute left-4 right-4 top-4 flex items-center justify-between font-mono text-[11px] tracking-wider opacity-80 lg:left-5 lg:right-5 lg:top-5 lg:text-xs">
              <span>0{c.n}</span>
              {c.download ? <Download size={16} aria-hidden /> : <ArrowUpRight size={16} aria-hidden />}
            </span>
            <span className="absolute inset-x-4 bottom-4 font-display text-2xl font-semibold leading-none tracking-tight sm:text-lg lg:inset-x-5 lg:bottom-5 lg:text-2xl">
              {c.label}
            </span>
          </>
        );
        return (
          <li
            key={c.n}
            data-card-item
            className="relative shrink-0 snap-center hover:z-20 focus-within:z-20 sm:-ml-6 sm:first:ml-0 md:-ml-5 lg:-ml-4"
          >
            {c.download ? (
              <a data-card href={c.href} download aria-label="Resume (download)" className={`${cardClass} ${c.bg}`} style={style}>
                {inner}
              </a>
            ) : (
              <Link data-card href={c.href} className={`${cardClass} ${c.bg}`} style={style}>
                {inner}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
