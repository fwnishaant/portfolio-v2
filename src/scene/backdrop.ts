/**
 * Interactive background: the page's 6px halftone dot grid, drawn in a tiny WebGL shader so it can bend
 * around the cursor (a gentle lens push plus a faint swirl) in neutral greys, following it smoothly along a fading trail.
 * Plain WebGL, no three.js. It renders only while the trail is alive and costs nothing at rest.
 */
import { TRAIL_MAX, addPoint, decay, packTrail, type TrailPoint } from "@/lib/trail";

const VERT = `attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;          // CSS px
uniform float uDpr;
uniform float uTime;
uniform vec3 uTrail[${TRAIL_MAX}]; // x, y (CSS px, top-left origin), strength
uniform vec3 uDot;
uniform vec3 uInk;
uniform float uAlpha;
uniform int uCount;
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 q = p;
  float heat = 0.0;
  for (int i = 0; i < ${TRAIL_MAX}; i++) {
    if (i >= uCount) break;
    vec3 t = uTrail[i];
    if (t.z <= 0.002) continue;
    vec2 d = p - t.xy;
    float r = length(d);
    float f = exp(-(r * r) / (64.0 * 64.0)) * t.z;
    vec2 n = d / (r + 1.0);
    q -= n * f * 6.0;                                               // lens push
    q += vec2(-n.y, n.x) * f * 1.8 * sin(uTime * 0.7 + float(i));  // faint, slow swirl
    heat = max(heat, f);
  }
  vec2 g = fract(q / 6.0) - 0.5;
  float rad = 1.0 + heat * 0.35;
  float a = smoothstep(rad + 0.6, rad - 0.4, length(g * 6.0)) * (uAlpha + heat * 0.1);
  vec3 col = mix(uDot, uInk, clamp(heat, 0.0, 1.0));
  gl_FragColor = vec4(col * a, a); // premultiplied
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) throw new Error("shader");
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "compile");
  return s;
}

function rgb(value: string): [number, number, number] {
  const c = document.createElement("canvas").getContext("2d");
  if (!c) return [0.5, 0.5, 0.5];
  c.fillStyle = value || "#888";
  const hex = c.fillStyle;
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return [0.5, 0.5, 0.5];
  const n = parseInt(m[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function mountBackdrop(canvas: HTMLCanvasElement): () => void {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) throw new Error("webgl unavailable");

  const prog = gl.createProgram();
  if (!prog) throw new Error("program");
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "link");
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uCount = u("uCount");
  const uRes = u("uRes"), uDpr = u("uDpr"), uTime = u("uTime"), uTrail = u("uTrail"), uDot = u("uDot"), uInk = u("uInk"), uAlpha = u("uAlpha");

  function readTheme() {
    const cs = getComputedStyle(document.documentElement);
    gl!.uniform3fv(uDot, rgb(cs.getPropertyValue("--bgfx-dot").trim()));
    gl!.uniform3fv(uInk, rgb(cs.getPropertyValue("--bgfx-ink").trim()));
    gl!.uniform1f(uAlpha, parseFloat(cs.getPropertyValue("--bgfx-alpha")) || 0.04);
  }

  let dpr = 1;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5); // dots stay crisp; fill cost stays low on high-DPI screens
    const w = window.innerWidth, h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(uRes, w, h);
    gl!.uniform1f(uDpr, dpr);
  }

  let trail: TrailPoint[] = [];
  // The distortion follows a lagging copy of the cursor, so it moves smoothly.
  const FOLLOW = 7.5;
  let target: { x: number; y: number } | null = null;
  let lead: { x: number; y: number } | null = null;
  const packed = new Float32Array(TRAIL_MAX * 3);
  let raf = 0, running = false, last = performance.now();
  const t0 = last;

  function draw(now: number) {
    gl!.uniform1f(uTime, (now - t0) / 1000);
    gl!.uniform3fv(uTrail, packTrail(trail, packed));
    gl!.uniform1i(uCount, trail.length);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }
  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (target && lead) {
      const k = 1 - Math.exp(-FOLLOW * dt);
      lead = { x: lead.x + (target.x - lead.x) * k, y: lead.y + (target.y - lead.y) * k };
      if (Math.hypot(target.x - lead.x, target.y - lead.y) > 0.5) trail = addPoint(trail, lead.x, lead.y);
      else target = null; // caught up
    }
    trail = decay(trail, dt);
    draw(now);
    if (trail.length || target) raf = requestAnimationFrame(frame);
    else running = false; // settled: the static grid stays on screen, nothing runs
  }
  function wake() {
    if (running || document.hidden) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    target = { x: e.clientX, y: e.clientY };
    if (!lead) lead = { ...target };
    wake();
  };
  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      running = false;
    }
  };
  const onResize = () => {
    resize();
    draw(performance.now());
  };
  const onTheme = () => {
    readTheme();
    draw(performance.now());
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    running = false;
    document.documentElement.classList.remove("bgfx");
  };

  readTheme();
  resize();
  draw(performance.now());
  document.documentElement.classList.add("bgfx");
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("resize", onResize);
  window.addEventListener("themechange", onTheme);
  canvas.addEventListener("webglcontextlost", onLost);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("themechange", onTheme);
    canvas.removeEventListener("webglcontextlost", onLost);
    document.documentElement.classList.remove("bgfx");
    gl.deleteBuffer(buf);
    gl.deleteProgram(prog);
  };
}
