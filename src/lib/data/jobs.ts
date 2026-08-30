export type Job = {
  slug: string;
  title: string;
  location: string;
  workMode: "Onsite" | "Hybrid" | "Remote";
  experience: string;
  experienceBand: "0-2 Years" | "3-5 Years" | "6-8 Years" | "8+ Years";
  jobType: "Full Time" | "Contract";
  industry: string;
  department: string;
  employmentType: string;
  postedDaysAgo: number;
  featured?: boolean;
  isNew?: boolean;
  tags: string[];
  summary: string;
  description: string[];
  responsibilities: string[];
  requirements: string[];
  aboutRole: string;
};

export const JOBS: Job[] = [
  {
    slug: "servicenow-developer",
    title: "ServiceNow Developer",
    location: "Bengaluru",
    workMode: "Hybrid",
    experience: "3-5 Years",
    experienceBand: "3-5 Years",
    jobType: "Full Time",
    industry: "Technology",
    department: "Engineering",
    employmentType: "Permanent",
    postedDaysAgo: 2,
    featured: true,
    isNew: true,
    tags: ["ServiceNow", "ITSM", "JavaScript", "Integration"],
    summary:
      "Design, build and optimise ServiceNow workflows for a global enterprise IT organisation. You will own ITSM modules, integrations and a high-quality developer experience.",
    description: [
      "Our client is a high-growth technology organisation scaling its ServiceNow platform across IT, HR and customer operations.",
      "You will work with architects, process owners and business stakeholders to translate requirements into robust, maintainable platform solutions.",
    ],
    responsibilities: [
      "Develop and configure ServiceNow applications across ITSM, ITOM and custom scoped apps",
      "Build integrations using REST, SOAP, IntegrationHub and scripted APIs",
      "Improve platform performance, upgrade readiness and technical debt",
      "Partner with process owners to refine workflows and catalogue items",
      "Write clean, documented scripts and participate in peer reviews",
    ],
    requirements: [
      "3–5 years of hands-on ServiceNow development experience",
      "Strong JavaScript, Glide, Flow Designer and ITSM module knowledge",
      "Experience with integrations, ACLs and update set / app repo practices",
      "ServiceNow Certified Application Developer or CSA preferred",
      "Excellent stakeholder communication in a consulting-style environment",
    ],
    aboutRole:
      "This is a high-visibility role with a consultative delivery model. You will sit close to both technology and operations leaders, and have a clear path into senior platform or architect tracks.",
  },
  {
    slug: "product-manager",
    title: "Product Manager",
    location: "Bengaluru",
    workMode: "Hybrid",
    experience: "6-8 Years",
    experienceBand: "6-8 Years",
    jobType: "Full Time",
    industry: "Technology",
    department: "Product",
    employmentType: "Permanent",
    postedDaysAgo: 4,
    featured: true,
    tags: ["Product", "SaaS", "Roadmaps", "Discovery"],
    summary:
      "Own the roadmap for a B2B SaaS product used by enterprise customers across India and the Middle East. Balance discovery, delivery and commercial outcomes.",
    description: [
      "Join a product-led organisation building workflow software for regulated industries.",
      "You will lead discovery, prioritisation and go-to-market alignment with engineering, design and sales.",
    ],
    responsibilities: [
      "Define problem statements, success metrics and release plans",
      "Run customer interviews and translate insights into backlog",
      "Partner with engineering on scope, sequencing and quality",
      "Support launches, enablement and post-release learning",
    ],
    requirements: [
      "6+ years in product management for B2B or SaaS products",
      "Evidence of shipping complex features with measurable impact",
      "Comfort with data, experimentation and stakeholder alignment",
      "Strong written and verbal communication",
    ],
    aboutRole:
      "You will report to the Head of Product and own a core product area with a dedicated squad.",
  },
  {
    slug: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    location: "Hyderabad",
    workMode: "Hybrid",
    experience: "3-5 Years",
    experienceBand: "3-5 Years",
    jobType: "Full Time",
    industry: "Cybersecurity",
    department: "Security",
    employmentType: "Permanent",
    postedDaysAgo: 1,
    featured: true,
    isNew: true,
    tags: ["SOC", "SIEM", "Incident Response", "Cloud Security"],
    summary:
      "Monitor, detect and respond to threats for a multi-cloud enterprise environment. Ideal for analysts who want to grow into detection engineering.",
    description: [
      "Our client operates a 24×7 security operations capability serving regulated businesses.",
    ],
    responsibilities: [
      "Triage alerts, investigate incidents and document findings",
      "Tune SIEM use cases and detection rules",
      "Support vulnerability management and cloud security reviews",
      "Collaborate with IT and application teams on remediation",
    ],
    requirements: [
      "3+ years in SOC, IR or security operations",
      "Hands-on with SIEM, EDR and cloud logging",
      "Understanding of MITRE ATT&CK and common attack paths",
      "Relevant certifications (CompTIA Security+, CySA+, or similar) are a plus",
    ],
    aboutRole:
      "A hands-on analyst role with exposure to purple-team exercises and detection engineering.",
  },
  {
    slug: "finance-controller",
    title: "Finance Controller",
    location: "Mumbai",
    workMode: "Onsite",
    experience: "8+ Years",
    experienceBand: "8+ Years",
    jobType: "Full Time",
    industry: "Financial Services",
    department: "Finance",
    employmentType: "Permanent",
    postedDaysAgo: 6,
    tags: ["FP&A", "Controls", "IFRS", "Leadership"],
    summary:
      "Lead financial control, reporting and governance for a high-growth financial services business expanding across India and the GCC.",
    description: [
      "This is a senior finance leadership role partnering closely with the CFO and business heads.",
    ],
    responsibilities: [
      "Own month-end close, management reporting and statutory compliance",
      "Strengthen internal controls and audit readiness",
      "Build forecasting cadence with commercial leaders",
      "Mentor a small but high-calibre finance team",
    ],
    requirements: [
      "CA / CPA / equivalent with 8+ years of progressive finance experience",
      "Experience in financial services or a similarly regulated environment",
      "Strong systems literacy (ERP, BI) and stakeholder presence",
    ],
    aboutRole:
      "A visible leadership seat with a path toward CFO-track responsibilities.",
  },
  {
    slug: "ux-designer",
    title: "Senior UX Designer",
    location: "Pune",
    workMode: "Hybrid",
    experience: "3-5 Years",
    experienceBand: "3-5 Years",
    jobType: "Full Time",
    industry: "Technology",
    department: "Design",
    employmentType: "Permanent",
    postedDaysAgo: 3,
    featured: true,
    tags: ["UX", "Figma", "Research", "Design Systems"],
    summary:
      "Shape product experience for a digital platform used by thousands of professionals. Mix research, interaction design and design-system craft.",
    description: [
      "You will sit in a product trio and influence how customers discover, apply and grow in their careers.",
    ],
    responsibilities: [
      "Lead end-to-end design for key product journeys",
      "Run research, usability tests and design critiques",
      "Contribute to and extend the design system",
    ],
    requirements: [
      "3–6 years of product UX experience",
      "Strong Figma craft and a portfolio of shipped work",
      "Comfort collaborating with PMs and engineers",
    ],
    aboutRole:
      "A senior IC role with room to grow into design leadership.",
  },
  {
    slug: "management-consultant",
    title: "Management Consultant",
    location: "Dubai",
    workMode: "Onsite",
    experience: "3-5 Years",
    experienceBand: "3-5 Years",
    jobType: "Full Time",
    industry: "Consulting",
    department: "Advisory",
    employmentType: "Permanent",
    postedDaysAgo: 5,
    tags: ["Strategy", "Transformation", "Stakeholder Mgmt"],
    summary:
      "Advise GCC clients on operating model, digital transformation and workforce strategy. High-travel, high-impact consulting work.",
    description: [
      "Join a boutique consulting practice with deep industry specialisation.",
    ],
    responsibilities: [
      "Structure analyses, workshops and executive recommendations",
      "Support proposal development and client relationship building",
      "Translate strategy into implementation roadmaps",
    ],
    requirements: [
      "3–5 years in consulting or an equivalent strategy role",
      "Excellent problem-solving and executive communication",
      "Willingness to travel across the GCC",
    ],
    aboutRole:
      "A fast-track role for consultants who want client ownership earlier than in a large firm.",
  },
  {
    slug: "data-engineer",
    title: "Data Engineer",
    location: "Hyderabad",
    workMode: "Remote",
    experience: "3-5 Years",
    experienceBand: "3-5 Years",
    jobType: "Full Time",
    industry: "Technology",
    department: "Data",
    employmentType: "Permanent",
    postedDaysAgo: 8,
    tags: ["Python", "Spark", "dbt", "AWS"],
    summary:
      "Build reliable data pipelines that power analytics and ML products. Remote-friendly role with a strong engineering culture.",
    description: [
      "You will own ingestion, modelling and quality for several core data domains.",
    ],
    responsibilities: [
      "Design and operate batch and streaming pipelines",
      "Model warehouse tables and dbt transformations",
      "Improve observability, testing and cost efficiency",
    ],
    requirements: [
      "3+ years as a data engineer",
      "Python, SQL, Spark or equivalent, and a major cloud",
      "Experience with orchestration (Airflow, Dagster or similar)",
    ],
    aboutRole:
      "A core platform role with influence over how the business uses data.",
  },
  {
    slug: "hr-business-partner",
    title: "HR Business Partner",
    location: "Bengaluru",
    workMode: "Hybrid",
    experience: "6-8 Years",
    experienceBand: "6-8 Years",
    jobType: "Full Time",
    industry: "Consulting",
    department: "People",
    employmentType: "Permanent",
    postedDaysAgo: 9,
    tags: ["HRBP", "Org Design", "Talent", "Employee Relations"],
    summary:
      "Partner with business leaders on talent, organisation design and culture for a scaling professional services firm.",
    description: [
      "This is a true business-partner seat, not a transactional HR role.",
    ],
    responsibilities: [
      "Advise leaders on workforce planning and performance",
      "Lead talent reviews, succession and key people programmes",
      "Handle complex employee relations with judgement and care",
    ],
    requirements: [
      "6+ years in HRBP or similar partnering roles",
      "Experience in professional services or technology preferred",
      "Strong coaching presence with senior stakeholders",
    ],
    aboutRole:
      "You will cover a defined business unit and sit on its leadership forum.",
  },
  {
    slug: "cloud-architect",
    title: "Cloud Architect",
    location: "Remote",
    workMode: "Remote",
    experience: "8+ Years",
    experienceBand: "8+ Years",
    jobType: "Full Time",
    industry: "Technology",
    department: "Architecture",
    employmentType: "Permanent",
    postedDaysAgo: 7,
    isNew: true,
    tags: ["AWS", "Azure", "Landing Zone", "Security"],
    summary:
      "Define cloud architecture standards and landing zones for a multi-account enterprise environment.",
    description: [
      "A senior architecture role spanning security, networking, platform and cost.",
    ],
    responsibilities: [
      "Design reference architectures and guardrails",
      "Guide delivery teams through design reviews",
      "Improve reliability, identity and cost posture",
    ],
    requirements: [
      "8+ years in infrastructure or architecture, with deep cloud expertise",
      "Hands-on with AWS or Azure at enterprise scale",
      "Ability to communicate architecture trade-offs to executives",
    ],
    aboutRole:
      "You will be a force-multiplier for engineering and a trusted advisor to the CTO office.",
  },
  {
    slug: "digital-marketing-lead",
    title: "Digital Marketing Lead",
    location: "Mumbai",
    workMode: "Hybrid",
    experience: "6-8 Years",
    experienceBand: "6-8 Years",
    jobType: "Full Time",
    industry: "Ecommerce",
    department: "Marketing",
    employmentType: "Permanent",
    postedDaysAgo: 11,
    tags: ["Performance", "SEO", "Lifecycle", "Analytics"],
    summary:
      "Lead digital acquisition and lifecycle marketing for a fast-growing ecommerce brand.",
    description: [
      "Own paid, organic and CRM channels with a clear revenue mandate.",
    ],
    responsibilities: [
      "Set channel strategy and budget allocation",
      "Build experimentation cadence and reporting",
      "Partner with brand, product and commercial teams",
    ],
    requirements: [
      "6+ years in digital marketing, ideally ecommerce",
      "Proven performance marketing and analytics depth",
      "Experience managing agencies and internal specialists",
    ],
    aboutRole:
      "A leadership role with P&L-adjacent accountability for growth.",
  },
  {
    slug: "clinical-operations-manager",
    title: "Clinical Operations Manager",
    location: "Hyderabad",
    workMode: "Onsite",
    experience: "6-8 Years",
    experienceBand: "6-8 Years",
    jobType: "Full Time",
    industry: "Healthcare",
    department: "Operations",
    employmentType: "Permanent",
    postedDaysAgo: 12,
    tags: ["Clinical Ops", "Quality", "Leadership"],
    summary:
      "Run day-to-day clinical operations for a multi-site healthcare provider focused on quality and patient experience.",
    description: [
      "You will coordinate clinicians, operations and quality teams.",
    ],
    responsibilities: [
      "Oversee scheduling, throughput and service standards",
      "Lead quality and compliance routines",
      "Coach supervisors and resolve operational bottlenecks",
    ],
    requirements: [
      "6+ years in healthcare operations",
      "Strong people leadership and process discipline",
      "Familiarity with clinical quality frameworks",
    ],
    aboutRole:
      "A hands-on operations leadership role with clear site-level ownership.",
  },
  {
    slug: "salesforce-consultant",
    title: "Salesforce Consultant",
    location: "Pune",
    workMode: "Hybrid",
    experience: "3-5 Years",
    experienceBand: "3-5 Years",
    jobType: "Contract",
    industry: "Consulting",
    department: "CRM",
    employmentType: "Contract",
    postedDaysAgo: 3,
    tags: ["Salesforce", "Sales Cloud", "Service Cloud"],
    summary:
      "Configure and deliver Salesforce Sales and Service Cloud for a transformation programme. 12-month contract with extension potential.",
    description: [
      "Work inside a delivery squad supporting a large enterprise CRM rollout.",
    ],
    responsibilities: [
      "Gather requirements and configure Salesforce objects, flows and automation",
      "Support data migration, UAT and training",
      "Document solutions and hand over to support",
    ],
    requirements: [
      "3+ years of Salesforce consulting or administration",
      "Sales Cloud or Service Cloud certification preferred",
      "Comfortable in a client-facing delivery model",
    ],
    aboutRole:
      "A contract role with the option to convert based on programme needs.",
  },
  {
    slug: "frontend-engineer",
    title: "Frontend Engineer",
    location: "Bengaluru",
    workMode: "Hybrid",
    experience: "0-2 Years",
    experienceBand: "0-2 Years",
    jobType: "Full Time",
    industry: "Technology",
    department: "Engineering",
    employmentType: "Permanent",
    postedDaysAgo: 4,
    isNew: true,
    tags: ["React", "TypeScript", "Next.js", "UI"],
    summary:
      "Build polished, accessible web experiences for a talent platform. Excellent first or second role for a strong frontend engineer.",
    description: [
      "You will ship UI in a modern React/Next.js stack with design-system support.",
    ],
    responsibilities: [
      "Implement product features with TypeScript and React",
      "Collaborate with design on interaction and accessibility",
      "Write tests and keep UI quality high",
    ],
    requirements: [
      "0–2 years of professional frontend experience or a strong portfolio",
      "React and TypeScript fundamentals",
      "Eye for detail and willingness to learn quickly",
    ],
    aboutRole:
      "A growth-oriented engineering seat with mentorship from senior ICs.",
  },
  {
    slug: "internal-audit-manager",
    title: "Internal Audit Manager",
    location: "Dubai",
    workMode: "Onsite",
    experience: "8+ Years",
    experienceBand: "8+ Years",
    jobType: "Full Time",
    industry: "Financial Services",
    department: "Risk",
    employmentType: "Permanent",
    postedDaysAgo: 14,
    tags: ["Audit", "Risk", "Governance", "SOX"],
    summary:
      "Lead internal audit planning and delivery for a regional financial institution.",
    description: [
      "A senior risk and assurance role reporting to the Head of Internal Audit.",
    ],
    responsibilities: [
      "Plan and execute audits across operations, finance and technology",
      "Report findings to senior management and follow up remediation",
      "Contribute to the annual risk-based audit plan",
    ],
    requirements: [
      "8+ years in internal audit, preferably financial services",
      "CIA / ACCA / CA or equivalent",
      "Strong report writing and stakeholder management",
    ],
    aboutRole:
      "A leadership role with regional exposure and a lean, high-trust team.",
  },
  {
    slug: "ecommerce-operations-lead",
    title: "Ecommerce Operations Lead",
    location: "Mumbai",
    workMode: "Onsite",
    experience: "6-8 Years",
    experienceBand: "6-8 Years",
    jobType: "Full Time",
    industry: "Ecommerce",
    department: "Operations",
    employmentType: "Permanent",
    postedDaysAgo: 10,
    tags: ["Fulfilment", "Marketplace", "SLA", "Analytics"],
    summary:
      "Own marketplace operations, fulfilment SLAs and vendor performance for a national ecommerce player.",
    description: [
      "You will connect commercial targets to operational reality across warehouses and partners.",
    ],
    responsibilities: [
      "Run daily operations cadences and exception management",
      "Improve SLA performance and cost-to-serve",
      "Build playbooks with supply chain and customer experience teams",
    ],
    requirements: [
      "6+ years in ecommerce, marketplace or logistics operations",
      "Strong analytical and people-leadership skills",
      "Comfort with high-velocity environments",
    ],
    aboutRole:
      "A pivotal operations leadership role with direct impact on customer experience.",
  },
  {
    slug: "nurse-unit-manager",
    title: "Nurse Unit Manager",
    location: "Bengaluru",
    workMode: "Onsite",
    experience: "8+ Years",
    experienceBand: "8+ Years",
    jobType: "Full Time",
    industry: "Healthcare",
    department: "Nursing",
    employmentType: "Permanent",
    postedDaysAgo: 15,
    tags: ["Nursing", "Leadership", "Quality"],
    summary:
      "Lead a nursing unit in a premium hospital, balancing clinical quality, staffing and patient experience.",
    description: [
      "A people-leadership role for an experienced nurse manager.",
    ],
    responsibilities: [
      "Lead rostering, clinical standards and incident reviews",
      "Coach nurses and coordinate with consultants",
      "Drive quality indicators and patient feedback loops",
    ],
    requirements: [
      "Registered nurse with 8+ years including unit leadership",
      "Strong clinical judgement and calm under pressure",
      "Experience in a JCI or NABH accredited setting preferred",
    ],
    aboutRole:
      "A respected clinical leadership seat in a growing hospital network.",
  },
];

export const LOCATIONS = [...new Set(JOBS.map((job) => job.location))].sort();
export const INDUSTRIES = [...new Set(JOBS.map((job) => job.industry))].sort();
export const EXPERIENCE_BANDS = [
  "0-2 Years",
  "3-5 Years",
  "6-8 Years",
  "8+ Years",
] as const;
export const JOB_TYPES = ["Full Time", "Contract"] as const;

export function getJob(slug: string) {
  return JOBS.find((job) => job.slug === slug);
}

export function getFeaturedJobs(limit = 4) {
  return JOBS.filter((job) => job.featured).slice(0, limit);
}
