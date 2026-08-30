"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { INDUSTRIES, LOCATIONS } from "@/lib/data/jobs";
import { JOB_TYPES } from "@/lib/data/jobs";

export function JobSearchBar({
  showType = true,
  action = "/jobs",
}: {
  showType?: boolean;
  action?: string;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [location, setLocation] = useState(params.get("location") ?? "all");
  const [industry, setIndustry] = useState(params.get("industry") ?? "all");
  const [type, setType] = useState(params.get("type") ?? "all");

  function onSearch(event?: React.FormEvent) {
    event?.preventDefault();
    const next = new URLSearchParams();
    if (q) next.set("q", q);
    if (location !== "all") next.set("location", location);
    if (industry !== "all") next.set("industry", industry);
    if (type !== "all") next.set("type", type);
    router.push(`${action}?${next.toString()}`);
  }

  return (
    <form
      onSubmit={onSearch}
      className="grid min-w-0 gap-3 rounded-xl border bg-white p-3 shadow-lg md:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
    >
      <Input
        value={q}
        onChange={(event) => setQ(event.target.value)}
        placeholder="Job title, skills or keywords"
        className="field-control min-w-0"
      />
      <Select value={location} onValueChange={(value) => setLocation(value ?? "all")}>
        <SelectTrigger className="field-control w-full min-w-0">
          <SelectValue placeholder="All Locations" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Locations</SelectItem>
          {LOCATIONS.map((item) => (
            <SelectItem key={item} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={industry} onValueChange={(value) => setIndustry(value ?? "all")}>
        <SelectTrigger className="field-control w-full min-w-0">
          <SelectValue placeholder="All Industries" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Industries</SelectItem>
          {INDUSTRIES.map((item) => (
            <SelectItem key={item} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {showType ? (
        <Select value={type} onValueChange={(value) => setType(value ?? "all")}>
          <SelectTrigger className="field-control w-full min-w-0">
            <SelectValue placeholder="All Job Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Job Types</SelectItem>
            {JOB_TYPES.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : null}
      <Button type="submit" variant="teal" size="xl" className="w-full rounded-lg lg:w-auto">
        <Search className="size-4" />
        Search Jobs
      </Button>
    </form>
  );
}
