import { Suspense } from "react";

import { CvForm } from "@/components/forms/cv-form";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { IMAGES } from "@/lib/constants";

export const metadata = { title: "Submit Your CV" };

export default function SubmitCvPage() {
  return (
    <>
      <PageHero
        image={IMAGES.womanLaptop}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/professionals", label: "Job Seekers" },
          { label: "Submit Your CV" },
        ]}
        title="Submit Your CV"
        description="Share your profile with SelectGen. Our consultants will match you to roles that fit your craft and ambition."
      />
      <section className="py-14">
        <Container>
          <Suspense fallback={<p>Loading form…</p>}>
            <CvForm />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
