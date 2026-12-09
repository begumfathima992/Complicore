import { useState } from 'react';
import { ChevronDownIcon } from './Icons';

const FAQS = [
  {
    q: 'Do I need a sponsor licence to use Complicore?',
    a: 'No - any UK employer managing right-to-work records and document expiry can use Complicore.',
  },
  {
    q: 'Can Complicore tell me if I’m Home Office compliant?',
    a: 'Complicore flags expiring visas, missing documents and right-to-work checks. It supports your compliance process - it is not a legal guarantee.',
  },
  {
    q: 'How is our data stored and secured?',
    a: 'Sensitive fields are encrypted at rest, access is role-based, and every change is logged. Data is hosted in the UK/EU.',
  },
  {
    q: 'Is there a contract, or can I cancel anytime?',
    a: 'No long-term contract - Complicore is billed monthly per company, and you can cancel at any time.',
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="mkt-faq">
      {FAQS.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div className="mkt-faq-item" key={item.q}>
            <button
              type="button"
              className="mkt-faq-question"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
            >
              {item.q}
              <ChevronDownIcon className={`mkt-faq-chevron${isOpen ? ' mkt-faq-chevron-open' : ''}`} width={18} height={18} />
            </button>
            <div className={`mkt-faq-answer-wrap${isOpen ? ' mkt-faq-answer-open' : ''}`}>
              <p className="mkt-faq-answer">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
