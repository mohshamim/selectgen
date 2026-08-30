export type Industry = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  roles: string[];
};

export const INDUSTRIES_DATA: Industry[] = [
  {
    slug: "technology",
    title: "Technology & Digital",
    short: "Product, engineering, data, cloud and digital transformation talent.",
    summary:
      "We hire the builders — engineers, product leaders, architects and digital operators — for product companies and enterprise transformation programmes.",
    roles: ["Software Engineering", "Product", "Data & AI", "Cloud", "Digital Delivery"],
  },
  {
    slug: "consulting",
    title: "Consulting",
    short: "Strategy, transformation and specialist advisory professionals.",
    summary:
      "Consulting firms need people who can think, write and deliver with clients. We understand that bar and hire to it.",
    roles: ["Strategy", "Operations", "Technology Consulting", "Change", "Deals"],
  },
  {
    slug: "financial-services",
    title: "Financial Services",
    short: "Banking, markets, risk, finance and fintech leadership talent.",
    summary:
      "From controllers to risk leaders and fintech product roles, we hire for regulated environments where judgement matters as much as skill.",
    roles: ["Finance", "Risk & Audit", "Operations", "Product", "Compliance"],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    short: "Clinical, operations and health-tech professionals.",
    summary:
      "We support hospitals, health-tech and life-sciences organisations with talent that balances care quality and operational excellence.",
    roles: ["Clinical Leadership", "Operations", "Quality", "Health-tech", "People"],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    short: "SOC, GRC, architecture and security engineering specialists.",
    summary:
      "Security talent is scarce and mission-critical. We maintain deep networks across analysts, architects and CISOs.",
    roles: ["SOC / IR", "GRC", "Cloud Security", "AppSec", "Security Leadership"],
  },
  {
    slug: "ecommerce",
    title: "Ecommerce",
    short: "Growth, marketplace, supply chain and digital commerce talent.",
    summary:
      "We help brands and marketplaces hire the operators who turn traffic into reliable, profitable customer experiences.",
    roles: ["Growth", "Category", "Fulfilment", "CX", "Tech for Commerce"],
  },
];

export function getIndustry(slug: string) {
  return INDUSTRIES_DATA.find((item) => item.slug === slug);
}
