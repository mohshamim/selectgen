import { Suspense } from "react";

import { JobsBoard } from "@/components/jobs/jobs-board";
import { GlobeGraphic } from "@/components/shared/globe-graphic";
import { PageHero } from "@/components/shared/page-hero";
import { IMAGES } from "@/lib/constants";

export const metadata = { title: "Browse Open Jobs" };

export default function JobsPage() {
  return (
    <>
      <PageHero
        image={IMAGES.jobsHero}
        overlay="absolute inset-0 bg-navy/80"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/professionals", label: "Job Seekers" },
          { label: "Browse Open Jobs" },
        ]}
        title="Browse Open Jobs"
        description="Specialist roles across technology, consulting, financial services, healthcare and more."
      >
        <GlobeGraphic className="pointer-events-none absolute right-8 top-6 hidden h-64 w-64 opacity-70 lg:block" />
      </PageHero>
      <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16">Loading jobs…</div>}>
        <JobsBoard />
      </Suspense>
    </>
  );
}
