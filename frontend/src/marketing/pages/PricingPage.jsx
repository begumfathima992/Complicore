import { useEffect, useState } from 'react';
import MarketingLayout from '../MarketingLayout';
import Reveal from '../components/Reveal';
import PricingCard from '../components/PricingCard';
import FaqAccordion from '../components/FaqAccordion';

const EMPTY = { name: '', company: '', email: '', phone: '', employees: '', message: '' };

/**
 * Pricing and the demo-request form live on one page by design (see
 * ContactPage.jsx, which just re-renders this). The form is still
 * static, on purpose - no backend endpoint exists for it yet (an
 * explicitly-agreed scope decision). Submitting only updates local
 * state and shows a clear "not yet connected" notice - no network call,
 * and no mailto link either, to avoid exposing an address to scrapers
 * before a real endpoint exists.
 */
export default function PricingPage() {
  useEffect(() => {
    document.title = 'Pricing & Contact | Complicore';
  }, []);

  const [form, setForm] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <MarketingLayout>
      <section className="mkt-hero" style={{ paddingBottom: 48 }}>
        <div className="mkt-container" style={{ textAlign: 'center' }}>
          <Reveal as="div">
            <span className="mkt-eyebrow">Pricing & Contact</span>
            <h1>Simple pricing. A quick conversation.</h1>
            <p className="mkt-sub" style={{ margin: '0 auto' }}>
              One plan, everything included. Request a demo and we will get back to you.
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="mkt-container mkt-pricing-contact">
          <Reveal as="div">
            <PricingCard />
          </Reveal>

          <Reveal as="div" delay={100}>
            {submitted ? (
              <div className="mkt-notice">
                Thanks, {form.name || 'there'}! This form isn't connected to anything yet - it's a placeholder while
                the real contact endpoint is built. No message was actually sent anywhere.
              </div>
            ) : (
              <form className="mkt-form" onSubmit={handleSubmit}>
                <div className="mkt-form-grid">
                  <div className="mkt-field">
                    <label htmlFor="mkt-c-name">Name</label>
                    <input id="mkt-c-name" required value={form.name} onChange={(e) => setField('name', e.target.value)} />
                  </div>
                  <div className="mkt-field">
                    <label htmlFor="mkt-c-company">Company</label>
                    <input id="mkt-c-company" required value={form.company} onChange={(e) => setField('company', e.target.value)} />
                  </div>
                  <div className="mkt-field">
                    <label htmlFor="mkt-c-email">Email</label>
                    <input
                      id="mkt-c-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setField('email', e.target.value)}
                    />
                  </div>
                  <div className="mkt-field">
                    <label htmlFor="mkt-c-phone">Phone</label>
                    <input id="mkt-c-phone" type="tel" value={form.phone} onChange={(e) => setField('phone', e.target.value)} />
                  </div>
                  <div className="mkt-field mkt-field-full">
                    <label htmlFor="mkt-c-employees">Number of employees</label>
                    <input
                      id="mkt-c-employees"
                      inputMode="numeric"
                      value={form.employees}
                      onChange={(e) => setField('employees', e.target.value)}
                    />
                  </div>
                  <div className="mkt-field mkt-field-full">
                    <label htmlFor="mkt-c-message">Message</label>
                    <textarea
                      id="mkt-c-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setField('message', e.target.value)}
                    />
                  </div>
                </div>
                <button type="submit" className="mkt-btn mkt-btn-primary mkt-btn-block">
                  Request a Demo
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <section className="mkt-section-alt">
        <div className="mkt-container">
          <Reveal as="div" className="mkt-section-head">
            <h2>Questions</h2>
          </Reveal>
          <Reveal as="div">
            <FaqAccordion />
          </Reveal>
        </div>
      </section>
    </MarketingLayout>
  );
}
