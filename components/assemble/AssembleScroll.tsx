'use client';
import './assemble.css';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { usePinnedProgress } from './usePinnedProgress';
import { useReducedMotion, type ReducedMotionMode } from './useReducedMotion';
import { assembleT, frameTransform, pieceState, type AssembleFrom } from './assembleGeometry';

export interface AssembleStep {
  id: string;
  /** Short name for the step list. */
  label: string;
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
}

export interface AssemblePiece {
  id: string;
  /** The piece of UI (a sidebar, a chart card, a table, a toast…). */
  content: ReactNode;
  /** Resting place inside the frame in %: [left, top, width, height]. */
  rect: [number, number, number, number];
  /** Index of the step at which this piece is in place. 0 = there from the start. */
  step: number;
  /** Where it flies in from. Default: from below and towards the viewer. */
  from?: AssembleFrom;
  /** Stacking order inside the frame. */
  z?: number;
}

export interface AssembleScrollProps {
  steps: AssembleStep[];
  pieces: AssemblePiece[];
  /** Frame aspect ratio (width / height). Default 16 / 10. */
  aspect?: number;
  /** Degrees the product leans back before it is assembled. Default 22. */
  tilt?: number;
  /** Viewports of scrolling per step. Default 1. */
  distance?: number;
  /** Scrub smoothing in seconds. Default 0.6. */
  scrub?: number;
  /** Settle on whole steps when scrolling stops. Default true. */
  snap?: boolean;
  /** Accent for the progress bar and the active step. Default the theme accent. */
  accent?: string;
  /** Background of the frame (the app window). */
  frameBackground?: string;
  scroller?: string | HTMLElement;
  reducedMotion?: ReducedMotionMode;
  label?: string;
  onChange?: (index: number) => void;
  className?: string;
  style?: CSSProperties;
}

/**
 * EXTRA — Assemble Scroll
 *
 * A product builds itself while you scroll: its pieces of UI (sidebar, cards, chart, table,
 * notifications) fly in from depth and lock into place step by step, while the frame
 * settles from a tilted 3D view to flat and the copy beside it walks through the features.
 * Pure DOM + CSS 3D: the pieces are real, accessible UI. Pinning, snapping and step jumps
 * come from usePinnedProgress; reduced motion shows each step's pieces without flight.
 */
export function AssembleScroll({
  steps,
  pieces,
  aspect = 16 / 10,
  tilt = 22,
  distance = 1,
  scrub = 0.6,
  snap = true,
  accent = 'var(--imperial-accent, #c9a96e)',
  frameBackground = '#0f1014',
  scroller,
  reducedMotion = 'auto',
  label = 'Product tour',
  onChange,
  className,
  style,
}: AssembleScrollProps) {
  const reduced = useReducedMotion(reducedMotion);
  const count = steps.length;
  const last = Math.max(0, count - 1);
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const activeRef = useRef(0);
  const sizeRef = useRef({ w: 1, h: 1 });
  const [active, setActive] = useState(0);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  /** Writes every piece's flight, the frame tilt and the progress bar for a progress value. */
  const apply = useCallback(
    (p: number) => {
      const frame = frameRef.current;
      if (!frame) return;
      frame.style.setProperty('transform', reduced ? 'none' : frameTransform(p, last, tilt));
      frame.querySelectorAll<HTMLElement>('[data-assemble-piece]').forEach((el) => {
        const step = Number(el.dataset.step ?? 0);
        if (reduced) {
          el.style.setProperty('transform', 'none');
          el.style.setProperty('opacity', step <= Math.round(p) ? '1' : '0');
          return;
        }
        const piece = pieces.find((x) => x.id === el.dataset.assemblePiece);
        const s = pieceState(piece?.from, assembleT(p, step), sizeRef.current);
        el.style.setProperty('transform', s.transform);
        el.style.setProperty('opacity', String(s.opacity));
      });
      barRef.current?.style.setProperty('transform', `scaleX(${last ? p / last : 1})`);
    },
    [last, pieces, reduced, tilt],
  );

  const report = useCallback(
    (p: number) => {
      progressRef.current = p;
      const i = Math.min(last, Math.max(0, Math.round(p)));
      if (i === activeRef.current) return;
      activeRef.current = i;
      setActive(i);
      onChangeRef.current?.(i);
    },
    [last],
  );

  const pinned = usePinnedProgress({
    rootRef,
    stageRef,
    count,
    distance,
    scrub,
    snap,
    scroller,
    reduced,
    onProgress: (p) => {
      apply(p);
      report(p);
    },
  });

  // Keep the frame size current for the flight maths.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const measure = () => {
      sizeRef.current = { w: frame.offsetWidth || 1, h: frame.offsetHeight || 1 };
      apply(progressRef.current);
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(frame);
    return () => ro.disconnect();
  }, [apply]);

  return (
    <section
      ref={rootRef}
      className={className}
      data-imperial-assemble
      data-active-step={active}
      data-reduced={reduced || undefined}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      // No fixed height: the pin spacer around the 100svh stage pushes the page down.
      style={{ position: 'relative', ...style, ['--assemble-accent' as string]: accent }}
    >
      <div ref={stageRef} data-assemble-stage>
        <div data-assemble-copy>
          {steps.map((step, i) => (
            <div
              key={step.id}
              data-assemble-step
              data-active={i === active || undefined}
              role="group"
              aria-roledescription="step"
              aria-label={`${i + 1} of ${count}: ${step.label}`}
              aria-hidden={i !== active}
            >
              {step.eyebrow ? <p data-assemble-eyebrow>{step.eyebrow}</p> : null}
              <h3 data-assemble-title>{step.title}</h3>
              {step.text ? <p data-assemble-text>{step.text}</p> : null}
            </div>
          ))}
          <nav data-assemble-nav aria-label="Steps">
            <div data-assemble-track aria-hidden>
              <div ref={barRef} data-assemble-bar />
            </div>
            <ol>
              {steps.map((step, i) => (
                <li key={step.id}>
                  <button
                    type="button"
                    data-active={i === active || undefined}
                    aria-current={i === active ? 'step' : undefined}
                    onClick={() => pinned.goTo(i)}
                  >
                    <span data-assemble-index aria-hidden>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {step.label}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
        <div data-assemble-viewport>
          <div
            ref={frameRef}
            data-assemble-frame
            style={{ aspectRatio: String(aspect), background: frameBackground }}
          >
            {pieces.map((piece) => {
              const [left, top, width, height] = piece.rect;
              return (
                <div
                  key={piece.id}
                  data-assemble-piece={piece.id}
                  data-step={piece.step}
                  aria-hidden={piece.step > active}
                  inert={piece.step > active}
                  style={{
                    position: 'absolute',
                    left: `${left}%`,
                    top: `${top}%`,
                    width: `${width}%`,
                    height: `${height}%`,
                    zIndex: piece.z ?? 1,
                    opacity: piece.step === 0 ? 1 : 0,
                  }}
                >
                  {piece.content}
                </div>
              );
            })}
          </div>
        </div>
        <div
          aria-live="polite"
          aria-atomic="true"
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            overflow: 'hidden',
            clip: 'rect(0 0 0 0)',
            whiteSpace: 'nowrap',
          }}
        >
          {steps[active] ? `Step ${active + 1} of ${count}: ${steps[active]!.label}` : ''}
        </div>
      </div>
    </section>
  );
}
