import { site } from "@/content/site";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>
          © {new Date().getFullYear()} {site.person.name}
        </span>
        <span>{site.person.location}</span>
        <span>{site.ui.builtWith}</span>
      </div>
    </footer>
  );
}
