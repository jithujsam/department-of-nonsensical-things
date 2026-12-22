export function DepartmentSeal({ size = 84, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`dept-seal ${className}`}
      aria-label="Official Seal of The Department of Nonsensical Things — Est. 1924 — Nothing Too Trivial"
      role="img"
    >
      <circle cx="60" cy="60" r="56" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="60" cy="60" r="49" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 2" />
      <circle cx="60" cy="60" r="34" stroke="currentColor" strokeWidth="1.1" />
      <path id="seal-top-arc" d="M 18 60 A 42 42 0 1 1 102 60" fill="none" />
      <path id="seal-bottom-arc" d="M 102 60 A 42 42 0 1 1 18 60" fill="none" />
      <text
        fill="currentColor"
        fontSize="6.1"
        fontFamily="'IBM Plex Mono', monospace"
        letterSpacing="1.35"
        fontWeight="600"
      >
        <textPath href="#seal-top-arc" startOffset="50%" textAnchor="middle">
          DEPT. OF NONSENSICAL THINGS
        </textPath>
      </text>
      <text
        fill="currentColor"
        fontSize="5.6"
        fontFamily="'IBM Plex Mono', monospace"
        letterSpacing="1.3"
        fontWeight="500"
      >
        <textPath href="#seal-bottom-arc" startOffset="50%" textAnchor="middle">
          EST. 1924 • NOTHING TOO TRIVIAL
        </textPath>
      </text>
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M45 66 H75" />
        <path d="M49 66 V52 L60 45 L71 52 V66" />
        <path d="M55 66 V57 H65 V66" />
        <circle cx="60" cy="39" r="2.2" fill="currentColor" />
        <path d="M43 71 H77" />
      </g>
    </svg>
  );
}
