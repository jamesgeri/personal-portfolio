import type { ProjectItem } from '../../data/notebook';
import { ExhibitVisual } from '../Exhibits';

interface ProjectLeftPageProps {
  project: ProjectItem;
}

export function ProjectLeftPage({ project }: ProjectLeftPageProps) {
  return (
    <article className="ruled-page ruled-page--left">
      <header className="page-header">
        <span className="page-section-kicker">{project.indexLabel}</span>
        <span className="page-folio">{project.leftPageNumber}</span>
      </header>

      <div className="page-body">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <h2 className="page-heading">{project.title}</h2>
            <p className="page-subhead">{project.subtitle}</p>
          </div>

          <div className="project-meta-strip">
            <div className="meta-cell">
              <span className="meta-label">Year</span>
              <span className="meta-value">{project.year}</span>
            </div>
            <div className="meta-cell">
              <span className="meta-label">Role</span>
              <span className="meta-value">{project.role}</span>
            </div>
            <div className="meta-cell">
              <span className="meta-label">Scope</span>
              <span className="meta-value">{project.scope}</span>
            </div>
            <div className="meta-cell">
              <span className="meta-label">Status</span>
              <span className="meta-value">{project.status}</span>
            </div>
          </div>

          <div className="page-prose">
            {project.summary.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div>
            <h3 className="ledger-box-title" style={{ marginBottom: 5 }}>
              Key Notes
            </h3>
            <ul className="notebook-bullets">
              {project.highlights.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="margin-note">{project.marginNote}</p>
      </div>
    </article>
  );
}

interface ProjectRightPageProps {
  project: ProjectItem;
  onNavigateHash: (hash: string) => void;
}

export function ProjectRightPage({ project, onNavigateHash }: ProjectRightPageProps) {
  return (
    <article className="ruled-page ruled-page--right">
      <header className="page-header">
        <span className="page-section-kicker">EXHIBIT &amp; LEDGER</span>
        <span className="page-folio">{project.rightPageNumber}</span>
      </header>

      <div className="page-body">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <figure className="exhibit-figure">
            <div className="exhibit-card">
              <span className="vellum-tape vellum-tape--left" aria-hidden="true" />
              <span className="vellum-tape vellum-tape--right" aria-hidden="true" />
              <div className="exhibit-media">
                <ExhibitVisual
                  kind={project.exhibitKind}
                  title={project.title}
                  imageUrl={project.imageUrl}
                  imageAlt={project.imageAlt}
                />
              </div>
              <figcaption className="exhibit-caption">{project.exhibitCaption}</figcaption>
            </div>
          </figure>

          <div className="ledger-box">
            <h3 className="ledger-box-title">Project Summary</h3>
            <div className="ledger-rows">
              {project.metrics.map((metric) => (
                <div className="ledger-row" key={metric.label}>
                  <span className="ledger-key">{metric.label}</span>
                  <span className="ledger-val">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="page-links">
          {project.links.map((link) => {
            const isInternal = link.href.startsWith('#');
            if (isInternal) {
              return (
                <button
                  key={link.label}
                  type="button"
                  className="ink-link"
                  data-no-flip="true"
                  onClick={() => onNavigateHash(link.href.slice(1))}
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">→</span>
                </button>
              );
            }
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-link"
                data-no-flip="true"
              >
                <span>{link.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            );
          })}
        </div>
      </div>
    </article>
  );
}
