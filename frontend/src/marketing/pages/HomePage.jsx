import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import MarketingLayout from '../MarketingLayout';
import Reveal from '../components/Reveal';
import DashboardMockup from '../components/DashboardMockup';
import ProductShowcaseTabs from '../components/ProductShowcaseTabs';
import HowItWorksSteps from '../components/HowItWorksSteps';
import CapabilityCard from '../components/CapabilityCard';
import {
  WorkforceIllustration,
  DocumentsIllustration,
  ExpiryIllustration,
  AttendanceIllustration,
  OnboardingIllustration,
  ReportingIllustration,
} from '../components/CapabilityIllustrations';
import {
  ShieldCheckIcon,
  FileTextIcon,
  ClockAlertIcon,
  BellIcon,
  UsersIcon,
  DatabaseIcon,
  LockIcon,
  GlobeIcon,
  ArrowRightIcon,
} from '../components/Icons';

const TRUST_ITEMS = [
  { icon: GlobeIcon, label: 'UK & EU data hosting' },
  { icon: LockIcon, label: 'Encrypted records' },
  { icon: UsersIcon, label: 'Role-based access' },
  { icon: DatabaseIcon, label: 'Audit-ready reporting' },
];

const CAPABILITIES = [
  {
    icon: UsersIcon,
    Illustration: WorkforceIllustration,
    title: 'Every employee, one secure record.',
    body: 'Past, current and future staff details in one organised place.',
  },
  {
    icon: ShieldCheckIcon,
    Illustration: DocumentsIllustration,
    title: 'Documents you can find in seconds.',
    body: 'Passports, visas and eVisa records stored securely and linked to each employee.',
  },
  {
    icon: BellIcon,
    Illustration: ExpiryIllustration,
    title: 'No missed deadlines.',
    body: 'Advance alerts before any visa, passport or right-to-work document expires.',
  },
  {
    icon: ClockAlertIcon,
    Illustration: AttendanceIllustration,
    title: 'Attendance that supports your sponsor duties.',
    body: 'Clear records of attendance and absences, ready when you need them.',
  },
  {
    icon: FileTextIcon,
    Illustration: OnboardingIllustration,
    title: 'A consistent start for every new hire.',
    body: 'Checklists that make sure nothing is missed from day one.',
  },
  {
    icon: DatabaseIcon,
    Illustration: ReportingIllustration,
    title: 'Prepared for compliance visits.',
    body: 'Records organised and easy to present during a review.',
  },
];

export default function HomePage() {
  useEffect(() => {
    document.title = 'Complicore - UK Sponsor Compliance Software';
  }, []);

  return (
    <MarketingLayout>
      {/* Hero */}
      <section className="mkt-hero">
        <div className="mkt-container mkt-hero-inner">
          <Reveal as="div">
            <h1>Sponsor Compliance, Simplified.</h1>
            <p className="mkt-sub">
              Complicore helps UK sponsor licence holders manage right-to-work records, document expiry and
              attendance in one secure platform.
            </p>
            <div className="mkt-hero-actions">
              <Link to="/pricing" className="mkt-btn mkt-btn-primary">
                Request a Demo
                <ArrowRightIcon width={16} height={16} className="mkt-btn-arrow" />
              </Link>
              <Link to="/login" className="mkt-btn mkt-btn-outline">
                Login
              </Link>
            </div>
          </Reveal>

          <DashboardMockup />
        </div>
      </section>

      {/* Trust strip */}
      <div className="mkt-container mkt-trust-strip">
        {TRUST_ITEMS.map((item) => (
          <span className="mkt-trust-item" key={item.label}>
            <item.icon width={16} height={16} />
            {item.label}
          </span>
        ))}
      </div>

      {/* Platform overview */}
      <section>
        <div className="mkt-container">
          <Reveal as="div" className="mkt-section-head">
            <h2>Everything compliance needs, in one system</h2>
          </Reveal>
          <div className="mkt-capability-grid">
            {CAPABILITIES.map((c, i) => (
              <Reveal as="div" delay={i * 80} key={c.title}>
                <CapabilityCard icon={c.icon} Illustration={c.Illustration} title={c.title} body={c.body} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Product showcase - tabbed */}
      <section className="mkt-section-alt">
        <div className="mkt-container">
          <Reveal as="div" className="mkt-section-head">
            <h2>See it in action</h2>
          </Reveal>
          <ProductShowcaseTabs />
        </div>
      </section>

      {/* How it works */}
      <section>
        <div className="mkt-container">
          <Reveal as="div" className="mkt-section-head">
            <h2>How it works</h2>
          </Reveal>
          <HowItWorksSteps />
        </div>
      </section>

      {/* CTA band */}
      <section className="mkt-cta-banner">
        <div className="mkt-container">
          <Reveal as="div">
            <h2>See Complicore in action</h2>
            <div className="mkt-hero-actions">
              <Link to="/pricing" className="mkt-btn mkt-btn-primary">
                Request a Demo
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </MarketingLayout>
  );
}
