import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { willLoaderPlay } from "@/components/layout/loaderState";
import { RESUME_HREF } from "@/components/layout/navLinks";
import DitherSphere from "./DitherSphere";
import ProximityText from "./ProximityText";

gsap.registerPlugin(useGSAP);

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/ArpanCharola", Icon: Github, external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arpancharola/", Icon: Linkedin, external: true },
  { label: "Email", href: "mailto:arpantech1130@gmail.com", Icon: Mail, external: false },
];

const SHOTS = [
  { src: "/images/projects/bss.png", alt: "Bharat Sanskriti website" },
  { src: "/images/projects/blog.png", alt: "Embrace Thoughts blog" },
  { src: "/images/projects/ml.png", alt: "Photorealistic floral synthesis output" },
];

const INDEX = [
  { label: "About", href: "/about", hint: "Who I am and what I do" },
  { label: "Skills", href: "/skills", hint: "The stack I ship with" },
  { label: "Projects", href: "/projects", hint: "Things I have built" },
  { label: "Contact", href: "/contact", hint: "Say hello" },
];

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());
    setTime(fmt() + " IST");
    const id = window.setInterval(() => setTime(fmt() + " IST"), 30000);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: willLoaderPlay() ? 1.2 : 0.05 });
        tl.from("[data-line]", { yPercent: 105, duration: 1.1, ease: "expo.out", stagger: 0.1 })
          .from("[data-fade]", { y: 16, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, 0.4);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden px-5 pb-28 pt-28 md:px-10 md:pb-24">
        <DitherSphere className="absolute inset-0 -z-10 h-full w-full" />
        <div className="mx-auto w-full max-w-[1240px]">
          <div data-fade className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted md:text-base">
            <span>Software developer · Fullstack · Frontend · AI engineer</span>
            <span className="hidden sm:inline" aria-hidden>·</span>
            <span suppressHydrationWarning>Local time {time}</span>
          </div>
          <h1 className="font-display text-[clamp(3.75rem,16vw,11rem)] leading-[0.88] tracking-[-0.04em]">
            <span className="block overflow-hidden pb-[0.08em]"><span data-line className="block"><ProximityText text="Arpan" /></span></span>
            <span className="block overflow-hidden pb-[0.08em] text-accent-text"><span data-line className="block"><ProximityText text="Charola" /></span></span>
          </h1>
          <div className="mt-8 grid items-end gap-8 md:grid-cols-[1fr_auto]">
            <p data-fade className="max-w-[46ch] text-lg leading-relaxed text-muted md:text-xl">
              Building production-grade software professionally, and exploring AI-integrated projects on my own time.
            </p>
            <div data-fade className="flex flex-wrap items-center gap-3">
              <Link href="/projects" className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-accent-on transition-transform hover:-translate-y-0.5">
                View projects <ArrowUpRight size={18} aria-hidden />
              </Link>
              <a href={RESUME_HREF} download className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-background/60 px-6 font-medium backdrop-blur transition-colors hover:bg-surface">
                <ArrowDownToLine size={18} aria-hidden /> Resume
              </a>
              <ul className="ml-1 flex items-center gap-2" aria-label="Social links">
                {SOCIALS.map(({ label, href, Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-foreground"
                    >
                      <Icon size={20} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 pb-32 pt-16 md:px-10 md:pt-24">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">Recent work</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {SHOTS.map((s) => (
            <Link key={s.src} href="/projects" className="group relative block aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface">
              <Image src={s.src} alt={s.alt} fill sizes="(min-width:640px) 400px, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" />
            </Link>
          ))}
        </div>

      <nav aria-label="Explore" className="mt-24 border-t border-line md:mt-32">
        <ul>
          {INDEX.map((i) => (
            <li key={i.href} className="border-b border-line">
              <Link href={i.href} className="group flex items-center justify-between gap-4 py-6 md:py-8">
                <span className="font-display text-4xl font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-2 md:text-6xl">{i.label}</span>
                <span className="flex items-center gap-4 text-muted">
                  <span className="hidden text-base sm:block">{i.hint}</span>
                  <ArrowUpRight size={28} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-text" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      </div>
    </div>
  );
}
