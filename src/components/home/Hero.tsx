import { useRef } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { willLoaderPlay } from "@/components/layout/loaderState";
import RoleRotator from "./RoleRotator";
import CardFan from "./CardFan";

gsap.registerPlugin(useGSAP);

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/ArpanCharola", Icon: Github, external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arpancharola/", Icon: Linkedin, external: true },
  { label: "Email", href: "mailto:arpantech1130@gmail.com", Icon: Mail, external: false },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: willLoaderPlay() ? 1.2 : 0.05 });
        tl.from("[data-hero-line]", { yPercent: 105, rotate: 3, duration: 1.1, ease: "expo.out", stagger: 0.1 })
          .from("[data-hero-fade]", { y: 18, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, 0.35);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="mx-auto flex min-h-svh max-w-[1240px] flex-col items-center justify-center px-5 pb-32 pt-28 text-center md:px-10 md:pt-32">
      <h1 className="font-display text-[22vw] font-bold leading-[0.88] tracking-[-0.045em] sm:text-[min(11vw,9.5rem)]">
        <span className="block overflow-hidden pb-[0.08em] sm:inline-block">
          <span data-hero-line className="block">Arpan</span>
        </span>{" "}
        <span className="block overflow-hidden pb-[0.08em] sm:inline-block">
          <span data-hero-line className="block">Charola</span>
        </span>
      </h1>

      <div data-hero-fade className="mt-3 md:mt-4">
        <RoleRotator />
      </div>

      <p data-hero-fade className="mt-4 max-w-xl text-balance text-base leading-relaxed text-muted md:text-lg">
        Building production-grade software professionally, and exploring AI-integrated projects on my own time.
      </p>

      <ul data-hero-fade className="mt-6 flex items-center gap-3" aria-label="Social links">
        {SOCIALS.map(({ label, href, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            >
              <Icon size={19} aria-hidden />
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-8 w-full md:mt-12">
        <CardFan />
      </div>
    </section>
  );
}
