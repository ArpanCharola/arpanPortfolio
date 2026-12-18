import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { willLoaderPlay } from "@/components/layout/loaderState";
import { RESUME_HREF } from "@/components/layout/navLinks";

gsap.registerPlugin(useGSAP);

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/ArpanCharola", Icon: Github, external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arpancharola/", Icon: Linkedin, external: true },
  { label: "Email", href: "mailto:arpantech1130@gmail.com", Icon: Mail, external: false },
];

const SHOTS = [
  { src: "/images/projects/bss.png", alt: "Bharat Sanskriti website", pos: "lg:left-0 lg:top-6 lg:-rotate-3", z: "z-10" },
  { src: "/images/projects/blog.png", alt: "Embrace Thoughts blog", pos: "lg:left-[18%] lg:top-[34%] lg:rotate-2", z: "z-20" },
  { src: "/images/projects/ml.png", alt: "Photorealistic floral synthesis output", pos: "lg:left-[36%] lg:top-[68%] lg:-rotate-1", z: "z-30" },
];

const INDEX = [
  { label: "About", href: "/about", hint: "Who I am and what I do" },
  { label: "Skills", href: "/skills", hint: "The stack I ship with" },
  { label: "Projects", href: "/projects", hint: "Things I have built" },
  { label: "Contact", href: "/contact", hint: "Say hello" },
];

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: willLoaderPlay() ? 1.2 : 0.05 });
        tl.from("[data-line]", { yPercent: 105, duration: 1.1, ease: "expo.out", stagger: 0.1 })
          .from("[data-fade]", { y: 16, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, 0.4)
          .from("[data-shot]", { y: 60, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.12 }, 0.3);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mx-auto max-w-[1240px] px-5 pb-32 pt-28 md:px-10 md:pt-36">
      <section className="grid items-start gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <p data-fade className="text-base text-muted md:text-lg">
            Software developer · Fullstack · Frontend · AI engineer
          </p>
          <h1 className="mt-5 font-display text-[clamp(3.5rem,15vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.04em]">
            <span className="block overflow-hidden pb-[0.06em]"><span data-line className="block">Arpan</span></span>
            <span className="block overflow-hidden pb-[0.06em]"><span data-line className="block text-accent-text">Charola</span></span>
          </h1>
          <p data-fade className="mt-8 max-w-[46ch] text-lg leading-relaxed text-muted md:text-xl">
            Building production-grade software professionally, and exploring AI-integrated projects on my own time.
          </p>
          <div data-fade className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-accent-on transition-transform hover:-translate-y-0.5">
              View projects <ArrowUpRight size={18} aria-hidden />
            </Link>
            <a href={RESUME_HREF} download className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 font-medium transition-colors hover:bg-surface">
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

        <div className="relative lg:h-[560px]" aria-label="Selected work">
          <div className="grid grid-cols-3 gap-3 lg:block">
            {SHOTS.map((s) => (
              <div
                key={s.src}
                data-shot
                className={`relative aspect-[4/5] overflow-hidden rounded-xl border border-line bg-surface shadow-[0_24px_48px_-28px_rgba(0,0,0,.5)] lg:absolute lg:aspect-[16/10] lg:w-[64%] ${s.pos} ${s.z}`}
              >
                <Image src={s.src} alt={s.alt} fill sizes="(min-width:1024px) 400px, 33vw" className="object-cover object-top" />
              </div>
            ))}
          </div>
        </div>
      </section>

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
  );
}
