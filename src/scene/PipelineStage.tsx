"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { finalState, type PipelineState } from "@/lib/pipeline";

const P = site.antara.pipeline;

function describe(st: PipelineState) {
  const node = P.nodes[st.at];
  return {
    step: String(st.at + 1).padStart(2, "0"),
    name: st.done ? P.done : st.failing ? P.failed : node.step,
    fn: st.done ? P.doneFn : st.failing ? P.failedFn : node.fn,
  };
}

export function PipelineStage() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<HTMLDivElement>(null);
  const [trace, setTrace] = useState(() => describe(finalState(P.nodes.length)));

  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const io = new IntersectionObserver(
      async (es) => {
        // Load three.js only when the stage is about to be seen.
        if (!es[0].isIntersecting || dispose || !stage.current || !canvas.current || !labels.current) return;
        io.disconnect();
        try {
          const { mountPipeline } = await import("./pipeline");
          if (cancelled) return;
          dispose = await mountPipeline({
            stage: stage.current,
            canvas: canvas.current,
            labels: labels.current,
            nodes: P.nodes,
            reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            onState: (st) => setTrace(describe(st)),
          });
          if (cancelled) dispose();
        } catch {
          stage.current?.classList.add("static");
        }
      },
      { rootMargin: "300px 0px" },
    );
    if (stage.current) io.observe(stage.current);
    return () => {
      cancelled = true;
      io.disconnect();
      dispose?.();
    };
  }, []);

  return (
    <div className="pipe rv" ref={stage}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="labels" ref={labels} aria-hidden="true" />
      <p className="pipe-hud" aria-hidden="true">
        <span>
          {P.hudRunKey}
          <b>{P.hudRun}</b>
        </span>
        <span>
          {P.hudModeKey}
          <b>{P.hudMode}</b>
        </span>
      </p>
      <p className="trace" aria-hidden="true">
        <span>
          <b>{trace.step}</b> {trace.name}
        </span>
        <span className="fn">{trace.fn}</span>
      </p>
      <p className="sr">{P.srDescription}</p>
    </div>
  );
}
