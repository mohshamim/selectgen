"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ShieldCheck, Sparkles, Upload, Users, Zap } from "lucide-react";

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
import { LinkButton } from "@/components/shared/link-button";
import { cvSchema, type CvValues } from "@/lib/validations";

const experienceOptions = ["0-2 Years", "3-5 Years", "6-8 Years", "8+ Years"];

export function CvForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const form = useForm<CvValues>({
    resolver: zodResolver(cvSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      experience: "",
      currentTitle: params.get("title") ?? "",
      additional: params.get("job")
        ? `Applying for: ${params.get("title") ?? params.get("job")}`
        : "",
      consent: false,
    },
  });

  function onFile(file?: File) {
    if (!file) return;
    const ok = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!ok.includes(file.type) && !/\.(pdf|doc|docx)$/i.test(file.name)) {
      setFileError("Please upload a PDF, DOC or DOCX file.");
      return;
    }
    setFileError(null);
    setFileName(file.name);
  }

  function onSubmit() {
    if (!fileName) {
      setFileError("Please attach your CV.");
      return;
    }
    router.push("/submit-cv/success");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="rounded-2xl border bg-white p-6 sm:p-8"
      >
        <h2 className="text-xl font-semibold text-navy">Your Information</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label="Full Name" error={form.formState.errors.fullName?.message}>
            <Input className="field-control" {...form.register("fullName")} />
          </Field>
          <Field label="Email" error={form.formState.errors.email?.message}>
            <Input type="email" className="field-control" {...form.register("email")} />
          </Field>
          <Field label="Phone" error={form.formState.errors.phone?.message}>
            <Input className="field-control" placeholder="+91" {...form.register("phone")} />
          </Field>
          <Field label="Current Location" error={form.formState.errors.location?.message}>
            <Input className="field-control" {...form.register("location")} />
          </Field>
          <Field label="Total Experience" error={form.formState.errors.experience?.message}>
            <Controller
              control={form.control}
              name="experience"
              render={({ field }) => (
                <Select value={field.value} onValueChange={(value) => field.onChange(value ?? "")}>
                  <SelectTrigger className="field-control w-full">
                    <SelectValue placeholder="Select experience" />
                  </SelectTrigger>
                  <SelectContent>
                    {experienceOptions.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </Field>
          <Field label="Current Job Title" error={form.formState.errors.currentTitle?.message}>
            <Input className="field-control" {...form.register("currentTitle")} />
          </Field>
        </div>

        <h3 className="mt-8 text-lg font-semibold text-navy">Upload Your CV</h3>
        <label
          className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-10 text-center"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            onFile(event.dataTransfer.files[0]);
          }}
        >
          <Upload className="size-8 text-teal" />
          <p className="mt-3 text-sm text-muted-foreground">
            Drag and drop your CV here, or
          </p>
          <span className="mt-3 inline-flex rounded-full bg-teal px-4 py-2 text-sm font-medium text-white">
            Choose File
          </span>
          <p className="mt-2 text-xs text-muted-foreground">PDF, DOC, DOCX</p>
          {fileName ? <p className="mt-2 text-sm font-medium text-navy">{fileName}</p> : null}
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            className="sr-only"
            onChange={(event) => onFile(event.target.files?.[0])}
          />
        </label>
        {fileError ? <p className="mt-2 text-sm text-destructive">{fileError}</p> : null}

        <Field label="Additional Information" className="mt-6">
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
          I agree to the privacy policy and consent to SelectGen processing my data for recruitment.
        </label>
        {form.formState.errors.consent ? (
          <p className="mt-1 text-sm text-destructive">{form.formState.errors.consent.message}</p>
        ) : null}

        <Button type="submit" variant="teal" size="xl" className="mt-6">
          Submit CV
        </Button>
      </form>

      <aside className="space-y-5">
        <div className="rounded-2xl border bg-white p-6">
          <h2 className="text-lg font-semibold text-navy">Why submit your CV with us?</h2>
          <ul className="mt-5 space-y-4">
            {[
              { icon: Sparkles, text: "Access to exclusive, unadvertised opportunities" },
              { icon: Users, text: "Career support from specialist consultants" },
              { icon: ShieldCheck, text: "Your profile is handled confidentially" },
              { icon: Zap, text: "Faster connections when the right role opens" },
            ].map((item) => (
              <li key={item.text} className="flex gap-3 text-sm text-muted-foreground">
                <item.icon className="mt-0.5 size-4 text-teal" />
                {item.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-secondary p-6">
          <p className="font-semibold text-navy">Already registered?</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to update your profile and track applications. Candidate accounts are coming soon.
          </p>
          <LinkButton href="/dashboard" variant="outline" className="mt-4 rounded-lg">
            Login to Account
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
