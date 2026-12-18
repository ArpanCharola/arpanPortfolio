import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import dynamic from "next/dynamic";
import { story } from "./state";
import { projects } from "@/data/projects";
import { groupedSkills } from "@/data/skills";
import ContactForm from "@/components/contact/ContactForm";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const skillGroups = Object.entries(groupedSkills);

const NAV = [
  ["about", "About"],
  ["skills", "Skills"],
  ["work", "Work"],
  ["contact", "Contact"],
] as const;

const LINKS = [
  { label: "Email", href: "mailto:arpantech1130@gmail.com", text: "arpantech1130@gmail.com" },
  { label: "GitHub", href: "https://github.com/ArpanCharola", text: "github.com/ArpanCharola" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arpancharola/", text: "in/arpancharola" },
  { label: "Resume", href: "/resume/Arpan_Charola_SWE.docx", text: "Download resume" },
];

const eyebrow = "font-mono text-[11px] uppercase tracking-[0.24em] text-accent-text";
const wrap = "mx-auto w-full max-w-[1240px] px-5 md:px-10";

export default function Story() {
  const root = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [gi, setGi] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setReady(true);
  }, []);

  useGSAP(
    () => {
      const to = (trigger: string, vars: gsap.TweenVars, start = "top bottom", end = "top top") =>
        gsap.to(story, { ...vars, ease: "power1.inOut", scrollTrigger: { trigger, start, end, scrub: 1.4 } });
      const mode = (trigger: string, m: number) =>
        ScrollTrigger.create({ trigger, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && (story.mode = m) });

      gsap.to(story, { ry: reduced ? 0.5 : 0.5 + Math.PI * 2, rx: 0.12, lid: 1, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom 100%", scrub: 1 } });
      to("#about", { lid: 1, wp: 1, ry: -0.3 + (reduced ? 0 : Math.PI * 2), rx: 0, px: -0.55, py: 0, glow: 1 }, "top 100%", "top 30%");
      to("#skills", { ry: 0.28 + (reduced ? 0 : Math.PI * 2), px: 1.0, zoom: -1.2 }, "top bottom", "top 40%");
      to("#work", { ry: -0.12 + (reduced ? 0 : Math.PI * 2), px: -1.15, zoom: 0.1 });
      to("#contact", { vis: 0, ry: 0.2 + (reduced ? 0 : Math.PI * 3) }, "top bottom", "top 45%");
      ScrollTrigger.create({
        trigger: "#skills",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (s) => {
          const n = skillGroups.length;
          const g = s.progress * n;
          const i = Math.min(n - 1, Math.floor(g));
          const k = Math.min(1, Math.max(0, (g - i - 0.6) / 0.4));
          story.wp = 2 + i + (i < n - 1 ? k * k * (3 - 2 * k) : 0);
          setGi(i);
        },
      });
      mode("#hero", 0);
      mode("#about", 1);
      mode("#skills", 2);
      mode("#work", 3);
      mode("#contact", 4);

      const n = projects.length;
      ScrollTrigger.create({
        trigger: "#work",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (s) => {
          const p = Math.min(0.9999, Math.max(0, s.progress)) * (n - 1) * 1.0001;
          story.proj = Math.min(n - 1, p);
          setIdx(Math.min(n - 1, Math.floor(p + 0.2)));
        },
      });
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) =>
        gsap.from(el, { y: 36, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
      );
    },
    { scope: root, dependencies: [reduced] },
  );

  const proj = projects[idx];
  const fade = "max-md:bg-gradient-to-t max-md:from-background max-md:via-background/85 max-md:to-transparent max-md:pt-24";
  const h2 = "mt-4 font-display text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.02]";

  return (
    <div ref={root} className="relative">
      {ready && <Scene reduced={reduced} />}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 bg-gradient-to-b from-background via-background/70 to-transparent">
        <div className={`${wrap} pointer-events-auto flex items-center justify-between py-5`}>
          <a href="#hero" className="font-display text-2xl">Arpan<span className="text-accent-text">.</span></a>
          <nav className="hidden gap-8 md:flex">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground">{label}</a>
            ))}
          </nav>
          <a href="/resume/Arpan_Charola_SWE.docx" className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent-text">Resume ↓</a>
        </div>
      </div>

      <main className="relative z-10">
        <section id="hero" className="relative flex h-[240vh] items-start">
          <div className={`${wrap} sticky top-0 flex h-screen flex-col justify-end pb-14 md:justify-center md:pb-0`}>
            <p className={eyebrow}>Software developer · Fullstack · Frontend · AI</p>
            <h1 className="mt-5 font-display text-[clamp(3.4rem,9vw,8.2rem)] leading-[0.86] tracking-[-0.035em]">
              Arpan<br /><span className="text-accent-text">Charola</span>
            </h1>
            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.24em] text-muted">Scroll to open the laptop ↓</p>
          </div>
        </section>

        <section id="about" className="relative flex min-h-[120vh] items-end md:items-center">
          <div className={`${wrap} pb-16 md:pb-0`}>
            <div className={`md:ml-auto md:max-w-[36rem] ${fade}`}>
              <p className={eyebrow} data-rise>(01) About</p>
              <h2 className={h2} data-rise>Solving real problems for <span className="text-accent-text">real people.</span></h2>
              <dl className="mt-10">
                {[
                  ["Education", "B.Tech IT — Marwadi University, Rajkot. 8.25 CGPA, graduated in 2026."],
                  ["Now", "Fullstack Developer with 4+ months production experience — building software and motion-driven sites."],
                  ["Why", "Full-stack, motion, and AI where it helps."],
                ].map(([t, b]) => (
                  <div key={t} data-rise className="grid gap-1 border-t border-line py-4 md:grid-cols-[7rem_1fr] md:gap-6">
                    <dt className="pt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{t}</dt>
                    <dd className="text-base leading-relaxed md:text-lg">{b}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="skills" className="relative h-[770vh]">
          <div className={`${wrap} sticky top-0 flex h-screen items-end pb-8 md:items-center md:pb-0`}>
            <div className={`w-full md:max-w-[25rem] ${fade}`}>
              <p className={eyebrow}>(02) Stack — {String(gi + 1).padStart(2, "0")} / {String(skillGroups.length).padStart(2, "0")}</p>
              <div key={skillGroups[gi][0]} className="story-fade">
                <h2 className="mt-3 -ml-[0.05em] font-display text-[clamp(2.6rem,6vw,5rem)] leading-[1]">{skillGroups[gi][0]}</h2>
                <ul className="mt-6 grid grid-cols-2 gap-3">
                  {skillGroups[gi][1].map((s) => (
                    <li key={s.name} className="flex h-14 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3 text-[15px] font-medium backdrop-blur">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-white to-slate-300 p-2 ring-1 ring-white/30 shadow-[0_6px_16px_-6px_rgba(0,0,0,0.7)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={s.iconPath} alt="" width={20} height={20} className="h-full w-full object-contain" loading="lazy" />
                      </span>
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>
              <ol aria-hidden className="mt-8 grid grid-cols-7 gap-1.5">
                {skillGroups.map(([g], i) => (
                  <li key={g} className={`h-[3px] rounded-full transition-colors duration-500 ${i === gi ? "bg-accent" : i < gi ? "bg-accent/40" : "bg-line"}`} />
                ))}
              </ol>
            </div>
          </div>
        </section>

        
<section id="work" className="relative h-[750vh]">
          <div className={`${wrap} sticky top-0 flex h-screen items-end pb-8 md:items-center md:pb-0`}>
            <div className={`w-full md:ml-auto md:max-w-[30rem] ${fade}`}>
              <p className={eyebrow}>(03) Work — {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</p>
              <div key={proj.slug} className="story-fade">
                <h2 className="mt-4 font-display text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[1.02]">{proj.title}</h2>
                <dl className="mt-6">
                  {[
                    ["Role", proj.role],
                    ["About", proj.description],
                    ["Stack", proj.techStack.join("  ·  ")],
                  ].filter(([, v]) => v).map(([t, v]) => (
                    <div key={t} className="grid gap-1 border-t border-line py-3.5 md:grid-cols-[5.5rem_1fr] md:gap-5">
                      <dt className="pt-[3px] font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{t}</dt>
                      <dd className={`${t === "Stack" ? "font-mono text-[13px] leading-relaxed text-foreground/80" : "text-[15px] leading-relaxed md:text-base"}`}>{v}</dd>
                    </div>
                  ))}
                  <div className="grid gap-1 border-y border-line py-3.5 md:grid-cols-[5.5rem_1fr] md:gap-5">
                    <dt className="pt-[3px] font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Link</dt>
                    <dd>
                      {proj.status === "coming-soon" ? (
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-text">● Coming soon</span>
                      ) : proj.github ? (
                        <a href={proj.github} target="_blank" rel="noreferrer" className="font-mono text-xs uppercase tracking-[0.2em] text-foreground underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent-text">View on GitHub →</a>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        
<section id="contact" className="relative flex min-h-screen items-center pb-16 pt-24">
          <div className={`${wrap} grid gap-10 md:grid-cols-2 md:items-stretch md:gap-20 ${fade}`}>
            <div className="flex flex-col justify-between gap-12">
              <div>
              <p className={eyebrow} data-rise>(04) Contact</p>
              <h2 className="mt-4 font-display text-[clamp(3rem,7vw,6.4rem)] leading-[0.92]" data-rise>Let&apos;s build <span className="text-accent-text">something.</span></h2>
              </div>
              <ul>
                {LINKS.map((l) => (
                  <li key={l.label} data-rise>
                    <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group grid grid-cols-[6rem_1fr] items-baseline border-t border-line py-4 transition-colors hover:border-accent">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{l.label}</span>
                      <span className="text-base group-hover:text-accent-text md:text-lg">{l.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div data-rise>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="relative z-10 overflow-hidden border-t border-line bg-gradient-to-b from-background to-[#0a1022]">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-64 w-[60rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <div className={`${wrap} relative pt-16 md:pt-24`}>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-text">Have an idea?</p>
          <a href="mailto:arpantech1130@gmail.com" className="group mt-4 flex flex-wrap items-baseline gap-x-5 font-display text-[clamp(1.9rem,5.2vw,4.4rem)] font-semibold leading-[1.05] tracking-tight">
            <span className="break-all transition-colors group-hover:text-accent-text">arpantech1130@gmail.com</span>
            <span aria-hidden className="text-accent-text transition-transform group-hover:translate-x-2">→</span>
          </a>
          <div className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Arpan Charola</p>
              <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-foreground/80">Software developer. From idea to production.</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Navigate</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV.map(([id, label]) => (
                  <li key={id}><a href={`#${id}`} className="transition-colors hover:text-accent-text">{label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Elsewhere</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {LINKS.slice(1).map((l) => (
                  <li key={l.label}><a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="transition-colors hover:text-accent-text">{l.label} ↗</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <p aria-hidden className="relative mt-12 select-none whitespace-nowrap px-5 text-center font-display text-[clamp(2.5rem,10.4vw,14rem)] font-semibold leading-[0.8] tracking-[-0.05em] bg-gradient-to-b from-accent-text/70 via-accent/30 to-accent/5 bg-clip-text text-transparent [filter:drop-shadow(0_12px_40px_rgba(47,107,255,0.55))]">ARPAN CHAROLA</p>
        <div className={`${wrap} relative flex flex-wrap items-center justify-between gap-3 border-t border-line py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted`}>
          <span>© {new Date().getFullYear()} Arpan Charola</span>
          <a href="#hero" className="transition-colors hover:text-foreground">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
