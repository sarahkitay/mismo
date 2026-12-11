import { useMemo, useState } from 'react';
import { inviteMailto } from '../config';

const CORE_PER_EMPLOYEE = 5;
const AI_MONTHLY = 199;
const SLIDER_MAX = 250;
const DEFAULT_EMPLOYEES = 50;

const CORE_FEATURES = [
  'Communication',
  'Education (Memos)',
  'Documentation',
  'Enforcement',
] as const;

const AI_FEATURES = [
  'Access to state and federal employment law information',
  'AI-assisted communication tools that help refine tone and professionalism',
] as const;

function formatUsd(amount: number): string {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });
}

function parseEmployeeCount(raw: string): number | null {
  const digits = raw.replace(/[^\d]/g, '');
  if (!digits) return null;
  const n = Number.parseInt(digits, 10);
  if (!Number.isFinite(n) || n < 1) return null;
  return n;
}

export function PricingPage() {
  const [employees, setEmployees] = useState(DEFAULT_EMPLOYEES);
  const [inputValue, setInputValue] = useState(String(DEFAULT_EMPLOYEES));
  const [includeAi, setIncludeAi] = useState(false);

  const monthly = useMemo(
    () => employees * CORE_PER_EMPLOYEE + (includeAi ? AI_MONTHLY : 0),
    [employees, includeAi]
  );
  const annual = monthly * 12;

  const applyEmployees = (next: number) => {
    const safe = Math.max(1, Math.floor(next));
    setEmployees(safe);
    setInputValue(String(safe));
  };

  const onInputChange = (raw: string) => {
    setInputValue(raw);
    const parsed = parseEmployeeCount(raw);
    if (parsed !== null) setEmployees(parsed);
  };

  const onInputBlur = () => {
    const parsed = parseEmployeeCount(inputValue);
    applyEmployees(parsed ?? 1);
  };

  const sliderValue = Math.min(employees, SLIDER_MAX);

  return (
    <>
      <div className="page-hero page-hero--center">
        <p className="eyebrow">Pricing</p>
        <h1>Proactive Protection. Simple Pricing.</h1>
        <p>
          Mismo brings Communication, Education (Memos), Documentation, and Enforcement together in
          one proactive workplace management system.
        </p>
      </div>

      <section className="section">
        <div className="pricing-grid pricing-grid--two">
          <article className="price-card featured">
            <div>
              <h3>Mismo Core</h3>
              <p className="price">
                $5 <span>/ employee / month</span>
              </p>
              <p className="price-card-label">Includes Mismo’s four pillars:</p>
            </div>
            <ul>
              {CORE_FEATURES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="btn btn-teal" href={inviteMailto('Mismo Core — invitation request')}>
              Request Invitation
            </a>
          </article>

          <article className="price-card">
            <div>
              <h3>Optional Mismo AI</h3>
              <p className="price">
                +$199 <span>/ month</span>
              </p>
              <p className="price-card-label">Adds the Compliance Nexus:</p>
            </div>
            <ul>
              {AI_FEATURES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="price-note">
              AI is support for communication and research — not a guarantee of legal compliance.
            </p>
            <a className="btn btn-dark" href={inviteMailto('Mismo AI — $199/month add-on')}>
              Add Mismo AI
            </a>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="pricing-calculator-heading">
        <div className="pricing-calculator">
          <h2 id="pricing-calculator-heading">Interactive Pricing Calculator</h2>
          <p className="pricing-calculator-lead">
            See your estimated cost based on your number of employees and selected options.
          </p>

          <div className="calc-controls">
            <label className="calc-field" htmlFor="employee-count">
              <span>Employee count</span>
              <input
                id="employee-count"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={inputValue}
                onChange={(e) => onInputChange(e.target.value)}
                onBlur={onInputBlur}
                aria-describedby="employee-slider-hint"
              />
            </label>

            <label className="calc-slider" htmlFor="employee-slider">
              <span className="visually-hidden">Employees (slider)</span>
              <input
                id="employee-slider"
                type="range"
                min={1}
                max={SLIDER_MAX}
                value={sliderValue}
                onChange={(e) => applyEmployees(Number(e.target.value))}
              />
              <span className="calc-slider-ends" id="employee-slider-hint">
                <span>1</span>
                <span>250+</span>
              </span>
            </label>

            <label className="calc-ai">
              <input
                type="checkbox"
                checked={includeAi}
                onChange={(e) => setIncludeAi(e.target.checked)}
              />
              <span>
                <strong>Add Mismo AI +$199/mo</strong>
                <span className="calc-ai-sub">Compliance Nexus + AI communication support</span>
              </span>
            </label>
          </div>

          <div className="calc-totals" aria-live="polite">
            <div className="calc-total">
              <span>Monthly total</span>
              <strong>{formatUsd(monthly)}</strong>
            </div>
            <div className="calc-total">
              <span>Annual total</span>
              <strong>{formatUsd(annual)}</strong>
            </div>
          </div>
          <p className="calc-disclaimer">Illustrative pricing; 12 months at the selected rate — not an annual discount.</p>
        </div>
      </section>

      <section className="section">
        <div className="info-panel">
          <h2>Complimentary Beta Access</h2>
          <p>
            We’re inviting a limited number of qualifying businesses to experience Mismo free for an
            extended period in exchange for honest feedback.
          </p>
          <a className="btn btn-outline-teal" href={inviteMailto('Request Beta Access')}>
            Request Beta Access
          </a>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band-inner">
          <h2>Schedule a 15-Minute Demo</h2>
          <p>See Mismo in action and get your questions answered.</p>
          <a className="btn btn-dark" href={inviteMailto('Schedule a 15-Minute Demo')}>
            Schedule a 15-Minute Demo
          </a>
        </div>
      </section>
    </>
  );
}
