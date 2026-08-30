import Image from "next/image";
import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { IMAGES } from "@/lib/constants";
import { INSIGHTS } from "@/lib/data/insights";

export const metadata = { title: "Insights" };

export default function InsightsPage() {
  return (
    <>
      <PageHero
        image={IMAGES.boardroom}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Insights" },
        ]}
        eyebrow="Insights & Resources"
        title={
          <>
            Insights that keep you <span className="text-gold">ahead.</span>
          </>
        }
        description="Hiring trends, leadership notes and market signals from the SelectGen team."
      />
      <section className="py-16">
        <Container className="grid gap-6 lg:grid-cols-3">
          {INSIGHTS.map((insight) => (
            <Link key={insight.slug} href={`/insights/${insight.slug}`} className="group">
              <Card className="h-full overflow-hidden py-0 shadow-none">
                <div className="relative h-44">
                  <Image src={insight.image} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" />
                </div>
                <CardContent className="py-5">
                  <p className="text-xs text-muted-foreground">
                    {insight.category} · {insight.date}
                  </p>
                  <h2 className="mt-2 font-semibold text-navy group-hover:text-teal">
                    {insight.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{insight.excerpt}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
          <Card className="bg-secondary shadow-none">
            <CardContent>
              <h2 className="text-lg font-semibold text-navy">Subscribe</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                One thoughtful note a month. No noise.
              </p>
              <NewsletterForm />
            </CardContent>
          </Card>
        </Container>
      </section>
    </>
  );
}
