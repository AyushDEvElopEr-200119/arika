import { Plane } from "lucide-react";
import { cn } from "@/lib/cn";

/* ---------- destination artwork ----------
 * Drawn skylines stand in for the destination photos in the Figma screens.
 * Replace with real images (next/image) once the photos are exported.
 */

type City = "dubai" | "singapore" | "bangkok";

const sky: Record<City, string> = {
  dubai: "from-[#1d2b64] via-[#c2524a] to-[#f8b84e]",
  singapore: "from-[#0f2a5c] via-[#2563eb] to-[#7dd3fc]",
  bangkok: "from-[#3b1f5c] via-[#d9573b] to-[#fbbf24]",
};

const skyline: Record<City, string> = {
  // simple silhouettes on a 200×100 canvas
  dubai:
    "M0 100 V78 h14 v-10 h10 v14 h12 V60 h8 v22 h10 V70 h6 v12 h10 V56 h10 v26 h8 l6 -74 l6 74 h8 V64 h12 v18 h10 V72 h8 v10 h12 V66 h10 v16 h12 V100 Z",
  singapore:
    "M0 100 V74 h12 v-8 h14 v16 h10 V58 h14 v24 h8 V52 h6 l40 -6 l40 6 h6 v30 h8 V58 h14 v24 h10 V66 h14 v8 h12 V100 Z M58 46 v-4 h84 v4 Z",
  bangkok:
    "M0 100 V80 h18 v-6 h12 v8 h14 l6 -14 l6 14 h10 l8 -26 l8 26 h4 l10 -50 l10 50 h4 l8 -26 l8 26 h10 l6 -14 l6 14 h14 v-8 h12 v6 h18 V100 Z",
};

export function CityArt({ city, className }: { city: City; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-gradient-to-b", sky[city], className)} aria-hidden>
      <span className="absolute left-[62%] top-[46%] size-10 -translate-x-1/2 rounded-full bg-[#ffe3a3] opacity-80 blur-[2px]" />
      <svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
        <path d={skyline[city]} fill="#120f2a" opacity="0.85" />
      </svg>
      <span className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
    </div>
  );
}

/* ---------- flight path with plane ---------- */

export function FlightPath({
  duration,
  stops,
  stopsTone = "green",
  light,
  className,
}: {
  duration: string;
  stops: string;
  stopsTone?: "green" | "amber";
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex min-w-0 flex-1 flex-col items-center", className)}>
      <span className={cn("text-[11.5px]", light ? "text-white/80" : "text-muted")}>{duration}</span>
      <div className="relative my-1 flex w-full items-center">
        <span className={cn("h-px flex-1", light ? "bg-white/30" : "bg-line")} />
        <span
          data-plane
          className="absolute left-1/2 grid size-5 -translate-x-1/2 place-items-center rounded-full bg-brand text-white"
        >
          <Plane className="size-3" strokeWidth={2.4} />
        </span>
      </div>
      <span
        className={cn(
          "text-[11.5px] font-medium",
          stopsTone === "green" ? "text-ok" : "text-[#d98200]",
        )}
      >
        {stops}
      </span>
    </div>
  );
}

/* ---------- flags ---------- */

export function Flag({ country }: { country: "ae" | "sg" | "eu" }) {
  if (country === "ae")
    return (
      <svg viewBox="0 0 24 16" className="h-4 w-6 shrink-0 rounded-[3px] shadow-sm" aria-label="UAE">
        <rect width="24" height="16" fill="#fff" />
        <rect width="24" height="5.33" fill="#00732f" />
        <rect y="10.67" width="24" height="5.33" fill="#000" />
        <rect width="6" height="16" fill="#ff0000" />
      </svg>
    );
  if (country === "sg")
    return (
      <svg viewBox="0 0 24 16" className="h-4 w-6 shrink-0 rounded-[3px] shadow-sm" aria-label="Singapore">
        <rect width="24" height="16" fill="#fff" />
        <rect width="24" height="8" fill="#ef3340" />
        <circle cx="5.5" cy="4" r="2.6" fill="#fff" />
        <circle cx="6.6" cy="4" r="2.4" fill="#ef3340" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 16" className="h-4 w-6 shrink-0 rounded-[3px] shadow-sm" aria-label="European Union">
      <rect width="24" height="16" fill="#003399" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={12 + Math.cos(a) * 4.5} cy={8 + Math.sin(a) * 4.5} r="0.7" fill="#ffcc00" />;
      })}
    </svg>
  );
}
