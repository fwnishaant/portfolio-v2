/** ANTARA's agent pipeline as a dot-matrix print. Plain three.js, loaded on demand. */
import type { PipelineNode } from "@/content/types";
import { buildTimeline, finalState, stateAt, type PipelineState } from "@/lib/pipeline";

export interface PipelineOptions {
  stage: HTMLElement;
  canvas: HTMLCanvasElement;
  labels: HTMLElement;
  nodes: PipelineNode[];
  reduceMotion: boolean;
  onState: (st: PipelineState) => void;
}

/** Deterministic jitter in [0, 1) so the halftone floor has no moiré. */
const jitter = (a: number, b: number) => {
  const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

export async function mountPipeline(o: PipelineOptions): Promise<() => void> {
  const THREE = await import("three");
  const renderer = new THREE.WebGLRenderer({ canvas: o.canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const world = new THREE.Group();
  scene.add(world);

  const nodes = o.nodes;
  const n = nodes.length;
  const failIndex = nodes.findIndex((x) => x.fail);
  const curve = new THREE.CatmullRomCurve3(nodes.map((x) => new THREE.Vector3(...x.p)), false, "catmullrom", 0.5);

  // kind: 0 floor, 1 path, 2 node, 3 drop line
  const pos: number[] = [], size: number[] = [], kind: number[] = [], param: number[] = [], owner: number[] = [];
  const GX = 80, GZ = 40, SP = 0.17;
  for (let i = 0; i < GX; i++)
    for (let j = 0; j < GZ; j++) {
      const x = (i - GX / 2) * SP + (j % 2) * (SP / 2) + jitter(i, j) * 0.035;
      const z = (j - GZ / 2) * SP * 0.87 + jitter(j, i) * 0.035;
      const s = Math.max(0, 1 - Math.hypot(x / 6.2, z / 2.8)) ** 1.4;
      if (s < 0.04) continue;
      pos.push(x, -0.9, z); size.push(0.6 + s * 3.4); kind.push(0); param.push(0); owner.push(-1);
    }
  for (let i = 0; i <= 300; i++) {
    const t = i / 300, q = curve.getPoint(t);
    pos.push(q.x, q.y, q.z); size.push(1.5); kind.push(1); param.push(t); owner.push(-1);
  }
  nodes.forEach((nd, k) => {
    for (let y = nd.p[1] - 0.34; y > -0.88; y -= 0.09) { pos.push(nd.p[0], y, nd.p[2]); size.push(1); kind.push(3); param.push(0); owner.push(k); }
  });
  nodes.forEach((nd, k) => {
    const R = k === failIndex ? 0.36 : 0.3;
    for (let i = 0; i < 420; i++) {
      const y = 1 - (i / 419) * 2, rr = Math.sqrt(1 - y * y), th = i * 2.399963;
      pos.push(nd.p[0] + Math.cos(th) * rr * R, nd.p[1] + y * R, nd.p[2] + Math.sin(th) * rr * R);
      size.push(1.7); kind.push(2); param.push(0); owner.push(k);
    }
  });

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("aSize", new THREE.Float32BufferAttribute(size, 1));
  const colors = new Float32Array(size.length * 3);
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uScale: { value: 1 } },
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    vertexShader: `attribute float aSize; varying vec3 vColor; uniform float uScale;
      void main(){ vColor = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec3 vColor;
      void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, .36, d); if (a < .02) discard; gl_FragColor = vec4(vColor, a); }`,
  });
  const points = new THREE.Points(geo, mat);
  world.add(points);

  const lbls = nodes.map((x) => {
    const d = document.createElement("span");
    d.className = "lbl";
    d.textContent = x.label;
    o.labels.appendChild(d);
    return d;
  });

  const C = {
    bg: new THREE.Color(), text: new THREE.Color(), muted: new THREE.Color(), accent: new THREE.Color(),
    danger: new THREE.Color(), ok: new THREE.Color(), dim: new THREE.Color(), ground: new THREE.Color(),
  };
  function readTheme() {
    const cs = getComputedStyle(document.documentElement);
    const g = (v: string, c: InstanceType<typeof THREE.Color>) => c.set(cs.getPropertyValue(v).trim() || "#888888");
    g("--deep", C.bg); g("--g-text", C.text); g("--g-muted", C.muted); g("--accent", C.accent); g("--danger", C.danger); g("--ok", C.ok);
    C.dim.copy(C.muted).lerp(C.bg, 0.4);
    C.ground.copy(C.muted).lerp(C.bg, document.documentElement.dataset.theme === "light" ? 0.62 : 0.32);
  }
  readTheme();

  const tl = buildTimeline(nodes);
  const failT = failIndex / (n - 1);
  const tmp = new THREE.Color();
  let lastKey = "";
  function paint(st: PipelineState) {
    for (let i = 0; i < size.length; i++) {
      const kd = kind[i], u = param[i];
      if (kd === 0) tmp.copy(C.ground);
      else if (kd === 1) {
        const passed = u <= st.s;
        tmp.copy(passed ? C.muted : C.dim);
        if (passed) {
          const d = st.s - u;
          const glow = Math.exp(-(d * d) / 0.0006) + Math.exp(-d * 10) * 0.55;
          tmp.lerp(st.failing && Math.abs(u - failT) < 0.02 ? C.danger : C.accent, Math.min(1, glow));
        }
      } else {
        const k = owner[i];
        tmp.copy(k <= st.at ? C.text : C.dim);
        if (kd === 3) tmp.lerp(C.bg, 0.55);
        if (k === st.at && !st.done) tmp.copy(st.failing ? C.danger : C.accent);
        if (st.done && k === n - 1) tmp.copy(C.ok);
      }
      colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
    }
    geo.attributes.color.needsUpdate = true;
    lbls.forEach((el, k) => {
      el.classList.toggle("on", k <= st.at);
      el.classList.toggle("hot", k === st.at && !st.failing && !st.done);
      el.classList.toggle("bad", k === st.at && st.failing);
    });
    const key = `${st.at}|${st.failing}|${st.done}`;
    if (key !== lastKey) {
      lastKey = key;
      o.onState(st);
    }
  }

  const v = new THREE.Vector3();
  function resize() {
    const w = o.stage.clientWidth, h = o.stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const nar = w < 640;
    camera.position.set(0, nar ? 4.4 : 3.2, nar ? 15 : 8.4);
    camera.lookAt(0, nar ? 0.1 : 0, 0);
    camera.updateProjectionMatrix();
    mat.uniforms.uScale.value = h * 0.03 * Math.min(window.devicePixelRatio, 2);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(o.stage);
  resize();

  let mx = 0, my = 0;
  const onMove = (e: PointerEvent) => {
    const b = o.stage.getBoundingClientRect();
    mx = (e.clientX - b.left) / b.width - 0.5;
    my = (e.clientY - b.top) / b.height - 0.5;
  };
  const onLeave = () => { mx = 0; my = 0; };
  o.stage.addEventListener("pointermove", onMove);
  o.stage.addEventListener("pointerleave", onLeave);

  function placeLabels() {
    const w = o.stage.clientWidth, h = o.stage.clientHeight;
    world.updateMatrixWorld();
    nodes.forEach((nd, k) => {
      const below = nd.p[1] < 0.5;
      v.set(nd.p[0], nd.p[1] + (below ? -0.5 : 0.48), nd.p[2]).applyMatrix4(world.matrixWorld).project(camera);
      lbls[k].style.transform = `translate(${(((v.x + 1) / 2) * w).toFixed(1)}px, ${(((1 - v.y) / 2) * h).toFixed(1)}px) translate(-50%, ${below ? "0" : "-100%"})`;
    });
  }

  let running = false, raf = 0;
  const t0 = performance.now();
  function draw(now: number) {
    const st = o.reduceMotion ? finalState(n) : stateAt((now - t0) / 1000, tl);
    const k = o.reduceMotion ? 1 : 0.06;
    world.rotation.y += (-0.18 + mx * 0.5 - world.rotation.y) * k;
    world.rotation.x += (0.04 + my * 0.12 - world.rotation.x) * k;
    paint(st);
    renderer.render(scene, camera);
    placeLabels();
    if (running) raf = requestAnimationFrame(draw);
  }
  const io = new IntersectionObserver((es) => {
    if (es[0].isIntersecting && !o.reduceMotion) {
      if (!running) { running = true; raf = requestAnimationFrame(draw); }
    } else { running = false; cancelAnimationFrame(raf); }
  });
  io.observe(o.stage);
  const onTheme = () => { readTheme(); if (!running) draw(performance.now()); };
  window.addEventListener("themechange", onTheme);
  draw(performance.now());

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    window.removeEventListener("themechange", onTheme);
    o.stage.removeEventListener("pointermove", onMove);
    o.stage.removeEventListener("pointerleave", onLeave);
    lbls.forEach((l) => l.remove());
    geo.dispose();
    mat.dispose();
    renderer.dispose();
  };
}
