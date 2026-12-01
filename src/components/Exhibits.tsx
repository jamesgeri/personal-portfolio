import type { ExhibitKind } from '../data/notebook';

interface ExhibitVisualProps {
  kind: ExhibitKind;
  title: string;
  imageUrl?: string;
  imageAlt?: string;
}

export function ExhibitVisual({ kind, title, imageUrl, imageAlt }: ExhibitVisualProps) {
  if (imageUrl) {
    return <img src={imageUrl} alt={imageAlt ?? title} loading="lazy" />;
  }

  if (kind === 'valuation') {
    return (
      <svg
        viewBox="0 0 360 225"
        width="100%"
        height="100%"
        role="img"
        aria-label={`Illustration for ${title}: scenario valuation curves and driver tree`}
      >
        <title>{title} — Scenario Valuation Diagram</title>
        <rect width="360" height="225" fill="#f7f4ec" />
        {/* Fine architectural ledger grid */}
        <g stroke="#d5dde6" strokeWidth="0.8">
          <line x1="36" y1="32" x2="332" y2="32" />
          <line x1="36" y1="68" x2="332" y2="68" />
          <line x1="36" y1="104" x2="332" y2="104" />
          <line x1="36" y1="140" x2="332" y2="140" />
          <line x1="36" y1="176" x2="332" y2="176" />
          <line x1="96" y1="24" x2="96" y2="184" strokeDasharray="2 3" />
          <line x1="174" y1="24" x2="174" y2="184" strokeDasharray="2 3" />
          <line x1="252" y1="24" x2="252" y2="184" strokeDasharray="2 3" />
        </g>

        {/* Confidence band between upside and downside */}
        <path
          d="M 46 156 C 110 144, 175 112, 322 52 L 322 142 C 192 148, 120 156, 46 156 Z"
          fill="#243b55"
          opacity="0.08"
        />

        {/* Upside curve */}
        <path
          d="M 46 156 C 110 144, 175 112, 322 52"
          fill="none"
          stroke="#275340"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />
        {/* Base case curve */}
        <path
          d="M 46 156 C 116 147, 184 127, 322 92"
          fill="none"
          stroke="#1c3554"
          strokeWidth="2.4"
        />
        {/* Downside curve */}
        <path
          d="M 46 156 C 120 156, 192 148, 322 142"
          fill="none"
          stroke="#8c6026"
          strokeWidth="1.6"
          strokeDasharray="2 3"
        />

        {/* Axes */}
        <line x1="36" y1="24" x2="36" y2="184" stroke="#434b54" strokeWidth="1.2" />
        <line x1="36" y1="184" x2="332" y2="184" stroke="#434b54" strokeWidth="1.2" />

        {/* Data points on base curve */}
        {[
          [46, 156],
          [96, 149],
          [174, 130],
          [252, 110],
          [322, 92],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3.2" fill="#faf7f0" stroke="#1c3554" strokeWidth="1.8" />
        ))}

        {/* Labels */}
        <g fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#545e68">
          <text x="44" y="201">Q1</text>
          <text x="90" y="201">Q4</text>
          <text x="168" y="201">Q8</text>
          <text x="244" y="201">Q10</text>
          <text x="308" y="201">Q12</text>
          <text x="275" y="45" fill="#275340">UPSIDE</text>
          <text x="282" y="84" fill="#1c3554" fontWeight="500">BASE</text>
          <text x="266" y="135" fill="#8c6026">DOWNSIDE</text>
        </g>

        {/* Small annotation badge */}
        <rect x="48" y="34" width="114" height="36" rx="3" fill="#fffdf8" stroke="#c8d0d8" strokeWidth="0.9" />
        <text x="56" y="49" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#67707a">
          DRIVER SENSITIVITY
        </text>
        <text x="56" y="62" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#1c3554" fontWeight="500">
          Δ Margin ±150 bps
        </text>
      </svg>
    );
  }

  if (kind === 'fieldnote') {
    return (
      <svg
        viewBox="0 0 360 225"
        width="100%"
        height="100%"
        role="img"
        aria-label={`Illustration for ${title}: structured decision memo workflow`}
      >
        <title>{title} — Decision Journal Blueprint</title>
        <rect width="360" height="225" fill="#f7f4ec" />

        {/* Subtle dotted grid */}
        <defs>
          <pattern id="dotGrid" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.8" fill="#c7d0da" />
          </pattern>
        </defs>
        <rect width="360" height="225" fill="url(#dotGrid)" />

        {/* Three connected editorial cards */}
        {/* Card 1: Thesis */}
        <g>
          <rect x="24" y="38" width="94" height="122" rx="4" fill="#fffdf8" stroke="#1c3554" strokeWidth="1.2" />
          <rect x="24" y="38" width="94" height="22" rx="4" fill="#1c3554" />
          <text x="33" y="52" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#faf7f0">
            01 · THESIS
          </text>
          <line x1="34" y1="76" x2="106" y2="76" stroke="#1d2228" strokeWidth="1.4" />
          <line x1="34" y1="88" x2="98" y2="88" stroke="#8994a0" strokeWidth="1" />
          <line x1="34" y1="98" x2="104" y2="98" stroke="#8994a0" strokeWidth="1" />
          <line x1="34" y1="108" x2="86" y2="108" stroke="#8994a0" strokeWidth="1" />
          <rect x="34" y="124" width="60" height="18" rx="2" fill="#e8eef4" />
          <text x="41" y="136" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#1c3554">
            CONF: 70%
          </text>
        </g>

        {/* Connector arrow 1 -> 2 */}
        <line x1="118" y1="98" x2="134" y2="98" stroke="#434b54" strokeWidth="1.2" />
        <polygon points="133,94 140,98 133,102" fill="#434b54" />

        {/* Card 2: Signals */}
        <g>
          <rect x="140" y="38" width="94" height="122" rx="4" fill="#fffdf8" stroke="#275340" strokeWidth="1.2" />
          <rect x="140" y="38" width="94" height="22" rx="4" fill="#275340" />
          <text x="149" y="52" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#faf7f0">
            02 · SIGNALS
          </text>
          {[76, 98, 120].map((y, idx) => (
            <g key={idx}>
              <rect x="150" y={y - 6} width="9" height="9" rx="1.5" fill="none" stroke="#275340" strokeWidth="1.1" />
              {idx < 2 && (
                <path d={`M ${152} ${y - 2} l 2 2 l 4 -4`} fill="none" stroke="#275340" strokeWidth="1.2" />
              )}
              <line x1="165" y1={y - 1} x2={idx === 2 ? 212 : 222} y2={y - 1} stroke="#5f6973" strokeWidth="1.1" />
            </g>
          ))}
          <text x="150" y="145" fontFamily="IBM Plex Mono, monospace" fontSize="7.2" fill="#275340">
            PRE-MORTEM LOCK
          </text>
        </g>

        {/* Connector arrow 2 -> 3 */}
        <line x1="234" y1="98" x2="250" y2="98" stroke="#434b54" strokeWidth="1.2" />
        <polygon points="249,94 256,98 249,102" fill="#434b54" />

        {/* Card 3: Review */}
        <g>
          <rect x="256" y="38" width="80" height="122" rx="4" fill="#fffdf8" stroke="#8c6026" strokeWidth="1.2" />
          <rect x="256" y="38" width="80" height="22" rx="4" fill="#8c6026" />
          <text x="265" y="52" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#faf7f0">
            03 · LOG
          </text>
          {/* Calibration mini bars */}
          <rect x="268" y="122" width="10" height="20" rx="1" fill="#d8c3a0" />
          <rect x="284" y="106" width="10" height="36" rx="1" fill="#b48a4e" />
          <rect x="300" y="90" width="10" height="52" rx="1" fill="#8c6026" />
          <rect x="316" y="78" width="10" height="64" rx="1" fill="#1c3554" />
          <line x1="264" y1="142" x2="328" y2="142" stroke="#434b54" strokeWidth="0.9" />
        </g>

        {/* Feedback return loop */}
        <path
          d="M 296 160 L 296 186 L 71 186 L 71 164"
          fill="none"
          stroke="#67707a"
          strokeWidth="1.1"
          strokeDasharray="3 3"
        />
        <polygon points="67,167 71,160 75,167" fill="#67707a" />
        <text
          x="184"
          y="199"
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="7.8"
          fill="#545e68"
        >
          QUARTERLY CALIBRATION FEEDBACK LOOP
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 225"
      width="100%"
      height="100%"
      role="img"
      aria-label={`Illustration for ${title}: peer cohort margin and return profile`}
    >
      <title>{title} — Peer Cohort Margin &amp; Return Profile</title>
      <rect width="360" height="225" fill="#f7f4ec" />

      {/* Horizontal ledger guides */}
      <g stroke="#d8dfe7" strokeWidth="0.8">
        <line x1="48" y1="36" x2="330" y2="36" />
        <line x1="48" y1="72" x2="330" y2="72" />
        <line x1="48" y1="108" x2="330" y2="108" />
        <line x1="48" y1="144" x2="330" y2="144" />
        <line x1="48" y1="180" x2="330" y2="180" />
      </g>

      {/* Axes */}
      <line x1="48" y1="26" x2="48" y2="180" stroke="#434b54" strokeWidth="1.2" />
      <line x1="48" y1="180" x2="330" y2="180" stroke="#434b54" strokeWidth="1.2" />

      {/* Median reference line */}
      <line x1="48" y1="98" x2="330" y2="98" stroke="#752d35" strokeWidth="1" strokeDasharray="4 3" />
      <text x="278" y="92" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#752d35">
        PEER MEDIAN
      </text>

      {/* Range whiskers & quartile boxes */}
      {[
        { x: 86, low: 158, q1: 142, q3: 106, high: 88, label: 'COHORT A', accent: '#6d7b8a' },
        { x: 146, low: 148, q1: 126, q3: 84, high: 64, label: 'COHORT B', accent: '#275340' },
        { x: 206, low: 132, q1: 104, q3: 56, high: 40, label: 'TOP QUART.', accent: '#1c3554' },
        { x: 266, low: 162, q1: 144, q3: 112, high: 94, label: 'LEGACY', accent: '#8c6026' },
      ].map((col, idx) => (
        <g key={idx}>
          <line x1={col.x} y1={col.high} x2={col.x} y2={col.low} stroke={col.accent} strokeWidth="1.3" />
          <line x1={col.x - 8} y1={col.high} x2={col.x + 8} y2={col.high} stroke={col.accent} strokeWidth="1.3" />
          <line x1={col.x - 8} y1={col.low} x2={col.x + 8} y2={col.low} stroke={col.accent} strokeWidth="1.3" />
          <rect
            x={col.x - 16}
            y={col.q3}
            width="32"
            height={col.q1 - col.q3}
            rx="2"
            fill={col.accent}
            opacity="0.18"
            stroke={col.accent}
            strokeWidth="1.4"
          />
          <line
            x1={col.x - 16}
            y1={(col.q1 + col.q3) / 2}
            x2={col.x + 16}
            y2={(col.q1 + col.q3) / 2}
            stroke={col.accent}
            strokeWidth="2"
          />
          <text
            x={col.x}
            y="196"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="7.4"
            fill="#545e68"
          >
            {col.label}
          </text>
        </g>
      ))}

      <text x="16" y="40" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#67707a">
        30%
      </text>
      <text x="16" y="112" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#67707a">
        15%
      </text>
      <text x="20" y="182" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#67707a">
        0%
      </text>
    </svg>
  );
}
