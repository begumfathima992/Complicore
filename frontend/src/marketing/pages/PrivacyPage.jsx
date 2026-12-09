import { useEffect } from 'react';
import MarketingLayout from '../MarketingLayout';
import Reveal from '../components/Reveal';

export default function PrivacyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy | Complicore';
  }, []);

  return (
    <MarketingLayout>
      <Reveal as="div" className="mkt-legal">
        <span className="mkt-eyebrow">Placeholder - have this reviewed before going live</span>
        <h1>Privacy Policy</h1>
        <p>Last updated: [date]. This is placeholder text - replace with your actual privacy policy.</p>

        <h2>1. What we collect</h2>
        <p>
          Complicore processes employee and compliance data on behalf of the organisations that use it, including
          names, contact details, right-to-work and immigration status, documents, and attendance records.
        </p>

        <h2>2. How we use it</h2>
        <p>
          Data is used solely to provide the sponsor-compliance and HR features of the service to the organisation
          that submitted it, and is not sold or shared with third parties for marketing purposes.
        </p>

        <h2>3. Data security</h2>
        <p>
          Sensitive fields (such as passport numbers and visa share codes) are encrypted at rest and access-controlled
          by role. All changes are recorded in a tamper-evident audit log.
        </p>

        <h2>4. Your rights</h2>
        <p>Contact us at the address on our Contact page for any data access, correction, or deletion requests.</p>
      </Reveal>
    </MarketingLayout>
  );
}
