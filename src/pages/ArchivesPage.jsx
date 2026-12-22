import { PREVIOUS_EDITIONS } from '../data/departmentData';

export function ArchivesPage() {
  return (
    <section className="section" style={{ borderBottom: 'none' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <span className="tag">Previous Editions</span>
            <h1 className="section-title" style={{ marginTop: 10 }}>
              Past &amp; upcoming drops
            </h1>
            <p className="section-sub">
              Each month ships with a new theme, color palette, and paper lineup. Displayed below
              are clearly marked sample edition mockups.
            </p>
          </div>
        </div>

        <div className="grid-3">
          {PREVIOUS_EDITIONS.map((ed) => (
            <article key={ed.id} className={`edition-card ${ed.tint}`}>
              <div className="edition-img-wrap">
                <span
                  className={`tag ${ed.isCurrent ? 'tag-marigold' : ''}`}
                  style={{ position: 'absolute', top: 12, left: 12, zIndex: 2 }}
                >
                  {ed.tag}
                </span>
                <img src={ed.image} alt={`${ed.month} — ${ed.title}`} />
              </div>
              <div className="edition-body">
                <span className="mono" style={{ fontSize: 11.5, color: 'var(--muted)' }}>
                  {ed.month}
                </span>
                <h2 style={{ fontSize: '1.35rem' }}>{ed.title}</h2>
                <p style={{ fontSize: 14.5, color: 'var(--ink-soft)' }}>{ed.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
