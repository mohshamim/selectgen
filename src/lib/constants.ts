export const SITE = {
  name: "SELECTGEN",
  tagline: "Exceptional Talent. Selected for Impact.",
  description:
    "SelectGen is a global talent solutions partner helping ambitious organisations build high-performing teams across India, the Middle East and international markets.",
  phone: "+91 80 4567 8900",
  phoneHref: "tel:+918045678900",
  email: "info@selectgen.in",
  emailHref: "mailto:info@selectgen.in",
  locations: "India • Middle East • Global",
  socials: {
    linkedin: "https://www.linkedin.com",
    facebook: "https://www.facebook.com",
    instagram: "https://www.instagram.com",
    youtube: "https://www.youtube.com",
  },
} as const;

export const STATS = [
  { value: "500+", label: "Successful Placements" },
  { value: "50+", label: "Enterprise Clients" },
  { value: "3+", label: "Countries Served" },
  { value: "5+", label: "Years of Expertise" },
] as const;

export const EMPLOYER_STATS = [
  { value: "500+", label: "Successful Placements" },
  { value: "90%+", label: "Client Retention" },
  { value: "21", label: "Average Days to Shortlist" },
  { value: "50+", label: "Enterprise Clients" },
  { value: "12", label: "Specialist Practices" },
] as const;

export const PROFESSIONAL_STATS = [
  { value: "10K+", label: "Professionals Placed" },
  { value: "500+", label: "Active Jobs" },
  { value: "92%", label: "Candidate Satisfaction" },
] as const;

export type NavChild = { href: string; label: string; description?: string };

export type NavItem = {
  href: string;
  label: string;
  children?: NavChild[];
};

export const NAV_ITEMS: NavItem[] = [
  {
    href: "/employers",
    label: "Employers",
    children: [
      { href: "/employers", label: "For Employers", description: "Hire exceptional talent" },
      { href: "/employers/submit-requirement", label: "Submit a Hiring Requirement" },
      { href: "/schedule-consultation", label: "Schedule a Consultation" },
      { href: "/solutions", label: "Talent Solutions" },
    ],
  },
  {
    href: "/professionals",
    label: "Job Seekers",
    children: [
      { href: "/professionals", label: "For Professionals" },
      { href: "/jobs", label: "Browse Open Jobs" },
      { href: "/submit-cv", label: "Submit Your CV" },
    ],
  },
  {
    href: "/solutions",
    label: "Solutions",
    children: [
      { href: "/solutions/permanent-recruitment", label: "Permanent Recruitment" },
      { href: "/solutions/contract-staffing", label: "Contract & Project Staffing" },
      { href: "/solutions/executive-search", label: "Executive Search" },
      { href: "/solutions/rpo", label: "RPO" },
      { href: "/solutions/background-verification", label: "Background Verification" },
      { href: "/solutions/global-talent", label: "Global Talent & Mobility" },
    ],
  },
  {
    href: "/industries",
    label: "Industries",
    children: [
      { href: "/industries/technology", label: "Technology & Digital" },
      { href: "/industries/consulting", label: "Consulting" },
      { href: "/industries/financial-services", label: "Financial Services" },
      { href: "/industries/healthcare", label: "Healthcare" },
      { href: "/industries/cybersecurity", label: "Cybersecurity" },
      { href: "/industries/ecommerce", label: "Ecommerce" },
    ],
  },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const FOOTER_LINKS = {
  employers: [
    { href: "/employers", label: "Hire Talent" },
    { href: "/employers/submit-requirement", label: "Submit Requirement" },
    { href: "/schedule-consultation", label: "Schedule a Consultation" },
    { href: "/solutions", label: "Our Solutions" },
  ],
  jobSeekers: [
    { href: "/jobs", label: "Browse Jobs" },
    { href: "/submit-cv", label: "Submit Your CV" },
    { href: "/professionals", label: "Career Guidance" },
    { href: "/insights", label: "Career Insights" },
  ],
  solutions: [
    { href: "/solutions/permanent-recruitment", label: "Permanent Recruitment" },
    { href: "/solutions/executive-search", label: "Executive Search" },
    { href: "/solutions/rpo", label: "RPO" },
    { href: "/industries", label: "Industries" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/about/leadership", label: "Leadership" },
    { href: "/insights", label: "Insights" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/legal/privacy", label: "Privacy Policy" },
    { href: "/legal/terms", label: "Terms of Use" },
  ],
};

export const IMAGES = {
  homeHero:
    "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=2000&q=80",
  cityNight:
    "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1600&q=80",
  officeTeam:
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80",
  boardroom:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80",
  handshake:
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80",
  professionalMan:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=80",
  professionalWoman:
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
  womanLaptop:
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=80",
  approach:
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1800&q=80",
  jobsHero:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1400&q=80",
  consultation:
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
} as const;
