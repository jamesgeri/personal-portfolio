import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  NOTEBOOK_CONTENT,
  SECTION_TABS,
  SPREAD_META,
} from '../data/notebook';
import { Sheet } from './Sheet';
import { FrontCover } from './pages/FrontCover';
import { InsideCover } from './pages/InsideCover';
import { AboutPage } from './pages/AboutPage';
import { ProjectLeftPage, ProjectRightPage } from './pages/ProjectSpread';
import { ExperienceLeftPage, ExperienceRightPage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';
import { InsideBackCover } from './pages/InsideBackCover';
import { BackCover } from './pages/BackCover';

const TOTAL_SHEETS = 7; // Spreads 0 (front cover) .. 7 (back cover)
const TURN_DURATION_MS = 740;
const HALF_TURN_MS = 320;
const CASCADE_STEP_MS = 110;

interface TurnFlight {
  direction: 'forward' | 'backward';
  phase: 'first' | 'second';
}

interface DragState {
  sheetIndex: number;
  direction: 'forward' | 'backward';
  startX: number;
  startTime: number;
  angle: number;
  pageWidth: number;
  moved: boolean;
}

function getSpreadFromHash(hash: string): number | null {
  const clean = hash.replace(/^#/, '').trim().toLowerCase();
  if (!clean) return null;
  if (clean === 'contact') return 6;
  const match = SPREAD_META.find((m) => m.hash === clean);
  return match ? match.index : null;
}

function getMobilePageFromHash(hash: string): number | null {
  const clean = hash.replace(/^#/, '').trim().toLowerCase();
  switch (clean) {
    case 'cover':
      return 0;
    case 'contents':
      return 1;
    case 'about':
      return 2;
    case 'work-1':
      return 3;
    case 'work-2':
      return 5;
    case 'work-3':
      return 7;
    case 'experience':
      return 9;
    case 'contact':
      return 11;
    case 'back':
      return 13;
    default:
      return null;
  }
}

function getActiveTabForSpread(spread: number): string {
  if (spread === 0) return 'cover';
  if (spread === 1) return 'about';
  if (spread >= 2 && spread <= 4) return 'work';
  if (spread === 5) return 'experience';
  if (spread === 6) return 'contact';
  return '';
}

function getActiveTabForMobilePage(page: number): string {
  if (page === 0) return 'cover';
  if (page === 1 || page === 2) return 'about';
  if (page >= 3 && page <= 8) return 'work';
  if (page === 9 || page === 10) return 'experience';
  if (page === 11 || page === 12) return 'contact';
  return '';
}

export function Notebook() {
  const [spread, setSpread] = useState<number>(() => {
    const initial = getSpreadFromHash(window.location.hash);
    return initial ?? 0;
  });

  const [mobilePage, setMobilePage] = useState<number>(() => {
    const initial = getMobilePageFromHash(window.location.hash);
    return initial ?? 0;
  });

  const [mobileAnim, setMobileAnim] = useState<'next' | 'prev' | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 900px)').matches : false,
  );
  const [flights, setFlights] = useState<Record<number, TurnFlight>>({});
  const [drag, setDrag] = useState<DragState | null>(null);
  const [announcement, setAnnouncement] = useState<string>('');

  const stageRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const spreadRef = useRef(spread);
  spreadRef.current = spread;
  const justDraggedRef = useRef(false);

  const mobileTouchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearScheduledTimers();
  }, [clearScheduledTimers]);

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Schedule a single sheet turn's two-phase z-index flight
  const launchSheetFlight = useCallback(
    (sheetIndex: number, direction: 'forward' | 'backward') => {
      if (prefersReducedMotion()) return;

      setFlights((prev) => ({
        ...prev,
        [sheetIndex]: { direction, phase: 'first' },
      }));

      const midTimer = window.setTimeout(() => {
        setFlights((prev) => {
          const current = prev[sheetIndex];
          if (!current) return prev;
          return {
            ...prev,
            [sheetIndex]: { ...current, phase: 'second' },
          };
        });
      }, HALF_TURN_MS);

      const endTimer = window.setTimeout(() => {
        setFlights((prev) => {
          const next = { ...prev };
          delete next[sheetIndex];
          return next;
        });
      }, TURN_DURATION_MS + 60);

      timersRef.current.push(midTimer, endTimer);
    },
    [],
  );

  // Smoothly navigate to any target spread, riffling sheets cleanly if jumping across multiple
  const goToSpread = useCallback(
    (targetRaw: number, targetMobilePage?: number) => {
      const target = Math.max(0, Math.min(TOTAL_SHEETS, targetRaw));
      const current = spreadRef.current;

      if (typeof targetMobilePage === 'number') {
        setMobileAnim(targetMobilePage >= mobilePage ? 'next' : 'prev');
        setMobilePage(targetMobilePage);
      } else {
        const mappedMobile =
          target === 0
            ? 0
            : target === 1
              ? 2
              : target === 2
                ? 3
                : target === 3
                  ? 5
                  : target === 4
                    ? 7
                    : target === 5
                      ? 9
                      : target === 6
                        ? 11
                        : 13;
        setMobileAnim(mappedMobile >= mobilePage ? 'next' : 'prev');
        setMobilePage(mappedMobile);
      }

      if (target === current) return;

      clearScheduledTimers();

      if (prefersReducedMotion() || Math.abs(target - current) === 1) {
        const dir = target > current ? 'forward' : 'backward';
        const turningIndex = dir === 'forward' ? current : target;
        launchSheetFlight(turningIndex, dir);
        setSpread(target);
        return;
      }

      // Multi-sheet staggered riffle
      const dir = target > current ? 'forward' : 'backward';
      const stepDelta = dir === 'forward' ? 1 : -1;
      const steps = Math.abs(target - current);

      for (let step = 0; step < steps; step++) {
        const nextSpread = current + (step + 1) * stepDelta;
        const turningSheet = dir === 'forward' ? current + step : current - 1 - step;
        const t = window.setTimeout(() => {
          launchSheetFlight(turningSheet, dir);
          setSpread(nextSpread);
        }, step * CASCADE_STEP_MS);
        timersRef.current.push(t);
      }
    },
    [clearScheduledTimers, launchSheetFlight, mobilePage],
  );

  const flipNext = useCallback(() => {
    goToSpread(spreadRef.current + 1);
  }, [goToSpread]);

  const flipPrev = useCallback(() => {
    goToSpread(spreadRef.current - 1);
  }, [goToSpread]);

  const navigateHash = useCallback(
    (hash: string) => {
      const targetSpread = getSpreadFromHash(hash);
      const targetMobile = getMobilePageFromHash(hash);
      if (targetSpread !== null) {
        goToSpread(targetSpread, targetMobile ?? undefined);
      }
    },
    [goToSpread],
  );

  // Sync URL hash, document.title, and polite screen-reader announcement
  useEffect(() => {
    const meta = SPREAD_META[spread];
    if (!meta) return;

    document.title =
      spread === 0 ? NOTEBOOK_CONTENT.siteTitle : `${meta.title} | James Geri`;

    const nextUrl =
      spread === 0
        ? `${window.location.pathname}${window.location.search}`
        : `#${meta.hash}`;
    if ((spread === 0 && window.location.hash) || (spread !== 0 && window.location.hash !== nextUrl)) {
      window.history.replaceState(null, '', nextUrl);
    }

    setAnnouncement(meta.announcement);
  }, [spread]);

  // Listen to browser hashchange (e.g. back/forward or pasted anchor)
  useEffect(() => {
    const onHashChange = () => {
      const target = getSpreadFromHash(window.location.hash);
      if (target !== null && target !== spreadRef.current) {
        goToSpread(target);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [goToSpread]);

  // Keyboard navigation (Left/Right/PageUp/PageDown/Home/End)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      const isMobile = window.innerWidth <= 900;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        if (isMobile) {
          setMobilePage((p) => {
            if (p >= 13) return p;
            setMobileAnim('next');
            return p + 1;
          });
        } else {
          flipNext();
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (isMobile) {
          setMobilePage((p) => {
            if (p <= 0) return p;
            setMobileAnim('prev');
            return p - 1;
          });
        } else {
          flipPrev();
        }
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSpread(0, 0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSpread(TOTAL_SHEETS - 1, 11);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [flipNext, flipPrev, goToSpread]);

  // Desktop interactive edge/corner drag-to-flip
  const handleStagePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || prefersReducedMotion()) return;
    const target = e.target as HTMLElement;
    if (target.closest('a, button, [data-no-flip="true"]')) return;

    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const pageWidth = rect.width / 2;
    const relX = e.clientX - rect.left;

    // Outer 32% of right page initiates forward peel; outer 32% of left page initiates backward peel
    const current = spreadRef.current;
    const onRightOuterZone =
      current < TOTAL_SHEETS &&
      relX >= pageWidth * (current === 0 ? 1.05 : 1.66) &&
      relX <= rect.width + 12;

    const onLeftOuterZone =
      current > 0 &&
      relX >= -12 &&
      relX <= pageWidth * (current === TOTAL_SHEETS ? 0.95 : 0.34);

    if (!onRightOuterZone && !onLeftOuterZone) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    const direction: 'forward' | 'backward' = onRightOuterZone ? 'forward' : 'backward';
    const sheetIndex = direction === 'forward' ? current : current - 1;

    setDrag({
      sheetIndex,
      direction,
      startX: e.clientX,
      startTime: performance.now(),
      angle: direction === 'forward' ? 0 : -180,
      pageWidth,
      moved: false,
    });
  };

  const handleStagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(dx) < 5) return;

    const span = drag.pageWidth * 1.15;
    let angle: number;
    if (drag.direction === 'forward') {
      const progress = Math.max(0, Math.min(1, -dx / span));
      angle = -progress * 180;
    } else {
      const progress = Math.max(0, Math.min(1, dx / span));
      angle = -180 + progress * 180;
    }

    setDrag((prev) => (prev ? { ...prev, angle, moved: true } : null));
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const dt = Math.max(16, performance.now() - drag.startTime);
    const dx = e.clientX - drag.startX;
    const velocity = dx / dt; // px/ms

    const committed =
      !drag.moved
        ? true // quick tap on the outer turn edge flips smoothly
        : drag.direction === 'forward'
          ? drag.angle < -48 || velocity < -0.45
          : drag.angle > -132 || velocity > 0.45;

    const { sheetIndex, direction, moved } = drag;
    if (moved) {
      justDraggedRef.current = true;
      window.setTimeout(() => {
        justDraggedRef.current = false;
      }, 100);
    }
    setDrag(null);

    if (committed) {
      launchSheetFlight(sheetIndex, direction);
      setSpread((curr) => (direction === 'forward' ? Math.min(TOTAL_SHEETS, curr + 1) : Math.max(0, curr - 1)));
    }
  };

  // Compute exact airtight z-index for each sheet
  const getSheetZIndex = (index: number): number => {
    if (drag && drag.sheetIndex === index) return 60;

    const flight = flights[index];
    if (flight) {
      if (flight.direction === 'forward') {
        return flight.phase === 'first' ? 40 - index : 20 + index;
      }
      return flight.phase === 'first' ? 40 + index : 20 + (TOTAL_SHEETS - index);
    }

    // Resting stacks
    if (index < spread) {
      return index + 1;
    }
    return TOTAL_SHEETS - index;
  };

  const getSheetAngle = (index: number): number => {
    if (drag && drag.sheetIndex === index) return drag.angle;
    return index < spread ? -180 : 0;
  };

  const getSheetTurnLight = (index: number): number => {
    if (drag && drag.sheetIndex === index) {
      return Number(Math.sin((-drag.angle / 180) * Math.PI).toFixed(3));
    }
    return flights[index] ? 0.65 : 0;
  };

  // Build physical sheets (Front = Recto, Back = Verso)
  const sheets = useMemo(() => {
    const [p1, p2, p3] = NOTEBOOK_CONTENT.projects;
    return [
      {
        frontIsCover: true,
        front: (
          <FrontCover
            onOpen={() => {
              if (justDraggedRef.current) return;
              goToSpread(1, 1);
            }}
          />
        ),
        back: <InsideCover onJumpToSpread={(s, mp) => goToSpread(s, mp)} />,
      },
      {
        front: <AboutPage />,
        back: <ProjectLeftPage project={p1} />,
      },
      {
        front: <ProjectRightPage project={p1} onNavigateHash={navigateHash} />,
        back: <ProjectLeftPage project={p2} />,
      },
      {
        front: <ProjectRightPage project={p2} onNavigateHash={navigateHash} />,
        back: <ProjectLeftPage project={p3} />,
      },
      {
        front: <ProjectRightPage project={p3} onNavigateHash={navigateHash} />,
        back: <ExperienceLeftPage />,
      },
      {
        front: <ExperienceRightPage />,
        back: <ContactPage />,
      },
      {
        backIsCover: true,
        front: (
          <InsideBackCover
            onCloseBook={() => goToSpread(TOTAL_SHEETS, 13)}
            onReturnFront={() => goToSpread(0, 0)}
          />
        ),
        back: (
          <BackCover
            onReturnFront={() => goToSpread(0, 0)}
            onOpenLast={() => {
              if (justDraggedRef.current) return;
              goToSpread(TOTAL_SHEETS - 1, 12);
            }}
          />
        ),
      },
    ];
  }, [goToSpread, navigateHash]);

  // Mobile single-page ordered deck (14 crisp individual faces)
  const mobilePages = useMemo(() => {
    const [p1, p2, p3] = NOTEBOOK_CONTENT.projects;
    return [
      { label: 'Front Cover', node: <FrontCover onOpen={() => { setMobileAnim('next'); setMobilePage(1); }} /> },
      { label: 'Contents', node: <InsideCover onJumpToSpread={(s, mp) => goToSpread(s, mp)} /> },
      { label: 'About', node: <AboutPage /> },
      { label: 'Work I', node: <ProjectLeftPage project={p1} /> },
      { label: 'Work I · Exhibit', node: <ProjectRightPage project={p1} onNavigateHash={navigateHash} /> },
      { label: 'Work II', node: <ProjectLeftPage project={p2} /> },
      { label: 'Work II · Exhibit', node: <ProjectRightPage project={p2} onNavigateHash={navigateHash} /> },
      { label: 'Work III', node: <ProjectLeftPage project={p3} /> },
      { label: 'Work III · Exhibit', node: <ProjectRightPage project={p3} onNavigateHash={navigateHash} /> },
      { label: 'Experience', node: <ExperienceLeftPage /> },
      { label: 'Toolkit & Notes', node: <ExperienceRightPage /> },
      { label: 'Contact', node: <ContactPage /> },
      {
        label: 'Colophon',
        node: (
          <InsideBackCover
            onCloseBook={() => { setMobileAnim('next'); setMobilePage(13); }}
            onReturnFront={() => { setMobileAnim('prev'); setMobilePage(0); }}
          />
        ),
      },
      {
        label: 'Back Cover',
        node: (
          <BackCover
            onReturnFront={() => { setMobileAnim('prev'); setMobilePage(0); }}
            onOpenLast={() => { setMobileAnim('prev'); setMobilePage(12); }}
          />
        ),
      },
    ];
  }, [goToSpread, navigateHash]);

  // Mobile horizontal swipe
  const onMobileTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    mobileTouchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const onMobileTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = mobileTouchStartRef.current;
    const t = e.changedTouches[0];
    mobileTouchStartRef.current = null;
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.2) return;

    if (dx < 0 && mobilePage < mobilePages.length - 1) {
      setMobileAnim('next');
      setMobilePage((p) => p + 1);
    } else if (dx > 0 && mobilePage > 0) {
      setMobileAnim('prev');
      setMobilePage((p) => p - 1);
    }
  };

  const activeDesktopTab = getActiveTabForSpread(spread);
  const activeMobileTab = getActiveTabForMobilePage(mobilePage);

  // Dynamic fore-edge paper thickness (px)
  const leftStackPx = spread <= 1 ? 0 : Math.min(11, Math.round((spread - 1) * 1.8));
  const rightStackPx =
    spread >= TOTAL_SHEETS - 1 ? 0 : Math.min(11, Math.round((TOTAL_SHEETS - 1 - spread) * 1.8));

  const stackStyle = {
    '--left-stack': `${leftStackPx}px`,
    '--right-stack': `${rightStackPx}px`,
  } as CSSProperties;

  const currentMeta = SPREAD_META[spread] ?? SPREAD_META[0];
  const isClosedFront = spread === 0;
  const isClosedBack = spread === TOTAL_SHEETS;
  const isOpenSpread = !isClosedFront && !isClosedBack;

  return (
    <div className="desk">
      <a href="#notebook-main" className="skip-link visually-hidden">
        Skip to notebook
      </a>

      {/* Single centralized polite live region for page turns */}
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <header className="desk-header">
        <button
          type="button"
          className="desk-brand"
          onClick={() => goToSpread(0, 0)}
          aria-label="Return to James Geri notebook cover"
        >
          <span className="desk-brand-dot" aria-hidden="true" />
          <span>{NOTEBOOK_CONTENT.domain}</span>
        </button>

        <div className="desk-meta">
          <span>{isMobile ? mobilePages[mobilePage]?.label : currentMeta.label}</span>
          <span className="desk-kbd-hint" aria-hidden="true">
            <kbd>←</kbd>
            <kbd>→</kbd>
            <span>flip</span>
          </span>
        </div>
      </header>

      <main className="desk-main">
        <h1 id="notebook-main" tabIndex={-1} className="visually-hidden">
          James Geri — Composition Notebook Portfolio
        </h1>

        {/* Mobile section tabs */}
        <nav className="mobile-tabs" aria-label="Notebook sections">
          {SECTION_TABS.map((tab) => {
            const isActive = activeMobileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`mobile-tab${isActive ? ' is-active' : ''}`}
                style={{ '--tab-color': tab.color } as CSSProperties}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => goToSpread(tab.spreadIndex, tab.mobilePageIndex)}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop 3D Physical 2-Page Spread Composition Notebook */}
        <div className="book-viewport">
          <div
            ref={stageRef}
            className={`book-stage${isClosedFront ? ' is-closed-front' : ''}${isClosedBack ? ' is-closed-back' : ''}`}
            style={stackStyle}
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
          >
            {/* Ambient physical desk drop shadow */}
            <div
              className={`book-desk-shadow${isOpenSpread ? ' is-open' : ''}${isClosedFront ? ' is-closed-front' : ''}${isClosedBack ? ' is-closed-back' : ''}`}
              aria-hidden="true"
            />

            {/* Left & right stacked paper thickness */}
            <div
              className="page-stack page-stack--left"
              style={{ opacity: leftStackPx > 0 ? 1 : 0 }}
              aria-hidden="true"
            />
            <div
              className="page-stack page-stack--right"
              style={{ opacity: rightStackPx > 0 ? 1 : 0 }}
              aria-hidden="true"
            />

            {/* Right-edge colored stationery index dividers */}
            <nav
              className={`edge-tabs${isClosedBack ? ' is-hidden' : ''}`}
              aria-label="Notebook index tabs"
              aria-hidden={isClosedBack}
            >
              {SECTION_TABS.map((tab) => {
                const isActive = activeDesktopTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    className={`edge-tab${isActive ? ' is-active' : ''}`}
                    style={{ '--tab-color': tab.color } as CSSProperties}
                    aria-current={isActive ? 'page' : undefined}
                    tabIndex={isClosedBack ? -1 : undefined}
                    data-no-flip="true"
                    onClick={() => goToSpread(tab.spreadIndex, tab.mobilePageIndex)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Stitched spine center groove */}
            <div
              className={`book-spine-crease${isOpenSpread ? ' is-visible' : ''}`}
              aria-hidden="true"
            />

            {/* Physical 3D Sheets */}
            {sheets.map((sheet, idx) => {
              const isFrontVisible =
                idx === spread || (drag?.sheetIndex === idx && drag.angle > -90);
              const isBackVisible =
                idx === spread - 1 || (drag?.sheetIndex === idx && drag.angle <= -90);

              return (
                <Sheet
                  key={idx}
                  index={idx}
                  angle={getSheetAngle(idx)}
                  zIndex={getSheetZIndex(idx)}
                  isDragging={drag?.sheetIndex === idx}
                  turnLight={getSheetTurnLight(idx)}
                  frontVisible={isFrontVisible}
                  backVisible={isBackVisible}
                  frontIsCover={sheet.frontIsCover}
                  backIsCover={sheet.backIsCover}
                  front={sheet.front}
                  back={sheet.back}
                  onFlipNext={idx < TOTAL_SHEETS ? flipNext : undefined}
                  onFlipPrev={idx >= 0 ? flipPrev : undefined}
                />
              );
            })}
          </div>
        </div>

        {/* Mobile Single-Page Composition Notebook */}
        <div
          className="mobile-book-shell"
          onTouchStart={onMobileTouchStart}
          onTouchEnd={onMobileTouchEnd}
        >
          <div
            key={mobilePage}
            className={`mobile-page-card${mobileAnim ? ` anim-${mobileAnim}` : ''}`}
          >
            {mobilePages[mobilePage]?.node}
          </div>
        </div>
      </main>

      <footer className="desk-footer">
        <nav className="nav-controls" aria-label="Page navigation">
          <button
            type="button"
            className="nav-arrow-btn"
            aria-disabled={isMobile ? mobilePage === 0 : spread === 0}
            onClick={() => {
              if (isMobile) {
                if (mobilePage > 0) {
                  setMobileAnim('prev');
                  setMobilePage((p) => p - 1);
                }
              } else if (spread > 0) {
                flipPrev();
              }
            }}
          >
            <span aria-hidden="true">←</span>
            <span>Prev</span>
          </button>

          <div className="nav-dots" role="group" aria-label="Jump to spread">
            {SPREAD_META.map((m) => (
              <button
                key={m.hash}
                type="button"
                className={`nav-dot${spread === m.index ? ' is-active' : ''}`}
                aria-label={`Go to ${m.title}`}
                aria-current={spread === m.index ? 'page' : undefined}
                onClick={() => goToSpread(m.index)}
              />
            ))}
          </div>

          <span className="nav-mobile-count">
            {String(mobilePage + 1).padStart(2, '0')} / {String(mobilePages.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            className="nav-arrow-btn"
            aria-disabled={isMobile ? mobilePage === mobilePages.length - 1 : spread === TOTAL_SHEETS}
            onClick={() => {
              if (isMobile) {
                if (mobilePage < mobilePages.length - 1) {
                  setMobileAnim('next');
                  setMobilePage((p) => p + 1);
                }
              } else if (spread < TOTAL_SHEETS) {
                flipNext();
              }
            }}
          >
            <span>Next</span>
            <span aria-hidden="true">→</span>
          </button>
        </nav>
      </footer>
    </div>
  );
}
