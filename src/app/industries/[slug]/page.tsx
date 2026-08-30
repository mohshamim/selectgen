import { notFound } from "next/navigation";
import Link from "next/link";

import { CtaBanner } from "@/components/shared/cta-banner";
import { JobCard } from "@/components/jobs/job-card";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { IMAGES } from "@/lib/constants";
import { INDUSTRIES_DATA, getIndustry } from "@/lib/data/industries";
import { JOBS } from "@/lib/data/jobs";

export function generateStaticParams() {
  return INDUSTRIES_DATA.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: getIndustry(slug)?.title ?? "Industry" };
}

const industryToJob: Record<string, string> = {
  technology: "Technology",
  consulting: "Consulting",
  "financial-services": "Financial Services",
  healthcare: "Healthcare",
  cybersecurity: "Cybersecurity",
  ecommerce: "Ecommerce",
};

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();
  const related = JOBS.filter((job) => job.industry === industryToJob[slug]).slice(0, 4);

  return (
    <>
      <PageHero
        image={IMAGES.officeTeam}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/industries", label: "Industries" },
          { label: industry.title },
        ]}
        eyebrow="Industry"
        title={industry.title}
        description={industry.summary}
      />
      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-semibold text-navy">Roles we hire</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {industry.roles.map((role) => (
              <span key={role} className="rounded-full border px-3 py-1 text-sm">
                {role}
              </span>
            ))}
          </div>
          {related.length > 0 ? (
            <div className="mt-12">
              <div className="mb-5 flex items-end justify-between">
                <h2 className="text-2xl font-semibold text-navy">Open roles</h2>
                <Link href="/jobs" className="text-sm font-medium text-teal">
                  Browse all jobs
                </Link>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {related.map((job) => (
                  <JobCard key={job.slug} job={job} />
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </section>
      <CtaBanner
        title={`Need ${industry.title.toLowerCase()} talent?`}
        href="/employers/submit-requirement"
        label="Submit a Hiring Requirement"
      />
    </>
  );
}
