import { ArrowUpRight } from "@/components/Icons";
import { site } from "@/content/site";
import { SectionHead } from "./SectionHead";

export function Medflow() {
  const m = site.medflow;
  return (
    <section className="s" id="medflow" aria-labelledby="medflow-title">
      <div className="wrap">
        <SectionHead copy={site.sections.medflow} id="medflow" />
        <div className="mf">
          <div className="rv">
            <p className="mf-summary">{m.summary}</p>
            <p className="mf-context">{m.context}</p>
            <div className="tags stack">
              {m.stack.map((s) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
            <div className="actions">
              <a className="btn alt" href={m.repoUrl} target="_blank" rel="noopener noreferrer">
                {site.ui.viewCode} <ArrowUpRight />
              </a>
            </div>
          </div>
          <dl className="spec rv">
            {m.spec.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                {row.tags ? (
                  <dd className="tags">
                    {row.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </dd>
                ) : (
                  <dd>{row.text}</dd>
                )}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
