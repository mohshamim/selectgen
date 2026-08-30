import { Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { IMAGES, SITE } from "@/lib/constants";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={IMAGES.cityNight}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: "Contact" },
        ]}
        eyebrow="Contact"
        title={
          <>
            Let&apos;s Talk. <span className="text-gold">We&apos;re listening.</span>
          </>
        }
        description="Hiring, careers or a partnership — send a note and we will route it to the right person."
      />
      <section className="py-14">
        <Container>
          <div className="mb-10 grid gap-4 sm:grid-cols-3">
            <Info icon={<Phone className="size-4" />} label="Phone" value={SITE.phone} href={SITE.phoneHref} />
            <Info icon={<Mail className="size-4" />} label="Email" value={SITE.email} href={SITE.emailHref} />
            <Info icon={<MapPin className="size-4" />} label="Presence" value={SITE.locations} />
          </div>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}

function Info({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = href ? (
    <a href={href} className="font-medium text-navy hover:text-teal">
      {value}
    </a>
  ) : (
    <p className="font-medium text-navy">{value}</p>
  );
  return (
    <div className="rounded-xl border bg-white p-5">
      <div className="flex size-9 items-center justify-center rounded-full bg-gold/15 text-gold">
        {icon}
      </div>
      <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
      <div className="mt-1 text-sm">{content}</div>
    </div>
  );
}
