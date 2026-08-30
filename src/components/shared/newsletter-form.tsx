"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { newsletterSchema } from "@/lib/validations";

export function NewsletterForm() {
  const [email, setEmail] = useState("");

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Enter a valid email");
      return;
    }
    toast.success("You're subscribed. We'll send the next insight your way.");
    setEmail("");
  }

  return (
    <form onSubmit={onSubmit} className="relative mt-4">
      <Input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Work email"
        className="h-12 rounded-full bg-white pr-12"
        aria-label="Email address"
      />
      <Button
        type="submit"
        size="icon"
        className="absolute top-1 right-1 size-10 rounded-full bg-navy text-white hover:bg-navy/90"
        aria-label="Subscribe"
      >
        <ArrowRight />
      </Button>
    </form>
  );
}
