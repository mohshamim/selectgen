import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";

export const metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Terms of Use" },
        ]}
        title="Terms of Use"
        description="The conditions that govern use of the SelectGen website."
      />
      <section className="py-16">
        <Container className="max-w-3xl space-y-6 text-sm leading-7 text-muted-foreground">
          <p>
            This website is provided for demonstration and information. Job listings, statistics and form
            submissions are simulated. They are not a live offer of employment or a binding client engagement.
          </p>
          <h2 className="text-lg font-semibold text-navy">Accuracy</h2>
          <p>
            We take care with content, but sample roles and case studies may be illustrative. Always confirm
            details with a SelectGen consultant in a live engagement.
          </p>
          <h2 className="text-lg font-semibold text-navy">Acceptable use</h2>
          <p>
            Do not misuse the site, attempt unauthorised access, or submit information you are not entitled
            to share.
          </p>
        </Container>
      </section>
    </>
  );
}
