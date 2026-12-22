/**
 * SOONISH wordmark featuring the smooth continuous connected-OO ribbon loop.
 * No central dots, no decorative terminals.
 */
export function SoonishLogo({ height = 24, color = '#22271D', accent = '#596B45' }) {
  return (
    <span
      className="soonish-wordmark"
      aria-label="SOONISH"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        fontWeight: 700,
        fontSize: `${height}px`,
        lineHeight: 1,
        letterSpacing: '-0.03em',
        color,
      }}
    >
      <span>S</span>
      <svg
        width={height * 1.48}
        height={height * 0.72}
        viewBox="0 0 84 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ display: 'inline-block', margin: '0 0.02em', flexShrink: 0 }}
      >
        <path
          d="M22 9C14.5 9 9 13.8 9 20C9 26.2 14.5 31 22 31C30.5 31 36 25.2 42 20C48 14.8 53.5 9 62 9C69.5 9 75 13.8 75 20C75 26.2 69.5 31 62 31C53.5 31 48 25.2 42 20C36 14.8 30.5 9 22 9Z"
          stroke={accent}
          strokeWidth="6.8"
          strokeLinejoin="round"
        />
      </svg>
      <span>NISH</span>
    </span>
  );
}
