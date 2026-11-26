/** Turns the public GitHub events feed into one short line. Pure, so it can be unit tested. */

export interface GithubEvent {
  type: string;
  created_at: string;
  repo: { name: string };
}

export interface ActivityLabels {
  pushed: string;
  created: string;
  pr: string;
}

export interface Activity {
  title: string;
  when: string;
  href: string;
}

const VERBS: Record<string, keyof ActivityLabels> = {
  PushEvent: "pushed",
  CreateEvent: "created",
  PullRequestEvent: "pr",
};

export function relativeTime(then: Date, now: Date): string {
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const mins = Math.max(0, Math.round((now.getTime() - then.getTime()) / 60000));
  if (mins < 60) return rtf.format(-mins, "minute");
  if (mins < 1440) return rtf.format(-Math.round(mins / 60), "hour");
  return rtf.format(-Math.round(mins / 1440), "day");
}

export function describeActivity(events: unknown, labels: ActivityLabels, now: Date): Activity | null {
  if (!Array.isArray(events)) return null;
  const e = (events as GithubEvent[]).find(
    (x) => x && typeof x.type === "string" && x.type in VERBS && typeof x.repo?.name === "string" && !Number.isNaN(Date.parse(x.created_at)),
  );
  if (!e) return null;
  const repo = e.repo.name.split("/")[1] ?? e.repo.name;
  return {
    title: `${labels[VERBS[e.type]]} ${repo}`,
    when: relativeTime(new Date(e.created_at), now),
    href: `https://github.com/${e.repo.name}`,
  };
}
