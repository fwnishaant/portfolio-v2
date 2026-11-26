"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { describeActivity, type Activity } from "@/lib/activity";

/** Latest public GitHub activity, straight from the GitHub API. Hidden if the request fails. */
export function GithubActivity() {
  const [act, setAct] = useState<Activity | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    const user = new URL(site.person.github).pathname.replace(/\//g, "");
    fetch(`https://api.github.com/users/${user}/events/public?per_page=20`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        setAct(describeActivity(data, { pushed: site.ui.activityPushed, created: site.ui.activityCreated, pr: site.ui.activityPr }, new Date()));
      })
      .catch(() => undefined);
    // Keep the corner clear while reading the middle of the page.
    const onScroll = () => {
      const y = window.scrollY, vh = window.innerHeight;
      setHidden(y > vh * 3.2 && y < document.body.scrollHeight - vh * 1.5);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ctrl.abort();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!act) return null;
  return (
    <a className={`activity on${hidden ? " hide" : ""}`} href={act.href} target="_blank" rel="noopener noreferrer" aria-label={`${site.ui.activityLabel}: ${act.title}, ${act.when}`} tabIndex={hidden ? -1 : undefined}>
      <i aria-hidden="true" />
      <b>{act.title}</b>
      <small>
        {site.ui.activitySource} · {act.when}
      </small>
    </a>
  );
}
