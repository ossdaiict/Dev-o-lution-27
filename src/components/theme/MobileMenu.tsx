"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { animate, stagger } from "animejs";
import { prefersReducedMotion } from "@/lib/motion";
import type { NavLink } from "./SiteNav";

/** Section links for screens too narrow to show them in the bar. */
export function MobileMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const items = root.current?.querySelectorAll("li");
    const deal =
      items && !prefersReducedMotion()
        ? animate(items, {
            y: { from: -18 },
            rotate: { from: -4 },
            opacity: { from: 0 },
            duration: 380,
            delay: stagger(35),
            ease: "outBack(1.8)",
          })
        : undefined;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPress = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      deal?.cancel();
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <div ref={root} className="lg:hidden">
      <button
        ref={toggle}
        type="button"
        onClick={() => setOpen((was) => !was)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex size-12 items-center justify-center border-3 border-[#f6f3ea]"
      >
        {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
      </button>

      <ul
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-[-3px] top-[calc(100%+0.9rem)] border-3 border-[#f6f3ea] bg-[#0c0d12] p-3 shadow-[6px_6px_0_#4285f4]"
      >
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 font-display text-2xl active:bg-[#fbbc05] active:text-black"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
