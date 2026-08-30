import Image from "next/image";
import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";
import { CtaBanner } from "@/components/shared/cta-banner";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { LinkedInIcon } from "@/components/shared/social-icons";
import { IMAGES } from "@/lib/constants";
import { LEADERS } from "@/lib/data/team";

export const metadata = {
  title: "Leadership",
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        image={IMAGES.officeTeam}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About Us" },
          { label: "Leadership" },
        ]}
        eyebrow="Leadership"
        title={
          <>
            Experienced Leaders. <span className="text-gold">Trusted Partners.</span>
          </>
        }
        description="The people behind SelectGen — operators, search specialists and client partners who still do the work."
      />
      <section className="py-16">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LEADERS.map((leader) => (
            <Card key={leader.slug} className="overflow-hidden py-0 shadow-none">
              <div className="relative h-64">
                <Image src={leader.image} alt={leader.name} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 33vw" />
              </div>
              <CardContent className="py-6">
                <h2 className="text-lg font-semibold text-navy">{leader.name}</h2>
                <p className="text-sm text-muted-foreground">{leader.title}</p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{leader.bio}</p>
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
        </Container>
      </section>
      <CtaBanner
        title="Want to work with this team?"
        description="Tell us about a hiring need or a career move."
        href="/contact"
        label="Let's Talk"
      />
    </>
  );
}
