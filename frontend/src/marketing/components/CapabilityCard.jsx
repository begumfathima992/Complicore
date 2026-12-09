import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './Icons';

/**
 * One capability card: an abstract SVG illustration as the background,
 * a dark overlay so white text always passes contrast regardless of the
 * artwork underneath, an icon, a bold tagline, a short line, and a
 * "Learn more" link through to the Platform page.
 */
export default function CapabilityCard({ icon: Icon, Illustration, title, body }) {
  return (
    <Link to="/features" className="mkt-capability-card">
      <div className="mkt-capability-bg">
        <Illustration />
      </div>
      <div className="mkt-capability-overlay" />
      <div className="mkt-capability-content">
        <div className="mkt-capability-icon">
          <Icon width={20} height={20} />
        </div>
        <h3>{title}</h3>
        <p>{body}</p>
        <span className="mkt-capability-link">
          Learn more
          <ArrowRightIcon width={15} height={15} className="mkt-btn-arrow" />
        </span>
      </div>
    </Link>
  );
}
