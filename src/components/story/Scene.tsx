import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import Laptop from "./Laptop";
import { story } from "./state";
import { paintScreen, SCREEN_H, SCREEN_W, WALLPAPERS, type Fonts } from "./screen";
import { projects } from "@/data/projects";

const OPEN = 1.83; // ~105deg

function readFonts(): Fonts {
  const el = document.querySelector(".font-sans") ?? document.body;
  const cs = getComputedStyle(el);
  const f = (v: string, fb: string) => cs.getPropertyValue(v).trim() || fb;
  return { display: f("--font-serif", "sans-serif"), sans: f("--font-sans-b", "sans-serif"), mono: f("--font-jetbrains", "monospace") };
}

function Rig({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const light = useRef<THREE.PointLight>(null);
  const { size, camera } = useThree();

  const { canvas, tex } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = SCREEN_W;
    c.height = SCREEN_H;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return { canvas: c, tex: t };
  }, []);

  const images = useRef<Record<string, HTMLImageElement | undefined>>({});
  const fonts = useRef<Fonts | null>(null);
  const last = useRef({ mode: -1, proj: -1, wp: -1 });
  const smooth = useRef({ ...story });

  useEffect(() => {
    fonts.current = readFonts();
    for (let i = 0; i < WALLPAPERS; i++) {
      const img = new Image();
      img.onload = () => {
        images.current["wp" + i] = img;
        last.current.mode = -1;
      };
      img.src = `/images/wallpapers/w${i + 1}.jpg`;
    }
    projects.forEach((p) => {
      if (!p.image) return;
      const img = new Image();
      img.onload = () => {
        images.current[p.slug] = img;
        last.current.mode = -1; // force repaint
      };
      img.src = p.image;
    });
    document.fonts?.ready.then(() => (last.current.mode = -1));
    return () => tex.dispose();
  }, [tex]);

  useFrame((_, dt) => {
    const g = group.current;
    const l = lid.current;
    if (!g || !l) return;
    const k = reduced ? 1 : 1 - Math.exp(-dt * 3.2);
    const s = smooth.current;
    (["lid", "ry", "rx", "px", "py", "zoom", "glow", "proj", "vis", "wp"] as const).forEach((key) => {
      s[key] += (story[key] - s[key]) * k;
    });
    s.mode = story.mode;

    const aspect = size.width / size.height;
    const portrait = aspect < 0.9;
    const fit = portrait ? Math.min(1, aspect * 0.8) : Math.min(1, aspect / 1.5);
    g.visible = s.vis > 0.02;
    g.scale.setScalar(Math.max(0.001, s.vis) * fit * (1 + s.zoom * 0.12));
    g.rotation.set(s.rx, s.ry, 0);
    const halfW = (aspect * 3.4) / 2;
    g.position.set(portrait ? 0 : s.px * halfW * 0.55, (portrait ? 1.75 : 0) + s.py * 2 - 0.55 - s.zoom * 0.1, 0);
    l.rotation.x = -s.lid * OPEN;
    if (light.current) light.current.intensity = s.glow * 0.45;

    camera.position.set(0, 2.1 - s.zoom * 0.9, 7.2 - s.zoom * 1.4);
    camera.lookAt(0, 0.6 + s.zoom * 0.2, 0);

    const m = Math.abs(story.proj - last.current.proj) > 0.004 || story.mode !== last.current.mode || Math.abs(story.wp - last.current.wp) > 0.004;
    if (m && fonts.current) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        paintScreen(ctx, { mode: story.mode, proj: story.proj, wp: story.wp }, images.current, fonts.current);
        tex.needsUpdate = true;
      }
      last.current = { mode: story.mode, proj: story.proj, wp: story.wp };
    }
  });

  return <Laptop ref={group} screenMap={tex} lidRef={lid} lightRef={light} />;
}

export default function Scene({ reduced }: { reduced: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ fov: 32, position: [0, 2.1, 7.2], near: 0.1, far: 40 }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[-4, 6, 5]} intensity={1.6} color="#f2f6ff" />
      <directionalLight position={[5, 3, -4]} intensity={0.6} color="#6f9bff" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={6} position={[-4, 5, 3]} scale={[8, 4, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2} position={[6, 2, 1]} scale={[3, 6, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={0.9} position={[0, 4, -6]} scale={[10, 1, 1]} color="#2f6bff" />
        <Lightformer form="rect" intensity={1.5} position={[0, -3, 4]} scale={[10, 1.5, 1]} color="#ffffff" />
      </Environment>
      <Rig reduced={reduced} />
    </Canvas>
  );
}
