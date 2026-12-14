export type Tone = "red" | "amber" | "green" | "violet" | "teal" | "slate" | "navy";

/** tinted background + coloured text (pills, icon tiles) */
export const soft: Record<Tone, string> = {
  red: "bg-danger/10 text-danger",
  amber: "bg-warn/12 text-[#d98200]",
  green: "bg-ok/10 text-ok",
  violet: "bg-violet/10 text-violet",
  teal: "bg-teal/10 text-teal",
  slate: "bg-track text-muted",
  navy: "bg-brand/10 text-brand",
};

/** solid fill (avatars, stat icons) */
export const solid: Record<Tone, string> = {
  red: "bg-danger text-white",
  amber: "bg-warn text-white",
  green: "bg-ok text-white",
  violet: "bg-violet text-white",
  teal: "bg-teal text-white",
  slate: "bg-[#9aa0b2] text-white",
  navy: "bg-night text-white",
};

export const fill: Record<Tone, string> = {
  red: "bg-danger",
  amber: "bg-warn",
  green: "bg-ok",
  violet: "bg-violet",
  teal: "bg-teal",
  slate: "bg-[#9aa0b2]",
  navy: "bg-night",
};

export const hex: Record<Tone, string> = {
  red: "#d02b2b",
  amber: "#f29d0b",
  green: "#12a150",
  violet: "#7c3aed",
  teal: "#0ea5b7",
  slate: "#9aa0b2",
  navy: "#2442b8",
};

/** coloured text only (status labels: dot + text, no fill) */
export const text: Record<Tone, string> = {
  red: "text-danger",
  amber: "text-[#b26b00]",
  green: "text-ok",
  violet: "text-violet",
  teal: "text-teal",
  slate: "text-muted",
  navy: "text-brand",
};
