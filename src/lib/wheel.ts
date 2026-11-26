/** Pure geometry for the work wheel. Everything is in pixels, origin at the viewport centre, y up. */

export const mod = (a: number, n: number) => ((a % n) + n) % n;

export interface WheelPose {
  x: number;
  y: number;
  /** In-plane rotation of the card. */
  rz: number;
  /** Angle from the "current" position; 0 means the card is the active one. */
  a: number;
}

/**
 * Desktop: a vertical wheel whose centre sits off-screen to the left, so the active card is flat and
 * its neighbours tilt away to the top-left and bottom-left. Narrow screens: a horizontal arc.
 */
export function wheelPose(cardIdx: number, progress: number, slot: { x: number; y: number }, view: { w: number; h: number }, narrow: boolean): WheelPose {
  const step = narrow ? 0.62 : 0.6;
  const R = narrow ? Math.max(view.w * 1.25, 600) : Math.max(view.h * 0.95, 760);
  const a = (cardIdx - progress) * step;
  if (!narrow) return { x: slot.x - R + R * Math.cos(a), y: slot.y + R * Math.sin(a), rz: a, a };
  return { x: slot.x + R * Math.sin(a), y: slot.y - R + R * Math.cos(a), rz: -a, a };
}

const smoothstep = (x: number, e0: number, e1: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/** Cards fade out as they rotate away from the active slot. */
export function cardAlpha(a: number, narrow: boolean): number {
  return 1 - smoothstep(Math.abs(a), narrow ? 1.0 : 1.05, narrow ? 1.5 : 1.6);
}

/** Scroll position inside the tall work section → wheel progress in [0, count - 1]. */
export function progressFromScroll(sectionTopInViewport: number, sectionHeight: number, viewportHeight: number, count: number): number {
  const span = sectionHeight - viewportHeight;
  if (span <= 0 || count < 2) return 0;
  return Math.min(1, Math.max(0, -sectionTopInViewport / span)) * (count - 1);
}

/** Inverse of progressFromScroll: the document scrollTop that shows card `idx`. */
export function scrollTopForIndex(idx: number, sectionOffsetTop: number, sectionHeight: number, viewportHeight: number, count: number): number {
  const span = Math.max(0, sectionHeight - viewportHeight);
  const clamped = Math.min(count - 1, Math.max(0, idx));
  return sectionOffsetTop + (count < 2 ? 0 : (clamped / (count - 1)) * span);
}

/** Point-in-rotated-rectangle test used for clicking cards. */
export function hitsCard(px: number, py: number, pose: { x: number; y: number; rz: number }, w: number, h: number): boolean {
  const dx = px - pose.x;
  const dy = py - pose.y;
  const c = Math.cos(-pose.rz);
  const s = Math.sin(-pose.rz);
  const lx = dx * c - dy * s;
  const ly = dx * s + dy * c;
  return Math.abs(lx) <= w / 2 && Math.abs(ly) <= h / 2;
}
