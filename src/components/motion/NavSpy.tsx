"use client";

import { ScrollTrigger, useGSAP } from "@/lib/motion";

/** Marks the nav link for the section being read with `aria-current`, which the nav styles. */
export function NavSpy() {
  useGSAP(() => {
    const links = document.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Main"] a[href^="#"]');

    links.forEach((link) => {
      const section = document.querySelector(link.hash);
      if (!section) return;
      ScrollTrigger.create({
        trigger: section,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: ({ isActive }) =>
          isActive ? link.setAttribute("aria-current", "location") : link.removeAttribute("aria-current"),
      });
    });

    return () => links.forEach((link) => link.removeAttribute("aria-current"));
  });

  return null;
}
