import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { DepartmentSeal } from './DepartmentSeal';
import { DEPARTMENT_NOTICES } from '../data/departmentData';

const NAV_ITEMS = [
  { to: '/', label: 'Entrance', refNo: '00' },
  { to: '/about', label: 'About', refNo: '01' },
  { to: '/correspondence', label: 'Correspondence', refNo: '02' },
  { to: '/employees', label: 'Employees', refNo: '03' },
  { to: '/archives', label: 'Archives', refNo: '04' },
];

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [noticeIndex, setNoticeIndex] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const timer = setInterval(() => {
      setNoticeIndex((prev) => (prev + 1) % DEPARTMENT_NOTICES.length);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const currentNotice = DEPARTMENT_NOTICES[noticeIndex];

  return (
    <div className="site-shell">
      <div className="notice-bar" role="status" aria-live="polite">
        <div className="container notice-bar-inner">
          <span className="mono notice-ref">{currentNotice.ref}</span>
          <p className="notice-text">{currentNotice.text}</p>
          <button
            type="button"
            className="notice-next mono"
            onClick={() => setNoticeIndex((prev) => (prev + 1) % DEPARTMENT_NOTICES.length)}
            aria-label="Read next departmental notice"
          >
            Next Notice →
          </button>
        </div>
      </div>

      <header className="masthead">
        <div className="container masthead-inner">
          <Link to="/" className="brand-mark" aria-label="The Department of Nonsensical Things Home">
            <DepartmentSeal size={48} className="brand-seal" />
            <div className="brand-text">
              <span className="brand-overline mono">File Ref. IND / DNT / 1998</span>
              <span className="brand-title">The Department of Nonsensical Things</span>
            </div>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <span className="nav-ref mono">{item.refNo}</span>
                {item.label}
              </NavLink>
            ))}
            <Link to="/apply" className="btn btn-primary btn-sm">
              Apply for Correspondence
            </Link>
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <div className="container mobile-nav-inner">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                >
                  <span className="mono nav-ref">{item.refNo}</span>
                  <span>{item.label}</span>
                </NavLink>
              ))}
              <Link to="/apply" className="btn btn-primary mobile-nav-cta">
                Apply for Correspondence
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="footer-seal-row">
              <DepartmentSeal size={42} className="footer-seal" />
              <div>
                <p className="footer-title">The Department of Nonsensical Things</p>
                <p className="mono footer-meta">Ministry of Unresolved Matters • Est. Uncertain</p>
              </div>
            </div>
            <p className="footer-copy">
              Operating quietly by post across India. Correspondence is prepared monthly and dispatched
              only when our clerks agree on the date.
            </p>
          </div>

          <div className="footer-col">
            <h3 className="mono footer-heading">Directory</h3>
            <ul className="footer-links">
              <li><Link to="/about">About the Department</Link></li>
              <li><Link to="/correspondence">Monthly Correspondence</Link></li>
              <li><Link to="/employees">The Employees</Link></li>
              <li><Link to="/archives">Departmental Archives</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="mono footer-heading">Registry</h3>
            <ul className="footer-links">
              <li><Link to="/apply">Apply for Correspondence</Link></li>
              <li className="footer-static">Dispatch Schedule: 1st–7th monthly</li>
              <li className="footer-static">Shipping: Across India (INR)</li>
              <li className="footer-static">Inquiries: registry@nonsensicalthings.in</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-inner mono">
            <span>© {new Date().getFullYear()} The Department of Nonsensical Things</span>
            <span>All statements mildly exaggerated in the public interest.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
