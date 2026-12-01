import { NOTEBOOK_CONTENT } from '../../data/notebook';

interface BackCoverProps {
  onReturnFront: () => void;
  onOpenLast: () => void;
}

export function BackCover({ onReturnFront, onOpenLast }: BackCoverProps) {
  const { backCover } = NOTEBOOK_CONTENT;

  return (
    <div
      className="cover-board cover-board--interactive"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('button')) return;
        onOpenLast();
      }}
    >
      <div className="cover-spine-tape cover-spine-tape--right" aria-hidden="true" />
      <div className="cover-stitches cover-stitches--right" aria-hidden="true" />

      <div className="back-cover-content">
        <div className="back-cover-plate">
          <p className="back-cover-mark">{backCover.editionMark}</p>
          <h2 className="back-cover-domain">{backCover.domain}</h2>
          <p className="back-cover-colophon">{backCover.colophon}</p>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            className="cover-open-btn"
            data-no-flip="true"
            onClick={onOpenLast}
          >
            <span aria-hidden="true">←</span>
            <span>Re-open</span>
          </button>
          <button
            type="button"
            className="cover-open-btn"
            data-no-flip="true"
            onClick={onReturnFront}
          >
            <span>Front Cover</span>
            <span aria-hidden="true">↺</span>
          </button>
        </div>
      </div>
    </div>
  );
}
