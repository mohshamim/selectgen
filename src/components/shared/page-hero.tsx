import Image from "next/image";
import type { ReactNode } from "react";

import { PageBreadcrumbs, type Crumb } from "@/components/shared/page-breadcrumbs";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
  children,
  features,
  overlay = "hero-overlay",
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: Crumb[];
  image?: string;
  children?: ReactNode;
  features?: { icon: ReactNode; label: string }[];
  overlay?: string;
  align?: "left" | "center";
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      ) : null}
      <div className={cn("absolute inset-0", overlay)} />
      <div
        className={cn(
          "relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-12",
          align === "center" && "text-center"
        )}
      >
        {breadcrumbs ? (
          <div className={cn("mb-8", align === "center" && "flex justify-center")}>
            <PageBreadcrumbs items={breadcrumbs} light />
          </div>
        ) : null}
        {eyebrow ? (
          <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
          {title}
        </h1>
        {description ? (
          <div className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            {description}
          </div>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
      {features?.length ? (
        <div className="relative border-t border-white/10 bg-navy/70 backdrop-blur-sm">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {features.map((feature) => (
              <div key={feature.label} className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                  {feature.icon}
                </div>
                <p className="text-sm font-medium text-white/90">{feature.label}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
