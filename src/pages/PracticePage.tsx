import type { ReactNode } from "react";
import { Industries } from "../sections/Industries";
import { Reviews } from "../sections/Reviews";
import { Services } from "../sections/Services";
import { Specialisation } from "../sections/Specialisation";

type NavItem = { label: string; current?: boolean; href?: string };
type Card = { index: string; title: string; text: string };
type LinkItem = { label: string; href: string };
type Step = { index: string; title: string; text: string };

type PracticeProps = {
  crumb: string;
  title: ReactNode;
  lede: string;
  image: string;
  imageAlt: string;
  navLabel: string;
  navHref: string;
  nav: NavItem[];
  overviewTitle: ReactNode;
  overview: string;
  cards: Card[];
  children?: ReactNode;
  related: LinkItem[];
};

function PracticePage({
  crumb,
  title,
  lede,
  image,
  imageAlt,
  navLabel,
  navHref,
  nav,
  overviewTitle,
  overview,
  cards,
  children,
  related,
}: PracticeProps) {
  return (
    <>
      <section className="practice-hero" aria-labelledby="practice-title">
        <div className="hero-bg" aria-hidden="true">
          <img src={image} alt="" />
        </div>
        <div className="wrap">
          <p className="crumb">{crumb}</p>
          <div className="practice-split">
            <div className="reveal">
              <h1 id="practice-title">{title}</h1>
              <p className="lede">{lede}</p>
              <div className="hero-actions">
                <a className="btn btn-blue" href="#/contact">
                  Talk to Our Experts →
                </a>
                <a className="btn btn-line" href="#practice-capabilities">
                  Explore Capabilities →
                </a>
              </div>
            </div>
            <div className="practice-panel reveal">
              <div className="practice-panel-bar">
                <span className="eyebrow light">Ekaggata Expertise</span>
                <span className="hero-matrix-pill">DOMAIN · DELIVERY</span>
              </div>
              <div className="practice-panel-art">
                <img src={image} alt={imageAlt} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav className="practice-nav" aria-label={navLabel}>
        <div className="wrap">
          {nav.map((item) => (
            <a
              key={item.label}
              className={item.current ? "practice-nav-link active" : "practice-nav-link"}
              href={item.href ?? navHref}
              aria-current={item.current ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <section className="section" aria-labelledby="practice-overview">
        <div className="wrap practice-overview">
          <div className="reveal">
            <p className="eyebrow mono">Our Perspective</p>
            <h2 id="practice-overview">{overviewTitle}</h2>
          </div>
          <div className="reveal">
            <p>{overview}</p>
            <p className="practice-note">Specialist domain knowledge. Clear communication. Disciplined delivery.</p>
          </div>
        </div>
      </section>

      <section className="section band" id="practice-capabilities" aria-labelledby="practice-help">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">How We Help</p>
            <h2 id="practice-help">Specialist Capabilities. Connected Delivery.</h2>
            <p className="lede">Practical expertise shaped around your operating model, platforms and delivery constraints.</p>
          </div>
          <div className="practice-cap-grid">
            {cards.map((card) => (
              <article className="practice-cap-card reveal" key={card.title}>
                <p className="eyebrow mono">{card.index} / Expertise</p>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <footer>
                  <a href="#/contact">Discuss Your Requirements →</a>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {children}

      {related.length > 0 ? (
        <section className="section band" aria-labelledby="practice-related">
          <div className="wrap reveal">
            <div className="section-head">
              <p className="eyebrow mono">Working Across Your Value Chain</p>
              <h2 id="practice-related">Complementary Expertise. One Delivery Partner.</h2>
            </div>
            <div className="related-row">
              {related.map((item) => (
                <a className="related-chip" key={item.label} href={item.href}>
                  {item.label} →
                </a>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <Reviews />

      <section className="section cta" aria-labelledby="practice-cta">
        <div className="wrap reveal">
          <p className="eyebrow light">Partner With Ekaggata</p>
          <h2 id="practice-cta">Let&apos;s Build What&apos;s Next.</h2>
          <p>
            Whether you are transforming technology, scaling operations or exploring AI-driven innovation, Ekaggata is
            ready to partner with you.
          </p>
          <div className="cta-actions">
            <a className="btn btn-blue" href="mailto:support@ekaggata.com">
              Talk to Our Experts →
            </a>
            <a className="btn btn-line" href="#/contact">
              Contact Us →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

type FocusItem = { title: string; points: string[] };

type IndustryPage = {
  slug: string;
  label: string;
  crumb: string;
  title: string;
  lede: string;
  image: string;
  imageAlt: string;
  overviewTitle: string;
  overview: string;
  cards: Card[];
  related: LinkItem[];
  extra: "lifecycle" | "operations" | "focus";
  focus?: { eyebrow: string; title: string; lede: string; items: FocusItem[] };
};

const industryPages: IndustryPage[] = [
  {
    slug: "capital-markets",
    label: "Capital Markets",
    crumb: "Home / Industries / Capital Markets",
    title: "Built for the complexity\nof capital markets.",
    lede: "Specialist expertise across trading, platforms and the full trade lifecycle. We connect your business priorities with the technology and operating models that support them.",
    image: "/images/new2/ind-capital-markets.webp",
    imageAlt: "Capital markets growth illustration with city skyline and rising charts",
    overviewTitle: "Domain depth.\nFrom trade to technology.",
    overview:
      "Capital markets demand connected knowledge of products, platforms and processes. Our approach brings business analysis, functional expertise and engineering into one delivery conversation.",
    cards: [
      { index: "01", title: "Trading & asset classes", text: "Derivatives, fixed income, equities, FX and commodities." },
      { index: "02", title: "Trading platforms", text: "Kondor+, Summit, Murex and Calypso platform expertise." },
      { index: "03", title: "Operations & controls", text: "Trade capture, risk, confirmation, settlement and reconciliation." },
    ],
    related: [
      { label: "Investment Banking Operations", href: "#/industries/investment-banking" },
      { label: "Capital Markets Consulting", href: "#/services/capital-markets-consulting" },
      { label: "AI for Financial Services", href: "#/ai" },
    ],
    extra: "lifecycle",
  },
  {
    slug: "investment-banking",
    label: "Investment Banking Operations",
    crumb: "Home / Industries / Investment Banking Operations",
    title: "One connected view\nof investment banking.",
    lede: "Front Office, Middle Office and Back Office expertise for connected operational transformation. We bridge business functions, technology and operations across the investment banking value chain.",
    image: "/images/new2/ind-investment-banking-operations.webp",
    imageAlt: "Investment banking specialists reviewing financial reports",
    overviewTitle: "Front to back.\nOne operating picture.",
    overview:
      "Investment banking operations depend on the handoff between the desk, risk and the books. We bring those functions, and the platforms between them, into one delivery conversation.",
    cards: [
      { index: "01", title: "Trading support", text: "Order management, trade capture and pricing systems for the desk." },
      { index: "02", title: "Risk & control", text: "Trade validation, risk and P&L, collateral, margin and reconciliation." },
      { index: "03", title: "Post-trade operations", text: "Confirmations, clearing and settlement, payments and reporting." },
    ],
    related: [
      { label: "Capital Markets", href: "#/industries/capital-markets" },
      { label: "Capital Markets Consulting", href: "#/services/capital-markets-consulting" },
      { label: "Banking & Financial Services", href: "#/industries/banking" },
    ],
    extra: "operations",
  },
  {
    slug: "banking",
    label: "Banking & Financial Services",
    crumb: "Home / Industries / Banking & Financial Services",
    title: "Banking operations,\nconnected to the core.",
    lede: "Core banking, payments and customer operations, with the controls a regulated institution expects. We work from the customer journey back to platforms such as Temenos T24.",
    image: "/images/new2/ind-banking-financial-services.webp",
    imageAlt: "Banking and financial services professional with city skyline and market chart",
    overviewTitle: "From the customer\nto the core.",
    overview:
      "Banking change fails when the channel, the process and the core are treated as separate projects. We connect servicing, payments and reporting so the operating model stays intact.",
    cards: [
      { index: "01", title: "Core banking", text: "Lending, deposits and customer servicing on the core platform." },
      { index: "02", title: "Payments & channels", text: "Payments, digital channels and the operational processes behind them." },
      { index: "03", title: "Risk & reporting", text: "Controls, regulatory reporting and the data those processes depend on." },
    ],
    related: [
      { label: "Investment Banking Operations", href: "#/industries/investment-banking" },
      { label: "Fintech & Financial Technology", href: "#/industries/fintech" },
      { label: "Enterprise Platforms & Integration", href: "#/services/enterprise-platforms" },
    ],
    extra: "focus",
    focus: {
      eyebrow: "Across the bank",
      title: "Where servicing, payments and control meet.",
      lede: "Retail and commercial banking, payments operations, and the reporting those businesses rely on.",
      items: [
        { title: "Retail & commercial", points: ["Customer servicing", "Deposits", "Lending"] },
        { title: "Payments", points: ["Payment operations", "Exceptions", "Channel activity"] },
        { title: "Risk & regulatory", points: ["Controls", "Regulatory reporting", "Core data"] },
      ],
    },
  },
  {
    slug: "asset-wealth",
    label: "Asset & Wealth Management",
    crumb: "Home / Industries / Asset & Wealth Management",
    title: "From the portfolio decision\nto client reporting.",
    lede: "Investment operations, fund administration and client reporting, connected across the asset and wealth management lifecycle. Platform experience includes Multifonds and SimCorp Dimension.",
    image: "/images/new2/ind-asset-wealth-management.webp",
    imageAlt: "Capital markets growth illustration with city skyline and rising charts",
    overviewTitle: "The investment book,\nend to end.",
    overview:
      "Asset and wealth operations break when portfolio, administration and client reporting drift apart. We keep the investment process, the fund and the client record in one delivery conversation.",
    cards: [
      { index: "01", title: "Portfolio operations", text: "Orders, positions and the processes that keep the investment book current." },
      { index: "02", title: "Fund administration", text: "Fund accounting, transfer agency and administration, including Multifonds." },
      { index: "03", title: "Client reporting", text: "Performance, client reporting and investment platforms such as SimCorp Dimension." },
    ],
    related: [
      { label: "Capital Markets", href: "#/industries/capital-markets" },
      { label: "Banking & Financial Services", href: "#/industries/banking" },
      { label: "Data Engineering & Analytics", href: "#/ai" },
    ],
    extra: "focus",
    focus: {
      eyebrow: "Across the investment book",
      title: "Portfolio, fund and client. Connected.",
      lede: "From the investment decision through administration to the report the client receives.",
      items: [
        { title: "Invest", points: ["Orders", "Positions", "Portfolio processes"] },
        { title: "Administer", points: ["Fund accounting", "Transfer agency", "Multifonds"] },
        { title: "Report", points: ["Performance", "Client reporting", "SimCorp Dimension"] },
      ],
    },
  },
  {
    slug: "fintech",
    label: "Fintech & Financial Technology",
    crumb: "Home / Industries / Fintech & Financial Technology",
    title: "Financial products,\nengineered for the market.",
    lede: "Product engineering for fintech and financial technology firms — platforms, integrations and the operating model around them.",
    image: "/images/new2/ind-fintech.webp",
    imageAlt: "Enterprise operations team reviewing warehouse and production dashboards",
    overviewTitle: "A product the market\ncan actually run.",
    overview:
      "Fintech delivery needs domain context as well as engineering. We connect product design, integration and the controls a financial platform is expected to carry.",
    cards: [
      { index: "01", title: "Product platforms", text: "Custom software, SaaS platforms and application modernisation." },
      { index: "02", title: "Integration", text: "System integration across banking, markets and client channels." },
      { index: "03", title: "Delivery teams", text: "Specialist BFSI talent and dedicated teams around the product." },
    ],
    related: [
      { label: "Banking & Financial Services", href: "#/industries/banking" },
      { label: "Digital Engineering & Product Development", href: "#/services/digital-engineering" },
      { label: "AI Product Engineering", href: "#/ai" },
    ],
    extra: "focus",
    focus: {
      eyebrow: "Product and platform",
      title: "From the first release to the operating platform.",
      lede: "Product thinking and engineering discipline for firms building financial technology.",
      items: [
        { title: "Shape", points: ["Discovery", "Product design", "Domain requirements"] },
        { title: "Build", points: ["Custom software", "SaaS platforms", "Modernisation"] },
        { title: "Connect", points: ["Banking integration", "Market connectivity", "Client channels"] },
      ],
    },
  },
];

function industrySlug() {
  const slug = window.location.hash.split("/")[2] ?? "";
  return industryPages.some((item) => item.slug === slug) ? slug : "capital-markets";
}

function lines(value: string) {
  return value.split("\n").map((line, index) => (
    <span key={line}>
      {index > 0 ? <br /> : null}
      {line}
    </span>
  ));
}

function FocusBand({ focus }: { focus: NonNullable<IndustryPage["focus"]> }) {
  return (
    <section className="section ops" aria-labelledby="industry-focus">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow light">{focus.eyebrow}</p>
          <h2 id="industry-focus">{focus.title}</h2>
          <p className="lede">{focus.lede}</p>
        </div>
        <div className="ops-grid">
          {focus.items.map((item, index) => (
            <article className="ops-card reveal" key={item.title}>
              <div className="index">
                <span className="eyebrow light">0{index + 1}</span>
                <span aria-hidden="true">→</span>
              </div>
              <h3>{item.title}</h3>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustriesPage() {
  const current = industryPages.find((item) => item.slug === industrySlug()) ?? industryPages[0];

  return (
    <PracticePage
      key={current.slug}
      crumb={current.crumb}
      title={lines(current.title)}
      lede={current.lede}
      image={current.image}
      imageAlt={current.imageAlt}
      navLabel="Explore this industry"
      navHref={`#/industries/${current.slug}`}
      nav={industryPages.map((item) => ({
        label: item.label,
        href: `#/industries/${item.slug}`,
        current: item.slug === current.slug,
      }))}
      overviewTitle={lines(current.overviewTitle)}
      overview={current.overview}
      cards={current.cards}
      related={current.related}
    >
      {current.extra === "lifecycle" ? <Services /> : null}
      {current.extra === "operations" ? <Specialisation /> : null}
      {current.extra === "focus" && current.focus ? <FocusBand focus={current.focus} /> : null}
    </PracticePage>
  );
}

type ServicePage = {
  slug: string;
  label: string;
  crumb: string;
  title: string;
  lede: string;
  image: string;
  imageAlt: string;
  overviewTitle: string;
  overview: string;
  cards: Card[];
  pathEyebrow: string;
  pathTitle: string;
  steps: Step[];
  related: LinkItem[];
};

const servicePages: ServicePage[] = [
  {
    slug: "capital-markets-consulting",
    label: "Capital Markets Consulting",
    crumb: "Home / Services / Capital Markets Consulting",
    title: "Domain insight.\nDelivery confidence.",
    lede: "Capital markets consulting that connects business requirements, platform realities and operational change — from discovery through implementation.",
    image: "/images/new2/cap-capital-markets-consulting.webp",
    imageAlt: "Capital markets growth illustration with city skyline and rising charts",
    overviewTitle: "The bridge between\nbusiness and technology.",
    overview:
      "Move from complex requirements to a clear delivery path. We bring functional analysis and technology understanding together, so the intended outcome has an operating model.",
    cards: [
      { index: "01", title: "Business & functional analysis", text: "Requirements discovery, process mapping and functional specifications." },
      { index: "02", title: "Platform implementation", text: "Configuration analysis, integration planning and delivery support." },
      { index: "03", title: "Transformation & change", text: "Operating model alignment, testing and business readiness." },
    ],
    pathEyebrow: "From requirement to reality",
    pathTitle: "A clear path through complexity.",
    steps: [
      { index: "01", title: "Discover", text: "Understand priorities, current platforms and constraints." },
      { index: "02", title: "Define", text: "Align requirements, target processes and architecture." },
      { index: "03", title: "Deliver", text: "Support implementation, integration and testing." },
      { index: "04", title: "Embed", text: "Enable business readiness and sustainable operation." },
    ],
    related: [
      { label: "Investment Banking Operations", href: "#/services/investment-banking" },
      { label: "Enterprise Platforms & Integration", href: "#/services/enterprise-platforms" },
      { label: "Capital Markets", href: "#/industries/capital-markets" },
    ],
  },
  {
    slug: "investment-banking",
    label: "Investment Banking Operations",
    crumb: "Home / Services / Investment Banking Operations",
    title: "Front to back.\nOperational delivery.",
    lede: "Front Office, Middle Office and Back Office expertise for connected operational transformation across the investment banking value chain.",
    image: "/images/new2/cap-investment-banking-operations.webp",
    imageAlt: "Investment banking specialists reviewing financial reports",
    overviewTitle: "The handoff\nfrom desk to books.",
    overview:
      "Investment banking operations fail in the gaps between functions. We connect trading support, risk and post-trade processing so the operating model stays intact.",
    cards: [
      { index: "01", title: "Front office support", text: "Trading support, order management, trade capture and pricing systems." },
      { index: "02", title: "Middle office control", text: "Trade validation, risk and P&L, collateral, margin and reconciliation." },
      { index: "03", title: "Back office processing", text: "Confirmations, clearing and settlement, payments and reporting." },
    ],
    pathEyebrow: "Across the value chain",
    pathTitle: "One delivery path, front to back.",
    steps: [
      { index: "01", title: "Map", text: "Understand the handoffs from the desk to the books." },
      { index: "02", title: "Align", text: "Connect processes, controls and platform responsibilities." },
      { index: "03", title: "Deliver", text: "Support implementation across front, middle and back office." },
      { index: "04", title: "Sustain", text: "Leave operating teams with a connected way of working." },
    ],
    related: [
      { label: "Capital Markets Consulting", href: "#/services/capital-markets-consulting" },
      { label: "Investment Banking Operations", href: "#/industries/investment-banking" },
      { label: "Staff Augmentation", href: "#/services/staff-augmentation" },
    ],
  },
  {
    slug: "digital-engineering",
    label: "Digital Engineering & Product Development",
    crumb: "Home / Services / Digital Engineering & Product Development",
    title: "Turning ideas into\nscalable products.",
    lede: "Product thinking and engineering discipline, from initial discovery to long-term evolution. Custom software, SaaS platforms, application modernisation and system integration.",
    image: "/images/new2/cap-digital-engineering.webp",
    imageAlt: "Enterprise operations team reviewing warehouse and production dashboards",
    overviewTitle: "Engineering with\na product in mind.",
    overview:
      "A financial product has to survive contact with real operations. We bring discovery, design and engineering into one path, from the first release through long-term change.",
    cards: [
      { index: "01", title: "Product engineering", text: "Custom software and SaaS development around the business process." },
      { index: "02", title: "Modernisation", text: "Application modernisation without losing the process the business runs." },
      { index: "03", title: "Quality & cloud", text: "APIs, cloud engineering and QA automation around the product." },
    ],
    pathEyebrow: "From discovery to evolution",
    pathTitle: "A path the product can grow on.",
    steps: [
      { index: "01", title: "Discover", text: "Understand the user, the process and the constraints." },
      { index: "02", title: "Design", text: "Shape the product, the architecture and the integration points." },
      { index: "03", title: "Build", text: "Engineer, test and release software the business can run." },
      { index: "04", title: "Evolve", text: "Scale, maintain and modernise as the product changes." },
    ],
    related: [
      { label: "Enterprise Platforms & Integration", href: "#/services/enterprise-platforms" },
      { label: "Fintech & Financial Technology", href: "#/industries/fintech" },
      { label: "AI Product Engineering", href: "#/ai" },
    ],
  },
  {
    slug: "enterprise-platforms",
    label: "Enterprise Platforms & Integration",
    crumb: "Home / Services / Enterprise Platforms & Integration",
    title: "Platforms that\nwork together.",
    lede: "Integration across capital-markets platforms, core banking and enterprise systems, so data and processes move with the business.",
    image: "/images/new2/cap-enterprise-platforms.webp",
    imageAlt: "Enterprise systems architecture and engineering",
    overviewTitle: "The landscape\nbehind the process.",
    overview:
      "Kondor+, Summit, Murex, Calypso, Temenos T24, Multifonds, SimCorp Dimension and enterprise systems such as SAP, Oracle and Salesforce only help when they share a clear operating picture.",
    cards: [
      { index: "01", title: "Markets platforms", text: "Kondor+, Summit, Murex and Calypso configuration and integration." },
      { index: "02", title: "Banking & investment platforms", text: "Temenos T24, Multifonds and SimCorp Dimension in the operating landscape." },
      { index: "03", title: "Enterprise systems", text: "SAP, Oracle, Salesforce and the integrations between them." },
    ],
    pathEyebrow: "From interfaces to an operating landscape",
    pathTitle: "Connect the systems the business already runs.",
    steps: [
      { index: "01", title: "Assess", text: "Current platforms, interfaces and the constraints around them." },
      { index: "02", title: "Design", text: "Target integration and the data each system owns." },
      { index: "03", title: "Connect", text: "Delivery support for interfaces, configuration and testing." },
      { index: "04", title: "Operate", text: "A platform landscape the business can run day to day." },
    ],
    related: [
      { label: "Capital Markets Consulting", href: "#/services/capital-markets-consulting" },
      { label: "Digital Engineering & Product Development", href: "#/services/digital-engineering" },
      { label: "Capital Markets", href: "#/industries/capital-markets" },
    ],
  },
  {
    slug: "technology-consulting",
    label: "Technology & Business Consulting",
    crumb: "Home / Services / Technology & Business Consulting",
    title: "Business intent.\nTechnology that fits.",
    lede: "Business and functional consulting, technology strategy and transformation, so the intended outcome has an architecture and a delivery path.",
    image: "/images/new2/cap-technology-business-consulting.webp",
    imageAlt: "Technology and business consulting leadership meeting",
    overviewTitle: "Advice that can\nbe delivered.",
    overview:
      "Consulting is useful when it survives implementation. We connect business and functional analysis, solution architecture and programme delivery.",
    cards: [
      { index: "01", title: "Business & functional consulting", text: "Requirements, process design and the outcome the business needs." },
      { index: "02", title: "Solution architecture", text: "Technology and solution architecture that the delivery team can build." },
      { index: "03", title: "Programme delivery", text: "Process transformation and project and programme management." },
    ],
    pathEyebrow: "From intent to operating model",
    pathTitle: "A consulting path with a delivery end.",
    steps: [
      { index: "01", title: "Listen", text: "Priorities, constraints and the outcome the business needs." },
      { index: "02", title: "Frame", text: "Target processes, architecture and the delivery path." },
      { index: "03", title: "Guide", text: "Programme support through implementation." },
      { index: "04", title: "Embed", text: "An operating model the business can sustain." },
    ],
    related: [
      { label: "Capital Markets Consulting", href: "#/services/capital-markets-consulting" },
      { label: "Digital Engineering & Product Development", href: "#/services/digital-engineering" },
      { label: "Staff Augmentation", href: "#/services/staff-augmentation" },
    ],
  },
  {
    slug: "staff-augmentation",
    label: "Staff Augmentation",
    crumb: "Home / Services / Staff Augmentation",
    title: "Specialist people.\nInside your team.",
    lede: "Specialist BFSI talent, enterprise technology professionals and dedicated delivery teams, shaped around the work rather than a generic bench.",
    image: "/images/new2/cap-staff-augmentation.webp",
    imageAlt: "Global capability centre team collaborating in person and on a video wall",
    overviewTitle: "The right expertise,\nin your delivery.",
    overview:
      "Some work needs people inside the existing team. We provide domain specialists and technology professionals through dedicated teams, project delivery, contract staffing and offshore teams.",
    cards: [
      { index: "01", title: "Domain specialists", text: "Capital markets and investment banking practitioners in the team." },
      { index: "02", title: "Technology professionals", text: "Engineering, platform and integration skills beside your own people." },
      { index: "03", title: "Dedicated teams", text: "Teams shaped around your delivery, including offshore development." },
    ],
    pathEyebrow: "How teams join the work",
    pathTitle: "Flexible engagement. Specialist execution.",
    steps: [
      { index: "01", title: "Dedicated teams", text: "A team aligned to your delivery and way of working." },
      { index: "02", title: "Project delivery", text: "Project-based delivery against a defined outcome." },
      { index: "03", title: "Contract staffing", text: "Specialists who join the team for the length of the need." },
      { index: "04", title: "Offshore teams", text: "Offshore development capacity with domain context." },
    ],
    related: [
      { label: "Technology & Business Consulting", href: "#/services/technology-consulting" },
      { label: "Digital Engineering & Product Development", href: "#/services/digital-engineering" },
      { label: "Talk to our team", href: "#/contact" },
    ],
  },
];

function serviceSlug() {
  const slug = window.location.hash.split("/")[2] ?? "";
  return servicePages.some((item) => item.slug === slug) ? slug : "capital-markets-consulting";
}

function PathSteps({ service }: { service: ServicePage }) {
  return (
    <section className="section" aria-labelledby="service-path">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow mono">{service.pathEyebrow}</p>
          <h2 id="service-path">{service.pathTitle}</h2>
        </div>
        <div className="practice-steps">
          {service.steps.map((step) => (
            <article className="practice-step reveal" key={step.title}>
              <p className="eyebrow mono">{step.index}</p>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesPage() {
  const current = servicePages.find((item) => item.slug === serviceSlug()) ?? servicePages[0];

  return (
    <PracticePage
      key={current.slug}
      crumb={current.crumb}
      title={lines(current.title)}
      lede={current.lede}
      image={current.image}
      imageAlt={current.imageAlt}
      navLabel="Explore this service"
      navHref={`#/services/${current.slug}`}
      nav={servicePages.map((item) => ({
        label: item.label,
        href: `#/services/${item.slug}`,
        current: item.slug === current.slug,
      }))}
      overviewTitle={lines(current.overviewTitle)}
      overview={current.overview}
      cards={current.cards}
      related={current.related}
    >
      <PathSteps service={current} />
    </PracticePage>
  );
}

type AiPractice = {
  slug: string;
  label: string;
  crumb: string;
  title: string;
  lede: string;
  image: string;
  imageAlt: string;
};

const aiPractices: AiPractice[] = [
  {
    slug: "financial-services",
    label: "AI for Financial Services",
    crumb: "Home / AI & Automation",
    title: "Intelligence that works\nwithin your business.",
    lede: "Bring AI into real enterprise workflows, with financial services context, trusted data foundations and a practical path from possibility to adoption.",
    image: "/images/new2/ai-financial-services.webp",
    imageAlt: "AI engineering illustration with documents flowing through an intelligent processor",
  },
  {
    slug: "generative",
    label: "Generative AI & Agentic AI",
    crumb: "Home / AI & Automation / Generative AI & Agentic AI",
    title: "Knowledge-led assistants.\nCoordinated workflows.",
    lede: "Generative AI and agentic AI for enterprise work: knowledge-led assistants and coordinated AI workflows, with financial services context and a practical path to adoption.",
    image: "/images/new2/ai-generative-agentic.webp",
    imageAlt: "AI engineering illustration with documents flowing through an intelligent processor",
  },
  {
    slug: "process-automation",
    label: "Intelligent Process Automation",
    crumb: "Home / AI & Automation / Intelligent Process Automation",
    title: "People, rules and\nintelligent execution.",
    lede: "Intelligent process automation that connects people, rules and task execution inside the workflows your operations already run.",
    image: "/images/new2/ai-intelligent-process-automation.webp",
    imageAlt: "AI engineering illustration with documents flowing through an intelligent processor",
  },
  {
    slug: "product-engineering",
    label: "AI Product Engineering",
    crumb: "Home / AI & Automation / AI Product Engineering",
    title: "AI-enabled products\nfor enterprise adoption.",
    lede: "Build AI-enabled products for enterprise adoption, from the workflow and the data through integration, testing and human oversight.",
    image: "/images/new2/ai-product-engineering.webp",
    imageAlt: "AI engineering illustration with documents flowing through an intelligent processor",
  },
  {
    slug: "data",
    label: "Data Engineering & Analytics",
    crumb: "Home / AI & Automation / Data Engineering & Analytics",
    title: "Trusted data.\nActionable insight.",
    lede: "Trusted data foundations and actionable insight, so intelligent automation has something reliable to work from.",
    image: "/images/new2/ai-data-engineering-analytics.webp",
    imageAlt: "AI engineering illustration with documents flowing through an intelligent processor",
  },
];

const aiCards: Card[] = [
  { index: "01", title: "Discover the opportunity", text: "Understand user needs, operational constraints and data readiness." },
  { index: "02", title: "Design responsibly", text: "Define human oversight, security boundaries and evaluation criteria." },
  { index: "03", title: "Engineer for adoption", text: "Build, integrate, test and iterate within enterprise environments." },
];

function aiSlug() {
  const slug = window.location.hash.split("/")[2] ?? "";
  return aiPractices.some((item) => item.slug === slug) ? slug : "financial-services";
}

export function AiPage() {
  const current = aiPractices.find((item) => item.slug === aiSlug()) ?? aiPractices[0];

  return (
    <PracticePage
      key={current.slug}
      crumb={current.crumb}
      title={lines(current.title)}
      lede={current.lede}
      image={current.image}
      imageAlt={current.imageAlt}
      navLabel="Explore AI and automation"
      navHref={`#/ai/${current.slug}`}
      nav={aiPractices.map((item) => ({
        label: item.label,
        href: `#/ai/${item.slug}`,
        current: item.slug === current.slug,
      }))}
      overviewTitle={lines("Enterprise AI.\nGrounded in your reality.")}
      overview="Start with the workflow, not the algorithm. We connect domain experts, data engineers and product teams to identify where intelligent automation can meaningfully support your operations."
      cards={aiCards}
      related={
        current.slug === "financial-services"
          ? []
          : aiPractices
              .filter((item) => item.slug !== current.slug)
              .slice(0, 3)
              .map((item) => ({ label: item.label, href: `#/ai/${item.slug}` }))
      }
    >
      <Industries exploreHref="#/contact" />
      <section className="section trust" aria-labelledby="ai-trust">
        <div className="wrap reveal">
          <p className="eyebrow light">Confidence By Design</p>
          <h2 id="ai-trust">
            Secure Foundations.
            <br />
            Human Accountability.
          </h2>
          <p>
            Data governance, access controls, model evaluation and human-in-the-loop review are design considerations —
            not an afterthought. The right controls depend on your use case and operating environment.
          </p>
        </div>
      </section>
    </PracticePage>
  );
}
