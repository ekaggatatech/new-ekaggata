export const servicesMenu = [
  "Capital Markets Consulting",
  "Investment Banking Operations",
  "Digital Engineering & Product Development",
  "Enterprise Platforms & Integration",
  "Technology & Business Consulting",
  "Staff Augmentation",
];

export const aiMenu = [
  "AI for Financial Services",
  "Generative AI & Agentic AI",
  "Intelligent Process Automation",
  "AI Product Engineering",
  "Data Engineering & Analytics",
];

const explore = "Explore our expertise";

export const megaMenus = [
  {
    id: "industries-menu",
    label: "Industries",
    eyebrow: "Explore Industries",
    title: "Financial services. In depth.",
    text: "Domain understanding across the financial services value chain.",
    cta: "Explore Industries →",
    href: "#/industries",
    items: [
      { title: "Capital Markets", text: explore, href: "#/industries/capital-markets" },
      { title: "Investment Banking Operations", text: explore, href: "#/industries/investment-banking" },
      { title: "Banking & Financial Services", text: explore, href: "#/industries/banking" },
      { title: "Asset & Wealth Management", text: explore, href: "#/industries/asset-wealth" },
      { title: "Fintech & Financial Technology", text: explore, href: "#/industries/fintech" },
    ],
  },
  {
    id: "services-menu",
    label: "Services",
    eyebrow: "Explore Services",
    title: "Specialist expertise. End-to-end.",
    text: "Connect business priorities with technology and delivery capabilities.",
    cta: "Explore Services →",
    href: "#/services",
    items: [
      { title: "Capital Markets Consulting", text: explore, href: "#/services/capital-markets-consulting" },
      { title: "Investment Banking Operations", text: explore, href: "#/services/investment-banking" },
      { title: "Digital Engineering & Product Development", text: explore, href: "#/services/digital-engineering" },
      { title: "Enterprise Platforms & Integration", text: explore, href: "#/services/enterprise-platforms" },
      { title: "Technology & Business Consulting", text: explore, href: "#/services/technology-consulting" },
      { title: "Staff Augmentation", text: explore, href: "#/services/staff-augmentation" },
    ],
  },
  {
    id: "ai-menu",
    label: "AI & Automation",
    eyebrow: "Explore AI & Automation",
    title: "Intelligence with purpose.",
    text: "Enterprise AI, intelligent operations and trusted data foundations.",
    cta: "Explore AI & Automation →",
    href: "#/ai",
    items: [
      { title: "AI for Financial Services", text: explore, href: "#/ai/financial-services" },
      { title: "Generative AI & Agentic AI", text: explore, href: "#/ai/generative" },
      { title: "Intelligent Process Automation", text: explore, href: "#/ai/process-automation" },
      { title: "AI Product Engineering", text: explore, href: "#/ai/product-engineering" },
      { title: "Data Engineering & Analytics", text: explore, href: "#/ai/data" },
    ],
  },
];

export const pillars = [
  {
    index: "01",
    title: "Capital Markets",
    text: "Trading systems, derivatives, fixed income, equities, FX, commodities and the complete trade lifecycle.",
    href: "#markets",
  },
  {
    index: "02",
    title: "Investment Banking Operations",
    text: "Front Office, Middle Office and Back Office expertise for connected operational transformation.",
    href: "#operations",
  },
  {
    index: "03",
    title: "AI Solutions",
    text: "Generative AI, Agentic AI, intelligent automation and data engineering for enterprise needs.",
    href: "#ai",
  },
  {
    index: "04",
    title: "Product Engineering",
    text: "Custom software, SaaS platforms, application modernisation and system integration.",
    href: "#engineering",
  },
  {
    index: "05",
    title: "Consulting",
    text: "Business and functional consulting, technology strategy and transformation.",
    href: "#consulting",
  },
  {
    index: "06",
    title: "Staff Augmentation",
    text: "Specialist BFSI talent, enterprise technology professionals and dedicated delivery teams.",
    href: "#consulting",
  },
];

