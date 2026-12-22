import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, User } from 'lucide-react';
import { DepartmentSeal } from './DepartmentSeal';
import { SoonishLogo } from './SoonishLogo';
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
    'SOONISH — SOMETHING TO LOOK FORWARD TO  //  THE DEPT. OF NONSENSICAL THINGS  //  NOTHING TOO TRIVIAL  //  ₹499/MONTH  //  ';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="announcement-bar" role="region" aria-label="Announcement">
        <div className="marquee-track">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" aria-label="SOONISH Home">
            <SoonishLogo height={26} color="#171717" accent="#304FFE" />
            <span className="brand-sub">Dept. of Nonsensical Things</span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="/#subscribe" className="nav-item">Subscribe</a>
            <NavLink to="/archives" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              Editions
            </NavLink>
            <NavLink to="/employees" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              People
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
            <Link to="/apply" className="icon-btn accent-green" aria-label="Checkout">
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
            <Link to="/employees" onClick={() => setMenuOpen(false)}>The People</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link to="/apply" className="btn btn-dark" onClick={() => setMenuOpen(false)}>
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
              <SoonishLogo height={34} color="#F5F1E8" accent="#D7F05A" />
              <p className="mono" style={{ fontSize: 12, color: 'var(--lime)', margin: '10px 0 18px' }}>
                Something to look forward to.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <DepartmentSeal size={54} onDark />
                <p style={{ fontSize: 13.5, color: '#ded9cc', maxWidth: 320 }}>
                  First product: <strong>The Department of Nonsensical Things</strong> (Est. 1924,
                  New Delhi). Motto: <em>“Nothing Too Trivial.”</em>
                </p>
              </div>
            </div>

            <div>
              <h3 className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#aba698' }}>
                Index
              </h3>
              <ul className="footer-links">
                <li><a href="/#subscribe">Subscribe</a></li>
                <li><Link to="/archives">Previous Editions</Link></li>
                <li><Link to="/employees">The People</Link></li>
                <li><Link to="/about">About</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#aba698' }}>
                Mailroom
              </h3>
              <ul className="footer-links">
                <li>Free shipping across India</li>
                <li>Dispatched 1st–7th monthly</li>
                <li>hello@soonish.in</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} SOONISH</span>
            <span>DEPT. OF NONSENSICAL THINGS // NOTHING TOO TRIVIAL</span>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
