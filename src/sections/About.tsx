import { Github, Linkedin, Mail } from "@/components/Icons";
import { LocalTime } from "@/components/LocalTime";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { site } from "@/content/site";
import { SectionHead } from "./SectionHead";

export function About() {
  const { postcard: pc, telemetry: tm, index } = site.about;
  return (
    <section className="s" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHead copy={site.sections.about} id="about" />
        <div className="desk">
          <article className="obj postcard rv" aria-labelledby="pc-title">
            <span className="clip" aria-hidden="true" />
            <div className="stamp" aria-hidden="true">
              <div className="stamp-in">
                <span className="mono-art">{site.covers.folio.mark}</span>
                <span className="stamp-cap">
                  <span>{pc.stampName}</span>
                  <span>{pc.stampValue}</span>
                </span>
              </div>
            </div>
            <div className="pc-body">
              <svg className="postmark" viewBox="0 0 110 110" aria-hidden="true">
                <circle cx="55" cy="55" r="44" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="55" cy="55" r="34" fill="none" stroke="currentColor" strokeWidth="1" />
                <path id="pm-path" d="M55 17a38 38 0 1 1 0 76a38 38 0 1 1 0-76" fill="none" />
                <text fontSize="9" fill="currentColor" letterSpacing="2" className="pm-text">
                  <textPath href="#pm-path">{pc.postmark}</textPath>
                </text>
                <text x="55" y="59" textAnchor="middle" fontSize="11" fill="currentColor" className="pm-text">
                  {pc.postmarkYear}
                </text>
              </svg>
              <p className="eyebrow">{pc.eyebrow}</p>
              <h3 id="pc-title">{pc.title}</h3>
              <p>{pc.body}</p>
              <div className="pc-foot">
                <div className="socials">
                  <a href={site.person.github} target="_blank" rel="noopener noreferrer" aria-label={site.ui.github}>
                    <Github />
                  </a>
                  <a href={site.person.linkedin} target="_blank" rel="noopener noreferrer" aria-label={site.ui.linkedin}>
                    <Linkedin />
                  </a>
                  <a href={`mailto:${site.person.email}`} aria-label={site.ui.emailMe}>
                    <Mail />
                  </a>
                </div>
                <span className="route">{pc.route}</span>
                <a className="btn small" href={site.person.resumeUrl}>
                  {site.ui.resume}
                </a>
              </div>
            </div>
          </article>

          <article className="obj tele rv" aria-labelledby="tele-title">
            <p className="t">
              <span id="tele-title">{tm.title}</span>
              <i aria-hidden="true" />
            </p>
            <dl>
              {tm.rows.map((r) => (
                <div key={r.k}>
                  <dt>{r.k}</dt>
                  <dd>{r.live ? <LocalTime suffix={` ${r.v}`} /> : r.v}</dd>
                </div>
              ))}
            </dl>
            <SkillsMatrix />
          </article>

          <article className="obj index rv" aria-label={index.map((g) => g.heading).join(" & ")}>
            {index.map((g) => (
              <div key={g.heading}>
                <h3>{g.heading}</h3>
                <ul>
                  {g.rows.map((r) => (
                    <li key={r.k}>
                      <span>{r.k}</span>
                      <span>{r.v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </article>
        </div>

        <div className="toolkit">
          {site.skills.map((g) => (
            <div className="rv" key={g.group}>
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
