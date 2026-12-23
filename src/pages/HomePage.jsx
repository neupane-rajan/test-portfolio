import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects, siteData } from '../data/portfolio';
import { ArrowRightIcon, CheckIcon, CopyIcon } from '../components/Icons';
import { ProjectMedia } from '../components/ProjectMedia';
import { SkillsSection } from '../components/SkillsSection';

export function HomePage() {
  const [copied, setCopied] = useState(false);
  const [copyMessage, setCopyMessage] = useState('');

  useEffect(() => {
    document.title = `${siteData.name} — Student Developer`;
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteData.contact.email);
      setCopied(true);
      setCopyMessage('Email copied to clipboard.');
      window.setTimeout(() => {
        setCopied(false);
        setCopyMessage('');
      }, 2200);
    } catch {
      setCopyMessage(`Email: ${siteData.contact.email}`);
    }
  };

  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="container grid-12">
          <div className="hero__headline-col">
            <h1 id="hero-heading" className="display-title">
              {siteData.hero.headline}
            </h1>
            <p className="hero__supporting">{siteData.hero.supporting}</p>
            <div className="hero__actions">
              <a href="#work" className="btn btn-primary">
                {siteData.hero.primaryCta}
              </a>
              <a href="#contact" className="text-link">
                {siteData.hero.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="section section--work"
        aria-labelledby="work-heading"
      >
        <div className="container">
          <div className="section__header">
            <h2 id="work-heading" className="section-title">
              Selected work
            </h2>
            <p className="section__note">
              Showcase case studies built around web fundamentals, Linux tooling,
              Python automation, and Rust learning projects.
            </p>
          </div>

          <div className="work-list">
            {projects.map((project) => (
              <article key={project.slug} className="grid-12 work-row">
                <div className="work-row__media">
                  <ProjectMedia project={project} linked />
                </div>

                <div className="work-row__content">
                  <span className="work-row__index">
                    {project.index} · {project.timeframe}
                  </span>
                  <h3 className="heading-3">
                    <Link
                      to={`/work/${project.slug}`}
                      className="work-row__title-link"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="work-row__summary">{project.summary}</p>

                  <dl className="work-meta">
                    <div className="work-meta__row">
                      <dt className="work-meta__label">Problem</dt>
                      <dd className="work-meta__value">{project.problem}</dd>
                    </div>
                    <div className="work-meta__row">
                      <dt className="work-meta__label">Role</dt>
                      <dd className="work-meta__value">{project.role}</dd>
                    </div>
                    <div className="work-meta__row">
                      <dt className="work-meta__label">Result</dt>
                      <dd className="work-meta__value">{project.result}</dd>
                    </div>
                  </dl>

                  <div className="work-links">
                    <Link to={`/work/${project.slug}`} className="text-link">
                      Read case study
                      <ArrowRightIcon />
                    </Link>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        className="text-link text-link--subtle small-text"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live demo
                      </a>
                    ) : null}

                    {project.codeUrl ? (
                      <a
                        href={project.codeUrl}
                        className="text-link text-link--subtle small-text"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Source code
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SkillsSection />

      <section id="about" className="section" aria-labelledby="about-heading">
        <div className="container">
          <div className="section__header">
            <h2 id="about-heading" className="section-title">
              {siteData.about.heading}
            </h2>
          </div>

          <div className="grid-12">
            <div className="about__story-col">
              {siteData.about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="body-text">
                  {paragraph}
                </p>
              ))}

              <p className="about__philosophy">{siteData.about.philosophy}</p>
            </div>

            <div className="about__media-col">
              {siteData.about.photo ? (
                <figure className="about__photo">
                  <img
                    src={siteData.about.photo}
                    alt={siteData.about.photoAlt}
                    width="640"
                    height="480"
                    className="about__photo-img"
                    loading="lazy"
                  />
                  <figcaption className="about__photo-caption">
                    Daily workspace — Linux terminal, code editor, and notebook.
                  </figcaption>
                </figure>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="section"
        aria-labelledby="experience-heading"
      >
        <div className="container">
          <div className="section__header">
            <h2 id="experience-heading" className="section-title">
              Experience and education
            </h2>
          </div>

          <ol className="timeline-grid">
            {siteData.experienceAndEducation.map((entry) => (
              <li key={entry.id} className="grid-12 timeline-row">
                <div className="timeline-row__date">{entry.dateRange}</div>
                <div className="timeline-row__body">
                  <h3 className="heading-3">
                    {entry.role} — {entry.organization}
                  </h3>
                  <p className="timeline-row__meta">
                    {entry.type} · {entry.location} · {entry.status}
                  </p>
                  <p className="body-text">{entry.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="section" aria-labelledby="contact-heading">
        <div className="container grid-12">
          <div className="contact__lead-col">
            <h2 id="contact-heading" className="section-title">
              {siteData.contact.heading}
            </h2>
            <p className="body-text">{siteData.contact.invitation}</p>
            <p className="small-text muted-text">
              Based in {siteData.location}.
            </p>
          </div>

          <div className="contact__details-col">
            <div>
              <div className="contact-email-box">
                <span className="contact-email-box__value">
                  <a
                    href={`mailto:${siteData.contact.email}`}
                    className="text-link"
                  >
                    {siteData.contact.email}
                  </a>
                </span>

                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  {copied ? 'Copied' : 'Copy email'}
                </button>
              </div>
              <p className="copy-status" role="status" aria-live="polite">
                {copyMessage}
              </p>
            </div>

            <div className="contact-links">
              <div className="contact-link-row">
                <span className="contact-link-row__label">GitHub</span>
                <a
                  href={siteData.contact.githubUrl}
                  className="text-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {siteData.contact.githubLabel}
                  <ArrowRightIcon />
                </a>
              </div>

              <div className="contact-link-row">
                <span className="contact-link-row__label">LinkedIn</span>
                <a
                  href={siteData.contact.linkedinUrl}
                  className="text-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {siteData.contact.linkedinLabel}
                  <ArrowRightIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
