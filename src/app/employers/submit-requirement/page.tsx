import { Handshake, Network, ShieldCheck, Users } from "lucide-react";

import { HiringForm } from "@/components/forms/hiring-form";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { IMAGES } from "@/lib/constants";

export const metadata = { title: "Submit a Hiring Requirement" };

export default function SubmitRequirementPage() {
  return (
    <>
      <PageHero
        image={IMAGES.handshake}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/employers", label: "Employers" },
          { label: "Submit a Hiring Requirement" },
        ]}
        eyebrow="Submit a Hiring Requirement"
        title={
          <>
            Find the Right Talent. Faster. <span className="text-teal">Smarter. Better.</span>
          </>
        }
        features={[
          { icon: <Network className="size-4" />, label: "Access to Specialist Talent" },
          { icon: <Users className="size-4" />, label: "Quality Candidates" },
          { icon: <Handshake className="size-4" />, label: "Consultative Approach" },
          { icon: <ShieldCheck className="size-4" />, label: "Partner Beyond Placement" },
        ]}
      />
      <section className="py-14">
        <Container>
          <HiringForm />
        </Container>
      </section>
    </>
  );
}
