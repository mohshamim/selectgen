import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { CtaBanner } from "@/components/shared/cta-banner";
import { LinkButton } from "@/components/shared/link-button";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { IMAGES } from "@/lib/constants";
import { SOLUTIONS } from "@/lib/data/solutions";

export const metadata = { title: "Solutions" };

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        image={IMAGES.officeTeam}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Solutions" },
        ]}
        eyebrow="Talent Solutions"
        title={
          <>
            Specialist Solutions. <span className="text-gold">Measurable Impact.</span>
          </>
        }
        description="Permanent, contract, executive search, RPO, verification and global mobility — one accountable partner."
      />
      <section className="py-16">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((solution) => (
            <Link key={solution.slug} href={`/solutions/${solution.slug}`}>
              <Card className="h-full shadow-none transition-shadow hover:shadow-md">
                <CardContent>
                  <Briefcase className="size-5 text-gold" />
                  <h2 className="mt-3 text-lg font-semibold text-navy">{solution.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{solution.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-teal">
                    Learn more <ArrowRight className="size-3.5" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </Container>
        <div className="mt-10 flex justify-center">
          <LinkButton href="/employers/submit-requirement" variant="gold">
            Submit a Hiring Requirement
          </LinkButton>
        </div>
      </section>
      <CtaBanner
        title="Not sure which solution fits?"
        description="A short conversation usually clarifies more than a long RFP."
        href="/schedule-consultation"
        label="Schedule a Consultation"
      />
    </>
  );
}
