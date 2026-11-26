"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor-reactive halftone background. Only for a fine pointer with motion allowed and WebGL available;
 * otherwise the plain CSS dot pattern stays, unchanged.
 */
export function Backdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm || !canvas.current) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    import("@/scene/backdrop")
      .then(({ mountBackdrop }) => {
        if (cancelled || !canvas.current) return;
        dispose = mountBackdrop(canvas.current);
      })
      .catch(() => {
        // No WebGL (or it failed to start): keep the CSS dots.
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return <canvas className="backdrop" ref={canvas} aria-hidden="true" />;
}
