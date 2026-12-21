import type { ReactNode } from "react";

type Preview = {
  name: string;
  title: string;
  modules: { label: string; value: string; progress: number }[];
  rows: string[];
};

type Feature = { index: string; title: string; text: string };
type Stage = { index: string; title: string; text?: string };
type Module = { title: string; text: string };
type Role = { title: string; text: string };
type Question = { question: string; answer: string };

const questions = [
  {
    question: "Can I see the platform in action?",
    answer: "Request a demonstration to discuss the current platform, available capabilities and fit.",
  },
  {
    question: "How does implementation work?",
    answer: "Our team will assess your requirements, integration needs and proposed approach.",
  },
  {
    question: "How is pricing determined?",
    answer: "Contact the product team for scope, commercial options and current availability.",
  },
];

const hourmakerPreview: Preview = {
  name: "HourMaker",
  title: "Workforce overview",
  modules: [
    { label: "Timesheets", value: "To review", progress: 62 },
    { label: "Leave", value: "Pending", progress: 40 },
    { label: "Recruitment", value: "In progress", progress: 78 },
  ],
  rows: ["Weekly timesheet", "Leave requests", "Hiring drives"],
};

function productSlug() {
  const slug = window.location.hash.split("/")[2] ?? "";
  if (slug === "hourmaker") return slug;
  if (slug === "pdf-extractor" || slug === "ekaway") return "pdf-extractor";
  return "";
}

function ExtractorPreview() {
  const files = [
    ["resume_001.pdf", "36 KB"],
    ["resume_002.pdf", "37 KB"],
    ["resume_003.pdf", "37 KB"],
  ];
  const fields = ["Name", "skills", "education", "email", "phone numbers"];

  return (
    <div className="extract" aria-hidden="true">
      <div className="extract-head">
        <strong>Your documents</strong>
        <span>PDF · up to 200 files</span>
      </div>
      <div className="extract-drop">
        <span className="extract-icon">↑</span>
        <p>
          Drop your PDFs here or <span>browse files</span>
        </p>
        <small>Up to 100 MB per file · 2 GB per batch</small>
      </div>
      <p className="extract-meta">29 files selected · 1.1 MB</p>
      <ul className="extract-files">
        {files.map(([name, size]) => (
          <li key={name}>
            <span>{name}</span>
            <span>{size}</span>
          </li>
        ))}
      </ul>
      <p className="extract-more">and 26 more in this batch</p>
      <div className="extract-fields-head">
        <strong>What should we look for?</strong>
        <span>One item per line</span>
      </div>
      <ul className="extract-fields">
        {fields.map((field) => (
          <li key={field}>{field}</li>
        ))}
      </ul>
      <p className="extract-count">5/20 items · max 120 characters each</p>
      <div className="extract-go">Extract data →</div>
      <div className="extract-progress">
        <div className="extract-progress-top">
          <div>
            <small>Extraction progress</small>
            <strong>Processing</strong>
          </div>
          <span>0 of 29 documents</span>
        </div>
        <p>Processing resume_001.pdf</p>
        <i>
          <b style={{ width: "8%" }} />
        </i>
      </div>
    </div>
  );
}

function PreviewCard({ preview, note = "Concept UI · features and data to be validated" }: { preview: Preview; note?: string }) {
  return (
    <div className="preview">
      <div className="preview-bar">
        <strong>{preview.name}</strong>
        <span>Workspace / Overview</span>
      </div>
      <h3>{preview.title}</h3>
      <div className="preview-modules">
        {preview.modules.map((module) => (
          <div className="preview-module" key={module.label}>
            <span>{module.label}</span>
            <strong>{module.value}</strong>
            <i aria-hidden="true">
              <b style={{ width: `${module.progress}%` }} />
            </i>
          </div>
        ))}
      </div>
      <ul className="preview-rows">
        {preview.rows.map((row, index) => (
          <li key={row}>
            <span>0{index + 1}</span>
            <span>{row}</span>
            <span>View →</span>
          </li>
        ))}
      </ul>
      {note ? <p>{note}</p> : null}
    </div>
  );
}

