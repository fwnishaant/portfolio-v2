/** Project covers, drawn in code on a 2D canvas (no stock art). Used as WebGL textures and as the no-WebGL fallback. */
import type { CoverCopy } from "@/content/types";

export const COVER_W = 1200;
export const COVER_H = 700;

type Ctx = CanvasRenderingContext2D;
export interface CoverFonts {
  sans: string;
  mono: string;
}

function canvas(): [HTMLCanvasElement, Ctx] {
  const c = document.createElement("canvas");
  c.width = COVER_W;
  c.height = COVER_H;
  const g = c.getContext("2d");
  if (!g) throw new Error("2D canvas unavailable");
  return [c, g];
}

/** Deterministic noise so covers look the same on every load. */
function grainFill(g: Ctx, color: string, amt: number) {
  g.fillStyle = color;
  g.fillRect(0, 0, COVER_W, COVER_H);
  const im = g.getImageData(0, 0, COVER_W, COVER_H);
  const d = im.data;
  let seed = 7;
  for (let i = 0; i < d.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const n = ((seed / 2147483647) - 0.5) * amt;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  g.putImageData(im, 0, 0);
}

function halftoneSphere(g: Ctx, cx: number, cy: number, r: number, ink: string, step = 7) {
  g.fillStyle = ink;
  for (let y = -r; y <= r; y += step)
    for (let x = -r; x <= r; x += step) {
      const d = Math.hypot(x, y);
      if (d > r) continue;
      const nz = Math.sqrt(1 - (d / r) ** 2);
      const lum = Math.max(0, ((x / r) * 0.5 + (y / r) * 0.6) * 0.7 + nz * 0.55);
      g.beginPath();
      g.arc(cx + x, cy + y, Math.min(step * 0.5 * (0.25 + lum * 0.85), step * 0.55), 0, Math.PI * 2);
      g.fill();
    }
}

function dotPath(g: Ctx, pts: [number, number][], color: string, gap: number, size: number) {
  g.fillStyle = color;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const L = Math.hypot(x2 - x1, y2 - y1);
    for (let t = 0; t < L; t += gap) {
      g.beginPath();
      g.arc(x1 + ((x2 - x1) * t) / L, y1 + ((y2 - y1) * t) / L, size, 0, Math.PI * 2);
      g.fill();
    }
  }
}

function antara(f: CoverFonts, t: CoverCopy["antara"]) {
  const [c, g] = canvas();
  grainFill(g, "#2a2622", 16);
  for (let y = 430; y < COVER_H; y += 10)
    for (let x = 0; x < COVER_W; x += 10) {
      const s = Math.max(0, 1 - Math.hypot((x - 600) / 620, (y - 560) / 200));
      if (s < 0.05) continue;
      g.fillStyle = "rgba(247,240,225,.22)";
      g.beginPath();
      g.arc(x + ((y / 10) % 2) * 5, y, 1 + s * 2.6, 0, Math.PI * 2);
      g.fill();
    }
  const N: [number, number][] = [[140, 420], [300, 260], [470, 400], [640, 250], [800, 420], [960, 270], [1080, 410]];
  dotPath(g, N, "rgba(247,240,225,.45)", 10, 2);
  dotPath(g, N.slice(0, 5), "#f4bf3c", 10, 2.6);
  N.forEach(([x, y], i) => halftoneSphere(g, x, y, i === 4 ? 58 : 46, i === 4 ? "#f8955b" : i < 4 ? "#f7f0e1" : "rgba(247,240,225,.35)"));
  g.font = `400 20px ${f.mono}`;
  g.fillStyle = "rgba(247,240,225,.7)";
  g.textAlign = "center";
  t.labels.forEach((l, i) => g.fillText(l, N[i][0], N[i][1] + (N[i][1] > 350 ? 90 : -70)));
  g.textAlign = "left";
  g.font = `500 22px ${f.mono}`;
  g.fillStyle = "#f4bf3c";
  g.fillText(t.run, 48, 70);
  g.fillStyle = "rgba(247,240,225,.55)";
  g.font = `400 18px ${f.mono}`;
  g.fillText(t.sub, 48, 100);
  return c;
}

