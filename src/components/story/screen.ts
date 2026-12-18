import { projects, type Project } from "@/data/projects";
import { groupedSkills } from "@/data/skills";

export const SCREEN_W = 1280;
export const SCREEN_H = 804; // 2.9 x 1.82 aspect

export type Fonts = { display: string; sans: string; mono: string };

const BG = "#080b13";
const ACCENT = "#6f9bff";
const FG = "#eef2f9";
const MUTED = "#8a94a8";

const IDLE: Record<number, { eyebrow: string; line: string }> = {
  0: { eyebrow: "Arpan Charola", line: "From idea to production." },
  1: { eyebrow: "About", line: "Solving real problems for real people." },
  4: { eyebrow: "Contact", line: "Say hello." },
};

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(t).width > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}

function backdrop(ctx: CanvasRenderingContext2D, glowX = 0.75) {
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const g = ctx.createRadialGradient(SCREEN_W * glowX, SCREEN_H * 0.15, 20, SCREEN_W * glowX, SCREEN_H * 0.15, SCREEN_W * 0.7);
  g.addColorStop(0, "rgba(47,107,255,0.22)");
  g.addColorStop(1, "rgba(47,107,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
}

function paintIdle(ctx: CanvasRenderingContext2D, mode: number, f: Fonts) {
  const c = IDLE[mode] ?? IDLE[0];
  backdrop(ctx);
  ctx.fillStyle = ACCENT;
  ctx.font = `500 26px ${f.mono}`;
  ctx.fillText(c.eyebrow.toUpperCase(), 90, 250);
  ctx.fillStyle = FG;
  ctx.font = `600 96px ${f.display}`;
  wrap(ctx, c.line, SCREEN_W - 180).forEach((l, i) => ctx.fillText(l, 90, 350 + i * 108));
}

function paintSkills(ctx: CanvasRenderingContext2D, f: Fonts) {
  backdrop(ctx, 0.2);
  const groups = Object.entries(groupedSkills);
  const colW = (SCREEN_W - 180) / 2;
  groups.forEach(([name, skills], i) => {
    const x = 90 + (i % 2) * colW;
    const y = 120 + Math.floor(i / 2) * 170;
    ctx.fillStyle = ACCENT;
    ctx.font = `500 22px ${f.mono}`;
    ctx.fillText(name.toUpperCase(), x, y);
    ctx.fillStyle = FG;
    ctx.font = `500 25px ${f.sans}`;
    wrap(ctx, skills.map((s) => s.name).join("  ·  "), colW - 50).slice(0, 3).forEach((l, j) => ctx.fillText(l, x, y + 40 + j * 36));
  });
}

function paintProject(ctx: CanvasRenderingContext2D, p: Project, idx: number, img: HTMLImageElement | undefined, f: Fonts, alpha: number) {
  ctx.save();
  ctx.globalAlpha = alpha;
  if (img && img.complete && img.naturalWidth) {
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    const s = Math.max(SCREEN_W / img.naturalWidth, SCREEN_H / img.naturalHeight);
    ctx.drawImage(img, 0, 0, img.naturalWidth * s, img.naturalHeight * s);
  } else {
    backdrop(ctx, 0.8);
    ctx.fillStyle = ACCENT;
    ctx.font = `500 28px ${f.mono}`;
    ctx.fillText(String(idx + 1).padStart(2, "0"), 90, 130);
    ctx.fillStyle = FG;
    ctx.font = `600 100px ${f.display}`;
    const lines = wrap(ctx, p.title, SCREEN_W - 180);
    lines.forEach((l, i) => ctx.fillText(l, 90, 330 + i * 112));
    ctx.fillStyle = MUTED;
    ctx.font = `500 30px ${f.sans}`;
    ctx.fillText(p.role, 90, 330 + lines.length * 100 + 10);
    if (p.status === "coming-soon") {
      ctx.fillStyle = ACCENT;
      ctx.fillRect(90, SCREEN_H - 150, 250, 56);
      ctx.fillStyle = "#070a12";
      ctx.font = `700 22px ${f.mono}`;
      ctx.fillText("COMING SOON", 112, SCREEN_H - 114);
    }
  }
  ctx.restore();
}

export function paintScreen(
  ctx: CanvasRenderingContext2D,
  state: { mode: number; proj: number },
  images: Record<string, HTMLImageElement | undefined>,
  fonts: Fonts,
) {
  if (state.mode === 3) {
    const n = projects.length;
    const t = Math.min(Math.max(state.proj, 0), n - 1);
    const i = Math.min(Math.floor(t), n - 1);
    const frac = t - i;
    const f = frac < 0.7 ? 0 : (frac - 0.7) / 0.3;
    const sm = f * f * (3 - 2 * f);
    paintProject(ctx, projects[i], i, images[projects[i].slug], fonts, 1);
    if (sm > 0 && i + 1 < n) paintProject(ctx, projects[i + 1], i + 1, images[projects[i + 1].slug], fonts, sm);
  } else if (state.mode === 2) paintSkills(ctx, fonts);
  else paintIdle(ctx, state.mode, fonts);
}
