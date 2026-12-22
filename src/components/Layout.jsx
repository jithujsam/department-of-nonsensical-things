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
    'JANUARY CORRESPONDENCE IS NOW OPEN. SUBSCRIBE NOW.  •  FREE SHIPPING ACROSS INDIA  •  READ · DISCOVER · PLAY · KEEP · RETURN  •  ';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* SECTION 1 — Announcement bar */}
      <div className="announcement-bar" role="region" aria-label="Announcement">
        <div className="marquee-track">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      {/* SECTION 2 — Header */}
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" aria-label="The Department of Nonsensical Things Home">
            <DepartmentSeal size={38} />
            <div>
              <span className="brand-name">Dept. of Nonsensical Things</span>
              <span className="brand-sub">Monthly Mail Club • India</span>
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
            <Link to="/about" onClick={() => setMenuOpen(false)}>About the Department</Link>
            <Link to="/employees" onClick={() => setMenuOpen(false)}>Meet the Employees</Link>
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
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <DepartmentSeal size={40} />
                <div>
                  <p style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                    The Department of Nonsensical Things
                  </p>
                  <p className="mono" style={{ fontSize: 11, color: '#b7b2a6' }}>
                    A monthly physical mail club from India
                  </p>
                </div>
              </div>
              <p style={{ fontSize: 14, color: '#d7d2c6', maxWidth: 380 }}>
                Mini-zines, peculiar discoveries, paper puzzles, collectible postcards, and a
                reply card — delivered once a month to your real-world mailbox.
              </p>
            </div>

            <div>
              <h3 className="mono" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#b7b2a6' }}>
                Explore
              </h3>
              <ul className="footer-links">
                <li><a href="/#subscribe">Subscribe</a></li>
                <li><Link to="/archives">Previous Editions</Link></li>
                <li><Link to="/about">About the Department</Link></li>
                <li><Link to="/employees">Meet the 4 Employees</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mono" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#b7b2a6' }}>
                Mailroom
              </h3>
              <ul className="footer-links">
                <li>Shipping: Across India (Free)</li>
                <li>Dispatch: 1st–7th of every month</li>
                <li>hello@nonsensicalthings.in</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} The Department of Nonsensical Things</span>
            <span>Something unusual to look forward to every month.</span>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
