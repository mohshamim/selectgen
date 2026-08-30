import { notFound } from "next/navigation";
import {
  Bookmark,
  Briefcase,
  Building2,
  Clock,
  MapPin,
} from "lucide-react";

import { JobActions } from "@/components/jobs/job-actions";
import { LinkButton } from "@/components/shared/link-button";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { JOBS, getJob } from "@/lib/data/jobs";
import { IMAGES } from "@/lib/constants";

export function generateStaticParams() {
  return JOBS.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getJob(slug);
  return { title: job?.title ?? "Job" };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  return (
    <>
      <PageHero
        image={IMAGES.jobsHero}
        overlay="absolute inset-0 bg-navy/85"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/jobs", label: "Jobs" },
          { label: job.title },
        ]}
        title={job.title}
        description={
          <div className="flex flex-wrap gap-4 text-sm text-white/75">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-4" />
              {job.location} · {job.workMode}
            </span>
            <span>Posted {job.postedDaysAgo} days ago</span>
            <span>Job ID: SG-{job.slug.slice(0, 6).toUpperCase()}</span>
          </div>
        }
      >
        <JobActions slug={job.slug} title={job.title} />
      </PageHero>

      <section className="py-12">
        <Container className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <Tabs defaultValue="description">
              <TabsList variant="line" className="h-auto w-full flex-wrap justify-start">
                <TabsTrigger value="description">Job Description</TabsTrigger>
                <TabsTrigger value="responsibilities">Key Responsibilities</TabsTrigger>
                <TabsTrigger value="requirements">Requirements</TabsTrigger>
                <TabsTrigger value="about">About the Role</TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground">
                {job.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <h3 className="pt-2 font-semibold text-navy">What you&apos;ll do</h3>
                <ul className="list-disc space-y-2 pl-5">
                  {job.responsibilities.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <h3 className="pt-2 font-semibold text-navy">What we&apos;re looking for</h3>
                <ul className="list-disc space-y-2 pl-5">
                  {job.requirements.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="responsibilities" className="mt-6">
                <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
                  {job.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="requirements" className="mt-6">
                <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
                  {job.requirements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="about" className="mt-6 text-sm leading-7 text-muted-foreground">
                {job.aboutRole}
              </TabsContent>
            </Tabs>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border bg-white p-5">
              <h2 className="font-semibold text-navy">Job Snapshot</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <Row icon={<Clock className="size-4 text-teal" />} label="Experience" value={job.experience} />
                <Row icon={<Briefcase className="size-4 text-teal" />} label="Job Type" value={job.jobType} />
                <Row icon={<MapPin className="size-4 text-teal" />} label="Location" value={job.location} />
                <Row icon={<Building2 className="size-4 text-teal" />} label="Industry" value={job.industry} />
                <Row icon={<Bookmark className="size-4 text-teal" />} label="Department" value={job.department} />
                <Row icon={<Briefcase className="size-4 text-teal" />} label="Employment" value={job.employmentType} />
              </dl>
            </div>
            <div className="rounded-xl bg-navy p-5 text-white">
              <h2 className="font-semibold">Not the right fit?</h2>
              <p className="mt-2 text-sm text-white/70">
                Browse other specialist roles or submit your CV for a confidential match.
              </p>
              <LinkButton href="/jobs" variant="gold" className="mt-4">
                Browse All Jobs
              </LinkButton>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}

function Row({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="inline-flex items-center gap-2 text-muted-foreground">
        {icon}
        {label}
      </dt>
      <dd className="font-medium text-navy">{value}</dd>
    </div>
  );
}
