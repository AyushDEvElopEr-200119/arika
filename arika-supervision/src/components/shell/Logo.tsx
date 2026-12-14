/**
 * Arika Travels wordmark.
 * NOTE: drawn to approximate the logo in the Figma screens. Swap for the
 * official SVG (public/arika-logo.svg) once it is exported from Figma.
 */
export function Logo() {
  return (
    <div className="flex items-end gap-1.5 select-none" aria-label="Arika Travels">
      <svg viewBox="0 0 48 48" className="size-12 -mb-0.5" aria-hidden>
        <path d="M27 2 L46 44 L31 35 L25 19 Z" fill="#e3262e" />
        <path d="M27 2 L2 40 L17 35 L25 19 Z" fill="#a8131b" />
        <path d="M6 33 L43 24 L39 31 L10 37 Z" fill="#ff4d55" opacity="0.9" />
      </svg>
      <div className="relative leading-none">
        <span className="block text-[44px] font-semibold tracking-[-0.04em] text-white">arika</span>
        <span className="absolute -bottom-2.5 right-0 text-[11px] font-extrabold tracking-[0.06em] text-[#ff8a1f]">
          TRAVELS
        </span>
      </div>
    </div>
  );
}
