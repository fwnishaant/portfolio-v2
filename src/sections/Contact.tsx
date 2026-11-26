import { CopyEmail } from "@/components/CopyEmail";
import { site } from "@/content/site";

export function Contact() {
  const c = site.sections.contact;
  return (
    <section className="s contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <p className="eyebrow rv">
          <b>{c.index}</b> / {c.label}
        </p>
        <h2 className="rv" id="contact-title">
          {site.contact.heading}
        </h2>
        <p className="lead rv">{site.contact.body}</p>
        <div className="mail-row rv">
          <a className="email" href={`mailto:${site.person.email}`}>
            {site.person.email}
          </a>
          <CopyEmail />
        </div>
        <div className="actions rv">
          <a className="btn" href={`mailto:${site.person.email}`}>
            {site.ui.emailMe}
          </a>
          <a className="btn alt" href={site.person.resumeUrl}>
            {site.ui.downloadResume}
          </a>
          <a className="btn alt" href={site.person.linkedin} target="_blank" rel="noopener noreferrer">
            {site.ui.linkedin}
          </a>
          <a className="btn alt" href={site.person.github} target="_blank" rel="noopener noreferrer">
            {site.ui.github}
          </a>
        </div>
      </div>
    </section>
  );
}
