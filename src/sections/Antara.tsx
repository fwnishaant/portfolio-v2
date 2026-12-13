import { ArrowUpRight, Info } from "@/components/Icons";
import { Receipt } from "@/components/Receipt";
import { site } from "@/content/site";
import { PipelineStage } from "@/scene/PipelineStage";
import { SectionHead } from "./SectionHead";

export function Antara() {
  const a = site.antara;
  return (
    <section className="s" id="antara" aria-labelledby="antara-title">
      <div className="wrap">
        <SectionHead copy={site.sections.antara} id="antara" />
        <PipelineStage />
        <div className="ant">
          <div>
            <p className="ctx rv">
              <Info />
              {a.context}
            </p>
            <dl className="ps rv">
              <div>
                <dt>{site.ui.problem}</dt>
                <dd>{a.problem}</dd>
              </div>
              <div>
                <dt>{site.ui.solution}</dt>
                <dd className="strong">{a.solution}</dd>
              </div>
            </dl>
            <ol className="agents">
              {a.agents.map((ag, i) => (
                <li className="rv" key={ag.id} data-agent={ag.id}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{ag.name}</h3>
                  <p>{ag.purpose}</p>
                  <div className="calls">
                    {ag.tools.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
            <ul className="hl rv">
              {a.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="tags rv stack">
              {a.stack.map((s) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
            <div className="actions rv">
              <a className="btn" href={a.liveUrl} target="_blank" rel="noopener noreferrer">
                {site.ui.viewLive} <ArrowUpRight />
              </a>
              <a className="btn alt" href={a.repoUrl} target="_blank" rel="noopener noreferrer">
                {site.ui.viewCode} <ArrowUpRight />
              </a>
            </div>
          </div>
          <Receipt />
        </div>
        <figure className="demo rv">
          <p className="eyebrow">{a.video.label}</p>
          <video
            className="demo-video"
            src={a.video.src}
            poster={a.video.poster}
            controls
            preload="none"
            playsInline
            width={1600}
            height={900}
            aria-label={a.video.title}
          />
          <figcaption>{a.video.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
