import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { IMAGES } from "@/lib/constants";
import { SOLUTIONS, getSolution } from "@/lib/data/solutions";

export function generateStaticParams() {
  return SOLUTIONS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: getSolution(slug)?.title ?? "Solution" };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  return (
    <>
      <PageHero
        image={IMAGES.officeTeam}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/solutions", label: "Solutions" },
          { label: solution.title },
        ]}
        eyebrow="Solution"
        title={solution.title}
        description={solution.summary}
      />
      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-navy">What you get</h2>
            <ul className="mt-5 space-y-3">
              {solution.outcomes.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-6 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {solution.process.map((step, index) => (
              <div key={step.title} className="rounded-xl border p-5">
                <p className="text-xs font-semibold tracking-widest text-gold">0{index + 1}</p>
                <h3 className="mt-2 font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CtaBanner
        title={`Start a ${solution.title.toLowerCase()} conversation.`}
        href="/employers/submit-requirement"
        label="Submit a Hiring Requirement"
      />
    </>
  );
}