function medflow(f: CoverFonts, t: CoverCopy["medflow"]) {
  const [c, g] = canvas();
  grainFill(g, "#e7e1d3", 14);
  const wx = 90, wy = 80, ww = 1020, wh = 560;
  g.fillStyle = "rgba(0,0,0,.18)";
  g.fillRect(wx + 10, wy + 18, ww, wh);
  g.fillStyle = "#fbf9f4";
  g.fillRect(wx, wy, ww, wh);
  g.fillStyle = "#efebe2";
  g.fillRect(wx, wy, 230, wh);
  g.fillStyle = "#1e1e1e";
  g.font = `600 24px ${f.sans}`;
  g.fillText(t.brand, wx + 28, wy + 50);
  g.font = `400 17px ${f.sans}`;
  t.modules.forEach((m, i) => {
    if (i === 0) {
      g.fillStyle = "#e2ddd1";
      g.fillRect(wx + 14, wy + 82 + i * 46 - 26, 200, 38);
    }
    g.fillStyle = i === 0 ? "#1e1e1e" : "#5a564e";
    g.fillText(m, wx + 30, wy + 82 + i * 46);
  });
  const at: [number, number][] = [[320, 150], [540, 150], [760, 150], [760, 330], [540, 330], [320, 330]];
  const boxes: [string, number, number][] = t.boxes.slice(0, at.length).map((label, i) => [label, at[i][0], at[i][1]]);
  g.strokeStyle = "#1e1e1e";
  g.lineWidth = 2;
  g.setLineDash([6, 6]);
  for (let i = 0; i < boxes.length - 1; i++) {
    const a = boxes[i], b = boxes[i + 1];
    g.beginPath();
    g.moveTo(a[1] + 90, a[2] + 30);
    g.lineTo(b[1] + 90, b[2] + 30);
    g.stroke();
  }
  g.setLineDash([]);
  boxes.forEach(([label, x, y], i) => {
    g.fillStyle = i === 3 ? "#b4aad5" : i === 4 ? "#b5b575" : "#ffffff";
    g.fillRect(x, y, 180, 60);
    g.strokeRect(x, y, 180, 60);
    g.fillStyle = "#1e1e1e";
    g.font = `500 18px ${f.sans}`;
    g.textAlign = "center";
    g.fillText(label, x + 90, y + 37);
    g.textAlign = "left";
  });
  g.font = `400 18px ${f.mono}`;
  g.fillText(t.line1, 320, 500);
  g.fillStyle = "#5a564e";
  g.fillText(t.line2, 320, 540);
  return c;
}

function folio(f: CoverFonts, t: CoverCopy["folio"]) {
  const [c, g] = canvas();
  grainFill(g, "#171717", 18);
  g.strokeStyle = "rgba(247,247,247,.08)";
  g.lineWidth = 1;
  for (let x = 0; x < COVER_W; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, COVER_H); g.stroke(); }
  for (let y = 0; y < COVER_H; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(COVER_W, y); g.stroke(); }
  const [m, mg] = canvas();
  mg.fillStyle = "#fff";
  mg.font = `600 440px ${f.sans}`;
  mg.textAlign = "center";
  mg.textBaseline = "middle";
  mg.fillText(t.mark, COVER_W / 2, COVER_H / 2 + 20);
  const md = mg.getImageData(0, 0, COVER_W, COVER_H).data;
  m.width = 0;
  for (let y = 0; y < COVER_H; y += 11)
    for (let x = 0; x < COVER_W; x += 11) {
      if (md[(y * COVER_W + x) * 4] < 40) continue;
      const grad = 0.45 + 0.55 * (1 - Math.abs(x - COVER_W / 2) / (COVER_W / 2));
      g.fillStyle = x > 600 ? "#f4bf3c" : "#f7f7f7";
      g.beginPath();
      g.arc(x, y, 4.4 * grad, 0, Math.PI * 2);
      g.fill();
    }
  g.fillStyle = "rgba(247,247,247,.6)";
  g.font = `400 18px ${f.mono}`;
  g.fillText(t.top, 48, 64);
  g.fillText(t.num, COVER_W - 110, 64);
  return c;
}

export function drawCovers(fonts: CoverFonts, copy: CoverCopy): HTMLCanvasElement[] {
  return [antara(fonts, copy.antara), medflow(fonts, copy.medflow), folio(fonts, copy.folio)];
}

/** Reads the self-hosted font families that next/font put on the root element. */
export function readFonts(): CoverFonts {
  const cs = getComputedStyle(document.documentElement);
  return {
    sans: cs.getPropertyValue("--font-geist").trim() || "sans-serif",
    mono: cs.getPropertyValue("--font-geist-mono").trim() || "monospace",
  };
}
