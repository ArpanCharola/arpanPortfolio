import { useEffect, useRef } from "react";

/** Letters thicken as the pointer gets close (variable-font weight axis). Static for reduced motion / touch. */
export default function ProximityText({ text, min = 500, max = 800, radius = 220 }: { text: string; min?: number; max?: number; radius?: number }) {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return;
    const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-l]"));
    const w = letters.map(() => min);
    let mx = -9999, my = -9999, raf = 0, running = false;

    const tick = () => {
      let moving = false;
      letters.forEach((l, i) => {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        const goal = min + (max - min) * Math.max(0, 1 - d / radius);
        w[i] += (goal - w[i]) * 0.15;
        if (Math.abs(goal - w[i]) > 0.5) moving = true;
        l.style.fontVariationSettings = `"wght" ${w[i].toFixed(0)}`;
      });
      if (moving) raf = requestAnimationFrame(tick); else running = false;
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      if (!running) { running = true; raf = requestAnimationFrame(tick); }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, [min, max, radius]);

  return (
    <span ref={root} aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} data-l aria-hidden className="inline-block" style={{ fontVariationSettings: `"wght" ${min}` }}>{c}</span>
      ))}
    </span>
  );
}
