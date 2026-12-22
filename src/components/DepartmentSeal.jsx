export function DepartmentSeal({ size = 84, className = '', onDark = false }) {
  if (onDark) {
    return (
      <div
        className={className}
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          background: '#f6f2e8',
          padding: 4,
          display: 'grid',
          placeItems: 'center',
          border: '1.5px solid #161614',
          flexShrink: 0,
        }}
      >
        <img
          src="/images/dnt-stamp.png"
          alt="Official Seal of The Department of Nonsensical Things — Estd. 1924, New Delhi — Nothing Too Trivial"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            borderRadius: '50%',
            mixBlendMode: 'multiply',
          }}
        />
      </div>
    );
  }

  return (
    <img
      src="/images/dnt-stamp.png"
      alt="Official Seal of The Department of Nonsensical Things — Estd. 1924, New Delhi — Nothing Too Trivial"
      width={size}
      height={size}
      className={className}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        mixBlendMode: 'multiply',
        flexShrink: 0,
      }}
    />
  );
}
