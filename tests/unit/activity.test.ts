import { describe, expect, it } from "vitest";
import { describeActivity, relativeTime } from "@/lib/activity";

const labels = { pushed: "Pushed to", created: "Created", pr: "Pull request on" };
const now = new Date("2026-11-27T12:00:00Z");

describe("describeActivity", () => {
  it("uses the first push/create/PR event and skips others", () => {
    const events = [
      { type: "WatchEvent", created_at: "2026-11-27T11:00:00Z", repo: { name: "fwnishaant/Other" } },
      { type: "PushEvent", created_at: "2026-11-27T09:00:00Z", repo: { name: "fwnishaant/Antara" } },
    ];
    expect(describeActivity(events, labels, now)).toEqual({
      title: "Pushed to Antara",
      when: "3 hours ago",
      href: "https://github.com/fwnishaant/Antara",
    });
  });
  it("returns null for anything that isn't a usable event list", () => {
    expect(describeActivity(null, labels, now)).toBeNull();
    expect(describeActivity({ message: "API rate limit exceeded" }, labels, now)).toBeNull();
    expect(describeActivity([], labels, now)).toBeNull();
    expect(describeActivity([{ type: "PushEvent", created_at: "not a date", repo: { name: "a/b" } }], labels, now)).toBeNull();
    expect(describeActivity([{ type: "PushEvent", created_at: "2026-11-27T09:00:00Z" }], labels, now)).toBeNull();
  });
});

describe("relativeTime", () => {
  it("picks minutes, hours or days", () => {
    expect(relativeTime(new Date("2026-11-27T11:55:00Z"), now)).toBe("5 minutes ago");
    expect(relativeTime(new Date("2026-11-27T10:00:00Z"), now)).toBe("2 hours ago");
    expect(relativeTime(new Date("2026-10-30T12:00:00Z"), now)).toBe("28 days ago");
  });
  it("never says 'in the future' for clock skew", () => {
    const skewed = relativeTime(new Date("2026-11-27T12:03:00Z"), now);
    expect(skewed).toBe("this minute");
    expect(skewed).not.toMatch(/^in /);
  });
});
