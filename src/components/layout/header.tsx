"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LinkButton } from "@/components/shared/link-button";
import { NAV_ITEMS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex flex-col", className)}>
      <span className="text-lg font-bold tracking-[0.2em] text-white">
        {SITE.name}
      </span>
      <span className="hidden max-w-[220px] text-[10px] leading-tight tracking-wide text-white/60 sm:block">
        {SITE.tagline}
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shrink-0 border-b border-white/10 bg-navy">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger className="inline-flex h-9 items-center gap-1 rounded-md px-2.5 text-[13px] font-medium text-white/80 outline-none hover:bg-white/5 hover:text-white data-popup-open:bg-white/5 data-popup-open:text-white">
                  {item.label}
                  <ChevronDown className="size-3.5 opacity-70" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="min-w-56">
                  {item.children.map((child) => (
                    <DropdownMenuItem
                      key={child.href}
                      className="cursor-pointer py-2"
                      render={<Link href={child.href} />}
                    >
                      <span className="flex flex-col">
                        <span>{child.label}</span>
                        {child.description ? (
                          <span className="text-xs text-muted-foreground">
                            {child.description}
                          </span>
                        ) : null}
                      </span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex h-9 items-center rounded-md px-2.5 text-[13px] font-medium text-white/80 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <LinkButton
            href="/contact"
            variant="goldOutline"
            size="xl"
            className="hidden h-10 sm:inline-flex"
          >
            <Phone className="size-4" />
            Let&apos;s Talk
          </LinkButton>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-10 items-center justify-center rounded-md text-white hover:bg-white/10 xl:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent className="w-80 bg-navy text-white">
              <SheetHeader>
                <SheetTitle className="text-white">{SITE.name}</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 overflow-y-auto px-4 pb-8">
                {NAV_ITEMS.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="text-sm font-semibold tracking-wide"
                    >
                      {item.label}
                    </Link>
                    {item.children ? (
                      <div className="ml-2 flex flex-col gap-1 border-l border-white/10 pl-3">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="py-1 text-sm text-white/70 hover:text-white"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
                <Button
                  nativeButton={false}
                  render={<Link href="/contact" onClick={() => setOpen(false)} />}
                  variant="gold"
                  size="xl"
                  className="mt-4 w-full"
                >
                  Let&apos;s Talk
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
