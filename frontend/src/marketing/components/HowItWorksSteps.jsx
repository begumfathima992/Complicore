import Reveal from './Reveal';

const STEPS = [
  { title: 'Add your team', body: 'Add or import employees, along with their right-to-work and visa details.' },
  { title: 'Set it and forget it', body: 'Complicore tracks expiry dates and flags what needs attention.' },
  { title: 'Stay audit-ready', body: 'Pull a compliance report whenever you need one.' },
];

/** A horizontal connector line "draws itself" (width 0 -> 100%) once, triggered by Reveal; each step number pops in with a short delay. */
export default function HowItWorksSteps() {
  return (
    <Reveal as="div" className="mkt-steps">
      <div className="mkt-steps-line-track">
        <div className="mkt-steps-line" />
      </div>
      <div className="mkt-steps-row">
        {STEPS.map((step, i) => (
          <div className="mkt-step" key={step.title} style={{ '--mkt-step-delay': `${300 + i * 200}ms` }}>
            <span className="mkt-step-number">{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
