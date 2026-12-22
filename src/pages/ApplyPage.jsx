import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { PRICING_PLANS, formatINR, generateRegistrationNumber } from '../data/departmentData';
import { useCart } from '../context/CartContext';

export function ApplyPage() {
  const [searchParams] = useSearchParams();
  const { clearCart } = useCart();
  const initialPlanId = searchParams.get('plan') || 'quarterly';
  const validInitial = PRICING_PLANS.some((p) => p.id === initialPlanId)
    ? initialPlanId
    : 'quarterly';

  const [selectedPlanId, setSelectedPlanId] = useState(validInitial);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    addressLine: '',
    city: '',
    pinCode: '',
  });
  const [confirmation, setConfirmation] = useState(null);

  const selectedPlan = PRICING_PLANS.find((p) => p.id === selectedPlanId) || PRICING_PLANS[1];

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setConfirmation({
      regNo: generateRegistrationNumber(),
      name: formData.fullName,
      city: formData.city,
      plan: selectedPlan,
    });
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (confirmation) {
    return (
      <section className="section" style={{ borderBottom: 'none' }}>
        <div className="container" style={{ maxWidth: 680 }}>
          <div className="form-panel" style={{ textAlign: 'center' }}>
            <span className="tag tag-marigold">Order Draft Saved</span>
            <h1 className="section-title" style={{ marginTop: 12 }}>
              You’re on the list, {confirmation.name}.
            </h1>
            <p style={{ color: 'var(--ink-soft)', marginTop: 10 }}>
              Reference number for your <strong>{confirmation.plan.name}</strong> subscription to{' '}
              <strong>{confirmation.city}</strong>:
            </p>
            <div
              className="mono"
              style={{
                display: 'inline-block',
                margin: '20px 0',
                padding: '12px 22px',
                border: 'var(--border)',
                background: 'var(--butter-bg)',
                fontSize: '1.25rem',
                fontWeight: 700,
              }}
            >
              {confirmation.regNo}
            </div>
            <div className="notice-box" style={{ textAlign: 'left', marginBottom: 22 }}>
              <strong>Payment Gateway Not Connected:</strong> No money has been charged. Connect
              Razorpay or Stripe to <code>src/pages/ApplyPage.jsx</code> to accept live INR
              payments before launch.
            </div>
            <Link to="/" className="btn btn-primary">
              Back to Mail Club <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section" style={{ borderBottom: 'none' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <span className="tag tag-forest">Checkout</span>
            <h1 className="section-title" style={{ marginTop: 10 }}>
              Complete your subscription
            </h1>
            <p className="section-sub">
              Free shipping across India. Demo checkout — no payment is charged in this build.
            </p>
          </div>
        </div>

        <div className="split-grid" style={{ alignItems: 'start' }}>
          <form className="form-panel" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                required
                className="form-input"
                placeholder="Ananya Rao"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="form-input"
                  placeholder="ananya@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="form-input"
                  placeholder="+91 98XXX XXXXX"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="addressLine">Delivery Address</label>
              <input
                id="addressLine"
                name="addressLine"
                required
                className="form-input"
                placeholder="House/Flat No., Street, Locality"
                value={formData.addressLine}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="city">City</label>
                <input
                  id="city"
                  name="city"
                  required
                  className="form-input"
                  placeholder="Bengaluru"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="pinCode">PIN Code</label>
                <input
                  id="pinCode"
                  name="pinCode"
                  required
                  pattern="[0-9]{6}"
                  className="form-input"
                  placeholder="560001"
                  value={formData.pinCode}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Place Subscription Order (Demo) <ArrowRight size={16} />
            </button>

            <div className="notice-box" style={{ marginTop: 14 }}>
              <strong>Checkout Integration Point:</strong> Connect Razorpay or Stripe here to
              collect real payments.
            </div>
          </form>

          <aside className="form-panel" style={{ background: 'var(--butter-bg)' }}>
            <span className="tag">{selectedPlan.code}</span>
            <h2 style={{ fontSize: '1.6rem', marginTop: 10 }}>
              Monthly Mail Club — {selectedPlan.name}
            </h2>
            <p style={{ fontSize: '2.2rem', fontWeight: 700, margin: '8px 0 4px' }}>
              {formatINR(selectedPlan.price)}
            </p>
            <p className="mono" style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 16 }}>
              {formatINR(selectedPlan.effectiveMonthly)}/month • Free Indian shipping
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
              {PRICING_PLANS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPlanId(p.id)}
                  className="btn"
                  style={{
                    justifyContent: 'space-between',
                    background: p.id === selectedPlanId ? 'var(--ink)' : 'var(--paper)',
                    color: p.id === selectedPlanId ? '#fffdf8' : 'var(--ink)',
                  }}
                >
                  <span>{p.name}</span>
                  <span>{formatINR(p.price)}</span>
                </button>
              ))}
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {selectedPlan.included.map((item) => (
                <li key={item} style={{ display: 'flex', gap: 8, fontSize: 14 }}>
                  <Check size={16} color="var(--forest)" /> {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
