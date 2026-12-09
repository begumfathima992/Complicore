import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import MarketingLayout from '../MarketingLayout';
import Reveal from '../components/Reveal';
import {
  TeamRosterMockup,
  EmployeeProfileMockup,
  ExpiryAlertsMockup,
  AttendanceOverviewMockup,
  ChecklistMockup,
  ReportMockup,
} from '../components/ShowcaseMockups';
import { ArrowRightIcon } from '../components/Icons';

const CAPABILITIES = [
  {
    title: 'Workforce Records',
    body: 'A central record of past, current and future employees.',
    Mockup: TeamRosterMockup,
  },
  {
    title: 'Right to Work & Immigration Documents',
    body: 'Passports, visas and eVisa records stored securely.',
    Mockup: EmployeeProfileMockup,
  },
  {
    title: 'Automated Expiry Monitoring',
    body: 'Advance alerts before any document lapses.',
    Mockup: ExpiryAlertsMockup,
  },
  {
    title: 'Attendance & Absence Tracking',
    body: 'Reporting that supports your sponsor duties.',
    Mockup: AttendanceOverviewMockup,
  },
  {
    title: 'Structured Onboarding',
    body: 'Consistent checklists for every new starter.',
    Mockup: ChecklistMockup,
  },
  {
    title: 'Audit-Ready Reporting',
    body: 'Records organised for compliance reviews.',
    Mockup: ReportMockup,
  },
];

/** Route is still /features (see Navbar.jsx) - only the label and content changed to "Platform". */
export default function FeaturesPage() {
  useEffect(() => {
    document.title = 'Platform | Complicore';
  }, []);

  return (
    <MarketingLayout>
      <section className="mkt-hero" style={{ paddingBottom: 48 }}>
        <div className="mkt-container" style={{ textAlign: 'center' }}>
          <Reveal as="div">
            <span className="mkt-eyebrow">Platform</span>
            <h1 style={{ maxWidth: 680, margin: '0 auto 18px' }}>One platform for sponsor compliance and HR</h1>
            <p className="mkt-sub" style={{ margin: '0 auto' }}>
              Six capabilities, working together, so nothing is tracked twice.
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="mkt-container">
          {CAPABILITIES.map((cap, i) => (
            <div className={`mkt-capability-row${i % 2 === 1 ? ' mkt-capability-row-reverse' : ''}`} key={cap.title}>
              <Reveal as="div" className="mkt-showcase-text">
                <h2 style={{ fontSize: 24 }}>{cap.title}</h2>
                <p>{cap.body}</p>
              </Reveal>
              <Reveal as="div" className="mkt-showcase-visual" delay={100}>
                <cap.Mockup />
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="mkt-cta-banner">
        <div className="mkt-container">
          <Reveal as="div">
            <h2>See it running on your own data</h2>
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