export const lifecycle = [
  {
    id: "pre-trade",
    index: "01",
    title: "Pre-Trade",
    summary: "Market data & pricing",
    heading: "A strong foundation for every trade.",
    text: "Pricing, market data, instrument setup and pre-trade controls — supported by domain-led analysis and platform expertise.",
    platforms: ["Kondor+ / Summit", "Murex / Calypso"],
  },
  {
    id: "execution",
    index: "02",
    title: "Trade Execution",
    summary: "Order & execution flows",
    heading: "Orders that reach the market cleanly.",
    text: "Order and execution flows, from the desk’s instruction through to the venue, with the controls the desk expects.",
    platforms: [],
  },
  {
    id: "capture",
    index: "03",
    title: "Trade Capture",
    summary: "Enrichment & validation",
    heading: "A trade the downstream systems can trust.",
    text: "Enrichment and validation so the booked trade carries the economics, the parties, and the references operations need.",
    platforms: [],
  },
  {
    id: "confirmation",
    index: "04",
    title: "Confirmation",
    summary: "Matching & affirmation",
    heading: "Matching before the break becomes a fail.",
    text: "Matching and affirmation across counterparties, so exceptions surface while they can still be fixed.",
    platforms: [],
  },
  {
    id: "settlement",
    index: "05",
    title: "Clearing & Settlement",
    summary: "Post-trade processing",
    heading: "Post-trade that closes the day.",
    text: "Clearing, settlement, and the post-trade processing that turns a matched trade into a completed one.",
    platforms: [],
  },
  {
    id: "reconciliation",
    index: "06",
    title: "Reconciliation",
    summary: "Controls & exception handling",
    heading: "Controls that explain the difference.",
    text: "Reconciliation and exception handling, so breaks have an owner and a path back to the trade.",
    platforms: [],
  },
];

export const offices = [
  {
    title: "Front Office",
    points: ["Trading Support", "Order Management", "Trade Capture", "Pricing Systems"],
  },
  {
    title: "Middle Office",
    points: ["Trade Validation", "Risk & P&L", "Collateral & Margin", "Reconciliation"],
  },
  {
    title: "Back Office",
    points: ["Confirmations", "Clearing & Settlement", "Payments", "Reporting"],
  },
];

export const aiCapabilities = [
  {
    title: "AI for Financial Services",
    text: "Domain-aware intelligence for complex financial workflows.",
  },
  {
    title: "Generative AI & Agentic AI",
    text: "Knowledge-led assistants and coordinated AI workflows.",
  },
  {
    title: "Intelligent Process Automation",
    text: "Connect people, rules and intelligent task execution.",
  },
  {
    title: "AI Product Engineering",
    text: "Build AI-enabled products for enterprise adoption.",
  },
  {
    title: "Data Engineering & Analytics",
    text: "Trusted data foundations and actionable insight.",
  },
];

export const engineeringSteps = ["Discover", "Design", "Build", "Test", "Deploy", "Scale", "Maintain"];

export const engineeringTags = [
  "Custom software",
  "SaaS development",
  "Application modernisation",
  "APIs & integration",
  "Cloud engineering",
  "QA automation",
];

export const consultingPoints = [
  "Business & Functional Consulting",
  "Technology & Solution Architecture",
  "Business Process Transformation",
  "Project & Programme Management",
];

export const engagementModels = [
  "Dedicated Teams",
  "Project-Based Delivery",
  "Contract Staffing",
  "Offshore Development Teams",
];

export const clients = [
  { name: "Société Générale", logo: "/clients/societe-generale.png" },
  { name: "Dassault Aviation", logo: "/clients/dassault.png" },
  { name: "Mate4Tech", logo: "/clients/mate4tech.png" },
  { name: "Coforge", logo: "/clients/coforge.png" },
  { name: "Precision Electronics", logo: "/clients/precision-electronics.png" },
  { name: "Westbrook Dental", logo: "/clients/westbrook-family-dental.png" },
  { name: "My Gentle Dentist", logo: "/clients/my-gentle-dentist.png" },
  { name: "Pavilion Jeans", logo: "/clients/pavilion-jeans.png" },
  { name: "Joolkart", logo: "/clients/joolkart.png" },
];

