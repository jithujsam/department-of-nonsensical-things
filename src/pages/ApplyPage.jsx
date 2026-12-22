import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, FileText } from 'lucide-react';
import { PRICING_PLANS, formatINR, generateRegistrationNumber } from '../data/departmentData';
import { DepartmentSeal } from '../components/DepartmentSeal';

export function ApplyPage() {
  const [searchParams] = useSearchParams();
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
    state: '',
    pinCode: '',
    curiosityNote: '',
  });
  const [submittedReg, setSubmittedReg] = useState(null);

  const selectedPlan = PRICING_PLANS.find((p) => p.id === selectedPlanId) || PRICING_PLANS[1];

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const regNo = generateRegistrationNumber();
    setSubmittedReg({
      regNo,
      name: formData.fullName.trim(),
      email: formData.email.trim(),
      city: formData.city.trim(),
      plan: selectedPlan,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (submittedReg) {
    return (
      <section className="section" style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className="confirmation-card">
            <DepartmentSeal size={74} className="brand-seal" />
            <p className="mono" style={{ fontSize: 11.5, color: 'var(--burgundy)', marginTop: 16 }}>
              APPLICATION DRAFT RECORDED — PAYMENT PENDING
            </p>
            <h1 className="section-title" style={{ marginTop: 8 }}>
              Welcome, Unofficial Correspondent
            </h1>
            <p style={{ color: 'var(--ink-soft)', marginTop: 10 }}>
              Your provisional dossier has been created for{' '}
              <strong>{submittedReg.name}</strong> ({submittedReg.city}). Please retain the
              reference number below for all future correspondence.
            </p>

            <div className="reg-number-display">{submittedReg.regNo}</div>

            <div
              className="integration-notice"
              style={{ textAlign: 'left', marginTop: 10, marginBottom: 24 }}
            >
              <strong style={{ display: 'block', marginBottom: 6 }}>
                Payment Gateway Not Yet Connected
              </strong>
              This Vercel-ready frontend does not process real charges. No money has been
              deducted for <strong>{submittedReg.plan.name}</strong> (
              {formatINR(submittedReg.plan.price)}). To accept live INR payments, connect
              Razorpay or Stripe to the submission handler in{' '}
              <code>src/pages/ApplyPage.jsx</code> and persist applications to your backend.
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSubmittedReg(null)}
              >
                Edit Application
              </button>
              <Link to="/archives" className="btn btn-primary">
                Explore the Archives
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section" style={{ borderBottom: 'none' }}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Form 05 • Appointment Request</span>
          <h1 className="section-title">Apply for Correspondence</h1>
          <p className="section-lead">
            This is a paid physical mail subscription dispatched monthly across India. Select
            your appointment term below and provide your postal address.
          </p>
        </div>

        <div className="apply-layout">
          <form className="form-panel" onSubmit={handleSubmit}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>1. Select Appointment Term</h2>
            <div className="plan-selector">
              {PRICING_PLANS.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`plan-option ${selectedPlanId === plan.id ? 'selected' : ''}`}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--burgundy)' }}>
                      {plan.code}
                    </span>
                    {plan.savingsText && (
                      <span className="mono" style={{ fontSize: 10.5, color: 'var(--forest)' }}>
                        {plan.savingsText}
                      </span>
                    )}
                  </div>
                  <strong style={{ fontSize: 14.5 }}>{plan.durationLabel}</strong>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
                    {formatINR(plan.price)}
                  </span>
                </button>
              ))}
            </div>

            <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>2. Correspondent Details</h2>
            <div className="form-group">
              <label className="form-label" htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                className="form-input"
                placeholder="e.g. Ananya Rao"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email (for dispatch notice)</label>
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
                <label className="form-label" htmlFor="phone">Phone (for courier)</label>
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
              <label className="form-label" htmlFor="addressLine">Postal Street Address</label>
              <input
                id="addressLine"
                name="addressLine"
                type="text"
                required
                className="form-input"
                placeholder="House/Flat No., Building, Street, Locality"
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
                  type="text"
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
                  type="text"
                  required
                  pattern="[0-9]{6}"
                  title="Enter a valid 6-digit Indian PIN code"
                  className="form-input"
                  placeholder="560001"
                  value={formData.pinCode}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="curiosityNote">
                Optional: One minor anomaly you have noticed recently
              </label>
              <textarea
                id="curiosityNote"
                name="curiosityNote"
                rows={3}
                className="form-textarea"
                placeholder="Optional. Our clerks read these over afternoon tea."
                value={formData.curiosityNote}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <FileText size={16} /> Submit Application &amp; Generate Reference No.
            </button>

            <div className="integration-notice">
              <strong>Integration Point:</strong> Payment processing is intentionally stubbed in
              this build. No payment will be charged upon clicking submit. Connect Razorpay or
              Stripe before accepting live subscriptions.
            </div>
          </form>

          <aside className="form-panel" style={{ position: 'sticky', top: 108 }}>
            <span className="mono doc-card-code">{selectedPlan.code}</span>
            <h2 style={{ fontSize: '1.5rem', marginTop: 4 }}>{selectedPlan.name}</h2>
            <p className="pricing-amount" style={{ marginTop: 12 }}>
              {formatINR(selectedPlan.price)}
            </p>
            <p className="pricing-note mono" style={{ marginBottom: 16 }}>
              {selectedPlan.billingNote} • Inclusive of domestic shipping
            </p>

            <ul className="pricing-list">
              {selectedPlan.included.map((item) => (
                <li key={item}>
                  <Check size={14} color="var(--forest)" style={{ marginTop: 3, flexShrink: 0 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div
              style={{
                marginTop: 22,
                paddingTop: 16,
                borderTop: '1px solid var(--paper-muted)',
                fontSize: 13,
                color: 'var(--muted)',
              }}
            >
              <p>
                <strong>Dispatch Schedule:</strong> Envelopes are posted between the 1st and 7th
                of every month via India Post / domestic courier.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
