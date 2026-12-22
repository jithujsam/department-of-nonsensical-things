import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, ShoppingBag, Mail } from 'lucide-react';
import {
  PRICING_PLANS,
  ENVELOPE_CATEGORIES,
  CLOSER_LOOK_ITEMS,
  EMPLOYEES,
  PREVIOUS_EDITIONS,
  formatINR,
} from '../data/departmentData';
import { useCart } from '../context/CartContext';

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
      {/* SECTION 3 — Product Hero */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="tag tag-marigold">January 2027 Drop Open</span>
            <h1 className="hero-title">Something unusual is coming in the mail.</h1>
            <p className="hero-copy">
              A monthly envelope of peculiar discoveries, interesting reads, little puzzles and
              things worth keeping — sent to your real-world mailbox across India.
            </p>
            <div className="hero-price-row">
              <span className="hero-price">{formatINR(499)}</span>
              <span className="hero-price-note">/ month • Free shipping in India</span>
            </div>
            <div className="hero-cta-row">
              <a href="#subscribe" className="btn btn-primary">
                JOIN THE MAIL CLUB <ArrowRight size={17} />
              </a>
              <a href="#inside" className="btn">
                See What’s Inside
              </a>
            </div>
            <div className="hero-perks">
              <span>✓ 5 categories every month</span>
              <span>✓ Zero screens required</span>
              <span>✓ Cancel or gift anytime</span>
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
              <span>ISSUE #04 — THE MISSING TUESDAY</span>
              <span>C5 KRAFT ENVELOPE</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Inside the Envelope (READ · DISCOVER · PLAY · KEEP · RETURN) */}
      <section className="section" id="inside">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag">Inside Every Envelope</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                Read · Discover · Play · Keep · Return
              </h2>
              <p className="section-sub">
                Every monthly drop packs five distinct physical experiences — designed to be opened
                slowly, pinned to your desk, and occasionally mailed back.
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

      {/* SECTION 5 — Choose Your Subscription */}
      <section className="section" id="subscribe" style={{ background: 'var(--paper)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag tag-forest">Choose A Plan</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                Get your January envelope
              </h2>
              <p className="section-sub">
                Simple, transparent pricing in INR. Pick your duration, choose how many envelopes
                per month, and add to your mailbag.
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
              Instant Checkout <ArrowRight size={17} />
            </button>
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

      {/* SECTION 6 — A Closer Look */}
      <section className="section">
        <div className="container split-grid">
          <div className="photo-frame">
            <img
              src="/images/zine-closeup.jpg"
              alt="Close-up of mini-zine, risograph postcard, puzzle sheet, and reply card on a sunlit cream desk"
            />
            <div className="hero-product-caption">
              <span>TACTILE PRINT — UNCOATED STOCK</span>
              <span>SAMPLE MOCKUP</span>
            </div>
          </div>

          <div>
            <span className="tag">A Closer Look</span>
            <h2 className="section-title" style={{ marginTop: 10, marginBottom: 18 }}>
              Paper you’ll actually keep on your desk.
            </h2>
            <div className="closer-list">
              {CLOSER_LOOK_ITEMS.map((item) => (
                <div key={item.num} className="closer-item">
                  <span className="closer-num">{item.num}</span>
                  <div>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: 3 }}>{item.title}</h3>
                    <p style={{ fontSize: 14, color: 'var(--ink-soft)' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — Meet the Department (4 eccentric employees) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag tag-marigold">Meet the Department</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                Four eccentric people behind your mail
              </h2>
              <p className="section-sub">
                The mail club is the product. These four are the slightly chaotic reason every
                envelope has a personality.
              </p>
            </div>
            <Link to="/employees" className="btn">Full Roll Call →</Link>
          </div>

          <div className="grid-4">
            {EMPLOYEES.map((emp) => (
              <article key={emp.id} className="emp-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div className="emp-avatar" style={{ background: emp.color }}>
                    {emp.initials}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem' }}>{emp.name}</h3>
                    <p className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>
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

      {/* SECTION 8 — Previous Editions */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="tag">Previous Editions</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                Collectible drops, month after month
              </h2>
              <p className="section-sub">
                Every edition has its own theme, palette, and surprises. Clearly marked as sample
                edition mockups until our first live run ships.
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

      {/* SECTION 9 — What Correspondents Say (Honest, no invented reviews) */}
      <section className="section">
        <div className="container">
          <div className="reviews-empty-card">
            <div style={{ maxWidth: 620 }}>
              <span className="tag">What Correspondents Say</span>
              <h2 className="section-title" style={{ marginTop: 10, marginBottom: 8 }}>
                Our first wall of notes is waiting for you.
              </h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: 15.5 }}>
                We don’t invent fake testimonials, star ratings, or subscriber counts. Once the
                January envelopes land in real mailboxes, verified correspondent notes and reply
                card scans will appear right here.
              </p>
            </div>
            <a href="#subscribe" className="btn btn-marigold">
              <Mail size={17} /> Be One of the First
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 10 — Final Subscription CTA */}
      <section className="section" style={{ background: 'var(--forest)', color: '#fffdf8', borderBottom: 'none' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 680 }}>
          <h2 className="section-title" style={{ color: '#fffdf8', marginBottom: 14 }}>
            Give yourself something unusual to look forward to.
          </h2>
          <p style={{ fontSize: 17, color: '#dce6df', marginBottom: 26 }}>
            Monthly physical mail starting at {formatINR(499)}. Free shipping across India.
          </p>
          <a href="#subscribe" className="btn btn-marigold">
            JOIN THE MAIL CLUB <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}
