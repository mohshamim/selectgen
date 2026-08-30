import { LinkButton } from "@/components/shared/link-button";
import { Container } from "@/components/shared/section";
import { cn } from "@/lib/utils";

export function CtaBanner({
  title,
  description,
  href,
  label,
  variant = "gold",
  dark = true,
}: {
  title: string;
  description?: string;
  href: string;
  label: string;
  variant?: "gold" | "teal";
  dark?: boolean;
}) {
  return (
    <section className={cn(dark ? "bg-navy text-white" : "bg-secondary text-navy")}>
      <Container className="flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center lg:py-16">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
          {description ? (
            <p
              className={cn(
                "mt-3 text-sm leading-7",
                dark ? "text-white/70" : "text-muted-foreground"
              )}
            >
              {description}
            </p>
          ) : null}
        </div>
        <LinkButton href={href} variant={variant} size="xl">
          {label}
        </LinkButton>
      </Container>
    </section>
  );
}
