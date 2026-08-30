import { CheckCircle2, Compass, Handshake, Search, Sparkles } from "lucide-react";

import { LinkButton } from "@/components/shared/link-button";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";

const steps = [
  { title: "Profile Review", text: "A consultant reviews your experience and preferences.", icon: Search },
  { title: "Best Match", text: "We map you to live and upcoming specialist roles.", icon: Compass },
  { title: "Consultant Connect", text: "A conversation to align on fit, timing and confidentiality.", icon: Handshake },
  { title: "Career Opportunities", text: "Introductions when the brief and the person both make sense.", icon: Sparkles },
];

export const metadata = { title: "CV Submitted" };

export default function CvSuccessPage() {
  return (
    <>
      <PageHero
        align="center"
        title={
          <span className="inline-flex flex-col items-center gap-4">
            <CheckCircle2 className="size-16 text-teal" />
            Thank You! Your CV Has Been Submitted.
          </span>
        }
        description="We've received your profile. A SelectGen consultant will be in touch if there is a strong match — or if we need anything further."
      />
      <section className="py-16">
        <Container className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <h2 className="text-2xl font-semibold text-navy">What happens next?</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <div key={step.title} className="text-center">
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-teal/40 text-teal">
                    <step.icon className="size-6" />
                  </div>
                  <p className="mt-3 text-xs font-semibold text-teal">0{index + 1}</p>
                  <h3 className="mt-1 font-semibold text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <LinkButton href="/jobs" variant="teal">
                Browse Open Jobs
              </LinkButton>
              <LinkButton href="/dashboard" variant="outline" className="rounded-full">
                Go to Dashboard
              </LinkButton>
            </div>
          </div>
          <aside className="rounded-2xl border bg-white p-6">
            <h2 className="font-semibold text-navy">Tips to increase your chances</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>Keep your profile updated as your scope changes.</li>
              <li>Be responsive — the best roles move quickly.</li>
              <li>Be clear about location, notice period and compensation range.</li>
              <li>Tell us what you do not want. It saves everyone time.</li>
            </ul>
          </aside>
        </Container>
      </section>
    </>
  );
}
