import type { LucideIcon } from "lucide-react";
import {
  Briefcase,
  Building2,
  Globe2,
  Handshake,
  ShieldCheck,
  Trophy,
} from "lucide-react";

import { cn } from "@/lib/utils";

const iconMap = {
  briefcase: Briefcase,
  building: Building2,
  globe: Globe2,
  handshake: Handshake,
  shield: ShieldCheck,
  trophy: Trophy,
} as const;

export function IconCircle({
  icon: Icon,
  className,
  tone = "gold",
}: {
  icon: LucideIcon;
  className?: string;
  tone?: "gold" | "teal" | "navy";
}) {
  const tones = {
    gold: "border-gold/40 text-gold",
    teal: "border-teal/40 text-teal",
    navy: "border-navy/20 text-navy",
  };
  return (
    <div
      className={cn(
        "flex size-12 items-center justify-center rounded-full border",
        tones[tone],
        className
      )}
    >
      <Icon className="size-5" />
    </div>
  );
}

export { iconMap };
