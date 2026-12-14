import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { fill, type Tone } from "@/lib/tones";
import { Card } from "@/components/ui";

/* ---------- KPI tile: icon + label, big value, optional progress ---------- */

export function KpiTile({
  tone,
  label,
  value,
  sub,
  subTone,
  progress,
  progressTone,
  hero,
}: {
  icon?: LucideIcon;
  tone: Tone;
  label: string;
  value: string;
  sub?: React.ReactNode;
  subTone?: string;
  progress?: number;
  progressTone?: Tone;
  /** blue filled tile, used for the first KPI in a row */
  hero?: boolean;
}) {
  return (
    <Card
      className={cn(
        'px-6 py-5 transition-shadow hover:shadow-[0_16px_32px_-18px_rgba(27,52,148,0.35)]',
        hero ? 'hero-blue border-transparent' : 'glass',
      )}
    >
      <div className={cn('text-[12px] font-medium tracking-[0.1em] uppercase', hero ? 'text-white/80' : 'text-heading')}>
        {label}
      </div>
      <div
        data-num
        className={cn(
          'mt-3 text-[30px] leading-none font-semibold tracking-[-0.02em] tabular',
          hero ? 'text-white' : tone === 'red' ? 'text-danger' : 'text-heading',
        )}
      >
        {value}
      </div>
      <div className='mt-3.5 flex items-center gap-3'>
        {progress != null && (
          <div className={cn('h-1.5 w-16 overflow-hidden rounded-full', hero ? 'bg-white/25' : 'bg-track')}>
            <div
              data-grow-x
              className={cn('h-full rounded-full', hero ? 'bg-white' : fill[progressTone ?? 'navy'])}
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
        {sub && (
          <span className={cn('text-[13px]', hero ? 'text-white/80' : (subTone ?? 'text-muted'))}>{sub}</span>
        )}
      </div>
    </Card>
  );
}

/* ---------- stacked bar chart ---------- */

export type Series = { label: string; color: string };

export function Legend({ series }: { series: Series[] }) {
  return (
    <div className="flex flex-wrap items-center gap-4 text-[12.5px] text-muted">
      {series.map((s) => (
        <span key={s.label} className="flex items-center gap-1.5">
          <span className="size-2 rounded-full" style={{ background: s.color }} />
          {s.label}
        </span>
      ))}
    </div>
  );
}

export function StackedBars({
  labels,
  data,
  series,
  max,
  ticks,
  height = 240,
  highlight,
  barWidth = "58%",
}: {
  labels: string[];
  /** data[i] = values per series, bottom → top */
  data: number[][];
  series: Series[];
  max: number;
  ticks?: string[];
  height?: number;
  highlight?: number;
  barWidth?: string;
}) {
  return (
    <div className="flex gap-3">
      {ticks && (
        <div className="flex flex-col justify-between pb-7 text-right text-[11px] text-faint" style={{ height }}>
          {ticks.map((t) => (
            <span key={t} className="-translate-y-1/2 leading-none first:translate-y-0 last:translate-y-0">
              {t}
            </span>
          ))}
        </div>
      )}
      <div className="relative flex-1">
        {ticks && (
          <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-col justify-between" style={{ height: height - 28 }}>
            {ticks.map((t) => (
              <span key={t} className="border-t border-dashed border-line" />
            ))}
          </div>
        )}
        <div className="relative flex items-end justify-around gap-2" style={{ height: height - 28 }}>
          {data.map((vals, i) => {
            const total = vals.reduce((a, b) => a + b, 0);
            return (
              <div
                key={labels[i]}
                data-grow-y
                title={`${labels[i]} · ${series.map((s, k) => `${s.label} ${vals[k]}`).join(" · ")}`}
                className="group flex flex-col-reverse gap-[2px] transition-[filter] hover:brightness-110"
                style={{ height: `${(total / max) * 100}%`, width: barWidth, maxWidth: 46 }}
              >
                {vals.map((v, k) => (
                  <span
                    key={k}
                    className={cn("w-full first:rounded-b-[3px] last:rounded-t-[5px]")}
                    style={{ height: `${(v / total) * 100}%`, background: series[k].color, opacity: highlight == null || highlight === i ? 1 : 0.88 }}
                  />
                ))}
              </div>
            );
          })}
        </div>
        <div className="mt-2 flex justify-around text-[11.5px] text-faint">
          {labels.map((l, i) => (
            <span key={l} className={cn("flex-1 text-center", highlight === i && "font-semibold text-ink")}>
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- line chart with area ---------- */

export function LineChart({
  labels,
  values,
  max,
  ticks,
  marker,
  markerLabel,
  height = 200,
}: {
  labels: string[];
  values: number[];
  max: number;
  ticks: string[];
  marker?: number;
  markerLabel?: React.ReactNode;
  height?: number;
}) {
  const W = 620;
  const H = height - 28;
  const step = W / (values.length - 1);
  const pts = values.map((v, i) => [i * step, H - (v / max) * H] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${W} ${H} L0 ${H} Z`;
  return (
    <div className="flex gap-3">
      <div className="flex flex-col justify-between pb-7 text-right text-[11px] text-faint" style={{ height }}>
        {ticks.map((t) => (
          <span key={t} className="leading-none">{t}</span>
        ))}
      </div>
      <div className="relative flex-1">
        <svg data-wipe viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="w-full overflow-visible" style={{ height: H }}>
          <defs>
            <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e3262e" stopOpacity="0.18" />
              <stop offset="1" stopColor="#e3262e" stopOpacity="0" />
            </linearGradient>
          </defs>
          {ticks.map((_, i) => (
            <line key={i} x1="0" x2={W} y1={(H / (ticks.length - 1)) * i} y2={(H / (ticks.length - 1)) * i} stroke="var(--color-line)" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
          ))}
          <path d={area} fill="url(#area)" />
          <path d={line} fill="none" stroke="#e3262e" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
        </svg>
        {pts.map(([x, y], i) => (
          <span
            key={i}
            data-fade
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand",
              i === marker ? "size-3 bg-surface" : "size-2 bg-brand",
            )}
            style={{ left: `${(x / W) * 100}%`, top: y }}
          />
        ))}
        {marker != null && markerLabel && (
          <div
            data-fade
            className="absolute -translate-x-1/2 rounded-xl border border-line bg-surface px-3 py-1.5 text-center shadow-[0_10px_24px_-14px_rgba(22,19,47,0.5)]"
            style={{ left: `${(pts[marker][0] / W) * 100}%`, top: pts[marker][1] - 58 }}
          >
            {markerLabel}
          </div>
        )}
        <div className="mt-2 flex justify-between text-[11.5px] text-faint">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- donut ---------- */

export function Donut({
  parts,
  size = 130,
  stroke = 18,
  children,
}: {
  parts: { value: number; color: string }[];
  size?: number;
  stroke?: number;
  children?: React.ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = parts.reduce((a, p) => a + p.value, 0);
  // precompute where each segment starts
  const starts = parts.map((_, i) => parts.slice(0, i).reduce((a, p) => a + (p.value / total) * c, 0));
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <div data-spin className="size-full"><svg viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        {parts.map((p, i) => {
          const len = (p.value / total) * c;
          return (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={p.color}
              strokeWidth={stroke}
              strokeDasharray={`${len - 2} ${c}`}
              strokeDashoffset={-starts[i]}
            />
          );
        })}
      </svg></div>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}
