import { Compass, Handshake, LineChart, ShieldCheck } from "lucide-react";

import { ConsultationForm } from "@/components/forms/consultation-form";
import { GlobeGraphic } from "@/components/shared/globe-graphic";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { IMAGES } from "@/lib/constants";

export const metadata = { title: "Schedule a Consultation" };

export default function ConsultationPage() {
  return (
    <>
      <PageHero
        image={IMAGES.consultation}
        overlay="absolute inset-0 bg-navy/85"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Schedule a Consultation" },
        ]}
        eyebrow="Schedule a Consultation"
        title={
          <>
            Let&apos;s Build What&apos;s Next. <span className="text-teal">Together.</span>
          </>
        }
        features={[
          { icon: <Compass className="size-4" />, label: "Expert Guidance" },
          { icon: <Handshake className="size-4" />, label: "Tailored Solutions" },
          { icon: <LineChart className="size-4" />, label: "Business Impact" },
          { icon: <ShieldCheck className="size-4" />, label: "No Obligation" },
        ]}
      >
        <GlobeGraphic className="pointer-events-none absolute right-10 top-8 hidden h-72 w-72 opacity-70 lg:block" />
      </PageHero>
      <section className="py-14">
        <Container>
          <ConsultationForm />
        </Container>
      </section>
      <section className="border-t bg-secondary py-10">
        <Container>
          <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
            Trusted by organisations across industries.
          </p>
          <div className="grid grid-cols-2 gap-6 opacity-50 sm:grid-cols-3 lg:grid-cols-6">
            {["NORTHWIND", "ACME", "VERTEX", "LUMEN", "ORBIT", "PINNACLE"].map((name) => (
              <div
                key={name}
                className="flex h-12 items-center justify-center rounded-md border bg-white text-xs font-semibold tracking-[0.2em] text-navy"
              >
                {name}
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
