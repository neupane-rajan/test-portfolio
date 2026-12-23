import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import { ArrowLeftIcon, ArrowRightIcon } from '../components/Icons';

const quickRoutes = [
  { index: '01', label: 'Home', description: 'Return to the main journal', to: '/' },
  {
    index: '02',
    label: 'Selected work',
    description: 'Browse project case studies',
    to: '/#work',
  },
  {
    index: '03',
    label: 'Skills',
    description: 'Languages and tools overview',
    to: '/#skills',
  },
  {
    index: '04',
    label: 'About',
    description: 'Background and philosophy',
    to: '/#about',
  },
  {
    index: '05',
    label: 'Contact',
    description: 'Email and profile links',
    to: '/#contact',
  },
];

function ArchitecturalElevation() {
  return (
    <figure className="not-found-plate" aria-label="Architectural elevation drawing for unbuilt page 404">
      <svg
        className="not-found-svg"
        viewBox="0 0 640 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="elevation-title"
      >
        <title id="elevation-title">Architectural elevation — Sheet A-404</title>

        <defs>
          <pattern
            id="nf-grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              stroke="var(--line)"
              strokeWidth="0.75"
              opacity="0.55"
            />
          </pattern>
          <pattern
            id="nf-hatch"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="8"
              stroke="var(--line)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        {/* Drafting grid canvas */}
        <rect x="0" y="0" width="640" height="420" fill="url(#nf-grid)" />

        {/* Subtle outer drawing border */}
        <rect
          x="20"
          y="20"
          width="600"
          height="380"
          stroke="var(--line)"
          strokeWidth="1"
        />

        {/* Structural column grid axis lines (vertical) */}
        <g stroke="var(--line)" strokeWidth="1" strokeDasharray="4 4">
          <line x1="128" y1="58" x2="128" y2="330" />
          <line x1="224" y1="58" x2="224" y2="330" />
          <line x1="320" y1="48" x2="320" y2="342" />
          <line x1="416" y1="58" x2="416" y2="330" />
          <line x1="512" y1="58" x2="512" y2="330" />
        </g>

        {/* Grid axis bubbles across top */}
        <g fontFamily="var(--font-body)" fontSize="11" fontWeight="600" textAnchor="middle">
          {[
            { x: 128, label: 'A' },
            { x: 224, label: 'B' },
            { x: 320, label: 'C' },
            { x: 416, label: 'D' },
            { x: 512, label: 'E' },
          ].map((axis) => (
            <g key={axis.label}>
              <circle
                cx={axis.x}
                cy="48"
                r="10"
                fill="var(--surface)"
                stroke="var(--muted)"
                strokeWidth="1"
              />
              <text x={axis.x} y="52" fill="var(--muted)">
                {axis.label}
              </text>
            </g>
          ))}
        </g>

        {/* Top overall dimension line */}
        <g stroke="var(--muted)" strokeWidth="1">
          <line x1="112" y1="84" x2="528" y2="84" />
          <line x1="112" y1="78" x2="112" y2="90" />
          <line x1="224" y1="79" x2="224" y2="89" />
          <line x1="416" y1="79" x2="416" y2="89" />
          <line x1="528" y1="78" x2="528" y2="90" />
        </g>
        <g
          fontFamily="var(--font-body)"
          fontSize="10"
          fill="var(--muted)"
          textAnchor="middle"
        >
          <text x="168" y="79">
            4.0m
          </text>
          <text x="320" y="79">
            0.0m — void
          </text>
          <text x="472" y="79">
            4.0m
          </text>
        </g>

        {/* Ground hatch / foundation */}
        <rect x="64" y="314" width="512" height="14" fill="url(#nf-hatch)" />
        <line x1="48" y1="314" x2="592" y2="314" stroke="var(--text)" strokeWidth="1.5" />

        {/* Stepped plinth */}
        <rect
          x="92"
          y="300"
          width="456"
          height="14"
          fill="var(--surface)"
          stroke="var(--text)"
          strokeWidth="1.25"
        />
        <rect
          x="108"
          y="288"
          width="424"
          height="12"
          fill="var(--surface)"
          stroke="var(--text)"
          strokeWidth="1.25"
        />

        {/* Main architectural volume */}
        <rect
          x="128"
          y="132"
          width="384"
          height="156"
          fill="var(--surface)"
          stroke="var(--text)"
          strokeWidth="1.5"
        />

        {/* Cantilevered roof slab */}
        <rect
          x="104"
          y="112"
          width="432"
          height="20"
          fill="var(--bg)"
          stroke="var(--text)"
          strokeWidth="1.5"
        />
        <line x1="104" y1="122" x2="536" y2="122" stroke="var(--line)" strokeWidth="1" />

        {/* Left wing architectural framing (subtle geometric "4") */}
        <g stroke="var(--text)" strokeWidth="1.25">
          <rect x="144" y="148" width="72" height="140" fill="none" />
          {/* Clerestory & vertical mullions */}
          <line x1="144" y1="176" x2="216" y2="176" stroke="var(--line)" strokeWidth="1" />
          <line x1="180" y1="148" x2="180" y2="288" stroke="var(--line)" strokeWidth="1" />
          {/* Subtle architectural 4 structural linework */}
          <path
            d="M 196 288 L 196 176 L 156 236 L 208 236"
            stroke="var(--text)"
            strokeWidth="1.75"
          />
          <rect x="144" y="236" width="72" height="52" fill="url(#nf-hatch)" opacity="0.45" />
        </g>

        {/* Right wing architectural framing (subtle geometric "4") */}
        <g stroke="var(--text)" strokeWidth="1.25">
          <rect x="424" y="148" width="72" height="140" fill="none" />
          <line x1="424" y1="176" x2="496" y2="176" stroke="var(--line)" strokeWidth="1" />
          <line x1="460" y1="148" x2="460" y2="288" stroke="var(--line)" strokeWidth="1" />
          {/* Subtle architectural 4 structural linework */}
          <path
            d="M 476 288 L 476 176 L 436 236 L 488 236"
            stroke="var(--text)"
            strokeWidth="1.75"
          />
          <rect x="424" y="236" width="72" height="52" fill="url(#nf-hatch)" opacity="0.45" />
        </g>

        {/* Center pavilion archway / oculus (evoking "0") */}
        <g>
          {/* Outer colonnade wall recess */}
          <rect
            x="232"
            y="148"
            width="176"
            height="140"
            fill="var(--bg)"
            stroke="var(--text)"
            strokeWidth="1.25"
          />
          {/* Construction drafting circles */}
          <circle
            cx="320"
            cy="218"
            r="62"
            stroke="var(--line)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          {/* Primary arched opening */}
          <path
            d="M 272 288 L 272 214 A 48 48 0 0 1 368 214 L 368 288"
            fill="var(--surface)"
            stroke="var(--text)"
            strokeWidth="1.75"
          />
          {/* Inner stepped arch reveal */}
          <path
            d="M 282 288 L 282 216 A 38 38 0 0 1 358 216 L 358 288"
            fill="none"
            stroke="var(--muted)"
            strokeWidth="1"
          />
          {/* Oculus center dot and hairline cross */}
          <circle cx="320" cy="214" r="3" fill="var(--accent)" />
          <line x1="272" y1="214" x2="368" y2="214" stroke="var(--line)" strokeWidth="1" />
          {/* Tall inner architectural doorway hatch */}
          <line x1="304" y1="288" x2="336" y2="256" stroke="var(--line)" strokeWidth="0.9" />
          <line x1="292" y1="288" x2="330" y2="250" stroke="var(--line)" strokeWidth="0.9" />
          <line x1="316" y1="288" x2="348" y2="256" stroke="var(--line)" strokeWidth="0.9" />
        </g>

        {/* Accent vertical section cut indicator on roof */}
        <g stroke="var(--accent)" strokeWidth="1.5">
          <line x1="320" y1="96" x2="320" y2="112" />
          <line x1="320" y1="132" x2="320" y2="148" />
          <circle cx="320" cy="96" r="2.5" fill="var(--accent)" />
        </g>

        {/* Left elevation datum markers */}
        <g fontFamily="var(--font-body)" fontSize="10" fill="var(--muted)">
          <line x1="56" y1="112" x2="96" y2="112" stroke="var(--line)" strokeWidth="1" />
          <text x="56" y="108">
            +4.04
          </text>
          <line x1="56" y1="214" x2="96" y2="214" stroke="var(--line)" strokeWidth="1" />
          <text x="56" y="210">
            +2.02
          </text>
          <text x="56" y="309">
            +0.00
          </text>
        </g>

        {/* Architectural title block */}
        <g>
          <rect
            x="20"
            y="354"
            width="600"
            height="46"
            fill="var(--surface)"
            stroke="var(--line)"
            strokeWidth="1"
          />
          <line x1="236" y1="354" x2="236" y2="400" stroke="var(--line)" strokeWidth="1" />
          <line x1="378" y1="354" x2="378" y2="400" stroke="var(--line)" strokeWidth="1" />
          <line x1="504" y1="354" x2="504" y2="400" stroke="var(--line)" strokeWidth="1" />

          <g fontFamily="var(--font-body)" fontSize="10" fill="var(--muted)">
            <text x="34" y="372">
              Drawing
            </text>
            <text x="250" y="372">
              Status
            </text>
            <text x="392" y="372">
              Scale
            </text>
            <text x="518" y="372">
              Sheet
            </text>
          </g>

          <g fontFamily="var(--font-heading)" fontSize="13" fontWeight="600" fill="var(--text)">
            <text x="34" y="390">
              Unmapped route elevation
            </text>
            <text x="250" y="390">
              Not built
            </text>
            <text x="392" y="390">
              1 : 100
            </text>
            <text x="518" y="390" fill="var(--accent)">
              A-404
            </text>
          </g>
        </g>
      </svg>

      <figcaption className="not-found-plate__caption">
        Elevation A-404 — A quiet placeholder where a route does not exist.
      </figcaption>
    </figure>
  );
}

