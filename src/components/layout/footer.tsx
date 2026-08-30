import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { LinkButton } from "@/components/shared/link-button";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/shared/social-icons";
import { FOOTER_LINKS, SITE } from "@/lib/constants";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="min-w-0">
      <h3 className="mb-4 text-xs font-semibold tracking-[0.18em] text-white/80 uppercase">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <Link
              href={link.href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto shrink-0 bg-navy text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 xl:grid-cols-6 lg:px-8">
        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex flex-col">
            <span className="text-xl font-bold tracking-[0.2em]">{SITE.name}</span>
            <span className="mt-1 text-xs text-white/55">{SITE.tagline}</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">
            {SITE.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={SITE.socials.linkedin}
              aria-label="LinkedIn"
              className="rounded-full border border-white/15 p-2 text-white/70 hover:border-gold hover:text-gold"
            >
              <LinkedInIcon className="size-4" />
            </a>
            <a
              href={SITE.socials.facebook}
              aria-label="Facebook"
              className="rounded-full border border-white/15 p-2 text-white/70 hover:border-gold hover:text-gold"
            >
              <FacebookIcon className="size-4" />
            </a>
            <a
              href={SITE.socials.instagram}
              aria-label="Instagram"
              className="rounded-full border border-white/15 p-2 text-white/70 hover:border-gold hover:text-gold"
            >
              <InstagramIcon className="size-4" />
            </a>
            <a
              href={SITE.socials.youtube}
              aria-label="YouTube"
              className="rounded-full border border-white/15 p-2 text-white/70 hover:border-gold hover:text-gold"
            >
              <YouTubeIcon className="size-4" />
            </a>
            <a
              href={SITE.emailHref}
              aria-label="Email"
              className="rounded-full border border-white/15 p-2 text-white/70 hover:border-gold hover:text-gold"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </div>

        <FooterColumn title="Employers" links={FOOTER_LINKS.employers} />
        <FooterColumn title="Job Seekers" links={FOOTER_LINKS.jobSeekers} />
        <FooterColumn title="Solutions" links={FOOTER_LINKS.solutions} />
        <div className="min-w-0 space-y-8">
          <FooterColumn title="Company" links={FOOTER_LINKS.company} />
          <FooterColumn title="Legal" links={FOOTER_LINKS.legal} />
        </div>

        <div className="min-w-0 sm:col-span-2 lg:col-span-1 xl:col-span-1">
          <h3 className="mb-4 text-xs font-semibold tracking-[0.18em] text-white/80 uppercase">
            Get in Touch
          </h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
              <a href={SITE.phoneHref} className="hover:text-white">
                {SITE.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" />
              <a href={SITE.emailHref} className="break-all hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>{SITE.locations}</span>
            </li>
          </ul>
          <LinkButton
            href="/schedule-consultation"
            variant="goldOutline"
            size="xl"
            className="mt-6 h-auto w-full max-w-full whitespace-normal px-4 py-2.5 text-center"
          >
            Schedule a Consultation
          </LinkButton>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/45">
        © {new Date().getFullYear()} SelectGen. All rights reserved.
      </div>
    </footer>
  );
}
