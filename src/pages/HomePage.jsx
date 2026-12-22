import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, ShoppingBag } from 'lucide-react';
import {
  PRICING_PLANS,
  ENVELOPE_CATEGORIES,
  EMPLOYEES,
  PREVIOUS_EDITIONS,
  formatINR,
} from '../data/departmentData';
import { useCart } from '../context/CartContext';
import { DepartmentSeal } from '../components/DepartmentSeal';

const HEAD_OF_DEPT = {
  name: 'A. K. Subramanian',
  role: 'Head of Department',
  initials: 'AKS',
  color: '#171717',
  bio: 'Acting Head since anyone remembers. Writes the opening letter each month and firmly believes nothing is too trivial to document.',
  line: '“Quite unnecessary, really. That’s why it matters.”',
};

const BENTO_SPANS = [
  { span: 'span-7', tone: 'lime' },
  { span: 'span-5', tone: '' },
  { span: 'span-4', tone: 'cobalt' },
  { span: 'span-4', tone: 'orange' },
  { span: 'span-4', tone: '' },
];

export function HomePage() {
  const [selectedPlanId, setSelectedPlanId] = useState('quarterly');
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const navigate = useNavigate();

  const selectedPlan = PRICING_PLANS.find((p) => p.id === selectedPlanId) || PRICING_PLANS[1];
  const totalPrice = selectedPlan.price * quantity;

  function handleAddToCart() {
    addItem(selectedPlan.id, quantity);
  }

  function handleInstantCheckout() {
    addItem(selectedPlan.id, quantity);
    navigate(`/apply?plan=${selectedPlan.id}`);
  }

  return (
    <>
      {/* 1. NEO-BRUTALIST ASYMMETRIC HERO POSTER */}
      <section className="hero-poster">
        <div className="hero-left">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <span className="tag tag-cobalt">Monthly Mail Club</span>
            <span className="tag tag-orange">Est. 1924</span>
          </div>

          <h1 className="hero-mega-title">
            What if someone sent you something{' '}
            <span className="highlight">interesting</span> every month?
          </h1>

          <p className="hero-copy">
            We created an imaginary Indian government department called{' '}
            <strong>The Department of Nonsensical Things</strong>. Its employees are still
            working — and now they send real monthly envelopes full of reads, discoveries,
            puzzles, postcards and surprises.
          </p>
          <p className="hero-copy" style={{ fontStyle: 'italic', color: 'var(--ink)' }}>
            Quite unnecessary, really. But that’s rather the point.
          </p>

          <div className="hero-price-bar">
            <span className="hero-price-val">{formatINR(499)}</span>
            <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>
              / MONTH • FREE SHIPPING IN INDIA
            </span>
          </div>

          <div className="hero-cta-row">
            <a href="#subscribe" className="btn btn-primary">
              JOIN THE MAIL CLUB <ArrowRight size={17} />
            </a>
            <a href="#receive" className="btn">
              What’s Inside
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-photo-stack">
            <span className="hero-sticker">Issue #04 Drop</span>
            <img
              src="/images/envelope-burst.jpg"
              alt="Open kraft mail-club envelope overflowing with mini-zines, risograph postcards, film prints, and a puzzle card"
            />
            <div className="hero-caption">
              <span>SAMPLE EDITION MOCKUP</span>
              <span>NOTHING TOO TRIVIAL</span>
            </div>
            <div className="hero-stamp-overlay">
              <DepartmentSeal size={92} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. GRAPHIC INTERRUPTION INDEX STRIP */}
      <div className="index-strip" aria-hidden="true">
        {ENVELOPE_CATEGORIES.map((cat, idx) => (
          <div key={cat.key} className="index-strip-item">
            <span className="index-strip-num">0{idx + 1}</span>
            <span>{cat.label}</span>
          </div>
        ))}
      </div>

      {/* 3. WHAT'S THE IDEA? — Editorial Spread + Stamping Trials */}
      <section className="section">
        <div className="container split-grid">
          <div>
            <span className="tag tag-lime">01 / What’s The Idea?</span>
            <h2 className="section-title" style={{ marginTop: 16, marginBottom: 18 }}>
              A completely imaginary department. Very real mail.
            </h2>
            <p style={{ fontSize: 18, color: 'var(--ink-soft)', marginBottom: 14 }}>
              The department may not exist, but the letters certainly do.
            </p>
            <p style={{ fontSize: 16.5, color: 'var(--ink-soft)', marginBottom: 18 }}>
              We invented an office forgotten since 1924 — with its own Head, four eccentric
              employees, and a royal-purple rubber stamp. Every month, they pack a new envelope
              and post it to you.
            </p>
            <p style={{ fontSize: 17, fontWeight: 700, padding: '14px 16px', background: 'var(--lime)', border: 'var(--border)', boxShadow: 'var(--shadow-sm)' }}>
              You don’t need to read ten minutes of lore. You just need to open the envelope.
            </p>
          </div>

          <div className="photo-frame" style={{ transform: 'rotate(-1deg)' }}>
            <img
              src="/images/dnt-stamping-trials.png"
              alt="Stamping trials sheet from 14 Oct 1974 showing the official purple rubber stamp of The Department of Nonsensical Things"
              style={{ mixBlendMode: 'multiply' }}
            />
            <div className="hero-caption">
              <span>STAMPING TRIALS — 14 OCT 1974</span>
              <span>OFFICE OF TRIVIALITIES</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT WILL YOU RECEIVE? — Asymmetric Bento Magazine Grid */}
      <section className="section" id="receive" style={{ background: 'var(--paper-bright)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag tag-cobalt">02 / Inside The Envelope</span>
              <h2 className="section-title" style={{ marginTop: 14 }}>
                A little bit of this.
                <br />
                A little bit of that.
              </h2>
            </div>
            <p className="section-sub" style={{ marginTop: 0 }}>
              Five physical things to read, discover, play with, keep, and occasionally send back.
            </p>
          </div>

          <div className="bento-categories">
            {ENVELOPE_CATEGORIES.map((cat, idx) => {
              const cfg = BENTO_SPANS[idx];
              return (
                <article key={cat.key} className={`bento-card ${cfg.span} ${cfg.tone}`}>
                  <img src={cat.image} alt={cat.title} className="bento-img" />
                  <div className="bento-body">
                    <span className="bento-num">
                      0{idx + 1} / {cat.label}
                    </span>
                    <h3 style={{ fontSize: '1.55rem' }}>{cat.title}</h3>
                    <p style={{ fontSize: 15, opacity: cfg.tone === 'cobalt' ? 0.92 : 0.85 }}>
                      {cat.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. INK BLACK EDITORIAL INTERLUDE */}
      <section className="interlude-dark">
        <div className="container split-grid">
          <div>
            <span className="tag tag-orange">03 / Something To Look Forward To</span>
            <h2 className="section-title" style={{ marginTop: 16, marginBottom: 18 }}>
              A little excitement in the post.
            </h2>
            <p style={{ fontSize: 18, color: '#e5e0d5', marginBottom: 14 }}>
              We spend half our lives staring at screens, clearing notifications, and ordering
              things we already saw ten photos of.
            </p>
            <p style={{ fontSize: 17, color: '#d2cdc1', marginBottom: 22 }}>
              We wanted something that arrives the old-fashioned way. Something unexpected waiting
              in your mailbox.
            </p>
            <a href="#subscribe" className="btn btn-lime">
              Become a Correspondent <ArrowRight size={17} />
            </a>
          </div>

          <div className="photo-frame" style={{ background: 'var(--lime)', transform: 'rotate(1.2deg)' }}>
            <img
              src="/images/zine-closeup.jpg"
              alt="Sunlit flatlay of a mini-zine, risograph postcard, puzzle grid, and reply card"
            />
            <div className="hero-caption" style={{ color: 'var(--ink)' }}>
              <span>UNCOATED PRINT STOCK</span>
              <span>SAMPLE MOCKUP</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SUBSCRIPTION POSTER */}
      <section className="section" id="subscribe">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag tag-orange">04 / Subscription</span>
              <h2 className="section-title" style={{ marginTop: 14 }}>
                Become a Correspondent
              </h2>
            </div>
            <p className="section-sub" style={{ marginTop: 0 }}>
              Simple pricing in INR. Same monthly envelope. Free shipping across India.
            </p>
          </div>

          <div className="plan-grid">
            {PRICING_PLANS.map((plan) => {
              const isSelected = selectedPlanId === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`plan-card ${isSelected ? 'selected' : ''}`}
                  aria-pressed={isSelected}
                >
                  <div className="plan-card-top">
                    <div className="plan-duration-row">
                      <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
                        {plan.code}
                      </span>
                      {plan.badge && (
                        <span
                          className={`tag ${
                            plan.badge === 'BEST VALUE' ? 'tag-orange' : 'tag-cobalt'
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <p className="plan-price">{formatINR(plan.price)}</p>
                    <p className="plan-monthly">{formatINR(plan.effectiveMonthly)} / month</p>
                    <p className="plan-summary">{plan.summary}</p>
                  </div>
                  <div
                    className={`plan-savings-bar ${
                      plan.badge === 'BEST VALUE'
                        ? 'best'
                        : plan.savings > 0
                        ? 'has-savings'
                        : ''
                    }`}
                  >
                    {plan.savings > 0 ? `Save ${formatINR(plan.savings)}` : 'Flexible — No lock-in'}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="qty-bar">
            <span style={{ fontWeight: 700, textTransform: 'uppercase', fontSize: 14 }}>
              Envelopes / month
            </span>
            <div className="qty-controls">
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease envelopes per month"
              >
                −
              </button>
              <span className="mono" style={{ fontSize: 18, fontWeight: 700, minWidth: 26, textAlign: 'center' }}>
                {quantity}
              </span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase envelopes per month"
              >
                +
              </button>
            </div>
            <strong style={{ fontSize: '1.5rem' }}>{formatINR(totalPrice)}</strong>
          </div>

          <div className="cta-dual-row">
            <button type="button" className="btn btn-lime" onClick={handleAddToCart}>
              <ShoppingBag size={17} /> Add To Cart
            </button>
            <button type="button" className="btn btn-primary" onClick={handleInstantCheckout}>
              BECOME A CORRESPONDENT <ArrowRight size={17} />
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 14,
              marginTop: 22,
              padding: 20,
              border: 'var(--border)',
              background: 'var(--paper-bright)',
              fontSize: 13.5,
              color: 'var(--ink-soft)',
            }}
          >
            <div>
              <strong style={{ display: 'block', color: 'var(--ink)' }}>SHIPPING</strong>
              Free across India. Posted between the 1st and 7th of every month.
            </div>
            <div>
              <strong style={{ display: 'block', color: 'var(--ink)' }}>RENEWAL</strong>
              Fixed-term plans do not surprise-charge you. We send a reminder first.
            </div>
            <div>
              <strong style={{ display: 'block', color: 'var(--ink)' }}>CANCELLATION</strong>
              Pause or cancel any undispatched month by replying to your order email.
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px 24px',
              marginTop: 16,
              fontSize: 13.5,
              fontWeight: 500,
            }}
          >
            {selectedPlan.included.map((item) => (
              <span key={item} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Check size={16} color="var(--cobalt)" /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 7. THE PEOPLE BEHIND THE NONSENSE */}
      <section className="section" style={{ background: 'var(--paper-bright)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag tag-lime">05 / The People</span>
              <h2 className="section-title" style={{ marginTop: 14 }}>
                The Head &amp; four employees
              </h2>
            </div>
            <Link to="/employees" className="btn">Full Roll Call →</Link>
          </div>

          <div
            className="emp-card"
            style={{
              background: 'var(--lime)',
              marginBottom: 18,
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, maxWidth: 660 }}>
              <div className="emp-avatar" style={{ background: HEAD_OF_DEPT.color }}>
                {HEAD_OF_DEPT.initials}
              </div>
              <div>
                <span className="tag tag-ink" style={{ marginBottom: 4 }}>{HEAD_OF_DEPT.role}</span>
                <h3 style={{ fontSize: '1.35rem' }}>{HEAD_OF_DEPT.name}</h3>
                <p style={{ fontSize: 14.5 }}>{HEAD_OF_DEPT.bio}</p>
              </div>
            </div>
            <p className="emp-quote" style={{ borderTop: 'none', paddingTop: 0, maxWidth: 300 }}>
              {HEAD_OF_DEPT.line}
            </p>
          </div>

          <div className="grid-4">
            {EMPLOYEES.map((emp) => (
              <article key={emp.id} className="emp-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div className="emp-avatar" style={{ background: emp.color }}>
                    {emp.initials}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.08rem' }}>{emp.name}</h3>
                    <p className="mono" style={{ fontSize: 10.5, color: 'var(--muted)' }}>
                      {emp.role}
                    </p>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: 'var(--ink-soft)', flex: 1 }}>{emp.bio}</p>
                <p className="emp-quote">{emp.line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SAMPLE EDITIONS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag">06 / Sample Editions</span>
              <h2 className="section-title" style={{ marginTop: 14 }}>
                Collectible monthly drops
              </h2>
            </div>
            <Link to="/archives" className="btn">All Editions →</Link>
          </div>

          <div className="grid-3">
            {PREVIOUS_EDITIONS.map((ed) => (
              <article key={ed.id} className={`edition-card ${ed.tint}`}>
                <div className="edition-img-wrap">
                  <span
                    className={`tag ${ed.isCurrent ? 'tag-lime' : ''}`}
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
                  <h3 style={{ fontSize: '1.3rem' }}>{ed.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--ink-soft)' }}>{ed.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. ELECTRIC COBALT + ACID LIME FINAL INVITATION */}
      <section className="section" style={{ background: 'var(--cobalt)', color: '#fff', borderBottom: 'none' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 740 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 22 }}>
            <DepartmentSeal size={92} onDark />
          </div>
          <h2 className="section-title" style={{ color: '#fff', marginBottom: 18 }}>
            The department would like to hear from you.
          </h2>
          <p style={{ fontSize: 18, color: '#e6ebff', marginBottom: 10 }}>
            We can’t promise that everything we send will be important. In fact, we would be rather
            disappointed if it were.
          </p>
          <p style={{ fontSize: 18, color: '#e6ebff', marginBottom: 30 }}>
            But we can promise something new to discover, read, play with and look forward to.
          </p>
          <a href="#subscribe" className="btn btn-lime">
            JOIN THE MAIL CLUB <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}
