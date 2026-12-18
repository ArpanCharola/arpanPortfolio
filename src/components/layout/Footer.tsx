import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const nav = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];
const socials = [
  { label: "GitHub", href: "https://github.com/ArpanCharola" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arpancharola/" },
  { label: "Email", href: "mailto:arpantech1130@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1240px] px-5 pb-28 pt-16 md:px-10 md:pt-24">
        <Link href="/contact" className="group flex items-end justify-between gap-6">
          <span className="font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-8xl">
            Let&apos;s build <span className="font-serif font-normal italic text-accent">something.</span>
          </span>
          <span className="mb-2 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform group-hover:-translate-y-1 md:h-16 md:w-16">
            <ArrowUpRight className="h-6 w-6 md:h-7 md:w-7" aria-hidden="true" />
          </span>
        </Link>

        <div className="mt-16 flex flex-col gap-10 border-t border-line pt-8 sm:flex-row sm:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[15px] text-muted transition-colors hover:text-foreground">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((l) => (
              <li key={l.label}>
                <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                  className="text-[15px] text-muted transition-colors hover:text-foreground">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 font-mono text-xs text-muted">© 2026 Arpan Charola</p>
      </div>
    </footer>
  );
}
