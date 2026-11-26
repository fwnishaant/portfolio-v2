"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/content/site";
import { applyTheme, currentTheme } from "@/lib/theme";

interface Action {
  t: string;
  k: string;
  run: () => void;
}

const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: reduce() ? "auto" : "smooth" });
const open = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");

export function CommandMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);

  const actions = useMemo<Action[]>(
    () => [
      ...site.nav.map((n) => ({ t: n.label, k: "section", run: go(n.id) })),
      { t: site.sections.services.label, k: "section", run: go("services") },
      { t: site.sections.medflow.title, k: "project", run: go("medflow") },
      {
        t: site.ui.cmdCopyEmail,
        k: "email",
        run: () => {
          navigator.clipboard?.writeText(site.person.email).catch(() => undefined);
        },
      },
      { t: site.ui.downloadResume, k: "pdf", run: () => (window.location.href = site.person.resumeUrl) },
      { t: site.ui.cmdOpenGithub, k: "link", run: open(site.person.github) },
      { t: site.ui.cmdOpenLinkedin, k: "link", run: open(site.person.linkedin) },
      { t: site.ui.cmdToggleTheme, k: "theme", run: () => applyTheme(currentTheme() === "dark" ? "light" : "dark") },
    ],
    [],
  );
  const shown = actions.filter((a) => a.t.toLowerCase().includes(q.toLowerCase().trim()));

  const show = useCallback(() => {
    setQ("");
    setSel(0);
    dialog.current?.showModal();
    input.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("cmd:open", show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("cmd:open", show);
    };
  }, [show]);

  function run(i: number) {
    const a = shown[i];
    if (!a) return;
    dialog.current?.close();
    a.run();
  }

  return (
    <dialog
      ref={dialog}
      className="cmd"
      aria-label={site.ui.cmdOpen}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close();
      }}
    >
      <input
        ref={input}
        type="text"
        value={q}
        placeholder={site.ui.cmdPlaceholder}
        aria-label={site.ui.cmdSearch}
        autoComplete="off"
        role="combobox"
        aria-expanded="true"
        aria-controls="cmd-list"
        aria-activedescendant={shown.length ? `cmd-${sel}` : undefined}
        onChange={(e) => {
          setQ(e.target.value);
          setSel(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setSel((s) => Math.min(s + 1, shown.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSel((s) => Math.max(s - 1, 0));
          } else if (e.key === "Enter") {
            e.preventDefault();
            run(sel);
          }
        }}
      />
      <ul id="cmd-list" role="listbox" aria-label={site.ui.cmdSearch}>
        {shown.map((a, i) => (
          <li key={a.t} id={`cmd-${i}`} role="option" aria-selected={i === sel} onClick={() => run(i)} onMouseMove={() => setSel(i)}>
            <span>{a.t}</span>
            <span className="k">{a.k}</span>
          </li>
        ))}
      </ul>
      <div className="foot" aria-hidden="true">
        <span>
          <span className="cap-k">↑</span> <span className="cap-k">↓</span> {site.ui.cmdMove}
        </span>
        <span>
          <span className="cap-k">↵</span> {site.ui.cmdRun}
        </span>
        <span>
          <span className="cap-k">esc</span> {site.ui.cmdClose}
        </span>
      </div>
    </dialog>
  );
}
