import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function AboutPage() {
  return (
    <>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Dossier 01 • Institutional History</span>
            <h1 className="section-title">About the Department</h1>
            <p className="section-lead">
              An abridged record of how an obscure administrative office survived three
              reorganisations, two relocations, and the invention of email.
            </p>
          </div>

          <div className="split-feature">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div>
                <h2 style={{ fontSize: '1.55rem', marginBottom: 10 }}>Its Supposed Origin</h2>
                <p style={{ color: 'var(--ink-soft)' }}>
                  According to Ledger Vol. I (missing pages 1 through 14), the Department of
                  Nonsensical Things was provisionally established to investigate matters too
                  minor for a ministry yet too persistent to ignore. Nobody remembers who signed
                  the founding circular, though the ink was unmistakably forest green.
                </p>
              </div>
              <div>
                <h2 style={{ fontSize: '1.55rem', marginBottom: 10 }}>Why It Was Forgotten</h2>
                <p style={{ color: 'var(--ink-soft)' }}>
                  During an administrative reshuffle in the late 1990s, the department’s file
                  cabinet was accidentally placed behind a tall potted palm. When the building
                  switched to digital directories, we were never added to the spreadsheet. The
                  monthly stationery order, however, continued undisturbed.
                </p>
              </div>
              <div>
                <h2 style={{ fontSize: '1.55rem', marginBottom: 10 }}>
                  Why We Are Writing to Ordinary Citizens
                </h2>
                <p style={{ color: 'var(--ink-soft)' }}>
                  After decades of writing memos solely to one another, our clerks concluded that
                  outside perspective was overdue. By appointing unofficial correspondents across
                  India, the department distributes its monthly findings and occasionally receives
                  remarkably helpful replies by post.
                </p>
              </div>
            </div>

            <div className="split-image-box">
              <img
                src="/images/archive-desk.jpg"
                alt="Interior of the forgotten Department of Nonsensical Things office"
              />
              <div className="media-caption mono">
                <span>Ref: HQ/1998/04</span>
                <span>Status: Technically Operational</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className="memo-card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
            <div>
              <p className="mono" style={{ fontSize: 11.5, color: 'var(--burgundy)', marginBottom: 6 }}>
                ACTION REQUESTED
              </p>
              <h2 style={{ fontSize: '1.5rem' }}>Ready to inspect the personnel or apply?</h2>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/employees" className="btn btn-secondary">Meet the Employees</Link>
              <Link to="/apply" className="btn btn-primary">
                Apply for Correspondence <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
