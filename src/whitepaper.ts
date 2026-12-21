export const connectedCapitalMarketsWhitepaper = {
  slug: "connected-capital-markets",
  kicker: "Whitepaper / December 2026",
  title: "A Framework for Connected Capital Markets Technology",
  lede: "A reference architecture and transformation roadmap for investment banks and capital markets institutions.",
  author: "Ekaggata Technologies",
  date: "December 2026",
  image: "/images/new2/ins-whitepaper-connected-capital-markets.webp",
  alt: "Capital markets growth illustration with city skyline and rising charts",

  summary: {
    paragraphs: [
      "Capital markets institutions do not need another layer of disconnected applications. They need a technology architecture that connects the full trade lifecycle, enables governed access to reliable data and turns fragmented workflows into coordinated business capabilities.",
      "This whitepaper proposes a vendor-neutral framework for moving from application-centric technology to a connected, front-to-back operating model. It combines domain-owned services, interoperable data contracts, event-driven integration, intelligent automation and a shared control plane. The architecture preserves independent risk oversight and authoritative books and records while enabling faster, more reliable operations.",
    ],
    proposition: "Connect the transaction lifecycle without collapsing the controls that keep it safe.",
    deliversTitle: "What the framework delivers",
    delivers: [
      "A practical reference architecture spanning the front, middle and back office.",
      "A consistent approach to data, events and financial-industry standards.",
      "An integration and resilience model for both legacy and modern platforms.",
      "A controlled path to AI-enabled operations, with measurable transformation gates.",
    ],
    audience:
      "CIOs, CTOs, COOs, heads of capital markets technology, operations leaders, enterprise architects and transformation sponsors.",
    scope:
      "Institutional trading and post-trade technology, with a cash-equities example. Product-specific lifecycles, jurisdictions and control requirements must be assessed separately.",
  },

  context: {
    eyebrow: "Strategic context",
    title: "1. The case for a connected operating model",
    paragraphs: [
      "Capital markets depend on the continuous movement of information between execution, risk, operations, finance and external market infrastructures. A fragmented operating model can leave each platform optimised for its own task while the institution remains dependent on overnight feeds, manual reconciliations and duplicate investigations.",
      "The US transition to T+1 settlement in May 2024 is a practical illustration of this dependency. DTCC reported that trade-date affirmation by its cutoff rose from 73% in January 2024 to 94% after implementation. Shorter settlement windows reward earlier matching, reliable information exchange and coordinated exception management.",
    ],
    subtitle: "The transformation is about connectivity, not consolidation",
    subtext:
      "Replacing every platform with one system is rarely a necessary first step. The architectural objective is to create consistent interfaces and shared lifecycle visibility while retaining specialised systems where they deliver required performance, product coverage or regulatory controls.",
    comparison: [
      ["Point-to-point interfaces with bespoke mappings", "Reusable APIs and versioned event contracts"],
      ["Multiple inconsistent views of the same trade", "Authoritative ownership by data domain; reconciled views"],
      ["Batch handovers and late exception discovery", "Time-sensitive events, workflow states and early alerts"],
      ["Separate technology and operations improvement plans", "Joint product, technology and operations ownership"],
      ["Manual evidence assembly for controls", "Traceable decisions, data lineage and audit-ready evidence"],
    ],
    principlesTitle: "Four design principles",
    principles: [
      { title: "Domain ownership", text: "Identify the authoritative source for every critical data element." },
      { title: "Contract-first interoperability", text: "Define the semantics and failure behaviour before connecting systems." },
      { title: "Controls by design", text: "Enforce entitlements, approvals and segregation of duties at the service boundary." },
      { title: "Incremental delivery", text: "Modernise a bounded value stream, demonstrate evidence of improvement, then extend." },
    ],
  },

  architecture: {
    eyebrow: "Target architecture",
    title: "2. Reference architecture: five connected layers",
    lede: "The architecture is organised by business capability, not vendor. The layers define reusable responsibilities; deployment choices depend on latency requirements, product complexity and the bank’s approved architecture.",
    layers: [
      {
        index: "01",
        title: "Business experience",
        text: "Trading and client workspaces, risk dashboards, exception workbench, operations and finance portals.",
      },
      {
        index: "02",
        title: "Domain services",
        text: "Orders, trades, product and reference data, risk, lifecycle events, collateral, clearing and settlement, accounting interfaces.",
      },
      {
        index: "03",
        title: "Integration and orchestration",
        text: "API gateway, event backbone, workflow engine, adapters, contract registry, validation and delivery controls.",
      },
      {
        index: "04",
        title: "Trusted data and intelligence",
        text: "Domain data products, authoritative records, lineage, quality rules, analytics, observability and governed AI retrieval.",
      },
    ],
    controlPlane: {
      index: "05",
      title: "Shared control plane",
      items: [
        "Identity and entitlements",
        "Policy and security",
        "Audit and governance",
        "Resilience and telemetry",
        "Configuration management",
      ],
    },
    figure:
      "Figure 1. Logical architecture. Business and domain services interact through integration contracts; trusted data supports operational and analytical use. The control plane applies across all four functional layers.",
    ecosystemTitle: "External ecosystem",
    ecosystem:
      "Exchanges, execution venues, clearing houses, custodians, settlement networks, pricing vendors and reporting utilities connect through managed gateways and adapters. The internal model should not assume all counterparties use the same protocol or event granularity.",
    boundariesTitle: "Design boundaries",
    boundaries: [
      "The execution path remains latency-optimised; avoid placing general-purpose orchestration or generative AI on critical order routing paths.",
      "The authoritative trade, position and accounting records remain controlled by their designated systems. Analytical copies and read models cannot silently alter official records.",
      "Every critical interface has an owner, a service-level objective, a reconciliation strategy and an independently testable recovery procedure.",
    ],
  },

  integration: {
    eyebrow: "Data and integration",
    title: "3. Interoperability through data and events",
    lede: "Connected platforms need shared meaning as much as shared infrastructure. BCBS 239 emphasises risk-data quality, aggregation and reporting; its architecture principles do not require one data model for all systems where appropriate reconciliation is maintained.",
    contractsTitle: "Define contracts at the appropriate boundary",
    contractsText:
      "Use an enterprise vocabulary for key entities such as trade, instrument, counterparty, account, position and settlement instruction. Domain teams own source semantics, validation and lifecycle state. Integration teams translate external and legacy formats at explicit boundaries; avoid an all-encompassing canonical schema that becomes a bottleneck.",
    standardsHead: ["Standard", "Use in a connected architecture"],
    standards: [
      ["FIX", "Trading and order/execution information where supported by participants."],
      ["FINOS Common Domain Model", "Product, transaction and lifecycle-event representation for applicable products and use cases."],
      ["ISO 20022", "Structured financial messages in compatible payment, securities and other industry processes."],
      ["LEI", "Unique legal-entity identity for applicable counterparties and reporting workflows."],
    ],
    patternsTitle: "Choose the integration pattern by need",
    patterns: [
      {
        title: "Synchronous API",
        text: "Validated queries or commands requiring an immediate result. Apply timeouts, idempotency keys and explicit error contracts.",
      },
      {
        title: "Asynchronous event",
        text: "Publish material state transitions and let authorised consumers process independently. Use durable retention, ordering by aggregate, deduplication and replay.",
      },
      {
        title: "Managed batch",
        text: "Retain for legacy feeds and close-of-business or external requirements. Validate counts, control totals, freshness and replayability.",
      },
    ],
    eventContract:
      "A minimal trade event contract includes event ID, source and version, trade identifier, event time, lifecycle state, economic terms or references, causation/correlation IDs and quality status. Sensitive fields are scoped by consumer entitlement.",
  },

  lifecycle: {
    eyebrow: "Front-to-back lifecycle",
    title: "4. Worked example: a cash-equities trade",
    lede: "A connected flow does not mean every activity is performed in one system. It means transitions are visible, data is attributable and issues can be resolved without losing the link to the underlying transaction.",
    head: ["Lifecycle stage", "Connected flow and control outcome"],
    stages: [
      ["Order and execution", "Approved pre-trade controls apply. The trading platform captures order and execution records; correlation IDs link fills and orders."],
      ["Capture and enrichment", "Trade service assigns the trade ID, validates economics and enriches instrument, account and counterparty references. Invalid data is quarantined."],
      ["Risk and controls", "Authorised risk services consume validated trade events and update exposures. Control failures create owned exceptions; approvals remain independent."],
      ["Allocation and matching", "Post-trade workflow records allocation, matching and affirmation status. Mismatches link to authoritative records and responsible teams."],
      ["Clearing and netting", "Where applicable, the clearing workflow tracks acceptance, net obligations and relevant margin or collateral status."],
      ["Settlement", "Settlement service tracks instruction and status from the relevant custodian or infrastructure; eligibility, cutoffs and approvals are enforced."],
      ["Books and records", "Authoritative ledger and position systems record approved activity; controlled reconciliations compare trade, settlement and accounting records."],
      ["Client and management views", "Entitled read models provide progress and exceptions; data freshness and unresolved differences are visible."],
    ],
    exceptionTitle: "Illustrative exception path",
    exception:
      "An allocation mismatch arrives from the matching service. The event opens a case against the trade ID and displays the client allocation, confirmed execution and reference-data version. The owner corrects the source data through an approved command. A new event updates affected consumers; the workflow closes only after the required reconciliation succeeds.",
    controlOutcome:
      "Do not treat an event as proof that the underlying business obligation is settled. Confirm final status with the designated authoritative source.",
  },

  resilience: {
    eyebrow: "Resilience and governance",
    title: "5. A shared control plane that preserves accountability",
    paragraphs: [
      "Connectivity increases the importance of understanding service dependencies. The Basel Committee’s operational resilience principles emphasise critical operations, disruption tolerance, business continuity, third-party dependencies and resilient information technology.",
      "Control design must span the full lifecycle, including degraded operation. Shared policy services provide common enforcement and evidence collection, while individual domain owners remain accountable for their processes and controls.",
    ],
    head: ["Control domain", "Minimum design approach"],
    controls: [
      ["Access and separation of duties", "Role- and attribute-based access; least privilege; maker-checker controls for sensitive changes; information barriers and scoped data access."],
      ["Data integrity and lineage", "Validation at ingestion; reference-data effective dates; schema compatibility tests; source-to-report traceability; reconciliations and exceptions."],
      ["Resilience and recovery", "Map critical services, dependencies and failure modes; establish recovery time and recovery point objectives; test failover, replay and degraded modes."],
      ["Cybersecurity and third parties", "Authentication, encryption, secrets, vulnerability management, vendor exit planning and incident escalation."],
      ["Audit and evidence", "Immutable or tamper-evident records as appropriate; who/what/when for approved changes; correlation identifiers; retention under applicable policies."],
      ["Change and release assurance", "Versioned contracts, automated regression tests, release approvals, staged rollout, rollback and controlled decommissioning."],
    ],
    failuresTitle: "Operate failures explicitly",
    failures:
      "Event delivery may be duplicated, delayed or out of order. Design for at-least-once delivery with idempotent consumers where appropriate, reconciliation against source records, dead-letter or quarantine handling and authorised replay. A healthy technical metric must not override a failed business control.",
    note: "Map jurisdiction-specific obligations and relevant regulatory reporting requirements to the legal entities, markets and products in scope. This framework is not a substitute for regulatory interpretation or institution-specific control approval.",
  },

  ai: {
    eyebrow: "Intelligent operations",
    title: "6. Enterprise AI as an intelligence layer",
    lede: "AI generates the most value when it is embedded into a governed workflow and grounded in approved, current information. Large language models can assist with synthesis and explanation; deterministic services and established controls remain responsible for financial calculations, record changes and execution decisions.",
    head: ["Use case", "Controlled operating pattern"],
    useCases: [
      ["Trade and settlement exceptions", "Retrieve authorised records, suggest likely root causes, cite supporting evidence and route recommendations to an analyst."],
      ["Document intelligence", "Extract contractual, instruction or corporate-action fields, validate against rules and route low-confidence fields for review."],
      ["Technology delivery", "Assist with code understanding, testing and documentation within approved repositories and development pipelines."],
      ["Research and communication", "Summarise licensed or internal material with provenance and access controls; review externally distributed outputs."],
      ["Operational intelligence", "Cluster recurring exceptions, propose process improvements and monitor outcomes against historic baselines."],
    ],
    gatesTitle: "AI deployment gates",
    gatesText:
      "Apply a risk-based governance lifecycle. NIST AI RMF organises risk management around governance, mapping, measurement and management; its framework is a useful non-regulatory reference for designing controls.",
    gates: [
      "Define approved use, data permissions, model provider, retention treatment, expected output quality and human accountability.",
      "Evaluate false positives and false negatives on representative cases; check for hallucinations, prompt injection, sensitive-data leakage and unsupported claims.",
      "Constrain tools and actions to permitted APIs; require approvals for state-changing or material actions; log evidence and allow a safe manual fallback.",
    ],
    callout: "AI may recommend the next step. The authorised business workflow determines whether that step is permitted.",
  },

  roadmap: {
    eyebrow: "Delivery strategy",
    title: "7. Transformation roadmap: establish, connect, scale",
    lede: "The following roadmap is illustrative, not a fixed calendar. Sequence the work by business criticality, dependencies, regulatory deadlines and readiness. Begin with a bounded value stream and expand only when its controls and outcomes are proven.",
    phases: [
      {
        index: "0",
        title: "Discover and baseline",
        text: "Map one trade lifecycle from execution to accounting, interfaces and critical dependencies. Confirm process owners, baseline metrics, constraints and business case.",
        gate: "Sponsor approves a scoped target and control requirements.",
      },
      {
        index: "1",
        title: "Establish foundations",
        text: "Define authoritative identifiers, core event contracts, access policies, observability, reconciliation and architecture patterns. Build the integration foundation and test harness.",
        gate: "Control and recovery tests pass in non-production.",
      },
      {
        index: "2",
        title: "Connect one value stream",
        text: "Integrate a bounded workflow such as cash-equities exception management. Run in shadow or parallel mode, compare outputs and exercise failure and rollback scenarios.",
        gate: "Owners accept data quality and risk results.",
      },
      {
        index: "3",
        title: "Expand capability",
        text: "Add products, teams or counterparties through reusable contracts; introduce governed AI assistance where evidence supports it. Retire duplicate interfaces only after reconciliation and transition approval.",
        gate: "Operational ownership and support are proven.",
      },
      {
        index: "4",
        title: "Optimise continuously",
        text: "Use service and business metrics to prioritise improvements. Review controls, provider risk, data quality and decommissioning plans.",
        gate: "Benefits and residual risk reviewed by accountable governance.",
      },
    ],
    operatingModelTitle: "The operating model behind the roadmap",
    operatingModel:
      "A joint business, operations and technology steering group owns value-stream priorities. Domain product owners own semantics and outcomes; engineering owns service reliability and delivery; risk and compliance provide independent challenge. A design authority governs shared standards without taking ownership away from domains.",
    maturityTitle: "Maturity assessment",
    maturity:
      "Baseline each value stream as fragmented (manual handoffs), connected (reusable contracts and shared visibility), controlled (tested end-to-end controls and recovery), or optimised (measured continuous improvement). Use the lowest material capability as the next investment priority.",
  },

  value: {
    eyebrow: "Value realisation",
    title: "8. Measure the value of connectivity",
    lede: "Define baselines before implementation. Compare like-for-like volumes, product mixes and periods; agree targets with accountable business and control owners. The table provides example definitions, not promised performance improvements.",
    head: ["Measure", "Example definition"],
    measures: [
      ["Straight-through processing rate", "Eligible transactions completed without manual intervention / eligible transactions."],
      ["Trade-date affirmation", "In-scope transactions affirmed by the applicable cutoff / transactions requiring affirmation."],
      ["Settlement fail rate", "Transactions failing to settle by contractual date / transactions due to settle, under an agreed definition."],
      ["Exception ageing", "Median and 95th-percentile time from exception creation to verified resolution."],
      ["Data quality and timeliness", "Records passing mandatory checks / records checked; percentage meeting freshness target."],
      ["Delivery and reliability", "Contract test pass rate; availability against service objective; recovery-test outcomes and business reconciliation."],
      ["Cost to serve", "Attributable operating cost / in-scope transactions, with volume and complexity controlled."],
    ],
    checklistTitle: "Decision checklist",
    checklist: [
      "Does the proposed change reduce a known business bottleneck, not merely replace a technology?",
      "Are authoritative data ownership and lifecycle semantics explicit?",
      "Can the institution demonstrate end-to-end control effectiveness, recovery and measurable value?",
    ],
  },

  conclusion: {
    title: "Conclusion",
    paragraphs: [
      "Connected capital markets technology is an operating capability, not a single platform. Banks that align financial domain expertise, software engineering, data governance and operational resilience can modernise selectively without sacrificing transaction integrity.",
      "The recommended starting point is a bounded front-to-back value stream, supported by a clear baseline and a demonstrable control model. From that foundation, shared contracts, reusable services and governed intelligence can scale across the institution.",
    ],
    tagline: "Think beyond applications. Design for connected outcomes.",
  },
};
