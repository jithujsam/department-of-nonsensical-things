import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import {
  DIVISIONS,
  EMPLOYEES,
  ENVELOPE_CONTENTS,
  PRICING_PLANS,
  ARCHIVE_RECORDS,
  formatINR,
} from '../data/departmentData';

export function HomePage() {
  const featuredDispatch = ARCHIVE_RECORDS[0];

  return (
    <>
      {/* 1. Entrance / Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Official Notification • Form 01</span>
            <h1 className="hero-title">The Department of Nonsensical Things</h1>
            <p className="hero-subtitle">
              An institution of questionable necessity, operating with questionable authority.
            </p>
            <p className="hero-copy">
              We have been informed that you exist. Following an internal review, we have decided
              to establish monthly physical correspondence. Each envelope contains letters, quiet
              investigations, paper puzzles, and artefacts from our forgotten offices.
            </p>
            <div className="hero-actions">
              <Link to="/apply" className="btn btn-primary">
                Apply for Correspondence <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Investigate the Department
              </Link>
            </div>
            <div className="hero-meta-strip mono">
              <span>Dispatched Monthly Across India</span>
              <span>Physical Mail • Zero Screens Required</span>
              <span>From {formatINR(PRICING_PLANS[0].price)}/mo</span>
            </div>
          </div>

          <div className="hero-media-frame">
            <img
              src="/images/envelope-flatlay.jpg"
              alt="Monthly correspondence kit containing a sealed cream envelope, typed letter, reply card, and four folded departmental folios"
            />
            <div className="media-caption mono">
              <span>Fig. 01 — Standard Monthly Dispatch</span>
              <span>120gsm Cotton Paper</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Peculiar Notice from the Head */}
      <section className="section-tight">
        <div className="container">
          <div className="memo-card">
            <div className="memo-header mono">
              <span>Memorandum from the Office of the Head</span>
              <span>Ref: DNT/HQ/2026/019 • Unclassified</span>
            </div>
            <p className="memo-body">
              “Most modern correspondence arrives instantly, demands an answer immediately, and is
              forgotten by lunch. Our department has spent twenty-eight years politely ignoring this
              arrangement. Once a month, we place four peculiar documents, a short letter, and a
              reply card into a sealed envelope and entrust it to the postal service. Your name has
              been floated for inclusion.”
            </p>
            <p className="memo-signature mono">
              — A. K. Subramanian, Acting Head of Department (Since 1998)
            </p>
          </div>
        </div>
      </section>

      {/* 3. Visual Preview & Anatomy of the Envelope */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">The Monthly Dispatch</span>
            <h2 className="section-title">What arrives in your letterbox</h2>
            <p className="section-lead">
              Every envelope follows a disciplined four-part structure — designed to be read slowly
              over tea, kept in a drawer, and occasionally answered by post.
            </p>
          </div>

          <div className="grid-4">
            {ENVELOPE_CONTENTS.map((item) => (
              <article key={item.code} className="doc-card">
                <span className="doc-card-code mono">Enclosure {item.code}</span>
                <h3 className="doc-card-title">{item.title}</h3>
                <p className="doc-card-text">{item.description}</p>
                <div className="doc-card-footer mono">{item.detail}</div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <Link to="/correspondence" className="text-btn">
              Inspect the full correspondence dossier →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. The Four Departmental Divisions */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Internal Architecture</span>
            <h2 className="section-title">Four divisions, one central theme</h2>
            <p className="section-lead">
              Each month, all four divisions submit a single document responding to whatever
              unusual predicament has occupied the department that week.
            </p>
          </div>

          <div className="grid-2">
            {DIVISIONS.map((div) => (
              <article key={div.code} className="doc-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="doc-card-code mono">{div.code}</span>
                  <span className="stamp stamp-forest">{div.artifactType}</span>
                </div>
                <h3 className="doc-card-title">{div.name}</h3>
                <p className="doc-card-text">{div.purpose}</p>
                <div className="doc-card-footer mono">Overseen by {div.lead}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Previous Dispatch Preview */}
      <section className="section">
        <div className="container split-feature">
          <div className="split-image-box">
            <img
              src="/images/archive-desk.jpg"
              alt="Quiet mid-century Indian government archive room with green filing cabinets and mechanical typewriter"
            />
            <div className="media-caption mono">
              <span>Registry Annex, Ground Floor</span>
              <span>Photography: Archival Survey</span>
            </div>
          </div>

          <div>
            <span className="eyebrow">From the Archives</span>
            <h2 className="section-title">{featuredDispatch.title}</h2>
            <p className="mono" style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 16 }}>
              {featuredDispatch.issue} • {featuredDispatch.date} • {featuredDispatch.status}
            </p>
            <p className="section-lead" style={{ marginBottom: 20 }}>
              {featuredDispatch.excerpt}
            </p>
            <div className="annotation-box" style={{ marginBottom: 24 }}>
              {featuredDispatch.annotation}
            </div>
            <Link to="/archives" className="btn btn-secondary">
              Browse Departmental Archives
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Employees Snapshot */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Personnel Directory</span>
            <h2 className="section-title">The clerks keeping the lights on</h2>
            <p className="section-lead">
              Five individuals who have remained at their desks long after everyone else assumed
              the department had been dissolved.
            </p>
          </div>

          <div className="grid-3">
            {EMPLOYEES.slice(0, 3).map((emp) => (
              <article key={emp.id} className="employee-card">
                <div className="employee-top">
                  <div className="employee-monogram">{emp.initials}</div>
                  <div>
                    <h3 className="employee-name">{emp.name}</h3>
                    <p className="employee-role mono">{emp.room}</p>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: 'var(--ink-soft)' }}>{emp.role}</p>
                <p className="employee-quote">“{emp.statement}”</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <Link to="/employees" className="text-btn">
              View all five departmental personnel →
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Pricing / Appointments */}
      <section className="section" id="appointments">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Schedule of Fees</span>
            <h2 className="section-title">Establish correspondence</h2>
            <p className="section-lead">
              All rates are in INR and include domestic shipping across India. This is a paid
              physical mail subscription — no digital spam, no automatic drama.
            </p>
          </div>

          <div className="grid-4">
            {PRICING_PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`pricing-card ${plan.recommended ? 'recommended' : ''}`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono doc-card-code">{plan.code}</span>
                  {plan.savingsText && <span className="stamp">{plan.savingsText}</span>}
                </div>
                <h3 className="doc-card-title">{plan.name}</h3>
                <div>
                  <p className="pricing-amount">{formatINR(plan.price)}</p>
                  <p className="pricing-note mono">{plan.billingNote}</p>
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--ink-soft)' }}>{plan.summary}</p>
                <ul className="pricing-list">
                  {plan.included.map((item) => (
                    <li key={item}>
                      <Check size={14} color="var(--forest)" style={{ marginTop: 3, flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/apply?plan=${plan.id}`}
                  className={`btn ${plan.recommended ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ marginTop: 'auto', width: '100%' }}
                >
                  Request Appointment
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final Invitation */}
      <section className="section-tight" style={{ borderBottom: 'none' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 680 }}>
          <span className="eyebrow">Final Notice</span>
          <h2 className="section-title">Your correspondence has been requested.</h2>
          <p className="section-lead" style={{ marginBottom: 28 }}>
            The department would appreciate your cooperation. Applications take under two minutes
            and produce a permanent (entirely unofficial) registration number.
          </p>
          <Link to="/apply" className="btn btn-primary">
            Apply for Correspondence <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
