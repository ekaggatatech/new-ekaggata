const chips = [
  "Generative AI",
  "Agentic AI Solutions",
  "Intelligent Process Automation",
  "Enterprise AI Integration",
  "Data & AI Engineering",
  "AI-Powered Applications",
];

export function AiEngineering() {
  return (
    <section className="section ai-band" id="ai-engineering" aria-labelledby="ai-engineering-title">
      <div className="wrap">
        <div className="ai-band-grid">
          <div className="reveal">
            <p className="eyebrow light">AI &amp; Intelligent Engineering</p>
            <h2 id="ai-engineering-title">Beyond Automation. Towards Intelligent Enterprises.</h2>
            <p className="lede">
              We help organisations move from AI experimentation to practical business applications through intelligent
              software, enterprise AI integration and workflow automation.
            </p>
            <div className="ai-chip-grid">
              {chips.map((chip) => (
                <div className="ai-chip" key={chip}>
                  {chip}
                </div>
              ))}
            </div>
            <a className="btn btn-blue" href="#contact">
              Discover Our AI Capabilities →
            </a>
          </div>
          <div className="ai-arch reveal" aria-hidden="true">
            <div className="ai-arch-bar">
              <span>Enterprise AI Architecture</span>
              <span>Governed &amp; Auditable</span>
            </div>
            <div className="ai-layer">
              <span className="eyebrow light">01 · Enterprise Data Sources</span>
              <div className="ai-layer-grid">
                <span>Core Banking</span>
                <span>Trade Feeds</span>
                <span>ERP &amp; HRIS</span>
              </div>
            </div>
            <div className="ai-arrow" aria-hidden="true">
              ↓
            </div>
            <div className="ai-layer highlight">
              <span className="eyebrow light">02 · Agentic Orchestration &amp; RAG</span>
              <div className="ai-layer-grid two">
                <div>
                  <strong>Reasoning Agents</strong>
                  <small>Exception triage &amp; routing</small>
                </div>
                <div>
                  <strong>Policy Guardrails</strong>
                  <small>Access control &amp; audit log</small>
                </div>
              </div>
            </div>
            <div className="ai-arrow" aria-hidden="true">
              ↓
            </div>
            <div className="ai-layer">
              <span className="eyebrow light">03 · Decision &amp; Workflow Execution</span>
              <strong style={{ display: "block", marginTop: 8, fontSize: 15 }}>
                Automated Reconciliation · Intelligent Ops · Copilot Apps
              </strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}