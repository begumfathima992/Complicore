import { useEffect, useRef } from 'react';
import Reveal from './Reveal';
import { BellIcon } from './Icons';

// Placeholder rows only - no invented employee names, just a status dot
// and a skeleton bar of varying width so the row still reads as a list.
const EMPLOYEE_ROWS = [
  { status: 'ok', width: '70%' },
  { status: 'warn', width: '55%' },
  { status: 'ok', width: '62%' },
];

const BARS = [38, 62, 48, 80, 58, 70];

// 2 * π * r, r=34 - the ring's stroke-dashoffset animates from this
// (fully hidden) down to a generic, mostly-filled level when it scrolls
// into view. Not a labelled statistic - just a visual, not a claimed figure.
const RING_CIRCUMFERENCE = 2 * Math.PI * 34;

/** The hero's "screenshot" - an invented, labelled mockup of the product, not a real screenshot or stock photo, and with no invented people or figures. */
export default function DashboardMockup() {
  const wrapRef = useRef(null);

  // Desktop-only, gentle mouse-parallax on the floating cards - skipped
  // entirely for touch devices and for prefers-reduced-motion, rather
  // than just not reacting to events that never fire anyway.
  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return undefined;

    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!supportsHover || reducedMotion) return undefined;

    const handleMove = (e) => {
      const rect = node.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      node.style.setProperty('--mkt-parallax-x', x.toFixed(3));
      node.style.setProperty('--mkt-parallax-y', y.toFixed(3));
    };
    const handleLeave = () => {
      node.style.setProperty('--mkt-parallax-x', 0);
      node.style.setProperty('--mkt-parallax-y', 0);
    };

    node.addEventListener('mousemove', handleMove);
    node.addEventListener('mouseleave', handleLeave);
    return () => {
      node.removeEventListener('mousemove', handleMove);
      node.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <Reveal as="div" className="mkt-hero-visual">
      <div ref={wrapRef} className="mkt-hero-visual-inner">
        <div className="mkt-mockup-window">
          <div className="mkt-mockup-topbar">
            <span />
            <span />
            <span />
          </div>
          <div className="mkt-mockup-body">
            <div className="mkt-mockup-sidebar" />
            <div className="mkt-mockup-main">
              <div className="mkt-mockup-row-head">Employees</div>
              {EMPLOYEE_ROWS.map((row, i) => (
                // eslint-disable-next-line react/no-array-index-key
                <div className="mkt-mockup-row" key={i}>
                  <span className="mkt-mockup-avatar" />
                  <span className="mkt-mockup-name">
                    <span className="mkt-skeleton" style={{ width: row.width }} />
                  </span>
                  <span className={`mkt-mockup-status mkt-mockup-status-${row.status}`} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mkt-float-card mkt-float-alert">
          <span className="mkt-float-alert-icon">
            <BellIcon width={16} height={16} />
          </span>
          <div>
            <strong>Visa expiry</strong>
            <span className="mkt-skeleton mkt-skeleton-light" style={{ width: 54, marginTop: 4 }} />
          </div>
        </div>

        <div className="mkt-float-card mkt-float-score">
          <svg className="mkt-score-ring" viewBox="0 0 80 80" aria-hidden="true">
            <circle className="mkt-score-ring-bg" cx="40" cy="40" r="34" />
            <circle
              className="mkt-score-ring-fill"
              cx="40"
              cy="40"
              r="34"
              style={{
                strokeDasharray: RING_CIRCUMFERENCE,
                strokeDashoffset: RING_CIRCUMFERENCE,
                '--mkt-ring-target': RING_CIRCUMFERENCE * 0.18,
              }}
            />
          </svg>
          <div className="mkt-score-label">
            <span>Compliance</span>
          </div>
        </div>

        <div className="mkt-float-card mkt-float-chart">
          <div className="mkt-chart-bars">
            {BARS.map((h, i) => (
              // eslint-disable-next-line react/no-array-index-key
              <span key={i} style={{ '--h': `${h}%` }} />
            ))}
          </div>
          <span className="mkt-chart-label">Attendance</span>
        </div>
      </div>
    </Reveal>
  );
}
