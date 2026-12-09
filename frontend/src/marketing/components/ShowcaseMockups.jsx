import { BellIcon, FileTextIcon, CheckIcon, UsersIcon, DatabaseIcon } from './Icons';

// No invented people, dates, or figures anywhere below - generic labels
// and skeleton placeholder bars stand in for anything that would
// otherwise be a made-up name, date, or number.

const ALERTS = [
  { label: 'Visa expiry', note: 'Action needed', level: 'critical' },
  { label: 'Right to work check', note: 'Review soon', level: 'warn' },
  { label: 'Passport renewal', note: 'On track', level: 'ok' },
];

export function ExpiryAlertsMockup() {
  return (
    <div className="mkt-showcase-card">
      <div className="mkt-showcase-card-head">
        <BellIcon width={18} height={18} />
        <span>Compliance alerts</span>
      </div>
      {ALERTS.map((a) => (
        <div className="mkt-alert-row" key={a.label}>
          <span className={`mkt-alert-dot mkt-alert-dot-${a.level}`} />
          <span className="mkt-alert-label">{a.label}</span>
          <span className="mkt-alert-due">{a.note}</span>
        </div>
      ))}
    </div>
  );
}

export function EmployeeProfileMockup() {
  return (
    <div className="mkt-showcase-card">
      <div className="mkt-showcase-profile-head">
        <span className="mkt-showcase-avatar" />
        <div className="mkt-roster-info">
          <span className="mkt-skeleton" style={{ width: 110 }} />
          <span className="mkt-skeleton" style={{ width: 70, marginTop: 6 }} />
        </div>
      </div>
      {['Employment contract', 'Right-to-work evidence', 'Payslip'].map((doc) => (
        <div className="mkt-doc-row" key={doc}>
          <FileTextIcon width={16} height={16} />
          <span>{doc}</span>
          <CheckIcon width={14} height={14} className="mkt-doc-check" />
        </div>
      ))}
    </div>
  );
}

const WEEK_BARS = [
  { day: 'Mon', h: 70 },
  { day: 'Tue', h: 85 },
  { day: 'Wed', h: 60 },
  { day: 'Thu', h: 90 },
  { day: 'Fri', h: 75 },
];

export function AttendanceOverviewMockup() {
  return (
    <div className="mkt-showcase-card">
      <div className="mkt-showcase-card-head">
        <span>Attendance</span>
      </div>
      <div className="mkt-showcase-chart">
        {WEEK_BARS.map((b) => (
          <div className="mkt-showcase-chart-col" key={b.day}>
            <span className="mkt-showcase-bar" style={{ '--h': `${b.h}%` }} />
            <span className="mkt-showcase-chart-label">{b.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const ROSTER_ROWS = [{ width: 100 }, { width: 80 }, { width: 90 }];

export function TeamRosterMockup() {
  return (
    <div className="mkt-showcase-card">
      <div className="mkt-showcase-card-head">
        <UsersIcon width={18} height={18} />
        <span>Workforce</span>
      </div>
      {ROSTER_ROWS.map((row, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <div className="mkt-doc-row" key={i}>
          <span className="mkt-showcase-avatar mkt-showcase-avatar-sm" />
          <div className="mkt-roster-info">
            <span className="mkt-skeleton" style={{ width: row.width }} />
            <span className="mkt-skeleton" style={{ width: row.width * 0.6, marginTop: 6 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

const CHECKLIST = ['Contract issued', 'Right to work verified', 'Induction scheduled', 'Documents uploaded'];

export function ChecklistMockup() {
  return (
    <div className="mkt-showcase-card">
      <div className="mkt-showcase-card-head">
        <CheckIcon width={18} height={18} />
        <span>New starter checklist</span>
      </div>
      {CHECKLIST.map((item, i) => (
        <div className="mkt-doc-row" key={item}>
          <span className={`mkt-checklist-box${i < 3 ? ' mkt-checklist-box-done' : ''}`}>
            {i < 3 && <CheckIcon width={11} height={11} />}
          </span>
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

const REPORT_ROWS = [
  { label: 'Employees reviewed', width: 44 },
  { label: 'Documents current', width: 44 },
  { label: 'Audit log entries', width: 50 },
];

export function ReportMockup() {
  return (
    <div className="mkt-showcase-card">
      <div className="mkt-showcase-card-head">
        <DatabaseIcon width={18} height={18} />
        <span>Compliance report</span>
      </div>
      {REPORT_ROWS.map((row) => (
        <div className="mkt-report-row" key={row.label}>
          <span>{row.label}</span>
          <span className="mkt-skeleton" style={{ width: row.width }} />
        </div>
      ))}
    </div>
  );
}
