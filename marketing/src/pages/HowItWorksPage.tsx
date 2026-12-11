import { inviteMailto } from '../config';

const DEMO_SUBJECT = 'Schedule a 15-Minute Demo';

const PILLARS = [
  {
    number: '01',
    title: 'Communication',
    tagline: 'What You Don’t Know, You Can’t Solve.',
    body: 'Proactively check in with employees and provide secure channels for direct communication and workplace reporting. Gain greater visibility into potential concerns and respond before issues escalate.',
  },
  {
    number: '02',
    title: 'Education (Memos)',
    tagline: 'Make Sure Your Employees Are Informed.',
    body: 'Distribute company policies, workplace notices, and important information directly to employees. Track acknowledgments and requests for clarification to maintain a clear record of communication.',
  },
  {
    number: '03',
    title: 'Documentation',
    tagline: 'Your Best Defense Begins with a Documented History.',
    body: 'Keep a centralized record of employee communications, reported concerns, management actions, and resolutions. Have the information you need if a workplace issue is later questioned or challenged.',
  },
  {
    number: '04',
    title: 'Enforcement',
    tagline: 'Policies Only Work When They’re Put Into Practice.',
    body: 'Review reported concerns, initiate investigations when warranted, document corrective actions, and track resolutions. Management determines the appropriate course of action while Mismo helps maintain accountability and a record of the steps taken.',
  },
] as const;

export function HowItWorksPage() {
  const scrollToComponents = () => {
    document.getElementById('components')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className="hiw-hero">
        <div className="hiw-hero-inner">
          <p className="eyebrow">How Mismo Works</p>
          <h1>Four Essential Components. One Proactive System.</h1>
          <p>
            Mismo brings together four essential components of workplace management to help employers
            identify concerns early, communicate expectations, address issues, and maintain the
            documentation needed to protect their businesses.
          </p>
          <div className="hiw-hero-cta">
            <a className="btn btn-dark" href={inviteMailto(DEMO_SUBJECT)}>
              Schedule a 15-Minute Demo
            </a>
            <button type="button" className="btn btn-outline-teal" onClick={scrollToComponents}>
              Explore the Components
            </button>
          </div>
        </div>
      </section>

      <section className="section hiw-pillars" id="components" aria-label="Four essential components">
        {PILLARS.map((pillar) => (
          <article key={pillar.number} className="hiw-pillar">
            <div className="hiw-pillar-num" aria-hidden="true">
              {pillar.number}
            </div>
            <div className="hiw-pillar-body">
              <h2>{pillar.title}</h2>
              <p className="hiw-pillar-tagline">{pillar.tagline}</p>
              <p>{pillar.body}</p>
            </div>
          </article>
        ))}
        <p className="hiw-note">
          An employee report does not automatically open an investigation. Management or HR makes that
          decision.
        </p>
      </section>

      <section className="cta-band">
        <div className="cta-band-inner">
          <h2>Better Communication. Stronger Documentation. Greater Protection.</h2>
          <p>See how Mismo’s four components work together to help protect your business.</p>
          <a className="btn btn-dark" href={inviteMailto(DEMO_SUBJECT)}>
            Schedule a 15-Minute Demonstration
          </a>
        </div>
      </section>
    </>
  );
}
