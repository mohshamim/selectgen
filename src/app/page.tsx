import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Cpu,
  Globe2,
  HeartPulse,
  Landmark,
  Quote,
  Shield,
  ShoppingBag,
  Trophy,
  Users,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/shared/fade-in";
import { GlobeGraphic } from "@/components/shared/globe-graphic";
import { LinkButton } from "@/components/shared/link-button";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import { Container, SectionHeading } from "@/components/shared/section";
import { IMAGES, STATS } from "@/lib/constants";
import { INDUSTRIES_DATA } from "@/lib/data/industries";
import { INSIGHTS } from "@/lib/data/insights";
import { SOLUTIONS } from "@/lib/data/solutions";
import { TESTIMONIALS } from "@/lib/data/team";

const industryIcons = [Cpu, Users, Landmark, HeartPulse, Shield, ShoppingBag];
const statIcons = [Trophy, Building2, Globe2, Briefcase];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <Image
          src={IMAGES.homeHero}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <GlobeGraphic className="pointer-events-none absolute right-0 top-8 hidden h-[480px] w-[480px] opacity-80 lg:block" />
        <Container className="relative grid min-h-[78vh] items-center py-20 lg:grid-cols-2">
          <FadeIn>
            <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">
              Global Talent Solutions
            </p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Building High-Performing Teams for Ambitious{" "}
              <span className="text-gold">Businesses.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75">
              SelectGen partners with organisations across technology, consulting
              and digital transformation to find exceptional talent — and keep it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/employers" variant="gold">
                Hire Exceptional Talent
                <ArrowRight className="size-4" />
              </LinkButton>
              <LinkButton href="/jobs" variant="whiteOutline">
                Explore Career Opportunities
                <ArrowRight className="size-4" />
              </LinkButton>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-white/70">
              <CheckCircle2 className="size-4 text-gold" />
              Trusted by organisations across India, the Middle East and global markets
            </p>
          </FadeIn>
        </Container>
      </section>

      <section className="relative z-10 overflow-x-clip">
        <Container className="-mt-10">
        <div className="grid gap-6 rounded-2xl border bg-white px-6 py-8 shadow-xl sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => {
            const Icon = statIcons[index] ?? Briefcase;
            return (
            <div key={stat.label} className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy text-gold">
                <Icon className="size-5" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-navy">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
            );
          })}
        </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            align="center"
            gold
            eyebrow="Our Talent Solutions"
            title="Specialist Solutions. Measurable Impact."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((solution) => (
              <Link key={solution.slug} href={`/solutions/${solution.slug}`}>
                <Card className="h-full border-border/80 shadow-none transition-shadow hover:shadow-md">
                  <CardContent className="pt-2">
                    <div className="mb-4 flex size-11 items-center justify-center rounded-full border text-navy">
                      <Building2 className="size-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-navy">{solution.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {solution.short}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <LinkButton href="/solutions" variant="default" size="xl">
              Explore All Solutions
              <ArrowRight className="size-4" />
            </LinkButton>
          </div>
        </Container>
      </section>

      <section className="relative grid overflow-hidden lg:grid-cols-2">
        <div className="relative min-h-[420px] bg-navy px-6 py-16 text-white sm:px-10 lg:px-16">
          <Image src={IMAGES.cityNight} alt="" fill className="object-cover opacity-40" sizes="50vw" />
          <div className="relative max-w-lg">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              For Employers
            </p>
            <h2 className="mt-3 text-3xl font-semibold">
              We help you build teams that <span className="text-gold">drive impact.</span>
            </h2>
            <ul className="mt-6 space-y-3 text-sm text-white/80">
              {[
                "Access specialist talent networks",
                "Quality shortlists, not CV dumps",
                "A partner beyond placement",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <LinkButton href="/employers/submit-requirement" variant="gold" className="mt-8">
              Submit a Hiring Requirement
            </LinkButton>
          </div>
        </div>
        <div className="relative min-h-[420px] bg-secondary px-6 py-16 sm:px-10 lg:px-16">
          <div className="relative z-10 max-w-lg">
            <p className="text-xs font-semibold tracking-[0.22em] text-blue-600 uppercase">
              For Professionals
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-navy">
              Find opportunities that move your career forward.
            </h2>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {[
                "Curated, confidential opportunities",
                "Career guidance from specialist consultants",
                "Roles that match your ambition",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 text-blue-600" />
                  {item}
                </li>
              ))}
            </ul>
            <LinkButton href="/jobs" variant="default" className="mt-8 bg-blue-600 hover:bg-blue-700">
              Explore Job Opportunities
            </LinkButton>
          </div>
          <Image
            src={IMAGES.professionalMan}
            alt="Professional holding a laptop"
            width={320}
            height={420}
            className="pointer-events-none absolute right-0 bottom-0 hidden h-[90%] w-auto object-contain lg:block"
          />
        </div>
        <div className="absolute top-1/2 left-1/2 z-20 hidden size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-navy text-xl font-bold text-gold shadow-xl lg:flex">
          S
        </div>
      </section>

      <section className="py-16">
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              Industry Expertise
            </p>
            <div className="mt-6 flex flex-wrap gap-6">
              {INDUSTRIES_DATA.map((industry, index) => {
                const Icon = industryIcons[index] ?? Globe2;
                return (
                  <Link
                    key={industry.slug}
                    href={`/industries/${industry.slug}`}
                    className="flex w-28 flex-col items-center gap-2 text-center"
                  >
                    <div className="flex size-14 items-center justify-center rounded-full border">
                      <Icon className="size-5 text-navy" />
                    </div>
                    <span className="text-xs font-medium text-navy">{industry.title}</span>
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="max-w-sm">
            <p className="text-2xl font-semibold text-navy">
              Let&apos;s build what&apos;s next. Together.
            </p>
            <LinkButton href="/schedule-consultation" variant="default" className="mt-5">
              Schedule a Consultation
            </LinkButton>
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-20">
        <Container>
          <div className="mb-10 flex items-end justify-between gap-4">
            <SectionHeading
              gold
              eyebrow="Insights & Resources"
              title="Insights that keep you ahead."
            />
            <Link href="/insights" className="hidden text-sm font-medium text-blue-600 sm:block">
              View all insights →
            </Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-4">
            {INSIGHTS.slice(0, 3).map((insight) => (
              <Link key={insight.slug} href={`/insights/${insight.slug}`} className="group">
                <Card className="h-full overflow-hidden py-0 shadow-none">
                  <div className="relative h-40">
                    <Image src={insight.image} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 25vw" />
                    {insight.trending ? (
                      <span className="absolute top-3 left-3 rounded-full bg-gold px-2 py-0.5 text-[10px] font-semibold text-navy">
                        TRENDING
                      </span>
                    ) : null}
                  </div>
                  <CardContent className="py-5">
                    <p className="text-xs text-muted-foreground">{insight.date}</p>
                    <h3 className="mt-2 font-semibold text-navy group-hover:text-teal">
                      {insight.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                      {insight.excerpt}
                    </p>
                    <span className="mt-3 inline-block text-sm font-medium text-blue-600">
                      Read More →
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
            <Card className="bg-muted shadow-none">
              <CardContent>
                <h3 className="text-lg font-semibold text-navy">Subscribe to our insights</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Hiring trends, leadership notes and market signals — once a month.
                </p>
                <NewsletterForm />
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            align="center"
            gold
            eyebrow="Success Stories"
            title="What our clients say."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <Card key={item.name} className="shadow-none">
                <CardContent>
                  <Quote className="size-8 text-blue-600/80" />
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.quote}</p>
                  <div className="mt-6 flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={item.image} alt={item.name} />
                      <AvatarFallback>{item.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-navy">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy py-16 text-white">
        <Image src={IMAGES.officeTeam} alt="" fill className="object-cover opacity-25" sizes="100vw" />
        <Container className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="max-w-2xl text-3xl font-semibold">
            Ready to build your next great team? Let&apos;s start a conversation and create impact together.
          </h2>
          <LinkButton href="/contact" variant="gold">
            Let&apos;s Talk
          </LinkButton>
        </Container>
      </section>
    </>
  );
}
