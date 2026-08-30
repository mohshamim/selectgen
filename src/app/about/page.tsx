import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Diamond,
  Handshake,
  Target,
  Users,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { CtaBanner } from "@/components/shared/cta-banner";
import { LinkButton } from "@/components/shared/link-button";
import { PageHero } from "@/components/shared/page-hero";
import { Container, SectionHeading } from "@/components/shared/section";
import { LinkedInIcon } from "@/components/shared/social-icons";
import { IMAGES, STATS } from "@/lib/constants";
import { LEADERS } from "@/lib/data/team";

export const metadata: Metadata = { title: "About Us" };

const values = [
  "Integrity",
  "Excellence",
  "Respect",
  "Passion",
  "Partnership",
];

const approach = [
  "Understand your goals",
  "Find & Assess the right talent",
  "Deliver with precision",
  "Support long-term success",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={IMAGES.boardroom}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "About Us" },
        ]}
        title={
          <>
            Talent is Your Advantage. We Make It{" "}
            <span className="text-gold">Real.</span>
          </>
        }
        description="SelectGen is a trusted talent solutions partner. We combine domain expertise, a human-first process and data-led judgement to help ambitious organisations hire well — and keep hiring well."
        features={[
          { icon: <Users className="size-4" />, label: "Human-Centred Approach" },
          { icon: <Brain className="size-4" />, label: "Domain & Industry Expertise" },
          { icon: <Target className="size-4" />, label: "Data-Led Decisions" },
          { icon: <Handshake className="size-4" />, label: "Long-Term Partnerships" },
        ]}
      />

      <section className="relative z-10 overflow-x-clip">
        <Container className="-mt-8">
        <div className="grid gap-6 rounded-2xl border bg-white px-6 py-8 shadow-xl sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-semibold text-gold">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              Our Story
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
              Driven by Purpose. Built on <span className="text-gold">Experience.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              SelectGen was founded in 2021 with a simple conviction: recruitment should feel like counsel, not a transaction. We built a specialist firm around industry depth, honest market feedback and care for both clients and professionals.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Today we partner with organisations across India, the Middle East and global markets — placing talent that performs, and staying involved after the offer is signed.
            </p>
            <LinkButton href="/about/leadership" variant="default" className="mt-8">
              Know More About Our Journey
              <ArrowRight className="size-4" />
            </LinkButton>
          </div>
          <div className="space-y-4">
            <Card className="shadow-none">
              <CardContent className="flex gap-4">
                <Target className="mt-1 size-6 text-gold" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
                    Our Mission
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    To help ambitious organisations build high-performing teams through specialist search, judgement and long-term partnership.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-none">
              <CardContent className="flex gap-4">
                <Diamond className="mt-1 size-6 text-gold" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
                    Our Values
                  </p>
                  <ul className="mt-3 space-y-2">
                    {values.map((value) => (
                      <li key={value} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="size-4 text-gold" />
                        {value}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-20">
        <Container>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              gold
              eyebrow="Leadership"
              title={
                <>
                  Experienced Leaders. <span className="text-gold">Trusted Partners.</span>
                </>
              }
            />
            <LinkButton href="/about/leadership" variant="default">
              View All Leaders
              <ArrowRight className="size-4" />
            </LinkButton>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERS.slice(0, 4).map((leader) => (
              <Card key={leader.slug} className="overflow-hidden py-0 shadow-none">
                <div className="relative h-56">
                  <Image src={leader.image} alt={leader.name} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
                </div>
                <CardContent className="py-5">
                  <h3 className="font-semibold text-navy">{leader.name}</h3>
                  <p className="text-sm text-muted-foreground">{leader.title}</p>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
                    {leader.bio}
                  </p>
                  <Link
                    href={leader.linkedin}
                    className="mt-4 inline-flex text-blue-600"
                    aria-label={`${leader.name} on LinkedIn`}
                  >
                    <LinkedInIcon className="size-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden py-24 text-white">
        <Image src={IMAGES.approach} alt="" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-navy/75" />
        <Container className="relative">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            Our Approach
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold sm:text-4xl">
            More Than Recruitment. We Build <span className="text-gold">Possibilities.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">
            A precise brief, a mapped market, a rigorous assessment and support after the hire — that is the SelectGen way.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <div className="mt-0.5 size-10 rounded-full border border-gold/50" />
                <p className="text-sm font-medium">{item}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        dark={false}
        title="Let’s build high-performing teams together. Partner with SelectGen for talent solutions that make a difference."
        href="/schedule-consultation"
        label="Schedule a Consultation"
        variant="gold"
      />
    </>
  );
}
