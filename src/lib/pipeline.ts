/** Timeline of the ANTARA pipeline animation: travel between nodes, dwell at each, longer at the failed checkout. */

export const TRAVEL = 0.85;
export const DWELL = 0.45;
export const FAIL = 1.5;
export const HOLD = 2.2;

export interface PipelineState {
  /** Signal position along the path, 0..1. */
  s: number;
  /** Index of the node the signal is at (or has just left). */
  at: number;
  failing: boolean;
  done: boolean;
}

interface Segment {
  k: number;
  start: number;
  end: number;
}

export function buildTimeline(nodes: { fail?: boolean }[]) {
  const seg: Segment[] = [];
  let t = 0;
  nodes.forEach((n, k) => {
    const dwell = n.fail ? FAIL : DWELL;
    seg.push({ k, start: t, end: t + dwell });
    t += dwell;
    if (k < nodes.length - 1) t += TRAVEL;
  });
  return { seg, loop: t + HOLD, count: nodes.length, failIndex: nodes.findIndex((n) => n.fail) };
}

const ease = (f: number) => (f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2);

export function stateAt(time: number, tl: ReturnType<typeof buildTimeline>): PipelineState {
  const last = tl.count - 1;
  const t = ((time % tl.loop) + tl.loop) % tl.loop;
  for (let i = 0; i < tl.seg.length; i++) {
    const s = tl.seg[i];
    if (t < s.end) return { s: s.k / last, at: s.k, failing: s.k === tl.failIndex && t >= s.start, done: false };
    const next = tl.seg[i + 1];
    if (next && t < next.start) {
      const f = (t - s.end) / TRAVEL;
      return { s: (s.k + ease(f)) / last, at: s.k, failing: false, done: false };
    }
  }
  return { s: 1, at: last, failing: false, done: true };
}

/** The finished state, used for reduced motion and first paint. */
export const finalState = (count: number): PipelineState => ({ s: 1, at: count - 1, failing: false, done: true });
