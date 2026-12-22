import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ENVELOPE_CONTENTS, DIVISIONS } from '../data/departmentData';

export function CorrespondencePage() {
  return (
    <>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Dossier 02 • Product Specification</span>
            <h1 className="section-title">Monthly Correspondence</h1>
            <p className="section-lead">
              A physical mail experience dispatched once every calendar month across India.
              You are not purchasing “curated items.” You are establishing a quiet, recurring
              exchange with a remarkably stubborn institution.
            </p>
          </div>

          <div className="split-feature" style={{ marginBottom: 48 }}>
            <div className="split-image-box">
              <img
                src="/images/envelope-flatlay.jpg"
                alt="Overhead view of a monthly correspondence envelope and its printed enclosures"
              />
              <div className="media-caption mono">
                <span>Standard Envelope Format — C5 Cotton</span>
                <span>Approx. 85g per dispatch</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <span className="stamp stamp-forest" style={{ alignSelf: 'flex-start' }}>
                Dispatched 1st–7th of Every Month
              </span>
              <h2 style={{ fontSize: '1.8rem' }}>Tactile paper. Deliberate pacing.</h2>
              <p style={{ color: 'var(--ink-soft)' }}>
                Each issue is assembled around a single theme — from missing days of the week to
                unclaimed umbrellas in railway waiting rooms. The contents arrive folded, stamped,
                and bound in light cotton twine.
              </p>
              <p style={{ color: 'var(--ink-soft)' }}>
                No QR codes forcing you onto an app. No tracking pings every forty minutes.
                Simply an envelope in your letterbox that looks as though it wandered in from
                another decade.
              </p>
              <div style={{ paddingTop: 8 }}>
                <Link to="/apply" className="btn btn-primary">
                  Establish Correspondence <ArrowRight size={16} />
                </Link>
              </div>
            </div>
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
        </div>
      </section>

      <section className="section" style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Division Mandates</span>
            <h2 className="section-title">How each issue is compiled</h2>
          </div>
          <div className="grid-2">
            {DIVISIONS.map((div) => (
              <article key={div.code} className="doc-card">
                <span className="doc-card-code mono">{div.code}</span>
                <h3 className="doc-card-title">{div.name}</h3>
                <p className="doc-card-text">{div.purpose}</p>
                <div className="doc-card-footer mono">Format: {div.artifactType}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
