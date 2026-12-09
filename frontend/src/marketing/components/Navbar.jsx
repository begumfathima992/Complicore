import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheckIcon, MenuIcon, CloseIcon } from './Icons';

const NAV_LINKS = [
  { to: '/features', label: 'Platform' },
  { to: '/pricing', label: 'Pricing & Contact' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`mkt-navbar${scrolled ? ' mkt-navbar-scrolled' : ''}`}>
      <div className="mkt-container mkt-navbar-inner">
        <Link to="/" className="mkt-logo" onClick={() => setMenuOpen(false)}>
          <span className="mkt-logo-icon">
            <ShieldCheckIcon width={18} height={18} />
          </span>
          Complicore
        </Link>

        <nav className="mkt-navbar-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mkt-navbar-actions">
          <Link to="/login" className="mkt-btn mkt-btn-outline">
            Login
          </Link>
          <Link to="/pricing" className="mkt-btn mkt-btn-primary">
            Request a Demo
          </Link>
        </div>

        <button
          type="button"
          className="mkt-navbar-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div className="mkt-navbar-gradient-line" />

      <div className={`mkt-mobile-menu${menuOpen ? ' mkt-mobile-menu-open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}>
            {link.label}
          </Link>
        ))}
        <div className="mkt-mobile-menu-actions">
          <Link to="/login" className="mkt-btn mkt-btn-outline" onClick={() => setMenuOpen(false)}>
            Login
          </Link>
          <Link to="/pricing" className="mkt-btn mkt-btn-primary" onClick={() => setMenuOpen(false)}>
            Request a Demo
          </Link>
        </div>
      </div>
    </header>
  );
}
