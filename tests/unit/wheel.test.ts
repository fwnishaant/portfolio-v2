import { describe, expect, it } from "vitest";
import { cardAlpha, hitsCard, mod, progressFromScroll, scrollTopForIndex, wheelPose } from "@/lib/wheel";

const view = { w: 1440, h: 900 };
const slot = { x: -400, y: 0 };

describe("mod", () => {
  it("wraps negatives into range", () => {
    expect(mod(-1, 3)).toBe(2);
    expect(mod(4, 3)).toBe(1);
    expect(mod(0, 3)).toBe(0);
  });
});

describe("wheelPose", () => {
  it("puts the active card exactly in the slot, unrotated", () => {
    const p = wheelPose(1, 1, slot, view, false);
    expect(p.x).toBeCloseTo(slot.x);
    expect(p.y).toBeCloseTo(slot.y);
    expect(p.rz).toBeCloseTo(0);
  });
  it("on desktop, the next card tilts up-left and the previous one down-left", () => {
    const next = wheelPose(2, 1, slot, view, false);
    const prev = wheelPose(0, 1, slot, view, false);
    expect(next.y).toBeGreaterThan(slot.y);
    expect(prev.y).toBeLessThan(slot.y);
    expect(next.x).toBeLessThan(slot.x);
    expect(prev.x).toBeLessThan(slot.x);
    expect(next.rz).toBeGreaterThan(0);
  });
  it("on narrow screens, neighbours sit to the right and left", () => {
    const next = wheelPose(1, 0, { x: 0, y: 200 }, { w: 390, h: 844 }, true);
    const prev = wheelPose(-1, 0, { x: 0, y: 200 }, { w: 390, h: 844 }, true);
    expect(next.x).toBeGreaterThan(0);
    expect(prev.x).toBeLessThan(0);
  });
});

describe("cardAlpha", () => {
  it("is fully visible near the slot and gone far away", () => {
    expect(cardAlpha(0, false)).toBe(1);
    expect(cardAlpha(0.6, false)).toBe(1);
    expect(cardAlpha(2, false)).toBe(0);
    expect(cardAlpha(-2, true)).toBe(0);
  });
});

describe("scroll mapping", () => {
  it("maps the section's scroll range onto [0, count - 1]", () => {
    expect(progressFromScroll(0, 2700, 900, 3)).toBe(0);
    expect(progressFromScroll(-900, 2700, 900, 3)).toBeCloseTo(1);
    expect(progressFromScroll(-1800, 2700, 900, 3)).toBeCloseTo(2);
    expect(progressFromScroll(-5000, 2700, 900, 3)).toBe(2);
    expect(progressFromScroll(300, 2700, 900, 3)).toBe(0);
  });
  it("is the inverse of scrollTopForIndex", () => {
    for (const i of [0, 1, 2]) {
      const top = scrollTopForIndex(i, 0, 2700, 900, 3);
      expect(progressFromScroll(-top, 2700, 900, 3)).toBeCloseTo(i);
    }
  });
  it("clamps out-of-range indices", () => {
    expect(scrollTopForIndex(-1, 100, 2700, 900, 3)).toBe(100);
    expect(scrollTopForIndex(9, 100, 2700, 900, 3)).toBe(1900);
  });
  it("handles degenerate sizes without NaN", () => {
    expect(progressFromScroll(-10, 800, 900, 3)).toBe(0);
    expect(progressFromScroll(-10, 2700, 900, 1)).toBe(0);
  });
});

describe("hitsCard", () => {
  it("detects points inside a rotated card", () => {
    const pose = { x: 100, y: 50, rz: Math.PI / 4 };
    expect(hitsCard(100, 50, pose, 200, 100)).toBe(true);
    expect(hitsCard(100 + 300, 50, pose, 200, 100)).toBe(false);
  });
});
