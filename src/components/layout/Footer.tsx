import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EMAIL, RESUME_HREF } from "./navLinks";

const COLUMNS = [
  {
    title: "Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Skills", href: "/skills" },
      { label: "Projects", href: "/projects" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "GitHub", href: "https://github.com/ArpanCharola" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/arpancharola/" },
      { label: "Email", href: `mailto:${EMAIL}` },
    ],
  },
  {
    title: "Resume",
    links: [{ label: "Download", href: RESUME_HREF }],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface">
      <div className="mx-auto max-w-[1240px] px-5 pt-16 md:px-10 md:pt-24">
        <div className="grid gap-14 md:grid-cols-[1.3fr_2fr]">
          <div>
            <Link href="/contact" className="group inline-flex items-center gap-4">
              <span className="font-display text-4xl font-bold leading-[1] tracking-tight md:text-6xl">
                Let&apos;s build <span className="font-serif font-normal italic text-accent-text">something.</span>
              </span>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-foreground text-background transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:size-14">
                <ArrowUpRight size={24} aria-hidden />
              </span>
            </Link>
            <p className="mt-6 max-w-[40ch] text-muted">
              Building production-grade software professionally, and exploring AI-integrated projects on my own time.
            </p>
            <a href={`mailto:${EMAIL}`} className="mt-4 inline-block text-foreground underline decoration-line underline-offset-4 transition-colors hover:decoration-foreground">
              {EMAIL}
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <h2 className="text-sm font-medium text-muted">{c.title}</h2>
                <ul className="mt-4 space-y-3">
                  {c.links.map((l) => {
                    const external = l.href.startsWith("http");
                    return (
                      <li key={l.label}>
                        {l.href.startsWith("/") && !l.href.includes(".") ? (
                          <Link href={l.href} className="text-foreground transition-colors hover:text-accent-text">{l.label}</Link>
                        ) : (
                          <a
                            href={l.href}
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            {...(l.href === RESUME_HREF ? { download: true } : {})}
                            className="text-foreground transition-colors hover:text-accent-text"
                          >
                            {l.label}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className="mt-16 text-sm text-muted">© 2026 Arpan Charola</p>
      </div>

      <div aria-hidden className="pointer-events-none select-none px-2 pb-24 pt-4 text-center md:pb-28">
        <span
          className="block whitespace-nowrap font-display font-bold leading-[0.8] tracking-[-0.05em] text-foreground/[0.07]"
          style={{ fontSize: "min(13vw, 15rem)", maskImage: "linear-gradient(to bottom, #000 35%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 35%, transparent 100%)" }}
        >
          Arpan Charola
        </span>
      </div>
    </footer>
  );
}
