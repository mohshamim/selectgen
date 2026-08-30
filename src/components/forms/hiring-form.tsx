"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { toast } from "sonner";
import { CalendarClock, Search, Users, Handshake } from "lucide-react";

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
import { LinkButton } from "@/components/shared/link-button";
import { hiringSchema, type HiringValues } from "@/lib/validations";

const experience = ["0-2 Years", "3-5 Years", "6-8 Years", "8+ Years"];
const departments = ["Engineering", "Product", "Finance", "People", "Sales", "Operations"];
const employment = ["Permanent", "Contract", "Fixed Term"];

export function HiringForm() {
  const [done, setDone] = useState(false);
  const form = useForm<HiringValues>({
    resolver: zodResolver(hiringSchema),
    defaultValues: {
      jobTitle: "",
      experience: "",
      department: "",
      employmentType: "",
      location: "",
      skills: "",
      positions: "1",
      joinDate: "",
      description: "",
      additional: "",
    },
  });

  if (done) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        <h2 className="text-2xl font-semibold text-navy">Requirement received.</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          A consultant will review your brief and come back with a market view and next steps.
        </p>
        <LinkButton href="/schedule-consultation" variant="gold" className="mt-6">
          Schedule a Consultation
        </LinkButton>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_0.7fr]">
      <form
        onSubmit={form.handleSubmit(() => {
          toast.success("Hiring requirement submitted.");
          setDone(true);
        })}
        className="rounded-2xl border bg-white p-6 sm:p-8"
      >
        <h2 className="text-xl font-semibold text-navy">Tell us about your hiring need</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label="Job Title" error={form.formState.errors.jobTitle?.message}>
            <Input className="field-control" {...form.register("jobTitle")} />
          </Field>
          <SelectField
            label="Experience Required"
            error={form.formState.errors.experience?.message}
            control={form.control}
            name="experience"
            options={experience}
          />
          <SelectField
            label="Department"
            error={form.formState.errors.department?.message}
            control={form.control}
            name="department"
            options={departments}
          />
          <SelectField
            label="Employment Type"
            error={form.formState.errors.employmentType?.message}
            control={form.control}
            name="employmentType"
            options={employment}
          />
          <Field label="Location" error={form.formState.errors.location?.message}>
            <Input className="field-control" {...form.register("location")} />
          </Field>
          <Field label="Key Skills" error={form.formState.errors.skills?.message}>
            <Input className="field-control" {...form.register("skills")} />
          </Field>
          <Field label="No. of Positions" error={form.formState.errors.positions?.message}>
            <Input type="number" min={1} className="field-control" {...form.register("positions")} />
          </Field>
          <Field label="Target Join Date">
            <Input type="date" className="field-control" {...form.register("joinDate")} />
          </Field>
        </div>
        <Field label="Job Description" className="mt-4" error={form.formState.errors.description?.message}>
          <Textarea rows={5} {...form.register("description")} />
        </Field>
        <Field label="Additional Information" className="mt-4">
          <Textarea rows={3} {...form.register("additional")} />
        </Field>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="button" variant="outline" size="xl" className="rounded-lg" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" variant="teal" size="xl">
            Submit Requirement
          </Button>
        </div>
      </form>

      <aside className="space-y-5">
        <div className="rounded-2xl border bg-white p-6">
          <h2 className="font-semibold text-navy">What happens next?</h2>
          <ol className="mt-5 space-y-4">
            {[
              { icon: Search, title: "Review", text: "We calibrate the brief within one business day." },
              { icon: Users, title: "Source", text: "Mapped search plus specialist networks." },
              { icon: CalendarClock, title: "Interview", text: "Shortlists with insight, not just CVs." },
              { icon: Handshake, title: "Support", text: "Offer, onboarding and 90-day follow-through." },
            ].map((step) => (
              <li key={step.title} className="flex gap-3">
                <div className="flex size-9 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <step.icon className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy">{step.title}</p>
                  <p className="text-sm text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl bg-navy p-6 text-white">
          <p className="text-sm text-gold">Need immediate assistance?</p>
          <h3 className="mt-2 text-lg font-semibold">Talk to a consultant today.</h3>
          <LinkButton href="/schedule-consultation" variant="gold" className="mt-5">
            Schedule a Consultation
          </LinkButton>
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

function SelectField({
  label,
  error,
  control,
  name,
  options,
}: {
  label: string;
  error?: string;
  control: ReturnType<typeof useForm<HiringValues>>["control"];
  name: "experience" | "department" | "employmentType";
  options: string[];
}) {
  return (
    <Field label={label} error={error}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Select value={field.value} onValueChange={(value) => field.onChange(value ?? "")}>
            <SelectTrigger className="field-control w-full">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              {options.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </Field>
  );
}
