"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { useReducedMotion } from "framer-motion";
import { usePortfolioPin } from "./use-portfolio-pin";

function slidePosition(track: HTMLDivElement, slide: HTMLElement) {
  const first = track.firstElementChild as HTMLElement;
  const maxScroll = track.scrollWidth - track.clientWidth;
  return Math.min(slide.offsetLeft - first.offsetLeft, maxScroll);
}

export function useStudioRail(length: number, pin?: RefObject<HTMLDivElement | null>) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const navigatePinned = usePortfolioPin(track, pin);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const slides = Array.from(element.children) as HTMLElement[];
        let nearest = 0;
        let distance = Infinity;
        slides.forEach((slide, index) => {
          const delta = Math.abs(slidePosition(element, slide) - element.scrollLeft);
          if (delta < distance) {
            distance = delta;
            nearest = index;
          }
        });
        setActive(nearest);
      });
    };
    element.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => {
      element.removeEventListener("scroll", update);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (index: number) => {
    const element = track.current;
    const slide = element?.children[
      Math.max(0, Math.min(length - 1, index))
    ] as HTMLElement | undefined;
    if (!element || !slide) return;
    const left = slidePosition(element, slide);
    const behavior = reduced ? "instant" : "smooth";
    if (navigatePinned.current) {
      navigatePinned.current(left, behavior);
    } else {
      element.scrollTo({ left, behavior });
    }
  };

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    const positions: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: length - 1,
    };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    goTo(positions[event.key]);
  }

  return { track, active, goTo, onKeyDown };
}
