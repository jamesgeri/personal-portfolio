import { NOTEBOOK_CONTENT } from '../../data/notebook';

interface InsideCoverProps {
  onJumpToSpread: (spreadIndex: number, mobilePageIndex?: number) => void;
}

export function InsideCover({ onJumpToSpread }: InsideCoverProps) {
  const { insideCover, projects } = NOTEBOOK_CONTENT;

  const tocItems = [
    {
      label: 'About James',
      sub: 'Profile & background',
      pages: '01',
      spread: 1,
      mobilePage: 2,
    },
    ...projects.map((p, idx) => ({
      label: p.title,
      sub: p.scope,
      pages: `${p.leftPageNumber}–${p.rightPageNumber}`,
      spread: 2 + idx,
      mobilePage: 3 + idx * 2,
    })),
    {
      label: 'Career Ledger & Toolkit',
      sub: 'Experience, craft & principles',
      pages: '08–09',
      spread: 5,
      mobilePage: 9,
    },
    {
      label: 'Correspondence',
      sub: 'Email & links',
      pages: '10',
      spread: 6,
      mobilePage: 11,
    },
  ];

  return (
    <div className="inside-cover">
      <div className="inside-cover-frame">
        <div>
          <div className="inside-cover-header">
            <p className="inside-cover-serial">{insideCover.serial}</p>
            <h2 className="inside-cover-title">{insideCover.heading}</h2>
          </div>

          <nav aria-label="Notebook table of contents" style={{ marginTop: 10 }}>
            <ul className="toc-list">
              {tocItems.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    className="toc-btn"
                    data-no-flip="true"
                    onClick={() => onJumpToSpread(item.spread, item.mobilePage)}
                  >
                    <span>
                      <span className="toc-btn-label">{item.label}</span>
                      <span className="toc-btn-sub">{item.sub}</span>
                    </span>
                    <span className="toc-leader" aria-hidden="true" />
                    <span className="toc-page">{item.pages}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="ref-table-wrap">
          <table className="ref-table">
            <caption>Quick Reference</caption>
            <tbody>
              {insideCover.quickReference.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="inside-cover-note" style={{ marginTop: 10 }}>
            {insideCover.colophonNote}
          </p>
        </div>
      </div>
    </div>
  );
}
