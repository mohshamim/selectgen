export type Solution = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  outcomes: string[];
  process: { title: string; text: string }[];
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "permanent-recruitment",
    title: "Permanent Recruitment",
    short:
      "Specialist search for full-time roles across mid-to-senior and niche skill sets.",
    summary:
      "We combine domain expertise, mapped markets and a human-centred process to place professionals who stay, perform and grow.",
    outcomes: [
      "Calibrated role briefs, not generic job descriptions",
      "Mapped talent markets and competitor intelligence",
      "Structured assessment and hiring-manager enablement",
    ],
    process: [
      { title: "Understand", text: "We pressure-test the role, culture and success profile." },
      { title: "Search", text: "Mapped outreach plus our specialist networks." },
      { title: "Assess", text: "Competency, motivation and context fit." },
      { title: "Close", text: "Offer strategy, onboarding and 90-day support." },
    ],
  },
  {
    slug: "contract-staffing",
    title: "Contract & Project Staffing",
    short:
      "Flexible specialists for programmes, peaks and time-bound transformation work.",
    summary:
      "When you need proven operators quickly, we supply contractors and project professionals with the right domain depth and commercial terms.",
    outcomes: [
      "Fast access to scarce skills",
      "Clean contracting and compliance support",
      "Option to convert high performers",
    ],
    process: [
      { title: "Scope", text: "Clarify duration, outcomes and working model." },
      { title: "Match", text: "Shortlist contractors with relevant delivery history." },
      { title: "Deploy", text: "Onboard with clear SLAs and feedback loops." },
      { title: "Review", text: "Extend, convert or close with evidence." },
    ],
  },
  {
    slug: "executive-search",
    title: "Executive Search",
    short:
      "Confidential leadership search for CXO, board and business-critical seats.",
    summary:
      "Leadership hires change the trajectory of a company. We run discreet, research-led searches with the judgement those seats deserve.",
    outcomes: [
      "Confidential market mapping",
      "Leadership assessment beyond the CV",
      "Board and founder-ready shortlists",
    ],
    process: [
      { title: "Brief", text: "Align on mandate, culture and succession context." },
      { title: "Research", text: "Off-limits aware mapping of the true market." },
      { title: "Engage", text: "Approach leaders with a compelling narrative." },
      { title: "Appoint", text: "References, offer and integration support." },
    ],
  },
  {
    slug: "rpo",
    title: "Recruitment Process Outsourcing",
    short:
      "Embedded recruiting capacity that scales with your hiring plan.",
    summary:
      "RPO gives you a dedicated SelectGen team, process and reporting inside your organisation — without building everything from scratch.",
    outcomes: [
      "Dedicated recruiters and coordination",
      "Process, SLAs and hiring analytics",
      "Flexible surge capacity",
    ],
    process: [
      { title: "Design", text: "Map your hiring engine and success metrics." },
      { title: "Embed", text: "Place recruiters, tools and cadences." },
      { title: "Deliver", text: "Run requisitions with weekly transparency." },
      { title: "Improve", text: "Iterate on conversion, quality and experience." },
    ],
  },
  {
    slug: "background-verification",
    title: "Background Verification",
    short:
      "Reliable identity, education, employment and compliance checks.",
    summary:
      "We help you hire with confidence through structured verification that is thorough, timely and respectful of candidates.",
    outcomes: [
      "Standard and enhanced check packages",
      "Clear reporting for hiring managers",
      "Reduced risk without slowing offers",
    ],
    process: [
      { title: "Select", text: "Choose the right verification pack for the role." },
      { title: "Collect", text: "Candidate-friendly documentation flow." },
      { title: "Verify", text: "Education, employment, address and more." },
      { title: "Report", text: "Actionable findings, not a document dump." },
    ],
  },
  {
    slug: "global-talent",
    title: "Global Talent & Mobility",
    short:
      "Cross-border hiring, relocation support and multi-market talent programmes.",
    summary:
      "From India to the Middle East and beyond, we help you find and move talent across markets with a single accountable partner.",
    outcomes: [
      "Multi-market search from one team",
      "Mobility-aware offer design",
      "Local insight with global coordination",
    ],
    process: [
      { title: "Plan", text: "Define markets, mobility constraints and timelines." },
      { title: "Source", text: "Search locally and internationally in parallel." },
      { title: "Advise", text: "Compensation, relocation and cultural fit." },
      { title: "Land", text: "Support start dates and early success." },
    ],
  },
];

export function getSolution(slug: string) {
  return SOLUTIONS.find((item) => item.slug === slug);
}
