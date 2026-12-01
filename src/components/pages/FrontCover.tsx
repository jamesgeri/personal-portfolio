import { NOTEBOOK_CONTENT } from '../../data/notebook';

interface FrontCoverProps {
  onOpen: () => void;
}

export function FrontCover({ onOpen }: FrontCoverProps) {
  const { cover } = NOTEBOOK_CONTENT;

  return (
    <div
      className="cover-board cover-board--interactive"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('button')) return;
        onOpen();
      }}
    >
      <div className="cover-spine-tape cover-spine-tape--left" aria-hidden="true" />
      <div className="cover-stitches cover-stitches--left" aria-hidden="true" />

      <div className="cover-content">
        <div className="cover-label-card">
          <div className="cover-label-inner">
            <p className="cover-label-heading">{cover.headerLabel}</p>
            <div className="cover-label-lines">
              <div className="cover-label-line">
                <h2 className="cover-label-name">{cover.name}</h2>
              </div>
              <div className="cover-label-line">
                <span className="cover-label-sub">{cover.subtitle}</span>
              </div>
              <div className="cover-label-line">
                <span className="cover-label-edition">{cover.edition}</span>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="cover-open-btn"
          data-no-flip="true"
          onClick={onOpen}
        >
          <span>{cover.openPrompt}</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
