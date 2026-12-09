/**
 * Original abstract SVG illustrations, one per capability card - not
 * photos. No real people, faces, or logos; every shape is geometric and
 * drawn in the three site colours (#515B6B, #3E4652, #FFE4C4). Each is
 * paired with a dark overlay in CSS, so these only need to read as
 * abstract shapes, not fine detail.
 */
const VB = '0 0 400 260';

export function WorkforceIllustration() {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="260" fill="#515b6b" />
      <circle cx="80" cy="190" r="90" fill="#3e4652" />
      <circle cx="340" cy="40" r="70" fill="#3e4652" opacity="0.6" />
      {[70, 160, 250, 330].map((x, i) => (
        <g key={x} opacity={i === 1 ? 1 : 0.7}>
          <circle cx={x} cy={120 - (i % 2) * 14} r={i === 1 ? 26 : 20} fill="#ffe4c4" />
          <rect x={x - (i === 1 ? 30 : 24)} y={(i === 1 ? 150 : 144) - (i % 2) * 14} width={i === 1 ? 60 : 48} height={70} rx="24" fill="#ffe4c4" />
        </g>
      ))}
    </svg>
  );
}

export function DocumentsIllustration() {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="260" fill="#3e4652" />
      <circle cx="40" cy="40" r="110" fill="#515b6b" opacity="0.7" />
      <rect x="110" y="40" width="130" height="180" rx="14" fill="#515b6b" transform="rotate(-8 175 130)" />
      <rect x="160" y="55" width="130" height="180" rx="14" fill="#ffe4c4" transform="rotate(6 225 145)" />
      <circle cx="225" cy="110" r="22" fill="#3e4652" transform="rotate(6 225 145)" />
      <path d="M213 110l9 9 15-18" stroke="#ffe4c4" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="rotate(6 225 145)" />
    </svg>
  );
}

export function ExpiryIllustration() {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="260" fill="#515b6b" />
      <circle cx="330" cy="200" r="100" fill="#3e4652" opacity="0.7" />
      <circle cx="170" cy="130" r="86" fill="#ffe4c4" />
      <circle cx="170" cy="130" r="86" fill="none" stroke="#3e4652" strokeWidth="6" />
      <line x1="170" y1="130" x2="170" y2="78" stroke="#3e4652" strokeWidth="7" strokeLinecap="round" />
      <line x1="170" y1="130" x2="206" y2="130" stroke="#3e4652" strokeWidth="7" strokeLinecap="round" />
      <circle cx="284" cy="64" r="34" fill="#3e4652" />
      <path d="M270 64a14 14 0 0128 0c0 10 5 13 7 16h-42c2-3 7-6 7-16z" fill="#ffe4c4" />
      <circle cx="284" cy="84" r="4" fill="#ffe4c4" />
    </svg>
  );
}

export function AttendanceIllustration() {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="260" fill="#3e4652" />
      <circle cx="60" cy="210" r="120" fill="#515b6b" opacity="0.7" />
      {[
        { x: 120, h: 70 },
        { x: 170, h: 110 },
        { x: 220, h: 90 },
        { x: 270, h: 150 },
        { x: 320, h: 120 },
      ].map((bar) => (
        <rect key={bar.x} x={bar.x} y={220 - bar.h} width="34" height={bar.h} rx="8" fill="#ffe4c4" />
      ))}
      <line x1="90" y1="220" x2="360" y2="220" stroke="#515b6b" strokeWidth="4" />
    </svg>
  );
}

export function OnboardingIllustration() {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="260" fill="#515b6b" />
      <circle cx="350" cy="30" r="90" fill="#3e4652" opacity="0.6" />
      <rect x="60" y="60" width="220" height="150" rx="16" fill="#ffe4c4" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="88" y={96 + i * 30} width="18" height="18" rx="5" fill={i < 3 ? '#3e4652' : 'none'} stroke="#3e4652" strokeWidth="2" />
          {i < 3 && <path d={`M92 ${105 + i * 30}l4 4 8-9`} stroke="#ffe4c4" strokeWidth="3" fill="none" strokeLinecap="round" />}
          <rect x="118" y={99 + i * 30} width="130" height="10" rx="5" fill="#3e4652" opacity="0.35" />
        </g>
      ))}
    </svg>
  );
}

export function ReportingIllustration() {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="260" fill="#3e4652" />
      <circle cx="320" cy="210" r="110" fill="#515b6b" opacity="0.7" />
      <rect x="70" y="50" width="170" height="140" rx="14" fill="#515b6b" transform="rotate(-4 155 120)" />
      <rect x="95" y="70" width="170" height="140" rx="14" fill="#ffe4c4" />
      {[60, 95, 130, 165].map((h, i) => (
        <rect key={h} x={120 + i * 32} y={190 - h * 0.6} width="18" height={h * 0.6} rx="4" fill="#3e4652" opacity={0.5 + i * 0.15} />
      ))}
    </svg>
  );
}
