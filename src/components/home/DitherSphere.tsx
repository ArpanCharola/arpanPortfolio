import { useEffect, useRef } from "react";

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

// A noisy raymarched sphere, lit from the cursor and quantised with an 8x8 Bayer matrix.
const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform vec2 uCenter;
uniform float uRadius; uniform float uCell; uniform float uDissolve; uniform vec3 uInk;

float hash(vec3 p){ p = fract(p*0.3183099 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){
  vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x), mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x), f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x), mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x), f.y), f.z);
}
float map(vec3 p){
  float n = noise(p*1.5 + vec3(uTime*.18, uTime*.11, uTime*.07));
  float breathe = 1. + .035*sin(uTime*.9);
  return length(p) - breathe - .34*(n - .5);
}
vec3 normalAt(vec3 p){
  vec2 e = vec2(.004, 0.);
  return normalize(vec3(map(p+e.xyy)-map(p-e.xyy), map(p+e.yxy)-map(p-e.yxy), map(p+e.yyx)-map(p-e.yyx)));
}
float bayer2(vec2 a){ a = floor(a); return fract(a.x/2. + a.y*a.y*.75); }
float bayer4(vec2 a){ return bayer2(.5*a)*.25 + bayer2(a); }
float bayer8(vec2 a){ return bayer4(.5*a)*.25 + bayer2(a); }

void main(){
  vec2 frag = gl_FragCoord.xy;
  float lens = 1. - smoothstep(uRadius*.28, uRadius*.5, distance(frag, uMouse));
  float cell = lens > .5 ? uCell*.5 : uCell;
  vec2 cc = floor(frag/cell);
  vec2 pos = (cc + .5)*cell;
  vec2 uv = (pos - uCenter)/uRadius;

  float lit = 0.;
  if(dot(uv,uv) < 2.2){
    vec3 ro = vec3(uv, -2.5); float t = 0.; bool hit = false;
    for(int i=0;i<44;i++){
      float d = map(ro + vec3(0.,0.,t));
      if(d < .003){ hit = true; break; }
      t += d*.85; if(t > 5.) break;
    }
    if(hit){
      vec3 p = ro + vec3(0.,0.,t);
      vec3 n = normalAt(p);
      vec2 m = (uMouse - uCenter)/uRadius;
      vec3 l = normalize(vec3(m*.8 + vec2(-.35, .45), -1.));
      float diff = pow(dot(n, l)*.5 + .5, 1.6);
      float rim = pow(1. - max(dot(n, vec3(0.,0.,-1.)), 0.), 2.5);
      lit = clamp(diff*1.1 + rim*.2, 0., 1.);
      lit *= (1. - uDissolve) * (1. - uDissolve*step(.5, hash(vec3(cc, 1.))));
    }
  }
  float thr = bayer8(cc);
  vec2 local = fract(frag/cell);
  float dot_ = step(local.x, .8)*step(local.y, .8);
  float on = step(thr, lit - .02) * dot_ * step(.02, lit);
  gl_FragColor = vec4(uInk*on, on);
}`;

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.trim().replace("#", "");
  const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return [parseInt(v.slice(0, 2), 16) / 255, parseInt(v.slice(2, 4), 16) / 255, parseInt(v.slice(4, 6), 16) / 255];
}

export default function DitherSphere({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const U = { res: u("uRes"), time: u("uTime"), mouse: u("uMouse"), center: u("uCenter"), radius: u("uRadius"), cell: u("uCell"), dissolve: u("uDissolve"), ink: u("uInk") };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let w = 0, h = 0, dpr = 1, ink: [number, number, number] = [0.04, 0.36, 1];
    const target = { x: 0.7, y: 0.5 }, cur = { x: 0.7, y: 0.5 };
    let visible = true, raf = 0;
    const start = performance.now();

    const readInk = () => {
      const v = getComputedStyle(document.documentElement).getPropertyValue("--accent-text");
      if (v) ink = hexToRgb(v);
    };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width * dpr));
      h = Math.max(1, Math.round(r.height * dpr));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    const draw = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      const narrow = w / dpr < 768;
      const radius = narrow ? Math.min(w * 0.23, h * 0.11) : Math.min(h * 0.3, w * 0.22);
      const center = narrow ? [w * 0.5, h * 0.8] : [w * 0.74, h * 0.5];
      const scrollFrac = Math.min(1, Math.max(0, window.scrollY / Math.max(1, h / dpr)));
      gl.uniform2f(U.res, w, h);
      gl.uniform1f(U.time, reduce ? 4 : (performance.now() - start) / 1000);
      gl.uniform2f(U.mouse, cur.x * w, (1 - cur.y) * h);
      gl.uniform2f(U.center, center[0], center[1]);
      gl.uniform1f(U.radius, radius);
      gl.uniform1f(U.cell, (coarse ? 8 : 6) * dpr);
      gl.uniform1f(U.dissolve, Math.pow(scrollFrac, 1.4));
      gl.uniform3f(U.ink, ink[0], ink[1], ink[2]);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = () => {
      if (visible && !document.hidden) draw();
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      target.x = (e.clientX - r.left) / r.width;
      target.y = (e.clientY - r.top) / r.height;
    };

    readInk();
    resize();
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
    io.observe(canvas);
    const mo = new MutationObserver(() => { readInk(); if (reduce) draw(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("pointermove", onMove, { passive: true });
    if (reduce) draw(); else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect(); mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      gl.deleteBuffer(buf); gl.deleteProgram(prog); gl.deleteShader(vs); gl.deleteShader(fs);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
