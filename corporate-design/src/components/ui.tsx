import Link from "next/link";
import { ArrowRight, ArrowUp, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { fill, hex, soft, solid, text, type Tone } from "@/lib/tones";

/* ---------- layout ---------- */

export function Card({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-reveal
      className={cn(
        "rounded-[20px] border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(17,26,61,0.04),0_12px_32px_-24px_rgba(27,52,148,0.35)]",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  icon: Icon,
  title,
  iconClass,
  action,
  className,
}: {
  icon?: LucideIcon;
  title: React.ReactNode;
  iconClass?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-4 flex items-center justify-between gap-3", className)}>
      <h2 className="flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.01em] text-heading">
        {Icon && <Icon className={cn("size-5 shrink-0", iconClass)} strokeWidth={2} />}
        {title}
      </h2>
      {action}
    </div>
  );
}

export function LinkAction({ children, href = "#" }: { children: React.ReactNode; href?: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1 text-[14px] font-semibold text-brand"
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function PageHeader({
  crumbs,
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  crumbs?: React.ReactNode;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div data-head className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pb-5 pt-6">
      <div className="min-w-0 flex-1 basis-[300px]">
        {crumbs && (
          <div className="flex items-center gap-1.5 text-[12px] font-medium tracking-[0.1em] text-muted uppercase">
            {crumbs}
          </div>
        )}
        {eyebrow}
        <h1 className="mt-1.5 text-[31px] leading-tight font-semibold tracking-[-0.02em] text-heading">{title}</h1>
        {subtitle && <p className="mt-1 text-[13.5px] text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex min-w-0 max-w-full flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}

/* ---------- atoms ---------- */

export function Button({
  variant = "primary",
  icon: Icon,
  arrow,
  className,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "dark" | "outline" | "success" | "danger";
  icon?: LucideIcon;
  arrow?: boolean;
}) {
  const styles = {
    primary:
      "bg-gradient-to-b from-[#2d4fd0] to-brand text-white hover:to-brand-600 shadow-[0_12px_24px_-12px_rgba(36,66,184,0.8)]",
    dark: "bg-night text-white hover:bg-[#1a2a75]",
    outline: "bg-brand/[0.08] text-brand hover:bg-brand/[0.14]",
    success: "bg-ok text-white hover:bg-[#0e8a44]",
    danger: "border border-danger/40 bg-surface text-danger hover:bg-danger/5",
  }[variant];
  return (
    <button
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[14.5px] font-medium whitespace-nowrap transition-all active:scale-[0.98]",
        styles,
        className,
      )}
      {...rest}
    >
      {Icon && <Icon className="size-4" strokeWidth={2.2} />}
      {children}
      {arrow && <ArrowRight className="size-4" />}
    </button>
  );
}

export function Pill({
  tone,
  children,
  dot = true,
  icon: Icon,
  className,
}: {
  tone: Tone;
  children: React.ReactNode;
  dot?: boolean;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full text-[13px] leading-none whitespace-nowrap",
        dot || Icon ? cn("py-1", text[tone]) : cn("px-2.5 py-1 font-medium", soft[tone]),
        className,
      )}
    >
      {Icon ? (
        <Icon className="size-3.5" />
      ) : (
        dot && <span className="size-1.5 shrink-0 rounded-full bg-current" />
      )}
      {children}
    </span>
  );
}

export function IconTile({
  icon: Icon,
  tone,
  className,
}: {
  icon: LucideIcon;
  tone: Tone;
  className?: string;
}) {
  return (
    <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl", soft[tone], className)}>
      <Icon className="size-[18px]" strokeWidth={2} />
    </span>
  );
}

export function Avatar({
  initials,
  tone,
  className,
}: {
  initials: string;
  tone: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-bold",
        solid[tone],
        className,
      )}
    >
      {initials}
    </span>
  );
}

export function Bar({
  value,
  tone,
  className,
  track = "bg-track",
}: {
  value: number;
  tone: Tone;
  className?: string;
  track?: string;
}) {
  return (
    <div className={cn("h-1.5 overflow-hidden rounded-full", track, className)}>
      <div data-grow-x className={cn("h-full rounded-full", fill[tone])} style={{ width: `${value}%` }} />
    </div>
  );
}

/* ---------- data viz ---------- */

export function sparkPath(points: number[], w = 84, h = 30, pad = 3) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const step = w / (points.length - 1);
  const y = (v: number) => pad + (1 - (v - min) / (max - min || 1)) * (h - pad * 2);
  let d = `M0 ${y(points[0]).toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    const x0 = (i - 1) * step;
    const x1 = i * step;
    const cx = (x0 + x1) / 2;
    d += ` C${cx.toFixed(1)} ${y(points[i - 1]).toFixed(1)} ${cx.toFixed(1)} ${y(points[i]).toFixed(1)} ${x1.toFixed(1)} ${y(points[i]).toFixed(1)}`;
  }
  return d;
}

const defaultSpark = [6, 9, 5, 4, 8, 11, 7, 10, 13, 12, 15];

export function Sparkline({
  tone,
  points = defaultSpark,
  className,
}: {
  tone: Tone;
  points?: number[];
  className?: string;
}) {
  return (
    <svg viewBox="0 0 84 30" className={cn("h-[30px] w-[84px] overflow-visible", className)} aria-hidden>
      <path
        data-draw
        d={sparkPath(points)}
        fill="none"
        stroke={hex[tone]}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Delta({ children, tone = "green" }: { children: React.ReactNode; tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-[12px] font-bold",
        tone === "green" ? "text-ok" : tone === "red" ? "text-danger" : "text-[#d98200]",
      )}
    >
      <ArrowUp className="size-3" strokeWidth={3} />
      {children}
    </span>
  );
}

export function StatCard({
  icon: Icon,
  tone,
  value,
  delta,
  deltaTone = "green",
  label,
  sparkTone,
  points,
}: {
  icon: LucideIcon;
  tone: Tone;
  value: string;
  delta: string;
  deltaTone?: Tone;
  label: string;
  sparkTone: Tone;
  points?: number[];
}) {
  return (
    <Card className="relative flex items-center gap-4 px-5 py-6 transition-shadow hover:shadow-[0_12px_32px_-16px_rgba(22,19,47,0.25)]">
      <span className={cn("grid size-12 shrink-0 place-items-center rounded-full", solid[tone])}>
        <Icon className="size-[22px]" strokeWidth={2} />
      </span>
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <span data-num className="text-[24px] leading-none font-bold tracking-[-0.02em] tabular">
            {value}
          </span>
          <Delta tone={deltaTone}>{delta}</Delta>
        </div>
        <div className="mt-1.5 text-[13px] leading-snug text-muted">{label}</div>
      </div>
      <Sparkline tone={sparkTone} points={points} className="absolute right-5 top-7" />
    </Card>
  );
}

/* ---------- table ---------- */

export const th =
  "px-2.5 py-3 text-left text-[11.5px] font-medium tracking-[0.1em] text-heading uppercase whitespace-nowrap";
export const td = "px-2.5 py-3 text-[13.5px] whitespace-nowrap";
