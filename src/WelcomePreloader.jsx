import { useEffect, useId, useRef, useState } from "react";

const GREETINGS = ["Hello", "নমস্কার", "नमस्ते", "Hola", "Bonjour", "Welcome"];
const PROGRESS_DURATION_MS = 1550;
const HOLD_AT_COMPLETE_MS = 180;
const CURTAIN_EXIT_MS = 850;

/**
 * Renders the layered orbital "C" SVG emblem for Cyrus Web Services.
 * Uses a unique per-instance ID so multiple placements never share clipPath IDs.
 */
export function BrandMark({ className = "brand-svg" }) {
  const id = useId();
  const outerId = `${id}-outer`;
  const sweepId = `${id}-sweep`;
  const navyId = `${id}-navy`;
  const clipId = `${id}-clip`;

  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={outerId} x1="14" y1="8" x2="48" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#19A8FF" />
          <stop offset="55%" stopColor="#0867F2" />
          <stop offset="100%" stopColor="#1598FF" />
        </linearGradient>
        <linearGradient id={sweepId} x1="48" y1="10" x2="12" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22B2FF" />
          <stop offset="60%" stopColor="#0867F2" />
          <stop offset="100%" stopColor="#054ED1" />
        </linearGradient>
        <linearGradient id={navyId} x1="22" y1="42" x2="54" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#07143B" />
          <stop offset="100%" stopColor="#0B2D82" />
        </linearGradient>
        <clipPath id={clipId}>
          <path d="M53.2 17.4 A24.5 24.5 0 1 0 53.2 46.6 L43.4 39.2 A12.2 12.2 0 1 1 43.4 24.8 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="4" y="4" width="56" height="56" fill={`url(#${outerId})`} />
        <path d="M55 15 C42 5, 16 10, 11 32 C7 49, 20 58, 33 58 C18 53, 14 39, 18 26 C22 14, 38 11, 55 21 Z" fill={`url(#${sweepId})`} />
        <path d="M21 44 C26 53, 41 53, 55 44 L45 36 C37 42, 27 42, 21 34 Z" fill={`url(#${navyId})`} />
        <path d="M11 36 C12 52, 28 60, 48 52 C51 50, 54 48, 55 45 C42 53, 25 53, 17 41 Z" fill={`url(#${outerId})`} opacity="0.92" />
      </g>
    </svg>
  );
}

/**
 * Full-viewport initial welcome curtain (~2.6s) with multilingual greetings,
 * smoothed loading percentage, and curved upward reveal.
 */
export function WelcomePreloader({ onRevealStart, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);
  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);
  onRevealStartRef.current = onRevealStart;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced) {
      setProgress(100);
      setGreetingIndex(GREETINGS.length - 1);
      onRevealStartRef.current?.();
      const quickTimer = window.setTimeout(() => {
        setDone(true);
        onCompleteRef.current?.();
      }, 150);
      return () => window.clearTimeout(quickTimer);
    }

    let rafId = 0;
    let holdTimer = 0;
    let exitTimer = 0;
    const start = performance.now();

    const greetingTimers = GREETINGS.slice(1).map((_, idx) => {
      const delay = 320 + idx * 250;
      return window.setTimeout(() => setGreetingIndex(idx + 1), delay);
    });

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / PROGRESS_DURATION_MS);
      // Ease-out cubic for natural deceleration approaching 100%
      const eased = 1 - Math.pow(1 - ratio, 3);
      const nextValue = Math.min(100, Math.round(eased * 100));
      setProgress(nextValue);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setGreetingIndex(GREETINGS.length - 1);
        holdTimer = window.setTimeout(() => {
          setExiting(true);
          onRevealStartRef.current?.();
          exitTimer = window.setTimeout(() => {
            setDone(true);
            onCompleteRef.current?.();
          }, CURTAIN_EXIT_MS + 60);
        }, HOLD_AT_COMPLETE_MS);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
      greetingTimers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={exiting ? "welcome-curtain is-exiting" : "welcome-curtain"}
      role="status"
      aria-live="polite"
      aria-label="Loading Cyrus Web Services"
    >
      <div className="welcome-halo" aria-hidden="true" />

      <div className="welcome-center">
        <p className="welcome-greeting" key={GREETINGS[greetingIndex]}>
          {GREETINGS[greetingIndex]}
        </p>

        <div className="welcome-brand">
          <span className="welcome-mark">
            <BrandMark />
          </span>
          <div>
            <strong>Cyrus Web Services</strong>
            <span>cyruswebservices.com</span>
          </div>
        </div>
      </div>

      <div className="welcome-footer">
        <div className="welcome-counter">
          <span className="welcome-label">Loading</span>
          <span className="welcome-percent">{progress}%</span>
        </div>
        <div className="welcome-track" aria-hidden="true">
          <div className="welcome-bar" style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      </div>

      <svg
        className="welcome-curve"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d={exiting ? "M0 0 L1440 0 L1440 0 Q720 0 0 0 Z" : "M0 0 L1440 0 L1440 12 Q720 160 0 12 Z"}
        />
      </svg>
    </div>
  );
}
