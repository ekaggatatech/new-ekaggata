/**
 * Published case studies shown on the home page.
 * This is the single source of truth: it is served by the backend at `/api/case-studies`
 * (see server/caseStudiesPlugin.ts and api/case-studies.ts) and also used as the offline fallback in the UI.
 * To publish another case study, add an entry here with the route of its page in `href`.
 */
export type CaseStudySummary = {
  domain: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  href: string;
  pill: string;
};

export const publishedCaseStudies: CaseStudySummary[] = [
  {
    domain: "INVESTMENT BANKING",
    title: "Investment Banking Platform Implementation",
    text: "A specialist squad delivering derivatives front, middle and back office plus Islamic banking for a Saudi digital bank programme, through a large client.",
    image: "/images/new2/ins-ib-platform-implementation.webp",
    alt: "Investment banking platform implementation",
    href: "#/insights/investment-banking-implementation",
    pill: "Case Study",
  },
  {
    domain: "ENGINEERING AUTOMATION",
    title: "Intelligent Mast Design & BOM Configurator",
    text: "For a large defense firm, we replaced manual mast calculations and BOM preparation with a rule-driven Python configurator that generates designs, bills of materials and cost estimates.",
    image: "/images/new2/home-engineering-automation.webp",
    alt: "Engineering automation for mast design and bill of materials",
    href: "#/insights/mast-bom",
    pill: "Case Study",
  },
];
