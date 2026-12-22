import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, User } from 'lucide-react';
import { DepartmentSeal } from './DepartmentSeal';
import { CartDrawer } from './CartDrawer';
import { useCart } from '../context/CartContext';

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalCount, setIsOpen } = useCart();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setMenuOpen(false);
  }, [pathname]);

  const marqueeText =
    'SOONISH PRESENTS: THE DEPARTMENT OF NONSENSICAL THINGS  •  NOTHING TOO TRIVIAL  •  MONTHLY MAIL CLUB STARTING AT ₹499  •  ';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Announcement Marquee */}
      <div className="announcement-bar" role="region" aria-label="Announcement">
        <div className="marquee-track">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      {/* Header: SOONISH parent brand + clear mail club navigation */}
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" aria-label="SOONISH — The Department of Nonsensical Things Home">
            <div>
              <span
                style={{
                  display: 'block',
                  fontWeight: 700,
                  fontSize: '1.2rem',
                  letterSpacing: '0.14em',
                  lineHeight: 1,
                }}
              >
                SOONISH
              </span>
              <span className="brand-sub">The Dept. of Nonsensical Things</span>
            </div>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="/#subscribe" className="nav-item">Subscribe</a>
            <NavLink to="/archives" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              Previous Editions
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              About
            </NavLink>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setIsOpen(true)}
              aria-label={`Open cart (${totalCount} items)`}
            >
              <ShoppingBag size={18} />
              {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
            </button>
            <Link
              to="/apply"
              className="icon-btn accent-green"
              aria-label="Account and Checkout"
            >
              <User size={18} />
            </Link>
            <button
              type="button"
              className="icon-btn accent-yellow mobile-only"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
            <a href="/#subscribe" onClick={() => setMenuOpen(false)}>Subscribe</a>
            <Link to="/archives" onClick={() => setMenuOpen(false)}>Previous Editions</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link to="/employees" onClick={() => setMenuOpen(false)}>The People</Link>
            <Link to="/apply" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
              Join the Mail Club
            </Link>
          </nav>
        )}
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <p
                style={{
                  fontWeight: 700,
                  fontSize: '1.35rem',
                  letterSpacing: '0.16em',
                  marginBottom: 4,
                }}
              >
                SOONISH
              </p>
              <p className="mono" style={{ fontSize: 11, color: 'var(--marigold)', marginBottom: 14 }}>
                Something to look forward to.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <DepartmentSeal size={48} onDark />
                <p style={{ fontSize: 13.5, color: '#d7d2c6', maxWidth: 320 }}>
                  First product: <strong>The Department of Nonsensical Things</strong> (Est. 1924).
                  Motto: <em>“Nothing Too Trivial.”</em>
                </p>
              </div>
            </div>

            <div>
              <h3 className="mono" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#b7b2a6' }}>
                Explore
              </h3>
              <ul className="footer-links">
                <li><a href="/#subscribe">Subscribe</a></li>
                <li><Link to="/archives">Previous Editions</Link></li>
                <li><Link to="/about">About the Idea</Link></li>
                <li><Link to="/employees">The People Behind It</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mono" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#b7b2a6' }}>
                Mailroom
              </h3>
              <ul className="footer-links">
                <li>Shipping: Free across India</li>
                <li>Dispatch: 1st–7th of every month</li>
                <li>hello@soonish.in</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} SOONISH</span>
            <span>The Department of Nonsensical Things • Nothing Too Trivial.</span>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
