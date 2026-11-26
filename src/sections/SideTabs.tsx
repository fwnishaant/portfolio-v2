import { site } from "@/content/site";

export function SideTabs() {
  return (
    <nav className="tabs" aria-label={site.ui.filesLabel}>
      <a href={site.person.resumeUrl}>{site.ui.tabResume}</a>
      <a href={site.person.github} target="_blank" rel="noopener noreferrer">
        {site.ui.tabGithub}
      </a>
    </nav>
  );
}
