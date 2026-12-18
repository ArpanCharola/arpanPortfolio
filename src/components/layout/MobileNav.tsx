import Link from "next/link";
import { useEffect, useRef } from "react";
import { NAV_LINKS, isActive } from "./navLinks";

type Props = { open: boolean; pathname: string; onClose: () => void };

export default function MobileNav({ open, pathname, onClose }: Props) {
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => firstLink.current?.focus(), 60);
    return () => window.clearTimeout(t);
  }, [open]);

  return (
    <div
      id="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      inert={!open}
      className={`fixed inset-0 z-40 bg-background pt-[88px] transition-[opacity,visibility,translate] duration-500 ease-[cubic-bezier(.22,1,.36,1)] md:hidden ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
      }`}
    >
      <nav aria-label="Mobile" className="flex h-full flex-col justify-center px-5 pb-24">
        <ul className="flex flex-col gap-1">
          {NAV_LINKS.map((link, i) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  ref={i === 0 ? firstLink : undefined}
                  href={link.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className="group flex items-baseline gap-4 rounded-2xl py-2"
                >
                  <span className="w-8 font-mono text-xs text-muted">0{i + 1}</span>
                  <span className="font-display text-[2.75rem] font-semibold leading-tight tracking-tight">
                    {link.label}
                  </span>
                  {active && <span aria-hidden className="size-2 rounded-full bg-accent" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
