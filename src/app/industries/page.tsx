import Link from "next/link";
import { Cpu, HeartPulse, Landmark, Shield, ShoppingBag, Users } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { IMAGES } from "@/lib/constants";
import { INDUSTRIES_DATA } from "@/lib/data/industries";

const icons = [Cpu, Users, Landmark, HeartPulse, Shield, ShoppingBag];

export const metadata = { title: "Industries" };

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        image={IMAGES.cityNight}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Industries" },
        ]}
        eyebrow="Industry Expertise"
        title={
          <>
            Domain depth. <span className="text-gold">Better hires.</span>
          </>
        }
        description="We hire inside the markets we know — technology, consulting, financial services, healthcare, cybersecurity and ecommerce."
      />
      <section className="py-16">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_DATA.map((industry, index) => {
            const Icon = icons[index] ?? Cpu;
            return (
              <Link key={industry.slug} href={`/industries/${industry.slug}`}>
                <Card className="h-full shadow-none hover:shadow-md">
                  <CardContent>
                    <Icon className="size-6 text-gold" />
                    <h2 className="mt-3 text-lg font-semibold text-navy">{industry.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{industry.short}</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </Container>
      </section>
      <CtaBanner
        title="Hiring in one of these markets?"
        href="/employers/submit-requirement"
        label="Submit a Hiring Requirement"
      />
    </>
  );
}