/** Sourced from the OUR CERTIFICATIONS block on ekaggata.com */
export const certifications = [
  {
    name: "CMMI Level 3",
    logo: "/certifications/cmmi-level-3.jpg",
    source: "https://ekaggata.com/wp-content/uploads/2023/04/download-e1681129155625.jpg",
  },
  {
    name: "ISO 26000:2010",
    logo: "/certifications/iso-26000.png",
    source: "https://ekaggata.com/wp-content/uploads/2023/04/download-1-1.png",
  },
  {
    name: "ISO 27001:2013",
    logo: "/certifications/iso-27001.png",
    source: "https://ekaggata.com/wp-content/uploads/2023/04/ISO-27001.png",
  },
];

export const platformGroups = [
  {
    title: "Capital market tools",
    items: ["Kondor+", "Summit", "Murex", "Calypso", "Temenos T24", "Multifonds", "SimCorp Dimension", "Gloss"],
  },
  {
    title: "Open source",
    items: ["Java", ".NET", "React", "Python", "Cloud & DevOps", "PostgreSQL", "MySQL", "MongoDB", "Mainframe", "SharePoint", "Teradata", "Big Data"],
  },
  {
    title: "Infrastructure expertise",
    items: ["Cybersecurity", "VMware", "Cisco", "CyberArk", "DB2", "Oracle"],
  },
  {
    title: "ERP",
    items: ["Odoo", "SAP", "Oracle", "Microsoft Dynamics", "Salesforce", "Workday"],
  },
];

export const caseStudies = [
  {
    index: "01",
    title: "Investment Banking Platform Implementation",
    text: "Platform integration and front-to-back operational alignment.",
  },
  {
    index: "02",
    title: "Capital Markets Consulting",
    text: "Domain-led analysis across trading workflows and controls.",
  },
  {
    index: "03",
    title: "Enterprise Application Development",
    text: "Engineering enterprise software around complex business needs.",
  },
];

export const insights = [
  {
    kicker: "Capital markets / Date TBC",
    title: "The connected trade lifecycle: a front-to-back perspective",
    variant: "city" as const,
  },
  {
    kicker: "AI & automation / Date TBC",
    title: "Where enterprise AI meets financial operations",
    variant: "lattice" as const,
  },
  {
    kicker: "Digital engineering / Date TBC",
    title: "Engineering for the next chapter of financial services",
    variant: "burst" as const,
  },
];

export const featuredInsight = {
  kicker: "Featured / Capital markets / Date TBC",
  title: "The connected trade lifecycle: a front-to-back perspective",
  text: "An editorial concept exploring the relationship between trading platforms, operational processes and enterprise technology.",
  note: "Concept only · full article pending approval",
  variant: "city" as const,
};

export const insightFilters = ["All insights", "Articles", "Case Studies", "Industry Perspectives", "Whitepapers"] as const;

export const insightLibrary = [
  {
    filter: "Articles",
    kicker: "Article / Date TBC",
    title: "Where enterprise AI meets financial operations",
    variant: "lattice" as const,
  },
  {
    filter: "Industry Perspectives",
    kicker: "Industry perspective / Date TBC",
    title: "The changing role of front-to-back operations",
    variant: "city" as const,
  },
  {
    filter: "Case Studies",
    kicker: "Case study / Date TBC",
    title: "Investment Banking Platform Implementation",
    variant: "burst" as const,
  },
  {
    filter: "Whitepapers",
    kicker: "Whitepaper / Date TBC",
    title: "A framework for connected capital markets technology",
    variant: "lattice" as const,
  },
  {
    filter: "Articles",
    kicker: "Article / Date TBC",
    title: "Engineering for the next chapter of financial services",
    variant: "burst" as const,
  },
  {
    filter: "Case Studies",
    kicker: "Case study / Date TBC",
    title: "Enterprise Application Development",
    variant: "city" as const,
  },
];

export const enquiryTypes = [
  {
    title: "General Enquiries",
    text: "Company information and other questions.",
  },
  {
    title: "Consulting Enquiries",
    text: "Discuss domain, technology and transformation needs.",
  },
  {
    title: "Product Demonstrations",
    text: "Explore HourMaker or PDF Extractor.",
  },
];

