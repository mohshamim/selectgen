"use client";

import Link from "next/link";
import { Bookmark, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useBookmarks } from "@/components/jobs/bookmarks-provider";
import type { Job } from "@/lib/data/jobs";
import { cn } from "@/lib/utils";

export function JobCard({ job, compact = false }: { job: Job; compact?: boolean }) {
  const { toggle, isSaved } = useBookmarks();
  const saved = isSaved(job.slug);

  return (
    <article className="rounded-xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          {job.isNew ? (
            <Badge className="mb-2 bg-teal/10 text-teal hover:bg-teal/10">New</Badge>
          ) : null}
          <h3 className="text-lg font-semibold text-navy">
            <Link href={`/jobs/${job.slug}`} className="hover:text-teal">
              {job.title}
            </Link>
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" />
              {job.location} · {job.workMode}
            </span>
            <span>{job.experience}</span>
            <span>{job.jobType}</span>
          </div>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={saved ? "Remove saved job" : "Save job"}
          onClick={() => toggle(job.slug)}
          className={cn(saved && "text-teal")}
        >
          <Bookmark className={cn("size-4", saved && "fill-current")} />
        </Button>
      </div>
      {!compact ? (
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{job.summary}</p>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        {job.tags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-secondary px-2.5 py-1 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Posted {job.postedDaysAgo} days ago</span>
        <Link href={`/jobs/${job.slug}`} className="font-medium text-teal hover:underline">
          View Details →
        </Link>
      </div>
    </article>
  );
}
