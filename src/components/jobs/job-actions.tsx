"use client";

import { Bookmark } from "lucide-react";

import { Button } from "@/components/ui/button";
import { LinkButton } from "@/components/shared/link-button";
import { useBookmarks } from "@/components/jobs/bookmarks-provider";
import { cn } from "@/lib/utils";

export function JobActions({ slug, title }: { slug: string; title: string }) {
  const { toggle, isSaved } = useBookmarks();
  const saved = isSaved(slug);

  return (
    <div className="flex flex-wrap gap-3">
      <LinkButton href={`/submit-cv?job=${slug}&title=${encodeURIComponent(title)}`} variant="teal">
        Apply Now
      </LinkButton>
      <Button
        type="button"
        variant="whiteOutline"
        size="xl"
        onClick={() => toggle(slug)}
        className={cn(saved && "border-teal text-teal")}
      >
        <Bookmark className={cn("size-4", saved && "fill-current")} />
        {saved ? "Saved" : "Save Job"}
      </Button>
    </div>
  );
}
