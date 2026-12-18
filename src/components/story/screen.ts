import { projects, type Project } from "@/data/projects";

export const SCREEN_W = 1280;
export const SCREEN_H = 804; // 2.9 x 1.82 aspect

export type Fonts = { display: string; sans: string; mono: string };

const BG = "#080b13";
const ACCENT = "#6f9bff";
const FG = "#eef2f9";
const MUTED = "#8a94a8";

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

export const WALLPAPERS = 9;

function cover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, alpha: number) {
  if (!img.complete || !img.naturalWidth) return;
  const k = Math.max(SCREEN_W / img.naturalWidth, SCREEN_H / img.naturalHeight);
  const w = img.naturalWidth * k;
  const h = img.naturalHeight * k;
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, (SCREEN_W - w) / 2, (SCREEN_H - h) / 2, w, h);
  ctx.globalAlpha = 1;
}

function paintWallpaper(ctx: CanvasRenderingContext2D, wp: number, images: Record<string, HTMLImageElement | undefined>) {
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const t = Math.min(Math.max(wp, 0), WALLPAPERS - 1);
  const i = Math.min(Math.floor(t), WALLPAPERS - 1);
  const f = t - i;
  const a = images["wp" + i];
  const b = images["wp" + (i + 1)];
  if (a) cover(ctx, a, 1);
  if (b && f > 0) cover(ctx, b, f);
  const g = ctx.createLinearGradient(0, SCREEN_H * 0.6, 0, SCREEN_H);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
}

export function paintScreen(
  ctx: CanvasRenderingContext2D,
  state: { mode: number; proj: number; wp: number },
  images: Record<string, HTMLImageElement | undefined>,
  fonts: Fonts,
) {
  if (state.mode === 3) {
    const n = projects.length;
    const t = Math.min(Math.max(state.proj, 0), n - 1);
    const i = Math.min(Math.floor(t), n - 1);
    const frac = t - i;
    const f = frac < 0.6 ? 0 : (frac - 0.6) / 0.4;
    const sm = f * f * (3 - 2 * f);
    paintProject(ctx, projects[i], i, images[projects[i].slug], fonts, 1);
    if (sm > 0 && i + 1 < n) paintProject(ctx, projects[i + 1], i + 1, images[projects[i + 1].slug], fonts, sm);
  } else paintWallpaper(ctx, state.wp, images);
}
