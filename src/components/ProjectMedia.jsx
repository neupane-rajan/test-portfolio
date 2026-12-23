import { Link } from 'react-router-dom';

export function ProjectMedia({ project, linked = false }) {
  const inner = project.screenshot ? (
    <img
      src={project.screenshot}
      alt={project.screenshotAlt || `${project.title} screenshot`}
      width="1280"
      height="720"
      className="project-media__img"
      loading={project.index === '01' ? 'eager' : 'lazy'}
    />
  ) : (
    <div className="project-media__placeholder">
      <div className="project-media__placeholder-top">
        <span>Case study {project.index}</span>
        <span className="todo-tag">[TODO: Screenshot]</span>
      </div>

      <div className="project-media__placeholder-center">
        <span className="project-media__placeholder-num">{project.index}</span>
        <p className="project-media__placeholder-caption">
          Replace this frame with a real project screenshot (recommended 16:10,
          e.g. 1600 × 1000 px) in <code>src/data/portfolio.js</code>.
        </p>
      </div>

      <div className="project-media__placeholder-bottom">
        <span>16:10 image slot</span>
      </div>
    </div>
  );

  if (linked) {
    return (
      <Link
        to={`/work/${project.slug}`}
        className="project-media"
        aria-label={`Read case study for ${project.title}`}
      >
        {inner}
      </Link>
    );
  }

  return <div className="project-media">{inner}</div>;
}