export function NotFoundPage({
  title = "This page hasn’t been built yet.",
  description = 'The address you requested could not be found in this portfolio. It may have been moved, renamed, or never drafted.',
  backTo = '/',
  backLabel = 'Back to home',
}) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = `404 — Page not found · ${siteData.name}`;
  }, []);

  return (
    <section className="not-found" aria-labelledby="not-found-heading">
      <div className="container">
        <div className="grid-12 not-found__grid">
          <div className="not-found__copy">
            <p className="not-found__code">Error 404</p>
            <h1 id="not-found-heading" className="display-title not-found__title">
              {title}
            </h1>
            <p className="body-text muted-text">{description}</p>

            <p className="not-found__path" aria-label="Requested path">
              <span className="muted-text">Path</span>
              <code>{location.pathname}</code>
            </p>

            <div className="not-found__actions">
              <Link to={backTo} className="btn btn-primary">
                <ArrowLeftIcon />
                {backLabel}
              </Link>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate(-1)}
              >
                Previous page
              </button>
            </div>
          </div>

          <div className="not-found__visual">
            <ArchitecturalElevation />
          </div>
        </div>

        <nav className="not-found-directory" aria-label="Site directory">
          <div className="not-found-directory__header">
            <h2 className="heading-3">Site index</h2>
            <p className="small-text muted-text">
              Navigate directly to an existing room of the portfolio.
            </p>
          </div>

          <ul className="not-found-directory__list">
            {quickRoutes.map((route) => (
              <li key={route.to} className="not-found-directory__row">
                <Link to={route.to} className="not-found-directory__link">
                  <span className="not-found-directory__index">
                    {route.index}
                  </span>
                  <span className="not-found-directory__label">
                    {route.label}
                  </span>
                  <span className="not-found-directory__desc">
                    {route.description}
                  </span>
                  <span className="not-found-directory__arrow" aria-hidden="true">
                    <ArrowRightIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
