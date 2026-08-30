export type Insight = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  trending?: boolean;
  image: string;
  content: string[];
};

export const INSIGHTS: Insight[] = [
  {
    slug: "top-7-hiring-trends-2026",
    title: "Top 7 hiring trends shaping 2026",
    excerpt:
      "From skills-based hiring to hybrid leadership models, the talent market is being rewritten. Here is what ambitious employers should act on now.",
    date: "12 Jul 2026",
    category: "Hiring",
    trending: true,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    content: [
      "Hiring in 2026 is less about filling seats and more about building capability. Organisations that still recruit from a static job description are losing scarce talent to competitors who sell a clearer problem, a better manager and a faster process.",
      "Skills-based hiring is moving from experiment to default. The best teams now describe outcomes, adjacent skills and learning velocity — then assess for those, instead of over-indexing on pedigree.",
      "Hybrid work has matured into a design choice. High-performing companies are explicit about which work needs proximity, and they hire managers who can lead both in the room and on a screen.",
      "Leadership hiring is more forensic. Boards want operators who can scale culture, not just a function. Reference quality, values alignment and 18-month impact plans matter more than a famous logo.",
      "If you are hiring this year, tighten the brief, shorten the loop, and treat candidate experience as a brand channel. SelectGen partners with teams who want that level of discipline.",
    ],
  },
  {
    slug: "building-high-performing-teams",
    title: "What actually makes a high-performing team",
    excerpt:
      "Talent density is necessary but not sufficient. The teams that outperform share a few unglamorous habits.",
    date: "28 Jun 2026",
    category: "Leadership",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    content: [
      "High-performing teams are not a collection of stars. They are a system: clear goals, complementary strengths, fast feedback and psychological safety that does not excuse low standards.",
      "The most common hiring mistake we see is adding another generalist when the team actually needs a specialist — or the reverse. A precise success profile is the cheapest performance intervention you will ever make.",
      "Managers still matter more than tools. When we debrief unsuccessful placements, the pattern is rarely skill. It is mismatched expectations, weak onboarding or a leader who cannot coach.",
    ],
  },
  {
    slug: "gcc-india-talent-corridor",
    title: "The India–GCC talent corridor: how to hire it well",
    excerpt:
      "Cross-border hiring is accelerating. Compensation, mobility and culture are where most programmes stall.",
    date: "09 Jun 2026",
    category: "Markets",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    content: [
      "India remains a deep talent market; the GCC remains a high-ambition one. The corridor between them is now a core hiring strategy, not a side experiment.",
      "Successful moves are designed, not improvised. Role scope, family considerations, tax, and the first 90 days in-market all need to be part of the offer conversation.",
      "SelectGen advises employers on both sides of this corridor — from mapping talent in Bengaluru and Hyderabad to landing leaders in Dubai and beyond.",
    ],
  },
  {
    slug: "candidate-experience-is-brand",
    title: "Candidate experience is now a brand channel",
    excerpt:
      "Every delayed interview and vague rejection email is a market signal. Here is how to run a process people respect.",
    date: "21 May 2026",
    category: "Talent",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
    content: [
      "Professionals talk. A slow, disrespectful process does not stay private — especially in specialist markets where everyone knows everyone.",
      "The fix is operational: a named owner, a two-week loop, prepared interviewers, and a decision. SelectGen builds those cadences with hiring managers so the process itself becomes a reason to join.",
    ],
  },
];

export function getInsight(slug: string) {
  return INSIGHTS.find((item) => item.slug === slug);
}
