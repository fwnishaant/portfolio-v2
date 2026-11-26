"use client";

import { useRef } from "react";
import { site } from "@/content/site";

const tone = (t?: string) => (t === "bad" ? " bad" : t === "good" ? " good" : t === "muted" ? " r-m" : "");

/** A thermal receipt of ANTARA's recovery run. Tilts toward a fine pointer; static otherwise. */
export function Receipt() {
  const r = site.antara.receipt;
  const paper = useRef<HTMLDivElement>(null);
  const canTilt = () => window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div
      className="receipt-wrap rv"
      onPointerMove={(e) => {
        if (!paper.current || !canTilt()) return;
        const b = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
        paper.current.style.setProperty("--ty", `${(x * 10).toFixed(2)}deg`);
        paper.current.style.setProperty("--tx", `${(-y * 8).toFixed(2)}deg`);
      }}
      onPointerLeave={() => {
        paper.current?.style.setProperty("--tx", "0deg");
        paper.current?.style.setProperty("--ty", "0deg");
      }}
    >
      <div className="receipt" ref={paper} role="img" aria-label={r.ariaLabel}>
        <div className="r-c">
          <div className="r-t">{r.title}</div>
          <div className="r-m">{r.subtitle}</div>
        </div>
        <hr className="r-rule" />
        {r.rows.map((row) => (
          <div className={`r-row${tone(row.tone)}`} key={row.k}>
            <span>{row.k}</span>
            {row.v && (
              <>
                <span className="f" />
                <span className="v">{row.v}</span>
              </>
            )}
          </div>
        ))}
        <hr className="r-rule" />
        {r.totals.map((row) => (
          <div className="r-row" key={row.k}>
            <span>{row.k}</span>
            <span className="f" />
            <span className="v">{row.v}</span>
          </div>
        ))}
        <div className="r-c r-stamp-row">
          <span className="r-stamp">{r.stamp}</span>
        </div>
        <div className="barcode" aria-hidden="true" />
        <div className="r-c r-m">{r.footer}</div>
      </div>
      <p className="cap">{r.caption}</p>
    </div>
  );
}
