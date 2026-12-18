import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";

const EMAIL = "arpantech1130@gmail.com";

const rows = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arpancharola/", external: true },
  { label: "GitHub", href: "https://github.com/ArpanCharola", external: true },
  { label: "Resume (DOCX)", href: "/resume/Arpan_Charola_SWE.docx", external: false },
];

export default function DirectLinks() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable; mailto link still works */
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-card-2 p-6" style={{ color: "var(--card-2-on)" }}>
        <p className="font-mono text-xs uppercase tracking-widest opacity-70">Email</p>
        <a href={`mailto:${EMAIL}`} className="mt-2 block break-all font-display text-xl font-semibold underline-offset-4 hover:underline md:text-2xl">
          {EMAIL}
        </a>
        <button type="button" onClick={copy}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-current px-4 py-1.5 font-mono text-xs">
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
        </button>
      </div>
      <ul className="divide-y divide-line rounded-2xl border border-line">
        {rows.map((r) => (
          <li key={r.label}>
            <a
              href={r.href}
              {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : { download: true })}
              className="group flex items-center justify-between px-6 py-5 font-display text-lg font-semibold transition-colors hover:bg-surface"
            >
              {r.label}
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
