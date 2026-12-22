import { useEffect, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Mail, Sparkles } from 'lucide-react';
import {
  ARCHIVE_TIMELINE,
  EMPLOYEES,
  ENVELOPE_CATEGORIES,
  FAQ_ITEMS,
  FOUNDING_BATCH,
} from '../data/departmentData';
import { SoonishLogo } from '../components/SoonishLogo';

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState(ENVELOPE_CATEGORIES[0].key);
  const [stampKey, setStampKey] = useState(0);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [showIntegrationNote, setShowIntegrationNote] = useState(false);

  const currentItem =
    ENVELOPE_CATEGORIES.find((item) => item.key === activeCategory) || ENVELOPE_CATEGORIES[0];

  const handleSelectCategory = (key) => {
    setActiveCategory(key);
    setStampKey((k) => k + 1);
  };

  useEffect(() => {
    const targets = document.querySelectorAll('.archive-card, .pin-card, .contents-showcase, .recruitment-notice');
    targets.forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* =================================================================
          SECTION 1: HERO — INTERACTIVE ENVELOPE
          ================================================================= */}
      <section className="hero" id="top">
        <div className="container hero-grid">
          <div>
            <div className="hero-dept">
              <span className="eyebrow-dot" />
              <span>The Department of Miscellaneous Affairs</span>
            </div>

            <h1 className="hero-title">
              A little envelope. A whole lot of curiosity.
            </h1>

            <p className="hero-copy">
              From a forgotten corner of the government comes a department trying to reclaim its
              former glory. They’ve decided to start sending out monthly correspondence filled with
              curious stories, unusual discoveries, little puzzles and things worth keeping.
            </p>
            <p className="hero-copy">
              They could have used email. But they haven’t quite figured that out yet.
            </p>
            <p className="hero-copy" style={{ fontWeight: 500, color: 'var(--ink)' }}>
              So, every month, a little piece of their world arrives at your doorstep.
            </p>

            <div className="hero-cta-row">
              <a href="#join" className="btn btn-primary">
                Join the mail club <ArrowRight size={17} />
              </a>
              <div className="hero-price">
                ₹499 <span>/ month</span>
              </div>
            </div>

            <div style={{ marginTop: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
              <span className="crooked-stamp">Founding Batch: 10</span>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>
                First dispatch: 10 January 2027
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <button
              type="button"
              onClick={() => setEnvelopeOpen((o) => !o)}
              aria-label={envelopeOpen ? 'Close envelope note' : 'Peek inside the envelope'}
              style={{
                display: 'block',
                width: '100%',
                padding: 0,
                background: 'none',
                border: 'none',
                textAlign: 'left',
              }}
            >
              <div className="envelope-frame">
                <img
                  src="/images/dma-hero-envelope.jpg"
                  alt="An open kraft brown envelope spilling olive green mini-zines, postcards, puzzles, twine-tied booklets, and a rubber stamp"
                />
              </div>
              <div className="hero-stamp-meta">
                {envelopeOpen ? 'STAMPED · PEEKING INSIDE' : 'CLICK TO PEEK INSIDE ↗'}
              </div>
            </button>

            {envelopeOpen && (
              <div className="secret-note">
                “Enclosed: one letter from the desk of the Department Head, three things you didn’t
                know you needed to read, and a very politely crooked stamp.” — <em>R.N.</em>
              </div>
            )}

            <div className="hero-seal-badge" aria-hidden="true">
              <img
                src="/images/dnt-stamp.png"
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply', borderRadius: '50%' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: EXPLORE THE DEPARTMENT — ARCHIVE & REDACTED NOTE
          ================================================================= */}
      <section className="section section-raised" id="department">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                <span>Room 02 · Archive Record</span>
              </div>
              <h2 className="section-title">Explore the department</h2>
            </div>
            <span className="crooked-stamp kraft">File Status: Forgotten</span>
          </div>

          <p className="section-sub">
            An imaginary government department that quietly slipped off the official map—{' '}
            <button
              type="button"
              onClick={() => setRevealed((r) => !r)}
              className={`redacted${revealed ? ' revealed' : ''}`}
              style={{ border: 'none', font: 'inherit' }}
              title="Click to reveal redacted note"
            >
              somewhere between a misplaced stapler and an extended tea break
            </button>
            . Click the blacked-out text to inspect the margin note.
          </p>

          <div className="archive-grid">
            {ARCHIVE_TIMELINE.map((entry) => (
              <article key={entry.ref} className="archive-card">
                <div className="archive-ref">{entry.ref}</div>
                <h3>{entry.title}</h3>
                <p>{entry.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: MEET THE EMPLOYEES — STAFF NOTICEBOARD
          ================================================================= */}
      <section className="section" id="employees">
        <div className="container">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>Room 03 · Staff Noticeboard</span>
          </div>
          <h2 className="section-title">Meet the employees</h2>
          <p className="section-sub">
            Pinned directly from the corridor noticeboard. Every monthly envelope carries a letter
            from the Department Head alongside one small contribution from each of these four.
          </p>

          <div className="noticeboard-grid">
            {EMPLOYEES.map((emp) => (
              <article key={emp.id} className="pin-card">
                <span className="tape-strip" aria-hidden="true" />
                <div className="pin-portrait">
                  <img src={emp.portrait} alt={`Illustrated portrait of ${emp.name}`} />
                </div>
                <h3 style={{ fontSize: '1.22rem' }}>{emp.name}</h3>
                <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--kraft-deep)', marginTop: '0.2rem' }}>
                  {emp.role}
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', marginTop: '0.55rem' }}>
                  <strong>Habit:</strong> {emp.habit}
                </p>
                <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
                  <strong>Desk object:</strong> {emp.object}
                </p>
                <p className="hand-note">{emp.line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: WHAT'S INSIDE — UNBOXING DESK
          ================================================================= */}
      <section className="section section-tint" id="inside">
        <div className="container">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>Room 04 · The Unboxing Desk</span>
          </div>
          <h2 className="section-title">What’s inside the envelope?</h2>
          <p className="section-sub">
            Pick a folder below to inspect what lands on your doorstep each month.
          </p>

          <div className="contents-tabs" role="tablist" aria-label="Envelope contents">
            {ENVELOPE_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.key}
                className={`contents-tab${activeCategory === cat.key ? ' active' : ''}`}
                onClick={() => handleSelectCategory(cat.key)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="contents-showcase" role="tabpanel">
            <div className="contents-photo">
              <img src={currentItem.image} alt={`${currentItem.label} — ${currentItem.title}`} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                <span className="tag tag-kraft">{currentItem.itemTag}</span>
                <span key={stampKey} className="crooked-stamp animated">
                  Approved · {currentItem.label}
                </span>
              </div>
              <h3 style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)', marginTop: '0.95rem' }}>
                {currentItem.title}
              </h3>
              <p style={{ marginTop: '0.85rem', fontSize: '1.02rem', color: 'var(--ink-soft)', lineHeight: 1.65 }}>
                {currentItem.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5: RECRUITMENT NOTICE (FOUNDING 10)
          ================================================================= */}
      <section className="section" id="join">
        <div className="container">
          <div className="recruitment-notice">
            <div>
              <span className="crooked-stamp">Official Recruitment Notice</span>
              <h2 className="section-title" style={{ marginTop: '1.15rem' }}>
                The department is looking for its first 10 correspondents.
              </h2>
              <p className="section-sub">
                Help this forgotten institution regain its former glory. Our first batch is strictly
                limited to 10 subscribers, with inaugural envelopes dispatched on{' '}
                <strong>{FOUNDING_BATCH.firstDispatchDate}</strong>.
              </p>

              <div className="founding-specs">
                <div>
                  <div className="spec-label">Price</div>
                  <div className="spec-val">{FOUNDING_BATCH.priceLabel}</div>
                </div>
                <div>
                  <div className="spec-label">First Dispatch</div>
                  <div className="spec-val">{FOUNDING_BATCH.firstDispatchDate}</div>
                </div>
                <div>
                  <div className="spec-label">First Batch</div>
                  <div className="spec-val">{FOUNDING_BATCH.batchSize} subscribers</div>
                </div>
              </div>

              <span className="notice-margin">
                * Please note: no actual government clearance required.
              </span>
            </div>

            <div className="founding-action-box">
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <span className="serif" style={{ fontSize: '1.4rem', fontWeight: 500 }}>
                  Founding Correspondent
                </span>
                <span className="mono" style={{ fontSize: '0.88rem', color: 'var(--olive-deep)', fontWeight: 500 }}>
                  ₹499/mo
                </span>
              </div>

              <ul className="founding-list">
                <li><Check size={16} style={{ color: 'var(--olive)', marginTop: 3, flexShrink: 0 }} /> 1 monthly physical envelope</li>
                <li><Check size={16} style={{ color: 'var(--olive)', marginTop: 3, flexShrink: 0 }} /> Letter from the department head + reports</li>
                <li><Check size={16} style={{ color: 'var(--olive)', marginTop: 3, flexShrink: 0 }} /> Puzzles, collectibles &amp; reply opportunities</li>
                <li><Mail size={16} style={{ color: 'var(--kraft-deep)', marginTop: 3, flexShrink: 0 }} /> {FOUNDING_BATCH.shippingStatus}</li>
              </ul>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={() => setShowIntegrationNote(true)}
              >
                <Sparkles size={16} /> Join the Department
              </button>

              {showIntegrationNote && (
                <div
                  role="status"
                  style={{
                    marginTop: '1rem',
                    padding: '0.85rem 1rem',
                    background: 'var(--kraft-soft)',
                    borderRadius: 'var(--r-sm)',
                    fontSize: '0.84rem',
                    color: 'var(--ink)',
                    lineHeight: 1.5,
                  }}
                >
                  <strong>Payment integration pending.</strong> No payment has been processed. This
                  button is ready to connect to your live checkout provider.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 6: FAQ — INQUIRY DESK
          ================================================================= */}
      <section className="section section-raised" id="faq">
        <div className="container">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>Room 06 · Inquiry Desk</span>
          </div>
          <h2 className="section-title">Frequently asked questions</h2>
          <p className="section-sub">
            Straight answers filed cleanly in order of curiosity.
          </p>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
                      <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--kraft-deep)', flexShrink: 0 }}>
                        INQ-{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item.q}</span>
                    </span>
                    <ChevronDown
                      size={20}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        color: 'var(--olive)',
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 7: FINAL CTA
          ================================================================= */}
      <section className="final-cta">
        <div className="container">
          <h2>The department has waited long enough.</h2>
          <p>
            Help bring it back to its former glory. Become one of its first 10 correspondents.
          </p>
          <a href="#join" className="btn btn-light">
            JOIN THE DEPARTMENT <ArrowRight size={17} />
          </a>

          <div style={{ marginTop: '3.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <SoonishLogo height={24} color="#F5F1E8" accent="#B88A5A" />
            <span className="serif" style={{ fontStyle: 'italic', fontSize: '1.05rem', opacity: 0.9 }}>
              Something to look forward to.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
