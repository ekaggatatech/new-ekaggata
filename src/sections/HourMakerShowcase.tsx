const features = [
  "Time & Attendance",
  "Employee Management",
  "Task & Productivity",
  "HR Automation",
  "Workforce Analytics",
  "Mobile Accessibility",
];

export function HourMakerShowcase() {
  return (
    <section className="section hourmaker-section" id="hourmaker" aria-labelledby="hourmaker-title">
      <div className="wrap">
        <div className="hm-grid">
          <div className="reveal">
            <p className="eyebrow mono">Built by Ekaggata</p>
            <span className="tag">Designed, Developed &amp; Owned by Ekaggata Technologies</span>
            <h2 id="hourmaker-title">Meet HourMaker.</h2>
            <p className="lede" style={{ marginTop: 12, fontSize: 20, color: "var(--primary-40)", fontWeight: 600 }}>
              Smarter Workforce Management. Simplified.
            </p>
            <p>
              HourMaker is our proprietary workforce management platform designed to help businesses manage employees,
              track time, streamline HR operations and improve workforce visibility.
            </p>
            <ul className="hm-features">
              {features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="hero-actions">
              <a className="btn btn-primary" href="https://hourmaker.com/" target="_blank" rel="noopener noreferrer">
                Explore HourMaker →
              </a>
              <a className="btn btn-ghost" href="#contact">
                Request a Demo →
              </a>
            </div>
            <p className="eyebrow mono" style={{ marginTop: 16 }}>
              hourmaker.com · Representative product preview
            </p>
          </div>
          <div className="hm-mockups reveal" aria-hidden="true">
            <div className="hm-mock">
              <div className="hm-mock-bar">
                <div className="hm-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span>app.hourmaker.com/dashboard</span>
                <span>PREVIEW</span>
              </div>
              <div className="hm-mock-body">
                <div className="hm-kpis">
                  <div>
                    <span>Attendance</span>
                    <strong>96.4%</strong>
                  </div>
                  <div>
                    <span>Logged (Wk)</span>
                    <strong className="accent">4,182h</strong>
                  </div>
                  <div>
                    <span>Approvals</span>
                    <strong>12</strong>
                  </div>
                </div>
                <div className="hm-chart-row">
                  <div className="hm-chart">
                    <strong>Weekly Capacity</strong>
                    <div className="hm-bars">
                      <i style={{ height: "72%" }} />
                      <i style={{ height: "88%" }} />
                      <i style={{ height: "96%" }} />
                      <i style={{ height: "84%" }} />
                      <i style={{ height: "78%" }} />
                    </div>
                  </div>
                  <div className="hm-sheet">
                    <strong>Recent Timesheets</strong>
                    <div className="hm-sheet-row">
                      <span>Ananya Rao · Eng</span>
                      <span>40.0h</span>
                    </div>
                    <div className="hm-sheet-row">
                      <span>Rohan Mehta · Ops</span>
                      <span>42.5h</span>
                    </div>
                    <div className="hm-sheet-row">
                      <span>Priya Nair · QA</span>
                      <span>39.5h</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hm-mobile">
              <strong>HourMaker Mobile</strong>
              <div className="hm-mobile-card">
                <span>TODAY&apos;S SHIFT</span>
                <b>07h 42m</b>
              </div>
              <div className="hm-mobile-card" style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                <span>Leave Balance</span>
                <b>14d</b>
              </div>
              <span className="btn btn-blue" style={{ width: "100%", minHeight: 36, fontSize: 13 }}>
                Clock Out
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}