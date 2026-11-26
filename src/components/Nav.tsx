"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { site } from "@/content/site";
import { applyTheme, currentTheme } from "@/lib/theme";
import { Moon, Sun } from "./Icons";

// The theme lives on <html> (set before paint by the boot script), so read it as an external store.
const subscribeTheme = (cb: () => void) => {
  window.addEventListener("themechange", cb);
  return () => window.removeEventListener("themechange", cb);
};
const noSubscribe = () => () => undefined;
const shortcutHint = () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K");

export function Nav() {
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, () => null);
  const hint = useSyncExternalStore(noSubscribe, shortcutHint, () => "Ctrl K");
  const [active, setActive] = useState<string>("work");

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
      rootMargin: "-45% 0px -50% 0px",
    });
    site.nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="wrap">
        <a className="logo" href="#work" aria-label={site.ui.homeLabel}>
          {[...site.covers.folio.mark].map((ch) => (
            <span key={ch}>{ch}</span>
          ))}
        </a>
        <div className="center">
          <nav aria-label={site.ui.navLabel}>
            <ul className="pill">
              {site.nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            className="box"
            type="button"
            aria-label={site.ui.cmdOpen}
            aria-haspopup="dialog"
            onClick={() => window.dispatchEvent(new Event("cmd:open"))}
          >
            <span className="kbd">{hint}</span>
          </button>
        </div>
        <div className="right">
          <div className="seg" role="group" aria-label={site.ui.themeGroup}>
            <button type="button" aria-label={site.ui.themeLight} aria-pressed={theme === "light"} onClick={() => applyTheme("light")}>
              <Sun />
            </button>
            <button type="button" aria-label={site.ui.themeDark} aria-pressed={theme === "dark"} onClick={() => applyTheme("dark")}>
              <Moon />
            </button>
          </div>
          <a className="btn hire" href="#contact">
            {site.ui.hire}
          </a>
        </div>
      </div>
    </header>
  );
}
