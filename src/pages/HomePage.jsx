import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Mail } from 'lucide-react';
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
  const [openFaq, setOpenFaq] = useState(0);
  const [showIntegrationNote, setShowIntegrationNote] = useState(false);

  const currentItem =
    ENVELOPE_CATEGORIES.find((item) => item.key === activeCategory) || ENVELOPE_CATEGORIES[0];

  const handleJoinClick = () => {
    setShowIntegrationNote(true);
  };

  return (
    <>
      {/* =================================================================
          SECTION 1: HERO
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

            <p className="mono" style={{ marginTop: '1.15rem', fontSize: '0.72rem', color: 'var(--muted)' }}>
              First batch limited to 10 correspondents · Dispatches 10 January 2027
            </p>
          </div>

          <div className="hero-visual">
            <div className="envelope-frame">
              <img
                src="/images/envelope-flatlay.jpg"
                alt="Monthly physical envelope and printed correspondence from The Department of Miscellaneous Affairs"
              />
            </div>
            <div className="hero-stamp-meta">
              DISPATCH 01 · JAN 2027
            </div>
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
          SECTION 2: EXPLORE THE DEPARTMENT
          ================================================================= */}
      <section className="section section-raised" id="department">
        <div className="container">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>Section 02 · Archive Record</span>
          </div>
          <h2 className="section-title">Explore the department</h2>
          <p className="section-sub">
            An imaginary government department that was somehow forgotten by the rest of the
            administration—yet never stopped filing reports. The department is fictional. The mail
            is real.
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
          SECTION 3: MEET THE EMPLOYEES
          ================================================================= */}
      <section className="section" id="employees">
        <div className="container">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>Section 03 · Staff Roster</span>
          </div>
          <h2 className="section-title">Meet the employees</h2>
          <p className="section-sub">
            Alongside a monthly letter from the Department Head, every envelope carries a small
            contribution from these four desk-bound characters from our project archive.
          </p>

          <div className="grid-2" style={{ marginTop: '2.25rem' }}>
            {EMPLOYEES.map((emp) => (
              <article key={emp.id} className="emp-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem' }}>
                  <div className="emp-avatar">{emp.initials}</div>
                  <div>
                    <h3 style={{ fontSize: '1.35rem' }}>{emp.name}</h3>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--kraft-deep)' }}>
                      {emp.role}
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--ink-soft)' }}>{emp.bio}</p>
                <p style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                  <strong style={{ color: 'var(--ink)' }}>Monthly contribution:</strong>{' '}
                  {emp.contribution}
                </p>
                <p className="emp-quote">{emp.line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: WHAT'S INSIDE THE ENVELOPE?
          ================================================================= */}
      <section className="section section-tint" id="inside">
        <div className="container">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>Section 04 · Monthly Contents</span>
          </div>
          <h2 className="section-title">What’s inside the envelope?</h2>
          <p className="section-sub">
            Something interesting arrives at your doorstep every month. You never quite know what
            you’ll find inside—only that it was made to be opened slowly.
          </p>

          <div className="contents-tabs" role="tablist" aria-label="Envelope contents">
            {ENVELOPE_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.key}
                className={`contents-tab${activeCategory === cat.key ? ' active' : ''}`}
                onClick={() => setActiveCategory(cat.key)}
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
              <span className="tag tag-kraft">{currentItem.itemTag}</span>
              <h3 style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)', marginTop: '0.85rem' }}>
                {currentItem.title}
              </h3>
              <p style={{ marginTop: '0.85rem', fontSize: '1.02rem', color: 'var(--ink-soft)', lineHeight: 1.65 }}>
                {currentItem.description}
              </p>
              <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {ENVELOPE_CATEGORIES.map((c) => (
                  <span
                    key={c.key}
                    className={`tag${c.key === activeCategory ? '' : ' tag-kraft'}`}
                    style={{ opacity: c.key === activeCategory ? 1 : 0.55 }}
                  >
                    {c.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5: SUBSCRIPTION & FOUNDING SUBSCRIBERS
          ================================================================= */}
      <section className="section" id="join">
        <div className="container">
          <div className="founding-card">
            <div>
              <span className="tag">Founding Batch · Open</span>
              <h2 className="section-title" style={{ marginTop: '0.9rem' }}>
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
                onClick={handleJoinClick}
              >
                Join the Department <ArrowRight size={17} />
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
                  button is ready to connect directly to your live checkout provider.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 6: FAQ
          ================================================================= */}
      <section className="section section-raised" id="faq">
        <div className="container">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>Section 06 · Official Inquiries</span>
          </div>
          <h2 className="section-title">Frequently asked questions</h2>
          <p className="section-sub">
            Straight answers about the department, the envelopes, and what is still being finalised
            before dispatch.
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
                    <span>{item.q}</span>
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
