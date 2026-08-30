import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { INSIGHTS, getInsight } from "@/lib/data/insights";

export function generateStaticParams() {
  return INSIGHTS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: getInsight(slug)?.title ?? "Insight" };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) notFound();

  return (
    <>
      <PageHero
        image={insight.image}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/insights", label: "Insights" },
          { label: insight.title },
        ]}
        eyebrow={insight.category}
        title={insight.title}
        description={`${insight.date} · SelectGen Insights`}
      />
      <article className="py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_280px]">
          <div className="max-w-3xl">
            <div className="relative mb-8 h-64 overflow-hidden rounded-2xl">
              <Image src={insight.image} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 768px" />
            </div>
            <div className="space-y-5 text-base leading-8 text-muted-foreground">
              {insight.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <aside>
            <h2 className="font-semibold text-navy">More insights</h2>
            <ul className="mt-4 space-y-3">
              {INSIGHTS.filter((item) => item.slug !== insight.slug).map((item) => (
                <li key={item.slug}>
                  <Link href={`/insights/${item.slug}`} className="text-sm hover:text-teal">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </article>
    </>
  );
}
