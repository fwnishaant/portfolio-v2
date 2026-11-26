import { describe, expect, it } from "vitest";
import { FADE, MIN_STEP, TRAIL_MAX, addPoint, decay, packTrail, type TrailPoint } from "@/lib/trail";

describe("cursor trail", () => {
  it("adds fresh points at full strength", () => {
    const t = addPoint([], 10, 20);
    expect(t).toEqual([{ x: 10, y: 20, s: 1 }]);
  });

  it("tiny moves refresh the newest point instead of growing the trail", () => {
    let t = addPoint([], 100, 100);
    t = decay(t, 0.2);
    t = addPoint(t, 100 + MIN_STEP / 2, 100);
    expect(t).toHaveLength(1);
    expect(t[0].s).toBe(1);
  });

  it("keeps at most TRAIL_MAX points, dropping the oldest", () => {
    let t: TrailPoint[] = [];
    for (let i = 0; i < TRAIL_MAX + 5; i++) t = addPoint(t, i * 50, 0);
    expect(t).toHaveLength(TRAIL_MAX);
    expect(t[0].x).toBe(5 * 50);
  });

  it("fades exponentially and empties itself when settled", () => {
    const t = decay([{ x: 0, y: 0, s: 1 }], 0.5);
    expect(t[0].s).toBeCloseTo(Math.exp(-FADE * 0.5));
    expect(decay([{ x: 0, y: 0, s: 1 }], 5)).toEqual([]);
  });

  it("ignores negative time steps", () => {
    expect(decay([{ x: 0, y: 0, s: 0.5 }], -1)[0].s).toBe(0.5);
  });

  it("packs into a fixed-size uniform with zeroed spare slots", () => {
    const out = packTrail([{ x: 1, y: 2, s: 0.5 }], new Float32Array(TRAIL_MAX * 3).fill(9));
    expect(Array.from(out.slice(0, 3))).toEqual([1, 2, 0.5]);
    expect(out.slice(3).every((v) => v === 0)).toBe(true);
  });
});
