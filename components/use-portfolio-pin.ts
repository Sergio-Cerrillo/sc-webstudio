"use client";

import { useEffect, useRef, type RefObject } from "react";

// Keep the vertical runway proportional to the actual width of the project strip.
const scrollRatio = 0.8;

export function usePortfolioPin(
  track: RefObject<HTMLDivElement | null>,
  wrapper?: RefObject<HTMLDivElement | null>,
) {
  const navigate = useRef<((left: number, behavior: ScrollBehavior) => void) | null>(null);

  useEffect(() => {
    const rail = track.current;
    const area = wrapper?.current;
    const carousel = area?.firstElementChild;
    if (!rail || !area || !(carousel instanceof HTMLElement) || !("ResizeObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inset = 0;
    let distance = 0;
    let frame = 0;

    const start = () => area.getBoundingClientRect().top + window.scrollY - inset;
    const position = () => Math.min(distance, Math.max(0, (window.scrollY - start()) / scrollRatio));

    const sync = () => {
      if (distance) rail.scrollLeft = position();
    };

    const measure = () => {
      const available = !motion.matches;
      area.toggleAttribute("data-portfolio-pinned", available);
      inset = available ? Number.parseFloat(window.getComputedStyle(carousel).top) : 0;
      distance = available && carousel.offsetHeight + inset <= window.innerHeight
        ? rail.scrollWidth - rail.clientWidth
        : 0;
      area.toggleAttribute("data-portfolio-pinned", distance > 0);
      area.style.setProperty("--portfolio-travel", `${distance * scrollRatio}px`);
      navigate.current = distance
        ? (left, behavior) => window.scrollTo({ top: start() + left * scrollRatio, behavior })
        : null;
      sync();
    };

    const onScroll = () => {
      if (!distance || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        sync();
      });
    };

    const onFocus = (event: FocusEvent) => {
      if (!distance || !(event.target instanceof HTMLElement)) return;
      const slide = event.target.closest<HTMLElement>(".project-slide");
      if (!slide) return;

      const bounds = event.target.getBoundingClientRect();
      const left = bounds.left - rail.getBoundingClientRect().left + rail.scrollLeft;
      const visibleStart = position();
      if (left < visibleStart - 1 || left + bounds.width > visibleStart + rail.clientWidth + 1) {
        const first = rail.firstElementChild as HTMLElement;
        navigate.current?.(Math.min(distance, slide.offsetLeft - first.offsetLeft), "instant");
        sync();
      }
    };

    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    observer.observe(carousel);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    rail.addEventListener("focusin", onFocus);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
      rail.removeEventListener("focusin", onFocus);
      cancelAnimationFrame(frame);
      navigate.current = null;
      area.removeAttribute("data-portfolio-pinned");
      area.style.removeProperty("--portfolio-travel");
    };
  }, [track, wrapper]);

  return navigate;
}
