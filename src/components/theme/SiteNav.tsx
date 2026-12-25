import Image from "next/image";
import Link from "next/link";
import { NavSpy } from "@/components/motion/NavSpy";
import { GdgMark } from "./GdgMark";

// `wide` links only show on large screens
type NavLink = { label: string; href: string; wide?: boolean };

/**
 * Sticky bar with both logos. With `collapse`, the links hide on small screens;
 * without it they stay, and the wordmark makes room for them instead.
 * The link for the section being read is highlighted (see NavSpy).
 */
export function SiteNav({ links, collapse = false }: { links: NavLink[]; collapse?: boolean }) {
  return (
    // the ::before paints the strip above the bar, so the page doesn't show through as it scrolls under
    <header className="sticky top-0 z-30 px-4 pt-4 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-16 before:bg-[linear-gradient(#0c0d12_1rem,transparent)]">
      <NavSpy />
      <nav
        aria-label="Main"
        data-hero="nav"
        className="mx-auto flex h-20 max-w-5xl items-center justify-between border-3 border-[#f6f3ea] bg-[#0c0d12] pl-5 pr-3 shadow-[6px_6px_0_#4285f4]"
      >
        <Link href="/" aria-label="Dev-o-lution home" className="flex items-center gap-3 sm:gap-4">
          <GdgMark className="h-7 w-auto sm:h-9" />
          <span aria-hidden className={`h-8 w-0.5 bg-[#f6f3ea]/40 sm:h-10 ${collapse ? "" : "max-sm:hidden"}`} />
          <Image
            src="/dev_logo_cropped.png"
            alt=""
            width={1875}
            height={320}
            className={`h-7 w-auto invert sm:h-10 ${collapse ? "" : "max-sm:hidden"}`}
          />
        </Link>
        <ul className={`flex gap-1 text-lg font-bold ${collapse ? "max-md:hidden" : ""}`}>
          {links.map(({ label, href, wide }) => (
            <li key={href} className={wide ? "max-lg:hidden" : ""}>
              <Link
                href={href}
                className="block border-2 border-transparent px-3 py-2 transition-colors duration-150 hover:border-black hover:bg-[#fbbc05] hover:text-black aria-[current=location]:border-black aria-[current=location]:bg-[#fbbc05] aria-[current=location]:text-black"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