function Catalog() {
  return (
    <>
      <section className="catalog-hero" aria-labelledby="products-title">
        <div className="hero-bg" aria-hidden="true">
          <img
            src="/images/home/enterprise-campus.webp"
            alt=""
          />
        </div>
        <div className="wrap">
          <p className="crumb">Home / Products</p>
          <p className="eyebrow light">Built by Ekaggata</p>
          <h1 id="products-title">
            Platforms for the Way
            <br />
            Your Business Works.
          </h1>
          <p className="lede">
            Explore Ekaggata’s workforce and document platforms — designed, developed and owned for enterprise needs.
          </p>
          <div className="hero-actions">
            <a className="btn btn-blue" href="#/products/hourmaker">
              Explore HourMaker →
            </a>
            <a className="btn btn-line" href="#platforms-title">
              View All Products →
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="platforms-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Products & Platforms</p>
            <h2 id="platforms-title">Technology We Build</h2>
            <p className="lede">Purpose-built platforms that bring people, work and documents together.</p>
          </div>
          <div className="showcase">
            <article className="showcase-card reveal">
              <PreviewCard preview={hourmakerPreview} note="" />
              <h3>HourMaker</h3>
              <p>Workforce and HR operations platform.</p>
              <div className="cap-tags">
                <span className="tag accent">HourMaker</span>
                <span className="tag">Time tracking</span>
                <span className="tag">Leave</span>
                <span className="tag">Recruitment</span>
              </div>
              <a className="btn btn-primary" href="#/products/hourmaker">
                Explore Product →
              </a>
            </article>
            <article className="showcase-card reveal">
              <ExtractorPreview />
              <h3>PDF Extractor</h3>
              <p>Turn a batch of PDFs into a table of the fields you name.</p>
              <div className="cap-tags">
                <span className="tag">Batch upload</span>
                <span className="tag">Plain-language fields</span>
                <span className="tag">CSV & XLSX</span>
              </div>
              <a className="btn btn-primary" href="#/products/pdf-extractor">
                Explore Product →
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="philosophy-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Our Product Philosophy</p>
            <h2 id="philosophy-title">Real Workflows. Thoughtful Engineering.</h2>
          </div>
          <div className="philosophy">
            <article className="approach-card reveal">
              <p className="eyebrow mono">01</p>
              <h3>People First</h3>
              <p>Design around the teams who use the platform every day.</p>
            </article>
            <article className="approach-card reveal">
              <p className="eyebrow mono">02</p>
              <h3>Connected Thinking</h3>
              <p>Consider data, integrations and business workflows together.</p>
            </article>
            <article className="approach-card reveal">
              <p className="eyebrow mono">03</p>
              <h3>Room to Evolve</h3>
              <p>Build an extensible foundation for changing business needs.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section cta" aria-labelledby="products-cta">
        <div className="wrap reveal">
          <p className="eyebrow light">Partner With Ekaggata</p>
          <h2 id="products-cta">Let&apos;s Build What&apos;s Next.</h2>
          <p>
            Whether you are transforming technology, scaling operations or exploring product platforms, Ekaggata is ready
            to partner with you.
          </p>
          <div className="cta-actions">
            <a className="btn btn-blue" href="mailto:support@ekaggata.com">
              Talk to Our Experts →
            </a>
            <a className="btn btn-line" href="#/contact">
              Request a Demo →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function ProductDetail({
  name,
  kicker,
  title,
  lede,
  preview,
  visual,
  features,
  stages,
  previewNote,
  disclaimer = "Illustrative product direction. Screens and feature descriptions require product-owner validation.",
  highlightsTitle = "One platform. A more connected experience.",
  journeyEyebrow = "Designed around your day",
  journeyTitle = "A clear journey from purpose to progress.",
  modules,
  modulesEyebrow = "What the platform covers",
  modulesTitle = "From the timesheet to the hire.",
  roles,
  faqs = questions,
}: {
  name: string;
  kicker: string;
  title: ReactNode;
  lede: string;
  preview: Preview;
  visual?: ReactNode;
  features: Feature[];
  stages: Stage[];
  previewNote?: string;
  disclaimer?: string;
  highlightsTitle?: string;
  journeyEyebrow?: string;
  journeyTitle?: string;
  modules?: Module[];
  modulesEyebrow?: string;
  modulesTitle?: string;
  roles?: Role[];
  faqs?: Question[];
}) {
  return (
    <>
      <section className="product-hero" aria-labelledby="product-title">
        <div className="wrap">
          <p className="crumb">Home / Products / {name}</p>
          <div className="product-split">
            <div>
              <p className="eyebrow mono">{kicker}</p>
              <p className="product-name">{name}</p>
              <h1 id="product-title">{title}</h1>
              <p className="lede">{lede}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#/contact">
                  Request a Demonstration →
                </a>
                <a className="btn btn-ghost" href="#/products">
                  All Products →
                </a>
              </div>
            </div>
            {visual ?? <PreviewCard preview={preview} note={previewNote} />}
          </div>
          {disclaimer ? <p className="product-note">{disclaimer}</p> : null}
        </div>
      </section>

      <section className="section" aria-labelledby="highlights-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Product Highlights</p>
            <h2 id="highlights-title">{highlightsTitle}</h2>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card reveal" key={feature.title}>
                <p className="eyebrow mono">{feature.index}</p>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {modules ? (
        <section className="section band" aria-labelledby="modules-title">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow mono">{modulesEyebrow}</p>
              <h2 id="modules-title">{modulesTitle}</h2>
            </div>
            <div className="module-grid">
              {modules.map((module) => (
                <article className="feature-card reveal" key={module.title}>
                  <h3>{module.title}</h3>
                  <p>{module.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {roles ? (
        <section className="section" aria-labelledby="roles-title">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow mono">Role-Based Access</p>
              <h2 id="roles-title">Each Role Sees the Work That Belongs to It.</h2>
            </div>
            <div className="role-grid">
              {roles.map((role) => (
                <article className="feature-card reveal" key={role.title}>
                  <h3>{role.title}</h3>
                  <p>{role.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className={modules && !roles ? "section" : "section band"} aria-labelledby="journey-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">{journeyEyebrow}</p>
            <h2 id="journey-title">{journeyTitle}</h2>
          </div>
          <div className="practice-steps">
            {stages.map((stage) => (
              <article className="practice-step reveal" key={stage.title}>
                <p className="eyebrow mono">{stage.index}</p>
                <h3>{stage.title}</h3>
                {stage.text ? <p>{stage.text}</p> : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={modules && !roles ? "section band" : "section"} aria-labelledby="questions-title">
        <div className="wrap">
          <div className="section-head reveal">
            <p className="eyebrow mono">Start With a Conversation</p>
            <h2 id="questions-title">Explore the Right Fit for Your Organisation.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <article className="reveal" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta" aria-labelledby="demo-title">
        <div className="wrap reveal">
          <p className="eyebrow light">Request a Demo</p>
          <h2 id="demo-title">See What {name} Could Mean for Your Team.</h2>
          <p>Let’s explore your workflows, priorities and platform requirements.</p>
          <div className="cta-actions">
            <a className="btn btn-blue" href="#/contact">
              Request a Demonstration →
            </a>
            <a className="btn btn-line" href="mailto:support@ekaggata.com">
              Talk to Our Experts →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export function ProductsPage() {
  const slug = productSlug();

  if (slug === "hourmaker") {
    return (
      <ProductDetail
        name="HourMaker"
        kicker="Workforce and HR operations platform"
        title={
          <>
            People, time and hiring
            <br />
            in one place.
          </>
        }
        lede="HourMaker is Ekaggata’s workforce and HR operations platform. It covers time tracking, leave, projects, recruitment, referrals, onboarding, helpdesk, documents and billing — with access shaped by role."
        preview={hourmakerPreview}
        previewNote=""
        disclaimer=""
        highlightsTitle="Time, people and hiring. Connected."
        journeyEyebrow="How a week runs"
        journeyTitle="Record the work. Run the team. Hire the next person."
        features={[
          {
            index: "01",
            title: "Time and leave",
            text: "Weekly timesheets, a time tracker that can feed them, and leave requests approved by a manager, HR or admin.",
          },
          {
            index: "02",
            title: "People and projects",
            text: "Clients, projects, teams, users, shifts and the company holiday calendar, with access set by role.",
          },
          {
            index: "03",
            title: "Hire and onboard",
            text: "A recruitment tracker, employee referrals, and onboarding that moves from HR review to admin approval.",
          },
        ]}
        modules={[
          {
            title: "Timesheets and time tracking",
            text: "Create, submit and resubmit a weekly timesheet. A separate time tracker records entries, breaks and idle time, and can feed the timesheet.",
          },
          {
            title: "Leave",
            text: "Employees request leave. Managers, HR and admins approve it. Balances, earned leave and year-end carry-forward stay with the person.",
          },
          {
            title: "Projects, clients and teams",
            text: "Clients and projects, with contributors and managers. Teams, users, shifts and the holiday calendar sit in the same place.",
          },
          {
            title: "Recruitment tracker",
            text: "Dashboard, requirement tracker, new internal or client-side jobs, hiring drives and Excel or PDF reports. Aging flags jobs that have waited too long.",
          },
          {
            title: "Referrals and job openings",
            text: "People refer candidates against open jobs. A referral moves from assignment through screening, interview and a final decision.",
          },
          {
            title: "Onboarding",
            text: "A new joiner submits a reference form, then an onboarding form. HR reviews first. Admin approval promotes them to an employee.",
          },
          {
            title: "Helpdesk",
            text: "Tickets by category, with a note when a request is opened and when it is resolved.",
          },
          {
            title: "Documents",
            text: "Folders and files that can be shared and searched by a person’s name or email.",
          },
          {
            title: "Meetings, announcements and reports",
            text: "Schedule meetings, send announcements, and read personal, weekly, manager and company reports.",
          },
          {
            title: "Billing and invoices",
            text: "A billing view from projects and hours, with manual and automatic invoices and a PDF of the result.",
          },
          {
            title: "Employment lifecycle",
            text: "Reminders before a contract ends, and deactivation when a contractual or project trainee account expires.",
          },
        ]}
        roles={[
          {
            title: "Employee",
            text: "Dashboard, timesheets and time tracker, meetings, tasks, reports, documents, referrals and helpdesk.",
          },
          {
            title: "Manager",
            text: "Team projects, leave and timesheet approvals, users and teams, documents, referrals, announcements and meetings.",
          },
          {
            title: "HR",
            text: "Recruitment, referrals, the first onboarding review, leave and timesheet approvals, documents and reports.",
          },
          {
            title: "Admin",
            text: "Setup and approvals, recruitment, onboarding, referrals, billing and invoices, documents and helpdesk.",
          },
        ]}
        stages={[
          { index: "01", title: "Record the work", text: "Weekly timesheets and a time tracker for the hours behind them." },
          { index: "02", title: "Run the team", text: "Leave, projects, meetings and the approvals a manager or HR owns." },
          { index: "03", title: "Hire and support", text: "Recruitment, referrals, onboarding and a helpdesk when someone needs it." },
        ]}
        faqs={[
          {
            question: "What does HourMaker cover?",
            answer:
              "Time tracking, leave, projects, recruitment, referrals, onboarding, helpdesk, documents, billing and admin setup.",
          },
          {
            question: "Who can use it?",
            answer:
              "Employees, managers, HR and admins. Each role sees the menus and actions that belong to that work.",
          },
          {
            question: "Can I see the platform in action?",
            answer: "Request a demonstration of timesheets, leave, recruitment and onboarding with the HourMaker team.",
          },
        ]}
      />
    );
  }

  if (slug === "pdf-extractor") {
    return (
      <ProductDetail
        name="PDF Extractor"
        kicker="Document field extraction"
        title={
          <>
            A batch of PDFs.
            <br />
            One table back.
          </>
        }
        lede="PDF Extractor reads a batch of text-based PDFs and pulls out the fields you name — an invoice number, a date, a skill, an email — then returns every document as a row you can export."
        preview={hourmakerPreview}
        visual={<ExtractorPreview />}
        previewNote=""
        disclaimer=""
        highlightsTitle="Name the fields. Read the whole batch."
        journeyEyebrow="How a batch runs"
        journeyTitle="Upload, describe, then take the table."
        modulesEyebrow="What you can do today"
        modulesTitle="From the file drop to the spreadsheet."
        features={[
          {
            index: "01",
            title: "A batch, not one file",
            text: "Drop in up to 200 text-based PDFs. Each file can be 100 MB, and the batch can be 2 GB.",
          },
          {
            index: "02",
            title: "Fields in your own words",
            text: "List up to 20 fields, one per line. Add a format or a condition when the value needs to come back a certain way.",
          },
          {
            index: "03",
            title: "A table you can keep",
            text: "Each document becomes a row, with a status when a file cannot be read. Export the result as CSV or XLSX.",
          },
        ]}
        modules={[
          {
            title: "Batch upload",
            text: "Send the documents together. The batch is checked for size and count, then processing starts without holding the page.",
          },
          {
            title: "A schema from your list",
            text: "The lines you write become the fields for every file in the batch — name, invoice total, vendor, skills, or anything else that document should contain.",
          },
          {
            title: "Live progress",
            text: "Watch the batch move, document by document, instead of waiting on a finished file with no signal in between.",
          },
          {
            title: "Results and errors",
            text: "The table shows a value for each field and a status for each document, including the files that could not be read.",
          },
          {
            title: "CSV and XLSX",
            text: "Download the finished table in either format and use it in the spreadsheet or system you already have.",
          },
          {
            title: "Text taken from the PDF",
            text: "A returned value is text found in that document. When the field is not there, the cell stays empty rather than being filled in.",
          },
        ]}
        stages={[
          {
            index: "01",
            title: "Drop the PDFs",
            text: "Text-based files you can select and copy from. The limits are on the screen before you start.",
          },
          {
            index: "02",
            title: "Say what to look for",
            text: "One field per line, up to 20, with a format or a condition when you need it.",
          },
          {
            index: "03",
            title: "Export the table",
            text: "Follow the batch, then download CSV or XLSX with one row per document.",
          },
        ]}
        faqs={[
          {
            question: "Which PDFs can it read?",
            answer:
              "Text-based PDFs, the kind with a text layer you can select. Scanned pages and image-only files are not supported yet.",
          },
          {
            question: "How large can a batch be?",
            answer: "Up to 200 PDFs, 100 MB per file and 2 GB for the batch. You can name up to 20 fields, 120 characters each.",
          },
          {
            question: "What do I get back?",
            answer:
              "A table with one row per document, a status when a file could not be read, and an export to CSV or XLSX.",
          },
          {
            question: "Can I see it on my own documents?",
            answer: "Request a demonstration and bring a sample of the PDFs and the fields you want pulled out.",
          },
        ]}
      />
    );
  }

  return <Catalog />;
}
