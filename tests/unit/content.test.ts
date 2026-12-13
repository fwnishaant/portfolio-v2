import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { serializeJsonLd } from "@/lib/jsonld";
import { resolveSiteUrl } from "@/lib/siteUrl";

const all = JSON.stringify(site);

describe("content", () => {
  it("never publishes a phone number", () => {
    expect(all).not.toMatch(/\+91|\b\d{10}\b|\d{5}[\s-]?\d{5}/);
  });
  it("links point at real profiles and repos", () => {
    expect(site.person.github).toBe("https://github.com/fwnishaant");
    expect(site.person.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\//);
    expect(site.antara.repoUrl).toBe("https://github.com/fwnishaant/Antara");
    expect(site.medflow.repoUrl).toBe("https://github.com/fwnishaant/Medflow");
  });
  it("every nav entry and work link targets a section that exists", () => {
    const ids = ["work", "services", "antara", "medflow", "about", "contact"];
    site.nav.forEach((n) => expect(ids).toContain(n.id));
    site.work.filter((w) => w.href.startsWith("#")).forEach((w) => expect(ids).toContain(w.href.slice(1)));
  });
  it("has one cover per work item and matching cover text", () => {
    expect(site.work.map((w) => w.id)).toEqual(["antara", "medflow", "folio"]);
    expect(site.covers.antara.labels).toHaveLength(site.antara.pipeline.nodes.length);
    expect(site.covers.medflow.boxes).toHaveLength(6);
  });
  it("lists the five ANTARA agents with tools", () => {
    expect(site.antara.agents).toHaveLength(5);
    site.antara.agents.forEach((a) => expect(a.tools.length).toBeGreaterThan(0));
  });
  it("skills fit the 8-column matrix", () => {
    site.skills.forEach((g) => expect(g.items.length).toBeLessThanOrEqual(8));
  });
  it("links only the real ANTARA deployment as a live demo", () => {
    expect(site.antara.liveUrl).toBe("https://antara-nu-coral.vercel.app");
    expect(all).not.toMatch(/demo\.vercel/);
  });
  it("ships the demo video and its poster from public/", () => {
    for (const p of [site.antara.video.src, site.antara.video.poster]) {
      expect(existsSync(join(process.cwd(), "public", p))).toBe(true);
    }
  });
  it("names only functions that exist in the ANTARA code", () => {
    expect(all).not.toMatch(/triggerRecoveryAction|calculateExpectedRevenue/);
  });
});

describe("jsonld", () => {
  it("escapes < so the script tag can't be closed early", () => {
    expect(serializeJsonLd({ a: "</script>" })).not.toContain("</script>");
  });
});

describe("resolveSiteUrl", () => {
  it("prefers an explicit URL, then Vercel's production URL, then localhost", () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://example.dev/" })).toBe("https://example.dev");
    expect(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "portfolio-v2.vercel.app" })).toBe("https://portfolio-v2.vercel.app");
    expect(resolveSiteUrl({})).toBe("http://localhost:3100");
  });
});
