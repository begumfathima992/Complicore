import { useEffect } from 'react';
import MarketingLayout from '../MarketingLayout';
import Reveal from '../components/Reveal';

export default function TermsPage() {
  useEffect(() => {
    document.title = 'Terms of Service | Complicore';
  }, []);

  return (
    <MarketingLayout>
      <Reveal as="div" className="mkt-legal">
        <span className="mkt-eyebrow">Placeholder - have this reviewed before going live</span>
        <h1>Terms of Service</h1>
        <p>Last updated: [date]. This is placeholder text - replace with your actual terms.</p>

        <h2>1. Using Complicore</h2>
        <p>
          By using Complicore, your organisation agrees to use the service only for lawful HR and sponsor-compliance
          purposes, and to keep its account credentials secure.
        </p>

        <h2>2. Your data</h2>
        <p>
          You retain ownership of the employee and compliance data you enter into Complicore. We process it only to
          provide the service to you, as described in our Privacy Policy.
        </p>

        <h2>3. Availability</h2>
        <p>We aim for high availability but do not guarantee the service will be uninterrupted or error-free.</p>

        <h2>4. Changes</h2>
        <p>We may update these terms from time to time; continued use after a change means you accept the update.</p>
      </Reveal>
    </MarketingLayout>
  );
}
