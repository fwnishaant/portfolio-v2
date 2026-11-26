/** The work wheel: curved WebGL cards that turn as the work section scrolls. Plain three.js, loaded on demand. */
import { cardAlpha, hitsCard, mod, wheelPose } from "@/lib/wheel";

export interface WheelOptions {
  canvas: HTMLCanvasElement;
  slot: HTMLElement;
  sticky: HTMLElement;
  covers: HTMLCanvasElement[];
  reduceMotion: boolean;
  /** Current progress in [0, count - 1], read every frame. */
  getProgress: () => number;
  onActivate: (cardIdx: number) => void;
}

const VERT = /* glsl */ `
  uniform vec2 uSize; uniform float uBend; uniform float uWave; uniform float uTime;
  varying vec2 vUv;
  void main(){
    vUv = uv;
    vec3 p = position * vec3(uSize, 1.0);
    float nx = position.x * 2.0; float ny = position.y * 2.0;
    p.z -= uBend * uSize.x * 0.09 * nx * nx;
    p.y += uBend * uSize.y * 0.03 * nx * nx * sign(ny);
    p.z += sin(nx * 3.2 + uTime * 2.4) * uWave * 26.0 + sin(ny * 2.5 + uTime * 1.7) * uWave * 12.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;

const FRAG = /* glsl */ `
  uniform sampler2D uTex; uniform vec2 uSize; uniform float uAlpha; uniform float uDim; uniform float uTime; uniform float uR;
  varying vec2 vUv;
  float sdBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main(){
    vec2 p = (vUv - .5) * uSize;
    float a = 1.0 - smoothstep(-1.0, 1.0, sdBox(p, uSize * .5, uR));
    vec3 col = texture2D(uTex, vUv).rgb;
    col += (hash(gl_FragCoord.xy + fract(uTime) * 61.0) - .5) * .07;
    vec2 v = vUv - .5; col *= 1.0 - dot(v, v) * .35;
    col = mix(col, col * .55, uDim);
    gl_FragColor = vec4(col, a * uAlpha);
  }`;

export async function mountWheel(o: WheelOptions): Promise<() => void> {
  const THREE = await import("three");
  const renderer = new THREE.WebGLRenderer({ canvas: o.canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 6000);
  const textures = o.covers.map((cv) => {
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  });
  const geo = new THREE.PlaneGeometry(1, 1, 48, 24);
  const count = o.covers.length;

  const cards = [-2, -1, 0, 1, 2].map(() => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTex: { value: textures[0] },
        uSize: { value: new THREE.Vector2(500, 290) },
        uBend: { value: 0.5 },
        uWave: { value: 0 },
        uTime: { value: 0 },
        uAlpha: { value: 1 },
        uDim: { value: 0 },
        uR: { value: 16 },
      },
    });
    const m = new THREE.Mesh(geo, mat);
    // The plane is sized in the shader, so its bounding sphere is wrong: never frustum-cull it.
    m.frustumCulled = false;
    scene.add(m);
    return { mesh: m, mat, idx: 0, pose: { x: 0, y: 0, rz: 0 } };
  });

  let w = 1, h = 1, cw = 500, ch = 290, narrow = false;
  let slot = { x: 0, y: 0 };
  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.set(0, 0, h / 2 / Math.tan(THREE.MathUtils.degToRad(15)));
    camera.updateProjectionMatrix();
    const r = o.slot.getBoundingClientRect();
    const top = o.sticky.getBoundingClientRect().top;
    cw = r.width;
    ch = r.height;
    narrow = w < 980;
    slot = { x: r.left + r.width / 2 - w / 2, y: h / 2 - (r.top - top + r.height / 2) };
    cards.forEach((c) => c.mat.uniforms.uSize.value.set(cw, ch));
  }
  window.addEventListener("resize", resize);
  resize();

  let mouseX = 0, mouseY = 0;
  const onMove = (e: PointerEvent) => {
    mouseX = e.clientX / w - 0.5;
    mouseY = e.clientY / h - 0.5;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  let prog = o.getProgress();
  const hit = (ex: number, ey: number) =>
    cards.find((c) => c.mesh.visible && c.mat.uniforms.uAlpha.value > 0.3 && hitsCard(ex - w / 2, h / 2 - ey, c.pose, cw, ch));
  const onClick = (e: MouseEvent) => {
    const c = hit(e.clientX, e.clientY);
    if (c) o.onActivate(c.idx === Math.round(prog) ? -1 : mod(c.idx, count));
  };
  const onHover = (e: PointerEvent) => {
    o.canvas.classList.toggle("hot", !!hit(e.clientX, e.clientY)); // CSS shows the tap cursor while over a card
  };
  o.canvas.addEventListener("click", onClick);
  o.canvas.addEventListener("pointermove", onHover);

  let raf = 0, running = false, last = performance.now(), vel = 0, time = 0;
  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    const before = prog;
    const target = o.getProgress();
    prog += (target - prog) * (o.reduceMotion ? 1 : 1 - Math.pow(0.0009, dt));
    vel += ((prog - before) / Math.max(dt, 0.001) - vel) * 0.2;
    const base = Math.round(prog);
    cards.forEach((c, k) => {
      const idx = base + k - 2;
      const pose = wheelPose(idx, prog, slot, { w, h }, narrow);
      c.idx = idx;
      c.pose = pose;
      c.mesh.position.set(pose.x, pose.y, 0);
      c.mesh.rotation.set(narrow ? 0 : mouseY * 0.08 * (idx === base ? 1 : 0.4), narrow ? 0 : mouseX * 0.12 * (idx === base ? 1 : 0.4), pose.rz);
      const u = c.mat.uniforms;
      u.uTex.value = textures[mod(idx, count)];
      u.uTime.value = time;
      u.uAlpha.value = cardAlpha(pose.a, narrow);
      u.uDim.value = Math.min(1, Math.abs(idx - prog)) * 0.45;
      u.uWave.value = o.reduceMotion ? 0 : Math.min(1, Math.abs(vel) * 0.9);
      u.uBend.value = 0.5 + (o.reduceMotion ? 0 : Math.min(0.6, Math.abs(vel) * 0.5));
      c.mesh.visible = u.uAlpha.value > 0.01;
    });
    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  }
  function start() {
    if (running) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }
  const io = new IntersectionObserver((es) => (es[0].isIntersecting ? start() : stop()));
  io.observe(o.sticky);
  const onLost = (e: Event) => {
    e.preventDefault();
    stop();
    document.documentElement.classList.add("no-webgl");
  };
  o.canvas.addEventListener("webglcontextlost", onLost);

  return () => {
    stop();
    io.disconnect();
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onMove);
    o.canvas.removeEventListener("click", onClick);
    o.canvas.removeEventListener("pointermove", onHover);
    o.canvas.removeEventListener("webglcontextlost", onLost);
    cards.forEach((c) => c.mat.dispose());
    textures.forEach((t) => t.dispose());
    geo.dispose();
    renderer.dispose();
  };
}
