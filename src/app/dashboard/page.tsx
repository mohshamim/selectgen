import { LinkButton } from "@/components/shared/link-button";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";

export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Dashboard" },
        ]}
        title="Candidate dashboard"
        description="Accounts are coming next. For now, browse jobs or submit a CV — your consultant will still receive it."
      />
      <section className="py-16">
        <Container className="max-w-xl rounded-2xl border bg-white p-8 text-center">
          <p className="text-sm text-muted-foreground">
            Sign-in, saved jobs sync and application tracking will live here. This demo keeps everything
            in-session so you can explore the product experience without creating an account.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <LinkButton href="/jobs" variant="teal">
              Browse Open Jobs
            </LinkButton>
            <LinkButton href="/submit-cv" variant="outline" className="rounded-full">
              Submit Your CV
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
