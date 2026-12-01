import type { CSSProperties, ReactNode } from 'react';

export interface SheetProps {
  index: number;
  angle: number;
  zIndex: number;
  isDragging: boolean;
  turnLight: number;
  frontVisible: boolean;
  backVisible: boolean;
  frontIsCover?: boolean;
  backIsCover?: boolean;
  front: ReactNode;
  back: ReactNode;
  onFlipNext?: () => void;
  onFlipPrev?: () => void;
}

export function Sheet({
  index,
  angle,
  zIndex,
  isDragging,
  turnLight,
  frontVisible,
  backVisible,
  frontIsCover = false,
  backIsCover = false,
  front,
  back,
  onFlipNext,
  onFlipPrev,
}: SheetProps) {
  const sheetStyle: CSSProperties = {
    transform: `translateZ(${(zIndex * 0.15).toFixed(2)}px) rotateY(${angle}deg)`,
    zIndex,
  };

  const lightingStyle = {
    '--turn-light': turnLight,
  } as CSSProperties;

  return (
    <div
      className={`sheet${isDragging ? ' is-dragging' : ''}`}
      style={sheetStyle}
      data-sheet-index={index}
    >
      {/* Front face (Recto — right page when resting unflipped) */}
      <div
        className="sheet-face sheet-face--front"
        inert={!frontVisible}
        aria-hidden={!frontVisible}
      >
        {!frontIsCover && <div className="page-gutter-shadow page-gutter-shadow--left" aria-hidden="true" />}
        {front}
        <div className="sheet-lighting" style={lightingStyle} aria-hidden="true" />
        {!frontIsCover && frontVisible && onFlipNext && (
          <button
            type="button"
            className="corner-curl corner-curl--next"
            data-no-flip="true"
            onClick={onFlipNext}
            aria-label="Turn to next spread"
          />
        )}
      </div>

      {/* Back face (Verso — left page when resting flipped) */}
      <div
        className="sheet-face sheet-face--back"
        inert={!backVisible}
        aria-hidden={!backVisible}
      >
        {!backIsCover && <div className="page-gutter-shadow page-gutter-shadow--right" aria-hidden="true" />}
        {back}
        <div className="sheet-lighting" style={lightingStyle} aria-hidden="true" />
        {!backIsCover && backVisible && onFlipPrev && (
          <button
            type="button"
            className="corner-curl corner-curl--prev"
            data-no-flip="true"
            onClick={onFlipPrev}
            aria-label="Turn to previous spread"
          />
        )}
      </div>
    </div>
  );
}
