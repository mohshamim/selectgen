"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { toast } from "sonner";
import { Clock, Phone, Video } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { consultationSchema, type ConsultationValues } from "@/lib/validations";
import { SITE } from "@/lib/constants";

const helpOptions = [
  "Permanent hiring",
  "Executive search",
  "Contract staffing",
  "RPO",
  "Career discussion",
  "Something else",
];
const times = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];

export function ConsultationForm() {
  const [done, setDone] = useState(false);
  const form = useForm<ConsultationValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      jobTitle: "",
      helpWith: "",
      preferredDate: "",
      preferredTime: "",
      additional: "",
      consent: false,
    },
  });

  if (done) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <h2 className="text-2xl font-semibold text-navy">You&apos;re booked.</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          We&apos;ll send a calendar invite to your work email. If anything changes, reply to that invite or call us.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_0.7fr]">
      <form
        onSubmit={form.handleSubmit(() => {
          toast.success("Consultation scheduled.");
          setDone(true);
        })}
        className="rounded-2xl border bg-white p-6 sm:p-8"
      >
        <h2 className="text-xl font-semibold text-navy">Book Your Consultation</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label="Full Name" error={form.formState.errors.fullName?.message}>
            <Input className="field-control" {...form.register("fullName")} />
          </Field>
          <Field label="Work Email" error={form.formState.errors.email?.message}>
            <Input type="email" className="field-control" {...form.register("email")} />
          </Field>
          <Field label="Phone Number" error={form.formState.errors.phone?.message}>
            <Input className="field-control" {...form.register("phone")} />
          </Field>
          <Field label="Company Name" error={form.formState.errors.company?.message}>
            <Input className="field-control" {...form.register("company")} />
          </Field>
          <Field label="Job Title" error={form.formState.errors.jobTitle?.message}>
            <Input className="field-control" {...form.register("jobTitle")} />
          </Field>
          <Field label="I am looking for help with" error={form.formState.errors.helpWith?.message}>
            <Controller
              control={form.control}
              name="helpWith"
              render={({ field }) => (
                <Select value={field.value} onValueChange={(value) => field.onChange(value ?? "")}>
                  <SelectTrigger className="field-control w-full">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {helpOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </Field>
          <Field label="Preferred Date" error={form.formState.errors.preferredDate?.message}>
            <Input type="date" className="field-control" {...form.register("preferredDate")} />
          </Field>
          <Field label="Preferred Time" error={form.formState.errors.preferredTime?.message}>
            <Controller
              control={form.control}
              name="preferredTime"
              render={({ field }) => (
                <Select value={field.value} onValueChange={(value) => field.onChange(value ?? "")}>
                  <SelectTrigger className="field-control w-full">
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    {times.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </Field>
        </div>
        <Field label="Additional Information" className="mt-4">
          <Textarea rows={4} {...form.register("additional")} />
        </Field>
        <label className="mt-4 flex items-start gap-2 text-sm">
          <Controller
            control={form.control}
            name="consent"
            render={({ field }) => (
              <Checkbox
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
              />
            )}
          />
          I agree to the privacy policy.
        </label>
        {form.formState.errors.consent ? (
          <p className="mt-1 text-sm text-destructive">{form.formState.errors.consent.message}</p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="button" variant="outline" size="xl" className="rounded-lg" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" variant="teal" size="xl">
            Schedule Consultation
          </Button>
        </div>
      </form>

      <aside className="space-y-5">
        <div className="rounded-2xl border bg-white p-6">
          <h2 className="font-semibold text-navy">Choose a time that works for you</h2>
          <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <Clock className="size-4 text-teal" /> 30–45 minute session
            </li>
            <li className="flex gap-3">
              <Video className="size-4 text-teal" /> Virtual or phone call
            </li>
            <li className="flex gap-3">
              <Phone className="size-4 text-teal" /> Personalised, no obligation
            </li>
          </ul>
        </div>
        <div className="rounded-2xl bg-secondary p-6">
          <h3 className="font-semibold text-navy">Have questions?</h3>
          <p className="mt-2 text-sm">
            <a href={SITE.phoneHref} className="font-medium text-navy">
              {SITE.phone}
            </a>
          </p>
          <p className="text-sm">
            <a href={SITE.emailHref} className="text-teal">
              {SITE.email}
            </a>
          </p>
        </div>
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
