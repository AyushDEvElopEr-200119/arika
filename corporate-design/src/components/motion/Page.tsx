"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Wraps a page and runs its entrance animations, driven by data attributes:
 *  data-head    – children fade up on load (page header)
 *  data-reveal  – cards fade up in batches as they scroll into view
 *  data-num     – the first number in the text counts up from 0
 *  data-grow-y  – bars grow from the bottom
 *  data-grow-x  – bars grow from the left
 *  data-draw    – SVG strokes draw in
 */
export function Page({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(q("[data-head] > *"), {
          y: 10,
          autoAlpha: 0,
          duration: 0.35,
          stagger: 0.03,
          ease: "power3.out",
        });

        gsap.set(q("[data-reveal]"), { y: 14, autoAlpha: 0 });
        ScrollTrigger.batch(q("[data-reveal]"), {
          start: "top 94%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              y: 0,
              autoAlpha: 1,
              duration: 0.4,
              stagger: 0.03,
              ease: "power3.out",
              overwrite: true,
            }),
        });

        const trigger = (el: Element) => ({ trigger: el, start: "top 95%", once: true });

        q<HTMLElement>("[data-num]").forEach((el) => countUp(el, trigger(el)));

        q("[data-grow-y]").forEach((el, i) =>
          gsap.from(el, {
            scaleY: 0,
            transformOrigin: "50% 100%",
            duration: 0.6,
            delay: (i % 12) * 0.02,
            ease: "power3.out",
            scrollTrigger: trigger(el),
          }),
        );

        q("[data-grow-x]").forEach((el, i) =>
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: "0% 50%",
            duration: 0.6,
            delay: (i % 8) * 0.03,
            ease: "power3.out",
            scrollTrigger: trigger(el),
          }),
        );

        q<SVGPathElement>("[data-draw]").forEach((el) => {
          const len = el.getTotalLength();
          gsap.fromTo(
            el,
            { strokeDasharray: len, strokeDashoffset: len },
            {
              strokeDashoffset: 0,
              duration: 0.8,
              delay: 0.1,
              ease: "power2.out",
              scrollTrigger: trigger(el),
            },
          );
        });

        // charts revealed left → right / donuts swept round
        q("[data-wipe]").forEach((el) =>
          gsap.fromTo(el, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "power2.inOut", scrollTrigger: trigger(el) }),
        );
        q("[data-spin]").forEach((el) =>
          gsap.from(el, { rotate: -120, autoAlpha: 0, duration: 0.9, ease: "power3.out", scrollTrigger: trigger(el) }),
        );

        // planes on flight paths glide in from the origin
        q("[data-fly]").forEach((el) =>
          gsap.from(el, { left: "6%", autoAlpha: 0, duration: 1.2, delay: 0.2, ease: "power3.out" }),
        );

        q("[data-fade]").forEach((el) =>
          gsap.from(el, { autoAlpha: 0, duration: 0.4, delay: 0.2, scrollTrigger: trigger(el) }),
        );
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="pb-14">
      {children}
    </div>
  );
}

function countUp(el: HTMLElement, scrollTrigger: ScrollTrigger.Vars) {
  // keep the real value on the element so re-runs (Strict Mode, HMR) never read a zeroed text
  el.dataset.final ??= el.textContent ?? "";
  const text = el.dataset.final;
  const match = text.match(/\d[\d,]*(\.\d+)?/);
  if (!match) return;
  const raw = match[0];
  const decimals = match[1] ? match[1].length - 1 : 0;
  const target = parseFloat(raw.replace(/,/g, ""));
  const grouped = raw.includes(",");
  const format = (v: number) =>
    grouped
      ? v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : v.toFixed(decimals);

  const state = { v: 0 };
  el.textContent = text.replace(raw, format(0));
  gsap.to(state, {
    v: target,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger,
    onUpdate: () => {
      el.textContent = text.replace(raw, format(state.v));
    },
    onComplete: () => {
      el.textContent = text;
    },
  });
}
