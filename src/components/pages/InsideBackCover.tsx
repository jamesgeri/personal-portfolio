import { NOTEBOOK_CONTENT } from '../../data/notebook';

interface InsideBackCoverProps {
  onCloseBook: () => void;
  onReturnFront: () => void;
}

export function InsideBackCover({ onCloseBook, onReturnFront }: InsideBackCoverProps) {
  const { insideBackCover } = NOTEBOOK_CONTENT;

  return (
    <div className="inside-cover">
      <div className="inside-cover-frame">
        <div>
          <div className="inside-cover-header">
            <p className="inside-cover-serial">{insideBackCover.serial}</p>
            <h2 className="inside-cover-title">{insideBackCover.heading}</h2>
          </div>

          <div className="ref-table-wrap" style={{ borderTop: 'none', paddingTop: 14 }}>
            <table className="ref-table">
              <caption>Notebook Specifications</caption>
              <tbody>
                {insideBackCover.specs.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="inside-cover-note" style={{ marginTop: 16 }}>
            {insideBackCover.note}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            className="ink-link"
            data-no-flip="true"
            onClick={onReturnFront}
          >
            <span aria-hidden="true">↺</span>
            <span>Return to Front Cover</span>
          </button>
          <button
            type="button"
            className="ink-link"
            data-no-flip="true"
            onClick={onCloseBook}
          >
            <span>Close Back Cover</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
