import { site } from "@/content/site";
import { SectionHead } from "./SectionHead";

export function Services() {
  return (
    <section className="s" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <SectionHead copy={site.sections.services} id="services" />
        <ul className="svc">
          {site.services.map((s, i) => (
            <li className="rv" key={s.title}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
