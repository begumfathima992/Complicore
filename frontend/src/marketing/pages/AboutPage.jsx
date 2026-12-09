import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import MarketingLayout from '../MarketingLayout';
import Reveal from '../components/Reveal';
import { ShieldCheckIcon, UsersIcon, LockIcon, ArrowRightIcon } from '../components/Icons';

const VALUES = [
  { icon: ShieldCheckIcon, title: 'Clear audit trails', body: 'Every change is recorded - who, what, and when - so you’re never guessing.' },
  { icon: UsersIcon, title: 'Built for HR teams', body: 'Designed around how HR and compliance teams actually work day to day, not just a checkbox.' },
  { icon: LockIcon, title: 'Taken seriously', body: 'Sensitive data is encrypted, access-controlled, and never treated as an afterthought.' },
];

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About | Complicore';
  }, []);

  return (
    <MarketingLayout>
      <section className="mkt-hero" style={{ paddingBottom: 56 }}>
        <div className="mkt-container" style={{ textAlign: 'center' }}>
          <Reveal as="div">
            <span className="mkt-eyebrow">About us</span>
            <h1 style={{ maxWidth: 720, margin: '0 auto 20px' }}>Compliance software, built around the audit</h1>
            <p className="mkt-sub" style={{ margin: '0 auto' }}>
              Complicore exists to make sponsor compliance visible and manageable, in one place, without a
              spreadsheet army.
            </p>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mkt-container" style={{ maxWidth: 760 }}>
          <Reveal as="div">
            <h2 style={{ fontSize: 26 }}>Our mission</h2>
            <p>
              Complicore gives UK sponsor licence holders a clear, central view of right-to-work records and
              document expiry, so nothing is missed.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mkt-section-alt">
        <div className="mkt-container">
          <Reveal as="div" className="mkt-section-head">
            <h2>What we care about</h2>
          </Reveal>
          <div className="mkt-grid">
            {VALUES.map((v, i) => (
              <Reveal as="div" className="mkt-card" delay={i * 80} key={v.title}>
                <div className="mkt-icon-badge">
                  <v.icon width={22} height={22} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mkt-cta-banner">
        <div className="mkt-container">
          <Reveal as="div">
            <h2>Want to see it for yourself?</h2>
            <div className="mkt-hero-actions">
              <Link to="/pricing" className="mkt-btn mkt-btn-primary">
                Request a Demo
                <ArrowRightIcon width={16} height={16} className="mkt-btn-arrow" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </MarketingLayout>
  );
}
