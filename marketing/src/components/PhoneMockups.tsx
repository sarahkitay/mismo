const INCIDENT_QUESTION =
  "Have you experienced or witnessed an incident or occurrence which you perceive to be a violation of your or your co-worker's employment rights that you have not reported prior to this question.";

export function PhoneMockups() {
  return (
    <div className="phones" aria-hidden="true">
      <div className="phone phone-signin">
        <div className="phone-screen phone-screen-signin">
          <div className="signin-card">
            <p className="signin-brand">Mismo</p>
            <p className="signin-tag">Proactive Risk Infrastructure</p>
            <p className="signin-label">Email</p>
            <div className="signin-field">you@company.com</div>
            <p className="signin-label">Password</p>
            <div className="signin-field signin-field-password">Password</div>
            <div className="signin-submit">Sign in</div>
          </div>
        </div>
      </div>

      <div className="phone phone-checkin">
        <div className="phone-screen phone-screen-checkin">
          <div className="app-topbar">
            <span className="app-menu" />
            <span className="app-brand">Mismo</span>
            <span className="app-avatar">SK</span>
          </div>
          <div className="checkin-body">
            <div className="checkin-card">
              <p className="checkin-step">Question 1 of 2</p>
              <p className="checkin-kicker">Daily check-in</p>
              <p className="checkin-meta">09.24.2026 · Mismo</p>
              <p className="checkin-title">Incident Query</p>
              <p className="checkin-question">{INCIDENT_QUESTION}</p>
              <p className="checkin-note">
                <strong>Note: </strong>
                You will not be retaliated against for sharing a concern in good faith. Retaliation is
                against the law and is not tolerated by this company.
              </p>
              <div className="checkin-actions">
                <span className="checkin-no">NO</span>
                <span className="checkin-yes">YES</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
