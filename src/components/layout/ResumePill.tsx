import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Download, Mail } from "lucide-react";
import { EMAIL, RESUME_HREF } from "./navLinks";

export default function ResumePill() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } finally {
        document.body.removeChild(ta);
      }
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  }, []);

  const btn =
    "grid size-9 shrink-0 place-items-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3">
      <div className="pointer-events-auto flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-[#0b0b0f] p-1.5 pr-2 text-white shadow-[0_12px_32px_-10px_rgba(0,0,0,.55)]">
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-full bg-white font-display text-[13px] font-bold text-[#0b0b0f]"
        >
          AC
        </span>
        <span className="min-w-0 truncate pl-0.5 pr-1 text-[13px] font-medium sm:text-sm" aria-live="polite">
          {copied ? "Email copied!" : "Hey! Take the resume with you"}
        </span>
        <a href={RESUME_HREF} download aria-label="Download resume" className={btn}>
          <Download size={17} aria-hidden />
        </a>
        <button type="button" onClick={copy} aria-label={`Copy email address ${EMAIL}`} className={btn}>
          {copied ? <Check size={17} aria-hidden /> : <Mail size={17} aria-hidden />}
        </button>
      </div>
    </div>
  );
}
