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
  id: 'head',
  name: 'A. K. Subramanian',
  role: 'Head of Department',
  initials: 'AKS',
  color: 'var(--ink)',
  bio: 'Acting Head since anyone remembers. Writes the opening letter each month and firmly believes nothing is too trivial to document.',
  line: '“Quite unnecessary, really. That’s why it matters.”',
};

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
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="tag tag-marigold">SOONISH Presents • Est. 1924</span>
            <h1 className="hero-title">What if someone sent you something interesting every month?</h1>
            <p className="hero-copy" style={{ marginBottom: 14 }}>
              We created an imaginary government department called{' '}
              <strong>The Department of Nonsensical Things</strong>. It was established to
              investigate matters that were perhaps too trivial for everyone else.
            </p>
            <p className="hero-copy" style={{ fontSize: 16 }}>
              Its employees are still working, and they’ve recently started writing to ordinary
              people. Every month, they send you an envelope containing peculiar discoveries,
              interesting reads, little puzzles, things worth keeping and occasional surprises.
              <br />
              <em>Quite unnecessary, really. But that’s rather the point.</em>
            </p>
            <div className="hero-price-row">
              <span className="hero-price">{formatINR(499)}</span>
              <span className="hero-price-note">Monthly correspondence starting at ₹499</span>
            </div>
            <div className="hero-cta-row">
              <a href="#subscribe" className="btn btn-primary">
                JOIN THE MAIL CLUB <ArrowRight size={17} />
              </a>
              <a href="#receive" className="btn">
                See What You Receive
              </a>
            </div>
            <div className="hero-perks">
              <span>✓ Real physical mail</span>
              <span>✓ Free shipping in India</span>
              <span>✓ Motto: “Nothing Too Trivial.”</span>
            </div>
          </div>

          <div className="hero-product-card">
            <span className="tag tag-terracotta hero-product-badge">Sample Edition Mockup</span>
            <img
              src="/images/envelope-burst.jpg"
              alt="Open cream mail club envelope overflowing with mini-zines, risograph postcards, film photos, and a puzzle card"
              className="hero-product-img"
            />
            <div className="hero-product-caption">
              <span>DEPT. OF NONSENSICAL THINGS</span>
              <span>C5 ENVELOPE • EST. 1924</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT'S THE IDEA? */}
      <section className="section" style={{ background: 'var(--paper)' }}>
        <div className="container split-grid">
          <div>
            <span className="tag">What’s The Idea?</span>
            <h2 className="section-title" style={{ marginTop: 12, marginBottom: 16 }}>
              A completely imaginary department. Very real mail.
            </h2>
            <p style={{ fontSize: 17, color: 'var(--ink-soft)', marginBottom: 14 }}>
              The department may not exist, but the letters certainly do.
            </p>
            <p style={{ fontSize: 16.5, color: 'var(--ink-soft)', marginBottom: 14 }}>
              We’ve created a fictional institution with its own Head, four eccentric employees and
              a growing collection of peculiar departmental affairs. Every month, they put together
              a new envelope and send it to you.
            </p>
            <p style={{ fontSize: 16.5, fontWeight: 600 }}>
              You don’t need to understand the department’s entire history. You just need to open
              the envelope.
            </p>
          </div>

          <div
            style={{
              background: 'var(--butter-bg)',
              border: 'var(--border)',
              boxShadow: 'var(--shadow)',
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 14,
            }}
          >
            <DepartmentSeal size={116} />
            <p className="mono" style={{ fontSize: 11.5, letterSpacing: '0.1em', fontWeight: 600 }}>
              OFFICIAL DEPARTMENTAL STAMP
            </p>
            <p style={{ fontSize: 15, color: 'var(--ink-soft)', maxWidth: 340 }}>
              Stamped on every letter, envelope, and reply card from The Department of Nonsensical
              Things.
            </p>
            <span className="tag tag-forest">Motto: Nothing Too Trivial.</span>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHAT WILL YOU RECEIVE? */}
      <section className="section" id="receive">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag">What Will You Receive?</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                A little bit of this. A little bit of that.
              </h2>
              <p className="section-sub">
                Every monthly edition connects around a fresh subject — always packed with things to
                read, discover, play with, keep, and send back.
              </p>
            </div>
          </div>

          <div className="category-grid">
            {ENVELOPE_CATEGORIES.map((cat) => (
              <article key={cat.key} className={`category-card ${cat.tint}`}>
                <img src={cat.image} alt={cat.title} className="category-img" />
                <div className="category-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="category-label">{cat.label}</span>
                    <span className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>
                      {cat.itemTag}
                    </span>
                  </div>
                  <h3 className="category-title">{cat.title}</h3>
                  <p className="category-desc">{cat.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: THE PEOPLE BEHIND THE NONSENSE (Head + 4 Employees) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag tag-marigold">The People Behind The Nonsense</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                The Head &amp; four eccentric employees
              </h2>
              <p className="section-sub">
                Short biographies, distinct responsibilities, and just enough personality to make
                every envelope feel like it came from somewhere real.
              </p>
            </div>
            <Link to="/employees" className="btn">Meet Them All →</Link>
          </div>

          <div
            className="emp-card"
            style={{
              background: 'var(--butter-bg)',
              marginBottom: 16,
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, maxWidth: 640 }}>
              <div className="emp-avatar" style={{ background: HEAD_OF_DEPT.color, flexShrink: 0 }}>
                {HEAD_OF_DEPT.initials}
              </div>
              <div>
                <span className="tag" style={{ marginBottom: 4 }}>{HEAD_OF_DEPT.role}</span>
                <h3 style={{ fontSize: '1.3rem' }}>{HEAD_OF_DEPT.name}</h3>
                <p style={{ fontSize: 14.5, color: 'var(--ink-soft)' }}>{HEAD_OF_DEPT.bio}</p>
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

      {/* SECTION 5: SOMETHING TO LOOK FORWARD TO */}
      <section className="section" style={{ background: 'var(--sage-bg)' }}>
        <div className="container split-grid">
          <div className="photo-frame">
            <img
              src="/images/zine-closeup.jpg"
              alt="Tactile printed mini-zine, risograph postcard, puzzle sheet, and reply card in sunlight"
            />
            <div className="hero-product-caption">
              <span>SOONISH • SOMETHING TO LOOK FORWARD TO</span>
              <span>SAMPLE MOCKUP</span>
            </div>
          </div>

          <div>
            <span className="tag tag-forest">Something To Look Forward To</span>
            <h2 className="section-title" style={{ marginTop: 12, marginBottom: 16 }}>
              A little excitement in the post.
            </h2>
            <p style={{ fontSize: 17, color: 'var(--ink-soft)', marginBottom: 14 }}>
              We spend much of our time looking at screens, receiving notifications and consuming
              things instantly.
            </p>
            <p style={{ fontSize: 16.5, color: 'var(--ink-soft)', marginBottom: 14 }}>
              We thought it might be nice to have something arrive the old-fashioned way. Something
              you didn’t order from a shopping app. Something you didn’t already know everything
              about.
            </p>
            <p style={{ fontSize: 16.5, fontWeight: 600 }}>
              Just an envelope, a few interesting things and a little surprise waiting in your
              mailbox.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6: SUBSCRIPTION */}
      <section className="section" id="subscribe" style={{ background: 'var(--paper)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag tag-forest">Subscription</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                Become a Correspondent
              </h2>
              <p className="section-sub">
                Choose your duration in INR. Every plan includes the exact same monthly envelope
                and free shipping across India.
              </p>
            </div>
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
                      <span className="mono" style={{ fontSize: 12, fontWeight: 600 }}>
                        {plan.code}
                      </span>
                      {plan.badge && (
                        <span
                          className={`tag ${
                            plan.badge === 'BEST VALUE' ? 'tag-terracotta' : 'tag-marigold'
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
                    {plan.savings > 0 ? `Save ${formatINR(plan.savings)}` : 'Save ₹0 — Flexible'}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="qty-bar">
            <span style={{ fontWeight: 600 }}>Envelopes / month</span>
            <div className="qty-controls">
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease envelopes per month"
              >
                −
              </button>
              <span className="mono" style={{ fontSize: 17, fontWeight: 700, minWidth: 24, textAlign: 'center' }}>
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
            <strong style={{ fontSize: '1.35rem' }}>{formatINR(totalPrice)}</strong>
          </div>

          <div className="cta-dual-row">
            <button type="button" className="btn btn-marigold" onClick={handleAddToCart}>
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
              padding: 18,
              border: 'var(--border)',
              background: 'var(--cream)',
              fontSize: 13.5,
              color: 'var(--ink-soft)',
            }}
          >
            <div>
              <strong style={{ display: 'block', color: 'var(--ink)' }}>Shipping</strong>
              Free domestic shipping across India. Dispatched between the 1st and 7th of each month.
            </div>
            <div>
              <strong style={{ display: 'block', color: 'var(--ink)' }}>Renewal</strong>
              Fixed-term plans (3, 6, 12 months) do not auto-surprise you. You’ll get a friendly
              reminder before renewal.
            </div>
            <div>
              <strong style={{ display: 'block', color: 'var(--ink)' }}>Cancellation</strong>
              Pause or cancel any upcoming undispatched month by replying to your confirmation email.
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px 24px',
              marginTop: 16,
              fontSize: 13.5,
              color: 'var(--ink-soft)',
            }}
          >
            {selectedPlan.included.map((item) => (
              <span key={item} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Check size={15} color="var(--forest)" /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PREVIOUS EDITIONS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag">Sample Editions</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                What past envelopes look like
              </h2>
              <p className="section-sub">
                Clearly marked sample edition mockups until our first live print run ships.
              </p>
            </div>
            <Link to="/archives" className="btn">All Editions →</Link>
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
                  <h3 style={{ fontSize: '1.28rem' }}>{ed.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--ink-soft)' }}>{ed.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL INVITATION */}
      <section className="section" style={{ background: 'var(--forest)', color: '#fffdf8', borderBottom: 'none' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 680 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
            <DepartmentSeal size={74} />
          </div>
          <h2 className="section-title" style={{ color: '#fffdf8', marginBottom: 16 }}>
            The department would like to hear from you.
          </h2>
          <p style={{ fontSize: 17, color: '#dce6df', marginBottom: 10 }}>
            We can’t promise that everything we send will be important. In fact, we would be rather
            disappointed if it were.
          </p>
          <p style={{ fontSize: 17, color: '#dce6df', marginBottom: 28 }}>
            But we can promise that there will be something new to discover, something to read,
            something to play with and something to look forward to.
          </p>
          <a href="#subscribe" className="btn btn-marigold">
            JOIN THE MAIL CLUB <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}
