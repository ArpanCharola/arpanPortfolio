import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { LOADER_KEY, willLoaderPlay } from "./loaderState";

gsap.registerPlugin(CustomEase);

/** Full-screen curtain, shown once per session. Renders nothing on the server. */
export default function Loader() {
  const [show, setShow] = useState(false);
  const curtain = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!willLoaderPlay()) return;
    setShow(true);
  }, []);

  useEffect(() => {
    if (!show || !curtain.current || !word.current) return;
    const el = curtain.current;
    const finish = () => {
      try {
        window.sessionStorage.setItem(LOADER_KEY, "1");
      } catch {}
      setShow(false);
    };
    const ease = CustomEase.create("arpanLoader", "M0,0 C0.22,1 0.36,1 1,1");
    const failsafe = window.setTimeout(finish, 3200);
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(word.current, { yPercent: 110, rotate: 6 }, { yPercent: 0, rotate: 0, duration: 0.8, ease })
      .to(el, { clipPath: "ellipse(150% 0% at 50% 0%)", duration: 0.75, ease: "power3.inOut" }, 1.15);
    return () => {
      window.clearTimeout(failsafe);
      tl.kill();
    };
  }, [show]);

  if (!show) return null;
  return (
    <div
      ref={curtain}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-[#0b0b0f]"
      style={{ clipPath: "ellipse(150% 140% at 50% 0%)" }}
    >
      <span className="block overflow-hidden pb-[0.15em]">
        <span ref={word} className="block origin-bottom-left font-display text-[clamp(3rem,12vw,8rem)] font-bold leading-none tracking-tight text-white">
          Arpan
        </span>
      </span>
    </div>
  );
}
