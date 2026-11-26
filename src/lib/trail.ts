/** The cursor trail that drives the background distortion. Pure, so it can be unit tested. */

export interface TrailPoint {
  x: number;
  y: number;
  /** Strength, 1 when fresh, fading to 0. */
  s: number;
}

export const TRAIL_MAX = 16;
/** Moves shorter than this (CSS px) refresh the newest point instead of adding one. */
export const MIN_STEP = 6;
/** Fade rate per second: strength × e^(−FADE·dt). Keeps the trail short: puffs are mostly gone within a second. */
export const FADE = 2.8;
const EPS = 0.002;

export function addPoint(trail: TrailPoint[], x: number, y: number): TrailPoint[] {
  const last = trail.at(-1);
  if (last && Math.hypot(x - last.x, y - last.y) < MIN_STEP) {
    return [...trail.slice(0, -1), { x, y, s: 1 }];
  }
  const next = [...trail, { x, y, s: 1 }];
  return next.length > TRAIL_MAX ? next.slice(next.length - TRAIL_MAX) : next;
}

export function decay(trail: TrailPoint[], dt: number): TrailPoint[] {
  const k = Math.exp(-FADE * Math.max(0, dt));
  return trail.map((p) => ({ ...p, s: p.s * k })).filter((p) => p.s > EPS);
}

/** Packs the trail into a vec3[TRAIL_MAX] uniform (unused slots have strength 0). */
export function packTrail(trail: TrailPoint[], out: Float32Array): Float32Array {
  out.fill(0);
  trail.slice(-TRAIL_MAX).forEach((p, i) => {
    out[i * 3] = p.x;
    out[i * 3 + 1] = p.y;
    out[i * 3 + 2] = p.s;
  });
  return out;
}
