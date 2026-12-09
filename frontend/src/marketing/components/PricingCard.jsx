import { CheckIcon } from './Icons';

const INCLUDED = [
  'Unlimited employees',
  'Right to work, visa & passport tracking',
  'Document vault with version history',
  'Duty roster & attendance tracking',
  'Holiday, absence & compliance alerts',
  'Role-based access & audit log',
  'Bulk import/export and reports',
];

export default function PricingCard() {
  return (
    <div className="mkt-pricing-card">
      <div className="mkt-pricing-card-head">
        <span className="mkt-eyebrow">All-in-one plan</span>
        <div className="mkt-pricing-amount">
          £30 <span>per company / month</span>
        </div>
        <p className="mkt-pricing-sub">Cancel anytime. No long-term contract.</p>
      </div>
      <ul className="mkt-pricing-list">
        {INCLUDED.map((item) => (
          <li key={item}>
            <CheckIcon width={16} height={16} className="mkt-pricing-check" />
            {item}
          </li>
        ))}
      </ul>
      <p style={{ fontSize: 13.5, color: 'var(--mkt-slate-light)', marginBottom: 0 }}>
        Fill in the form to request a demo or ask a question.
      </p>
    </div>
  );
}
