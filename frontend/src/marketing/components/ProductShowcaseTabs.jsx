import { useState } from 'react';
import { ExpiryAlertsMockup, EmployeeProfileMockup, AttendanceOverviewMockup } from './ShowcaseMockups';

const TABS = [
  {
    key: 'expiry',
    label: 'Expiry Monitoring',
    body: 'Every visa, right-to-work check and passport is watched in the background, and flagged before it becomes urgent.',
    Mockup: ExpiryAlertsMockup,
  },
  {
    key: 'records',
    label: 'Employee Records',
    body: 'Contracts, right-to-work evidence and payslips, attached to the employee they belong to, with a full version history.',
    Mockup: EmployeeProfileMockup,
  },
  {
    key: 'attendance',
    label: 'Attendance',
    body: 'Actual hours worked recorded alongside the planned duty roster, so you can see both side by side, every week.',
    Mockup: AttendanceOverviewMockup,
  },
];

export default function ProductShowcaseTabs() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];

  return (
    <div className="mkt-tabs">
      <div className="mkt-tabs-bar" role="tablist">
        {TABS.map((t, i) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`mkt-tab-btn${i === active ? ' mkt-tab-btn-active' : ''}`}
            onClick={() => setActive(i)}
          >
            {t.label}
          </button>
        ))}
        <span className="mkt-tab-indicator" style={{ '--mkt-tab-index': active, '--mkt-tab-count': TABS.length }} />
      </div>

      <div className="mkt-tabs-panel">
        <div className="mkt-tabs-text" key={`text-${tab.key}`}>
          <p>{tab.body}</p>
        </div>
        <div className="mkt-tabs-visual" key={`visual-${tab.key}`}>
          <tab.Mockup />
        </div>
      </div>
    </div>
  );
}
