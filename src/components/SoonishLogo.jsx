/**
 * Custom SOONISH wordmark featuring connected OO infinity-inspired loops.
 */
export function SoonishLogo({ height = 28, color = '#171717', accent = '#304FFE' }) {
  return (
    <span
      className="soonish-wordmark"
      aria-label="SOONISH"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1,
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 700,
        fontSize: `${height}px`,
        lineHeight: 1,
        letterSpacing: '-0.04em',
        color,
      }}
    >
      <span>S</span>
      <svg
        width={height * 1.56}
        height={height * 0.86}
        viewBox="0 0 78 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ display: 'inline-block', margin: '0 -1px', flexShrink: 0 }}
      >
        <path
          d="M21 7C12.7157 7 6 13.268 6 21C6 28.732 12.7157 35 21 35C29.2843 35 33.5 27.5 39 21C44.5 14.5 48.7157 7 57 7C65.2843 7 72 13.268 72 21C72 28.732 65.2843 35 57 35C48.7157 35 44.5 27.5 39 21C33.5 14.5 29.2843 7 21 7Z"
          stroke={accent}
          strokeWidth="8.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="21" cy="21" r="3" fill={color} />
        <circle cx="57" cy="21" r="3" fill={color} />
      </svg>
      <span>NISH</span>
    </span>
  );
}
