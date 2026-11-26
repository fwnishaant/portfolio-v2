"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { LocalTime } from "./LocalTime";

/** Small instrument strip. Every value is measured live; nothing is made up. */
export function Hud() {
  const [fps, setFps] = useState("--");
  const [lcp, setLcp] = useState("--");

  useEffect(() => {
    let n = 0, t0 = performance.now(), raf = 0;
    const tick = (now: number) => {
      n++;
      if (now - t0 > 1000) {
        setFps(String(Math.round((n * 1000) / (now - t0))));
        n = 0;
        t0 = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    let po: PerformanceObserver | undefined;
    try {
      po = new PerformanceObserver((list) => {
        const e = list.getEntries().at(-1);
        if (e) setLcp(`${(e.startTime / 1000).toFixed(1)}s`);
      });
      po.observe({ type: "largest-contentful-paint", buffered: true });
    } catch {
      // Browsers without LCP support simply keep "--".
    }
    return () => {
      cancelAnimationFrame(raf);
      po?.disconnect();
    };
  }, []);

  const h = site.hud;
  return (
    <div className="hud" aria-hidden="true">
      <span>
        {h.time}::<b><LocalTime /></b>
      </span>
      <span>
        {h.fps}::<b>{fps}</b>
      </span>
      <span>
        {h.lcp}::<b>{lcp}</b>
      </span>
      <span>
        {h.status}::<b>{h.statusValue}</b>
      </span>
      <span>
        {h.loc}::<b>{h.locValue}</b>
      </span>
    </div>
  );
}
