import { LinkButton } from "@/components/shared/link-button";
import { Container } from "@/components/shared/section";

export default function NotFound() {
  return (
    <section className="bg-navy py-28 text-white">
      <Container className="max-w-xl text-center">
        <p className="text-sm tracking-[0.2em] text-gold uppercase">404</p>
        <h1 className="mt-3 text-4xl font-semibold">Page not found</h1>
        <p className="mt-4 text-white/70">
          That link doesn&apos;t match a SelectGen page. Try the job board or the home page.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <LinkButton href="/" variant="gold">
            Go home
          </LinkButton>
          <LinkButton href="/jobs" variant="whiteOutline">
            Browse jobs
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
