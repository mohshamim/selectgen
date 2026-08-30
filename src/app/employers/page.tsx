import Image from "next/image";
import {
  Briefcase,
  ClipboardCheck,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { LinkButton } from "@/components/shared/link-button";
import { PageHero } from "@/components/shared/page-hero";
import { Container, SectionHeading } from "@/components/shared/section";
import { EMPLOYER_STATS, IMAGES } from "@/lib/constants";
import { SOLUTIONS } from "@/lib/data/solutions";

const steps = [
  {
    title: "Understand Your Needs",
    text: "We pressure-test the brief, culture and the outcome you actually need.",
    icon: ClipboardCheck,
  },
  {
    title: "Find & Assess Top Talent",
    text: "Mapped markets, specialist networks and structured evaluation.",
    icon: Search,
  },
  {
    title: "Shortlist & Present with Insight",
    text: "Fewer CVs. More context, motivation and risk notes.",
    icon: Users,
  },
  {
    title: "Hire with Confidence",
    text: "Offer strategy, references and support through the first 90 days.",
    icon: ShieldCheck,
  },
];

export const metadata = { title: "For Employers" };

export default function EmployersPage() {
  return (
    <>
      <PageHero
        image={IMAGES.officeTeam}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/employers", label: "Employers" },
          { label: "Hire Exceptional Talent" },
        ]}
        eyebrow="For Employers"
        title={
          <>
            Hire Exceptional Talent.{" "}
            <span className="text-gold">Drive Real Impact.</span>
          </>
        }
        description="End-to-end recruitment solutions for organisations that care about quality, speed and a partner who still picks up the phone after the hire."
      >
        <div className="flex flex-wrap gap-3">
          <LinkButton href="/employers/submit-requirement" variant="gold">
            Submit a Hiring Requirement
          </LinkButton>
          <LinkButton href="/schedule-consultation" variant="whiteOutline">
            Schedule a Consultation
          </LinkButton>
        </div>
      </PageHero>

      <section className="py-20">
        <Container>
          <SectionHeading
            align="center"
            title="End-to-end recruitment solutions tailored to your business."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full border">
                  <step.icon className="size-6 text-navy" />
                </div>
                <p className="mt-4 text-xs font-semibold tracking-widest text-gold">
                  0{index + 1}
                </p>
                <h3 className="mt-1 font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-20">
        <Container>
          <SectionHeading gold eyebrow="Our Solutions" title="Specialist services. One accountable partner." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((solution) => (
              <Card key={solution.slug} className="shadow-none">
                <CardContent>
                  <Briefcase className="size-5 text-gold" />
                  <h3 className="mt-3 font-semibold text-navy">{solution.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{solution.short}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy py-12 text-white">
        <Container className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {EMPLOYER_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-semibold text-gold">{stat.value}</p>
              <p className="mt-1 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid overflow-hidden rounded-2xl bg-secondary lg:grid-cols-2">
          <div className="relative min-h-[280px]">
            <Image src={IMAGES.handshake} alt="Handshake" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <Sparkles className="size-6 text-gold" />
            <h2 className="mt-4 text-3xl font-semibold text-navy">
              Let&apos;s build your next great impact.
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Share a role, a team plan or a confidential search. We will come back with a clear view of the market.
            </p>
            <LinkButton href="/employers/submit-requirement" variant="gold" className="mt-6 w-fit">
              Submit a Hiring Requirement
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