export const aboutIndustries = [
  "Capital Markets",
  "Investment Banking Operations",
  "Banking & Financial Services",
  "Asset & Wealth Management",
  "Fintech & Financial Technology",
];

export const reviews = [
  {
    source: "Google",
    href: "https://www.google.com/maps/place/Ekaggata+Technologies+%26+Consultancy+Services+Private+Limited/@12.9936445,77.6993401,17z/data=!4m6!3m5!1s0x3bae11a10cfb1dd3:0x21bc19e6e65a0faf!8m2!3d12.9936445!4d77.6993401",
    rating: 4,
    count: 10,
    basis: "Google reviews",
    quotes: [
      {
        rating: 5,
        quote: "Highly recommended for any company looking to grow its online presence rapidly.",
        author: "Vinnova Dental",
        meta: "Edited 6 days ago",
      },
      {
        rating: 5,
        quote: "Very good company",
        author: "Harshvardhan Patil",
        meta: "A year ago",
      },
      {
        rating: 3,
        quote: "Good",
        author: "vikash tiwari",
        meta: "4 years ago",
      },
    ],
  },
  {
    source: "AmbitionBox",
    href: "https://www.ambitionbox.com/reviews/ekaggata-technologies-and-consultancy-services-reviews",
    rating: 4.6,
    count: 36,
    basis: "employee ratings",
    quotes: [
      {
        rating: 5,
        quote:
          "The positive work environment, supportive colleagues and opportunities to learn and grow have made my experience really good. The company provides a good platform to improve skills, gain practical experience and develop professionally. I appreciate the teamwork and the overall working culture.",
        author: "Software Developer",
        meta: "New Delhi · 2 Nov 2026",
      },
      {
        rating: 5,
        quote: "Work life balance is very good. Team is very supportive.",
        author: "VMware Specialist",
        meta: "Bengaluru · 26 Oct 2026",
      },
      {
        rating: 5,
        quote:
          "Yes, the work culture here is very good and everyone is very helpful, and salary always comes on time.",
        author: "Senior Laravel Developer",
        meta: "Working remotely · 26 Oct 2026",
      },
      {
        rating: 5,
        quote: "Good work life balance. Good company culture. Lots of projects and good clients.",
        author: "Operations Manager",
        meta: "Bengaluru · 22 Jul 2025",
      },
    ],
  },
  {
    source: "Glassdoor",
    href: "https://www.glassdoor.co.in/Reviews/Ekaggata-Consultant-Reviews-EI_IE4271516.0,8_KO9,19.htm",
    rating: 4.8,
    count: 33,
    basis: "employee ratings",
    quotes: [
      {
        rating: 5,
        quote:
          "There is great management with great work by having a revival mode, employing new technologies and approaches. Good to start a career and learn about the IT industry. Productive and challenging.",
        author: "Consultant",
        meta: "Bengaluru · 21 Dec 2020",
      },
      {
        rating: 5,
        quote:
          "At Ekaggata, we can learn new technologies a lot. Employees can work without supervision. Employees can innovate and have the license to show off their brilliance. Employees share in the birth, growth, and success of the company. That's why it's an attractive career path. They want to belong to something special. When the company does well, they can be proud of their contributions.",
        author: "Consultant",
        meta: "Current employee · 9 Dec 2020",
      },
    ],
  },
];

export const addresses = [
  {
    label: "Corporate office, India",
    lines: [
      "Ekaggata Technologies and Consultancy Services Pvt Ltd.",
      "91 Springboard, ITPL Main Road, 5th floor, Trifecta Adatto, Garudachar Palya, Mahadevapura, Bengaluru, Karnataka 560048",
    ],
  },
  {
    label: "Corporate office, Australia",
    lines: ["Suite 70, Shop 59, 7-45 Redland Bay Road, Capalaba QLD 4157, Australia"],
  },
  {
    label: "Registered office, India",
    lines: ["Sector 16, Greater Noida, Uttar Pradesh 201301"],
  },
];
