export function DepartmentSeal({ size = 84, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`dept-seal ${className}`}
      aria-label="Official Seal of The Department of Nonsensical Things"
      role="img"
    >
      <circle cx="60" cy="60" r="56" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
      <circle cx="60" cy="60" r="34" stroke="currentColor" strokeWidth="1" />
      <path
        id="seal-top-arc"
        d="M 18 60 A 42 42 0 1 1 102 60"
        fill="none"
      />
      <path
        id="seal-bottom-arc"
        d="M 102 60 A 42 42 0 1 1 18 60"
        fill="none"
      />
      <text
        fill="currentColor"
        fontSize="6.4"
        fontFamily="'IBM Plex Mono', monospace"
        letterSpacing="1.6"
        fontWeight="500"
      >
        <textPath href="#seal-top-arc" startOffset="50%" textAnchor="middle">
          DEPT. OF NONSENSICAL THINGS
        </textPath>
      </text>
      <text
        fill="currentColor"
        fontSize="5.8"
        fontFamily="'IBM Plex Mono', monospace"
        letterSpacing="1.5"
      >
        <textPath href="#seal-bottom-arc" startOffset="50%" textAnchor="middle">
          EST. UNCERTAIN • INDIA
        </textPath>
      </text>
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M46 66 H74" />
        <path d="M49 66 V52 L60 46 L71 52 V66" />
        <path d="M55 66 V57 H65 V66" />
        <circle cx="60" cy="40" r="2.2" fill="currentColor" />
        <path d="M44 71 H76" />
      </g>
    </svg>
  );
}
