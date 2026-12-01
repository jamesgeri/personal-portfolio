import { NOTEBOOK_CONTENT } from '../../data/notebook';

export function AboutPage() {
  const { about } = NOTEBOOK_CONTENT;

  return (
    <article className="ruled-page ruled-page--right">
      <header className="page-header">
        <span className="page-section-kicker">{about.sectionLabel}</span>
        <span className="page-folio">{about.pageNumber}</span>
      </header>

      <div className="page-body">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <h2 className="page-heading">{about.heading}</h2>
            <p className="page-subhead">{about.tagline}</p>
          </div>

          <div className="page-prose">
            {about.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <div className="ledger-box">
            <h3 className="ledger-box-title">At a Glance</h3>
            <div className="ledger-rows">
              {about.ledger.map((row) => (
                <div className="ledger-row" key={row.label}>
                  <span className="ledger-key">{row.label}</span>
                  <span className="ledger-val">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="margin-note">{about.marginNote}</p>
      </div>
    </article>
  );
}
