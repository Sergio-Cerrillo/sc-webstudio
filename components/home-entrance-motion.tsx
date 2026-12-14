"use client";

import { useEffect } from "react";

export default function HomeEntranceMotion() {
  useEffect(() => {
    const main = document.getElementById("studio-home-content");
    if (!main || !("IntersectionObserver" in window)) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;

        observer.unobserve(target);
        if (!motionPreference.matches) target.setAttribute("data-home-entered", "");
      }
    }, { rootMargin: "0px 0px -8% 0px" });

    main.querySelectorAll("[data-home-entrance]").forEach((element) => {
      if (!element.hasAttribute("data-home-entered")) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
