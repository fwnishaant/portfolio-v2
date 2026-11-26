import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { DWELL, FAIL, HOLD, TRAVEL, buildTimeline, finalState, stateAt } from "@/lib/pipeline";

const nodes = site.antara.pipeline.nodes;
const tl = buildTimeline(nodes);

describe("pipeline timeline", () => {
  it("has exactly one failing node: the Razorpay checkout", () => {
    expect(nodes.filter((n) => n.fail)).toHaveLength(1);
    expect(nodes[tl.failIndex].label).toMatch(/razorpay/i);
  });
  it("loop length adds up", () => {
    const n = nodes.length;
    expect(tl.loop).toBeCloseTo((n - 1) * DWELL + FAIL + (n - 1) * TRAVEL + HOLD);
  });
  it("starts at the shopper", () => {
    const st = stateAt(0, tl);
    expect(st.at).toBe(0);
    expect(st.s).toBe(0);
    expect(st.failing).toBe(false);
  });
  it("flags the failure while dwelling at checkout", () => {
    const seg = tl.seg[tl.failIndex];
    const st = stateAt((seg.start + seg.end) / 2, tl);
    expect(st.at).toBe(tl.failIndex);
    expect(st.failing).toBe(true);
  });
  it("travels between nodes with s strictly between them", () => {
    const seg = tl.seg[0];
    const st = stateAt(seg.end + TRAVEL / 2, tl);
    expect(st.s).toBeGreaterThan(0);
    expect(st.s).toBeLessThan(1 / (nodes.length - 1));
  });
  it("ends done during the hold, then loops", () => {
    expect(stateAt(tl.loop - HOLD / 2, tl).done).toBe(true);
    expect(stateAt(tl.loop + 0.01, tl).at).toBe(0);
  });
  it("progress never goes backwards within one loop", () => {
    let last = -1;
    for (let t = 0; t < tl.loop; t += 0.05) {
      const s = stateAt(t, tl).s;
      expect(s).toBeGreaterThanOrEqual(last - 1e-9);
      last = s;
    }
  });
  it("final state is the finished run", () => {
    expect(finalState(nodes.length)).toEqual({ s: 1, at: nodes.length - 1, failing: false, done: true });
  });
});
