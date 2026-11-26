"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "@/components/Icons";
import { site } from "@/content/site";
import { progressFromScroll, scrollTopForIndex } from "@/lib/wheel";

const ITEMS = site.work;
const N = ITEMS.length;

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function progressOf(el: HTMLElement | null): number {
  if (!el) return 0;
  return progressFromScroll(el.getBoundingClientRect().top, el.offsetHeight, window.innerHeight, N);
}

function scrollToCard(el: HTMLElement | null, i: number) {
  if (!el) return;
  window.scrollTo({ top: scrollTopForIndex(i, el.offsetTop, el.offsetHeight, window.innerHeight, N), behavior: reduceMotion() ? "auto" : "smooth" });
}

export function Work() {
  const section = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fallback = useRef<HTMLCanvasElement>(null);
  const covers = useRef<HTMLCanvasElement[] | null>(null);
  const bar = useRef<HTMLElement>(null);
  const view = useRef<HTMLAnchorElement>(null);
  const [idx, setIdx] = useState(0);
  const [noGl, setNoGl] = useState(false);

  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;

    const onScroll = () => {
      const p = progressOf(section.current);
      setIdx(Math.min(N - 1, Math.max(0, Math.round(p))));
      if (bar.current) bar.current.style.transform = `translateX(${(p / Math.max(1, N - 1)) * 200}%)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const showFallback = () => {
      document.documentElement.classList.add("no-webgl");
      setNoGl(true);
    };

    (async () => {
      await document.fonts.ready;
      const { drawCovers, readFonts } = await import("@/scene/covers");
      if (cancelled) return;
      covers.current = drawCovers(readFonts(), site.covers);
      if (!hasWebGL() || !canvas.current || !slot.current || !sticky.current) return showFallback();
      try {
        const { mountWheel } = await import("@/scene/wheel");
        if (cancelled) return;
        dispose = await mountWheel({
          canvas: canvas.current,
          slot: slot.current,
          sticky: sticky.current,
          covers: covers.current,
          reduceMotion: reduceMotion(),
          getProgress: () => progressOf(section.current),
          onActivate: (i) => (i < 0 ? view.current?.click() : scrollToCard(section.current, i)),
        });
        if (cancelled) dispose();
      } catch {
        // WebGL failed to start (blocked, lost or unsupported): show the drawn covers instead.
        showFallback();
      }
    })();

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      dispose?.();
    };
  }, []);

  // No-WebGL fallback: paint the current cover onto a plain canvas.
  useEffect(() => {
    const out = fallback.current, src = covers.current?.[idx];
    if (!noGl || !out || !src) return;
    out.width = src.width;
    out.height = src.height;
    out.getContext("2d")?.drawImage(src, 0, 0);
  }, [noGl, idx]);

  const item = ITEMS[idx];
  const external = item.href.startsWith("http");
  const count = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="work" id="work" ref={section} style={{ height: `${N * 100}svh` }} aria-label={site.ui.workLabel}>
      <div className="work-sticky" ref={sticky}>
        <canvas className="wheel" ref={canvas} aria-hidden="true" />
        <div className="work-grid">
          <div className="slot" ref={slot}>
            {noGl && <canvas className="cover-fallback" ref={fallback} role="img" aria-label={item.coverAlt} />}
          </div>
          <div className="info">
            <p className="count mono" aria-live="polite">
              {site.ui.counterPrefix}
              {count(idx + 1)} / {count(N)}
            </p>
            <p className="title">
              <span className="sr">{item.title}</span>
              <span className="roll" key={item.id} data-title={item.title} aria-hidden="true">
                {[...item.title].map((ch, k) => (
                  <span key={k} style={{ animationDelay: `${k * 22}ms` }}>
                    {ch}
                  </span>
                ))}
              </span>
            </p>
            <div className="chips">
              {item.chips.map((c) => (
                <span className="chip" key={c}>
                  {c}
                </span>
              ))}
            </div>
            <p className="blurb">{item.blurb}</p>
            <div className="ctrl">
              <button className="box" type="button" aria-label={site.ui.prev} onClick={() => scrollToCard(section.current, idx - 1)} disabled={idx === 0}>
                <ChevronLeft />
              </button>
              <a className="btn alt small" ref={view} href={item.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {site.ui.viewProject}
              </a>
              <button className="box" type="button" aria-label={site.ui.next} onClick={() => scrollToCard(section.current, idx + 1)} disabled={idx === N - 1}>
                <ChevronRight />
              </button>
            </div>
          </div>
          <div className="intro">
            <h1>
              {site.person.name}, <span>{site.person.headline}</span>
            </h1>
            <p>{site.person.summary}</p>
            <p className="status">
              <i aria-hidden="true" />
              {site.person.availability}
            </p>
          </div>
        </div>
        <div className="scrollcue" aria-hidden="true">
          <span>{site.ui.scroll}</span>
          <span className="bar">
            <i ref={bar} />
          </span>
        </div>
      </div>
    </section>
  );
}
