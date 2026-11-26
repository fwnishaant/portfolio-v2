"use client";

import { useState } from "react";
import { site } from "@/content/site";

const COLS = 8;

/** One lit cell per skill. The full list is also rendered as text in the toolkit below. */
export function SkillsMatrix() {
  const t = site.about.telemetry;
  const [tip, setTip] = useState(t.hint);
  return (
    <>
      <div className="matrix" role="img" aria-label={t.matrixLabel} onPointerLeave={() => setTip(t.hint)}>
        {site.skills.map((g, r) => (
          <div className="mrow" key={g.group}>
            <span className="rl">{g.group}</span>
            {Array.from({ length: COLS }, (_, i) => {
              const s = g.items[i];
              if (!s) return <span className="c" key={i} />;
              return <span key={i} className={`c on l${1 + ((i * 7 + r * 3) % 3)}`} title={s} onPointerEnter={() => setTip(`${g.group}::${s}`)} />;
            })}
          </div>
        ))}
      </div>
      <p className="mtip" aria-hidden="true">
        {tip}
      </p>
    </>
  );
}
