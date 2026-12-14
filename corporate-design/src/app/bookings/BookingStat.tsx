import { ArrowUp, type LucideIcon } from "lucide-react";
import { Card, Sparkline } from "@/components/ui";
import { cn } from "@/lib/cn";
import { solid, type Tone } from "@/lib/tones";

/** Icon · value + delta · label, with the sparkline in its own column so nothing overlaps. */
export function BookingStat({
  icon: Icon,
  tone,
  value,
  delta,
  label,
  spark,
  points,
}: {
  icon: LucideIcon;
  tone: Tone;
  value: string;
  delta: string;
  label: string;
  spark: Tone;
  points?: number[];
}) {
  return (
    <Card className="px-4 py-4 transition-shadow hover:shadow-[0_12px_32px_-16px_rgba(22,19,47,0.25)]">
      <div className="flex items-start justify-between gap-3">
        <span className={cn("grid size-10 shrink-0 place-items-center rounded-full", solid[tone])}>
          <Icon className="size-[18px]" />
        </span>
        <Sparkline tone={spark} points={points} className="w-[72px] shrink-0" />
      </div>
      <div className="mt-3 flex items-baseline gap-2 whitespace-nowrap">
        <span data-num className="text-[24px] leading-none font-bold tracking-[-0.02em] tabular">
          {value}
        </span>
        <span className="inline-flex items-center text-[12px] font-bold text-ok">
          <ArrowUp className="size-3" strokeWidth={3} />
          {delta}
        </span>
      </div>
      <div className="mt-1 text-[13px] text-muted">{label}</div>
    </Card>
  );
}
