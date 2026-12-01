import { NOTEBOOK_CONTENT } from '../../data/notebook';

export function ExperienceLeftPage() {
  const { experience } = NOTEBOOK_CONTENT;

  return (
    <article className="ruled-page ruled-page--left">
      <header className="page-header">
        <span className="page-section-kicker">{experience.sectionLabel}</span>
        <span className="page-folio">{experience.leftPageNumber}</span>
      </header>

      <div className="page-body">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <h2 className="page-heading">{experience.heading}</h2>
            <p className="page-subhead">{experience.intro}</p>
          </div>

          <div className="career-ledger">
            {experience.entries.map((entry) => (
              <div className="career-entry" key={`${entry.period}-${entry.role}`}>
                <div className="career-entry-top">
                  <h3 className="career-role">{entry.role}</h3>
                  <span className="career-period">{entry.period}</span>
                </div>
                <p className="career-org">{entry.organization}</p>
                <p className="career-note">{entry.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ExperienceRightPage() {
  const { experience } = NOTEBOOK_CONTENT;

  return (
    <article className="ruled-page ruled-page--right">
      <header className="page-header">
        <span className="page-section-kicker">{experience.rightSectionLabel}</span>
        <span className="page-folio">{experience.rightPageNumber}</span>
      </header>

      <div className="page-body">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <h2 className="page-heading">{experience.toolkitHeading}</h2>
          </div>

          <div className="toolkit-list">
            {experience.toolkit.map((group) => (
              <div key={group.category}>
                <h3 className="toolkit-group-label">{group.category}</h3>
                <ul className="toolkit-tags" role="list">
                  {group.items.map((item) => (
                    <li className="toolkit-tag" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="ledger-box">
            <h3 className="ledger-box-title">{experience.principlesHeading}</h3>
            <ol className="principles-list">
              {experience.principles.map((p, idx) => (
                <li key={idx}>{p}</li>
              ))}
            </ol>
          </div>
        </div>

        <p className="margin-note">{experience.marginNote}</p>
      </div>
    </article>
  );
}
