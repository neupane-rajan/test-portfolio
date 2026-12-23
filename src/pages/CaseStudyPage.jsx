import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects, siteData } from '../data/portfolio';
import { ArrowLeftIcon, ArrowRightIcon } from '../components/Icons';
import { ProjectMedia } from '../components/ProjectMedia';

export function CaseStudyPage() {
  const { slug } = useParams();
  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (project) {
      document.title = `${project.title} — ${siteData.name}`;
    } else {
      document.title = `Project not found — ${siteData.name}`;
    }
  }, [project]);

  if (!project) {
    return (
      <section className="section">
        <div className="container">
          <h1 className="section-title">Project not found</h1>
          <p className="body-text muted-text" style={{ marginTop: '16px' }}>
            The requested case study does not exist.
          </p>
          <p style={{ marginTop: '24px' }}>
            <Link to="/" className="text-link">
              <ArrowLeftIcon />
              Back to portfolio
            </Link>
          </p>
        </div>
      </section>
    );
  }

  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const sections = [
    { id: 'overview', title: 'Overview', content: project.caseStudy.overview },
    { id: 'problem', title: 'Problem', content: project.caseStudy.problem },
    {
      id: 'constraints',
      title: 'Constraints',
      list: project.caseStudy.constraints,
    },
    { id: 'process', title: 'Process', list: project.caseStudy.process },
    {
      id: 'decisions',
      title: 'Key decisions',
      list: project.caseStudy.keyDecisions,
    },
    { id: 'result', title: 'Result', content: project.caseStudy.result },
    {
      id: 'improvements',
      title: 'What I would improve',
      list: project.caseStudy.improvements,
    },
  ];

  return (
    <article>
      <header className="case-header">
        <div className="container">
          <div className="case-back">
            <Link to="/#work" className="text-link small-text">
              <ArrowLeftIcon />
              Back to selected work
            </Link>
          </div>

          <div className="grid-12">
            <div className="case-title-col">
              <span className="work-row__index">
                Case study {project.index} · {project.timeframe}
              </span>
              <h1 className="display-title">{project.title}</h1>
              <p className="hero__supporting">{project.summary}</p>
            </div>
          </div>

          <div className="grid-12 case-meta-strip">
            <div className="case-meta-item">
              <span className="case-meta-item__label">Role</span>
              <span className="case-meta-item__value">{project.role}</span>
            </div>
            <div className="case-meta-item">
              <span className="case-meta-item__label">Tools</span>
              <span className="case-meta-item__value">
                {project.tools.join(', ')}
              </span>
            </div>
            <div className="case-meta-item">
              <span className="case-meta-item__label">Timeframe</span>
              <span className="case-meta-item__value">{project.timeframe}</span>
            </div>
            <div className="case-meta-item">
              <span className="case-meta-item__label">Links</span>
              <div className="work-links" style={{ marginTop: 0 }}>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    className="text-link small-text"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live demo
                  </a>
                ) : null}
                {project.codeUrl ? (
                  <a
                    href={project.codeUrl}
                    className="text-link small-text"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Source code
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="case-media-section">
        <div className="container">
          <ProjectMedia project={project} />
        </div>
      </div>

      <section className="case-body" aria-label="Case study details">
        <div className="container">
          {sections.map((section) => (
            <div key={section.id} className="grid-12 case-section-row">
              <div className="case-section-row__heading">
                <h2 className="heading-3">{section.title}</h2>
              </div>
              <div className="case-section-row__content">
                {section.content ? (
                  <p className="body-text">{section.content}</p>
                ) : null}
                {section.list ? (
                  <ul className="case-list body-text">
                    {section.list.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>

      <nav className="case-pager" aria-label="Project navigation">
        <div className="container case-pager__inner">
          {prevProject ? (
            <div className="case-pager__item">
              <span className="case-pager__label">Previous project</span>
              <Link to={`/work/${prevProject.slug}`} className="text-link">
                <ArrowLeftIcon />
                {prevProject.title}
              </Link>
            </div>
          ) : (
            <div className="case-pager__item">
              <span className="case-pager__label">Overview</span>
              <Link to="/#work" className="text-link">
                <ArrowLeftIcon />
                All selected work
              </Link>
            </div>
          )}

          {nextProject ? (
            <div className="case-pager__item case-pager__item--next">
              <span className="case-pager__label">Next project</span>
              <Link to={`/work/${nextProject.slug}`} className="text-link">
                {nextProject.title}
                <ArrowRightIcon />
              </Link>
            </div>
          ) : null}
        </div>
      </nav>
    </article>
  );
}
