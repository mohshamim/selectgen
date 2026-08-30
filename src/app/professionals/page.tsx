import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Cpu,
  HeartPulse,
  Landmark,
  Search,
  Shield,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";

import { JobCard } from "@/components/jobs/job-card";
import { JobSearchBar } from "@/components/jobs/job-search-bar";
import { LinkButton } from "@/components/shared/link-button";
import { PageHero } from "@/components/shared/page-hero";
import { Container, SectionHeading } from "@/components/shared/section";
import { IMAGES, PROFESSIONAL_STATS } from "@/lib/constants";
import { INDUSTRIES_DATA } from "@/lib/data/industries";
import { getFeaturedJobs } from "@/lib/data/jobs";

const categoryIcons = [Cpu, Users, Landmark, HeartPulse, Shield, ShoppingBag, Briefcase, Sparkles];

export const metadata = { title: "For Professionals" };

export default function ProfessionalsPage() {
  const featured = getFeaturedJobs();

  return (
    <>
      <PageHero
        image={IMAGES.consultation}
        overlay="absolute inset-0 bg-navy/85"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/professionals", label: "Job Seekers" },
          { label: "For Professionals" },
        ]}
        title={
          <>
            Find Opportunities. <span className="text-teal">Build Your Future.</span>
          </>
        }
        description="Curated roles, confidential support and consultants who understand your craft — not just your keywords."
      >
        <div className="flex flex-wrap gap-3">
          <LinkButton href="/jobs" variant="teal">
            Browse Open Jobs
          </LinkButton>
          <LinkButton href="/submit-cv" variant="whiteOutline">
            Submit Your CV
          </LinkButton>
        </div>
        <div className="mt-8 hidden flex-wrap gap-3 lg:flex">
          {["Product Manager · Bengaluru", "Cybersecurity Analyst · Hyderabad", "ServiceNow Developer · Hybrid"].map(
            (label) => (
              <span
                key={label}
                className="rounded-full border border-teal/40 bg-navy/40 px-3 py-1 text-xs text-teal"
              >
                {label}
              </span>
            )
          )}
        </div>
      </PageHero>

      <section className="bg-navy text-white">
        <Container className="grid gap-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {["Curated Opportunities", "Career Guidance", "Confidential Support", "Long-term Partnership"].map(
            (item) => (
              <p key={item} className="text-sm font-medium text-white/85">
                {item}
              </p>
            )
          )}
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <Suspense fallback={<div className="h-16 rounded-xl border bg-white" />}>
            <JobSearchBar />
          </Suspense>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <SectionHeading title="Popular categories" />
            <Link href="/industries" className="text-sm font-medium text-teal">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {INDUSTRIES_DATA.map((industry, index) => {
              const Icon = categoryIcons[index] ?? Briefcase;
              return (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="flex flex-col items-center gap-2 rounded-xl border bg-white p-4 text-center hover:border-teal"
                >
                  <Icon className="size-5 text-teal" />
                  <span className="text-xs font-medium text-navy">{industry.title}</span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-16">
        <Container>
          <SectionHeading title="Featured opportunities" description="A sample of live specialist roles." />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {featured.map((job) => (
              <JobCard key={job.slug} job={job} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid items-center gap-10 overflow-hidden rounded-2xl bg-secondary lg:grid-cols-[1.1fr_1fr_0.8fr]">
          <div className="relative hidden min-h-[280px] lg:block">
            <Image src={IMAGES.womanLaptop} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
          </div>
          <div className="p-8">
            <h2 className="text-3xl font-semibold text-navy">Submit Your CV</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Not seeing the right role? Share your profile and our consultants will match you to opportunities that fit.
            </p>
            <LinkButton href="/submit-cv" variant="teal" className="mt-6">
              Submit Your CV
            </LinkButton>
          </div>
          <div className="space-y-4 p-8">
            {PROFESSIONAL_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-semibold text-teal">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
