import Link from "next/link";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import MobileNav from "./MobileNav";
import { NAV_LINKS, isActive } from "./navLinks";

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Arpan Charola, home"
      className={`items-center gap-2 font-display text-xl font-bold tracking-tight ${className}`}
    >
      <span aria-hidden className="grid size-8 place-items-center rounded-[10px] bg-accent text-sm text-accent-on">
        A
      </span>
      Arpan
    </Link>
  );
}

export default function Header() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    router.events.on("routeChangeStart", close);
    return () => router.events.off("routeChangeStart", close);
  }, [router.events, close]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("mobile-nav-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-300 ${
          scrolled && !open ? "bg-background/70 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto grid h-[88px] max-w-[1240px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10">
          <div className="flex items-center justify-self-start">
            <button
              id="mobile-nav-toggle"
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="grid size-10 place-items-center rounded-full border border-line bg-background/60 backdrop-blur md:hidden"
            >
              {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
            <Wordmark className="hidden md:inline-flex" />
          </div>

          <div className="flex items-center justify-self-center">
            <Wordmark className="inline-flex md:hidden" />
            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-1">
                {NAV_LINKS.map((link) => {
                  const active = isActive(router.pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative block rounded-full px-4 py-2 text-[15px] font-medium transition-colors hover:text-foreground ${
                          active ? "text-foreground" : "text-muted"
                        }`}
                      >
                        {link.label}
                        {active && (
                          <span
                            aria-hidden
                            className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-accent"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-2 justify-self-end">
            <ThemeToggle />
            <Link
              href="/contact"
              aria-label="Let's Collab"
              className="group inline-flex h-10 items-center gap-2 rounded-full bg-foreground text-sm font-medium text-background transition-transform hover:scale-[1.03] md:pl-5 md:pr-1"
            >
              <span className="hidden md:inline">Let&apos;s Collab</span>
              <span className="grid size-10 place-items-center rounded-full md:size-8 md:bg-background md:text-foreground">
                <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover:rotate-45" />
              </span>
            </Link>
          </div>
        </div>
      </header>
      <MobileNav open={open} pathname={router.pathname} onClose={close} />
    </>
  );
}
