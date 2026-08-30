import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { SITE } from "@/lib/constants";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Privacy Policy" },
        ]}
        title="Privacy Policy"
        description="How SelectGen collects, uses and protects personal information."
      />
      <section className="py-16">
        <Container className="max-w-3xl space-y-6 text-sm leading-7 text-muted-foreground">
          <p>
            This is a demonstration website. In a live environment, SelectGen would process candidate and
            client information to provide recruitment services, communicate about roles and improve our work.
          </p>
          <h2 className="text-lg font-semibold text-navy">What we collect</h2>
          <p>
            Name, contact details, CV contents, role preferences and any information you choose to share in
            forms on this site. Forms on this demo do not persist data to a server.
          </p>
          <h2 className="text-lg font-semibold text-navy">How we use it</h2>
          <p>
            To assess fit for opportunities, contact you about roles or hiring needs, and operate our
            business. We do not sell personal information.
          </p>
          <h2 className="text-lg font-semibold text-navy">Contact</h2>
          <p>
            Questions: <a href={SITE.emailHref}>{SITE.email}</a>
          </p>
        </Container>
      </section>
    </>
  );
}
