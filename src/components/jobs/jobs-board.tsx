"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { JobCard } from "@/components/jobs/job-card";
import { JobSearchBar } from "@/components/jobs/job-search-bar";
import {
  EXPERIENCE_BANDS,
  INDUSTRIES,
  JOBS,
  JOB_TYPES,
  LOCATIONS,
  type Job,
} from "@/lib/data/jobs";

function countBy(jobs: Job[], key: keyof Job, value: string) {
  return jobs.filter((job) => job[key] === value).length;
}

export function JobsBoard() {
  const params = useSearchParams();
  const q = (params.get("q") ?? "").toLowerCase();
  const locationParam = params.get("location") ?? "";
  const industryParam = params.get("industry") ?? "";
  const typeParam = params.get("type") ?? "";

  const [locations, setLocations] = useState<string[]>(
    locationParam ? [locationParam] : []
  );
  const [industries, setIndustries] = useState<string[]>(
    industryParam ? [industryParam] : []
  );
  const [experience, setExperience] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>(typeParam ? [typeParam] : []);
  const [sort, setSort] = useState("recent");

  const filtered = useMemo(() => {
    const result = JOBS.filter((job) => {
      const haystack = `${job.title} ${job.summary} ${job.tags.join(" ")} ${job.department}`.toLowerCase();
      const matchesQ = !q || haystack.includes(q);
      const matchesLocation =
        locations.length === 0 || locations.includes(job.location);
      const matchesIndustry =
        industries.length === 0 || industries.includes(job.industry);
      const matchesExperience =
        experience.length === 0 || experience.includes(job.experienceBand);
      const matchesType = types.length === 0 || types.includes(job.jobType);
      return (
        matchesQ &&
        matchesLocation &&
        matchesIndustry &&
        matchesExperience &&
        matchesType
      );
    });

    return result.sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      return a.postedDaysAgo - b.postedDaysAgo;
    });
  }, [q, locations, industries, experience, types, sort]);

  function toggle(list: string[], value: string, setter: (next: string[]) => void) {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  return (
    <div className="mx-auto max-w-7xl overflow-x-clip px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 -mt-10">
        <JobSearchBar />
      </div>

      <div className="grid gap-8 py-12 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit rounded-xl border bg-white p-5">
          <h2 className="text-base font-semibold text-navy">Refine Your Search</h2>
          <FilterGroup
            title="Location"
            options={LOCATIONS.map((item) => ({
              value: item,
              count: countBy(JOBS, "location", item),
            }))}
            selected={locations}
            onToggle={(value) => toggle(locations, value, setLocations)}
          />
          <FilterGroup
            title="Industry"
            options={INDUSTRIES.map((item) => ({
              value: item,
              count: countBy(JOBS, "industry", item),
            }))}
            selected={industries}
            onToggle={(value) => toggle(industries, value, setIndustries)}
          />
          <FilterGroup
            title="Experience Level"
            options={EXPERIENCE_BANDS.map((item) => ({
              value: item,
              count: countBy(JOBS, "experienceBand", item),
            }))}
            selected={experience}
            onToggle={(value) => toggle(experience, value, setExperience)}
          />
          <FilterGroup
            title="Job Type"
            options={JOB_TYPES.map((item) => ({
              value: item,
              count: countBy(JOBS, "jobType", item),
            }))}
            selected={types}
            onToggle={(value) => toggle(types, value, setTypes)}
          />
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              Showing {filtered.length === 0 ? 0 : 1}-{filtered.length} of {JOBS.length} jobs
            </p>
            <Select value={sort} onValueChange={(value) => setSort(value ?? "recent")}>
              <SelectTrigger className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Sort by: Most recent</SelectItem>
                <SelectItem value="title">Sort by: Title</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {filtered.length === 0 ? (
            <div className="rounded-xl border bg-white p-10 text-center">
              <p className="font-semibold text-navy">No roles match those filters.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try clearing a filter or submitting your CV so we can match you privately.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((job) => (
                <JobCard key={job.slug} job={job} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: { value: string; count: number }[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div className="mt-5 border-t pt-4">
      <p className="mb-3 text-sm font-semibold text-navy">{title}</p>
      <ul className="space-y-2">
        {options.map((option) => (
          <li key={option.value} className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={selected.includes(option.value)}
                onCheckedChange={() => onToggle(option.value)}
              />
              {option.value}
            </label>
            <span className="text-xs text-muted-foreground">({option.count})</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
