import { Link } from 'react-router-dom';
import { ShieldCheckIcon } from './Icons';

const COLUMNS = [
  {
    heading: 'Product',
    links: [
      { to: '/features', label: 'Platform' },
      { to: '/pricing', label: 'Pricing & Contact' },
      { to: '/login', label: 'Login' },
    ],
  },
  {
    heading: 'Company',
    links: [{ to: '/about', label: 'About' }],
  },
  {
    heading: 'Legal',
    links: [
      { to: '/privacy', label: 'Privacy' },
      { to: '/terms', label: 'Terms' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mkt-footer">
      <div className="mkt-container">
        <div className="mkt-footer-grid">
          <div className="mkt-footer-brand">
            <span className="mkt-logo mkt-logo-dark">
              <span className="mkt-logo-icon">
                <ShieldCheckIcon width={18} height={18} />
              </span>
              Complicore
            </span>
            <p>Sponsor licence compliance and HR, in one place.</p>
          </div>

          {COLUMNS.map((col) => (
            <div className="mkt-footer-col" key={col.heading}>
              <h3>{col.heading}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mkt-footer-bottom">
          <span>© {new Date().getFullYear()} Complicore. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
