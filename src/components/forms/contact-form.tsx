"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactValues } from "@/lib/validations";
import { SITE } from "@/lib/constants";

const subjects = ["Hiring support", "Career enquiry", "Partnership", "Media", "Other"];

export function ContactForm() {
  const [done, setDone] = useState(false);
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      subject: "",
      message: "",
    },
  });

  if (done) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <h2 className="text-2xl font-semibold text-navy">Message sent.</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Thank you. A member of the SelectGen team will reply shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
      <form
        onSubmit={form.handleSubmit(() => {
          toast.success("Message sent.");
          setDone(true);
        })}
        className="rounded-2xl border bg-white p-6 sm:p-8"
      >
        <h2 className="text-xl font-semibold text-navy">Send us a message</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label="Full Name" error={form.formState.errors.fullName?.message}>
            <Input className="field-control" {...form.register("fullName")} />
          </Field>
          <Field label="Email" error={form.formState.errors.email?.message}>
            <Input type="email" className="field-control" {...form.register("email")} />
          </Field>
          <Field label="Phone" error={form.formState.errors.phone?.message}>
            <Input className="field-control" {...form.register("phone")} />
          </Field>
          <Field label="Company">
            <Input className="field-control" {...form.register("company")} />
          </Field>
        </div>
        <Field label="Subject" className="mt-4" error={form.formState.errors.subject?.message}>
          <Controller
            control={form.control}
            name="subject"
            render={({ field }) => (
              <Select value={field.value} onValueChange={(value) => field.onChange(value ?? "")}>
                <SelectTrigger className="field-control w-full">
                  <SelectValue placeholder="How can we help?" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <Field label="Message" className="mt-4" error={form.formState.errors.message?.message}>
          <Textarea rows={6} {...form.register("message")} />
        </Field>
        <Button type="submit" variant="gold" size="xl" className="mt-6">
          Send Message
        </Button>
      </form>
      <aside className="rounded-2xl bg-navy p-6 text-white">
        <h2 className="text-lg font-semibold">Direct contact</h2>
        <p className="mt-4 text-sm text-white/70">{SITE.phone}</p>
        <p className="text-sm text-gold">{SITE.email}</p>
        <p className="mt-4 text-sm text-white/70">{SITE.locations}</p>
      </aside>
    </div>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label className="mb-2">{label}</Label>
      {children}
      {error ? <p className="mt-1 text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
