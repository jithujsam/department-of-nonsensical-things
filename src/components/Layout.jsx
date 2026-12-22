import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SoonishLogo } from './SoonishLogo';

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="announcement-bar">
        Founding Batch 01 · Looking for our first 10 correspondents · First dispatch: 10 January 2027
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" aria-label="SOONISH Home">
            <SoonishLogo height={22} color="#22271D" accent="#596B45" />
          </Link>

          <nav className="header-nav" aria-label="Primary navigation">
            <a href="#department">The Department</a>
            <a href="#employees">Employees</a>
            <a href="#inside">Inside the Envelope</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="header-actions">
            <a href="#join" className="btn btn-primary btn-sm">
              Join the Mail Club
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            style={{
              background: 'var(--paper-raised)',
              borderTop: '1px solid var(--line)',
              padding: '1rem var(--gutter) 1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
            }}
          >
            <a href="#department" onClick={() => setMenuOpen(false)}>The Department</a>
            <a href="#employees" onClick={() => setMenuOpen(false)}>Employees</a>
            <a href="#inside" onClick={() => setMenuOpen(false)}>Inside the Envelope</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <a href="#join" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>
              Join the Mail Club — ₹499/month
            </a>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <SoonishLogo height={24} color="#22271D" accent="#596B45" />
              <p
                style={{
                  marginTop: '0.85rem',
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.1rem',
                  color: 'var(--olive-deep)',
                }}
              >
                Something to look forward to.
              </p>
              <p style={{ marginTop: '0.5rem', fontSize: '0.86rem', color: 'var(--muted)', maxWidth: '34ch' }}>
                The Department of Miscellaneous Affairs is fictional. The physical correspondence is real.
              </p>
            </div>

            <div>
              <div className="spec-label" style={{ marginBottom: '0.75rem' }}>Navigate</div>
              <div className="footer-links">
                <a href="#department">Explore the Department</a>
                <a href="#employees">Meet the Employees</a>
                <a href="#inside">What’s Inside</a>
                <a href="#join">Founding Batch (10)</a>
                <a href="#faq">FAQ</a>
              </div>
            </div>

            <div>
              <div className="spec-label" style={{ marginBottom: '0.75rem' }}>Dispatch Details</div>
              <div className="footer-links" style={{ fontSize: '0.88rem' }}>
                <span>₹499/month</span>
                <span>First batch: 10 correspondents</span>
                <span>First dispatch: 10 January 2027</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 SOONISH · The Department of Miscellaneous Affairs</span>
            <span>Parent brand: SOONISH · Product 01: Mail Club</span>
          </div>
        </div>
      </footer>
    </>
  );
}
