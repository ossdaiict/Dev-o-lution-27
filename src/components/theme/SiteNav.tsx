import Image from "next/image";
import Link from "next/link";
import { NavSpy } from "@/components/motion/NavSpy";
import { REGISTER_URL } from "@/lib/event";
import { GdgMark } from "./GdgMark";
import { MobileMenu } from "./MobileMenu";

export type NavLink = { label: string; href: string };

/**
 * Sticky bar with both logos, the page's links and the register button. Narrow screens get the
 * links in a menu instead. The link for the section being read is highlighted (see NavSpy).
 */
export function SiteNav({ links }: { links: NavLink[] }) {
  return (
    // the ::before paints the strip above the bar, so the page doesn't show through as it scrolls under
    <header className="sticky top-0 z-30 px-4 pt-4 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-16 before:bg-[linear-gradient(#0c0d12_1rem,transparent)]">
      <NavSpy />
      <nav
        aria-label="Main"
        data-hero="nav"
        className="relative mx-auto flex h-[4.5rem] max-w-5xl items-center gap-3 border-3 border-[#f6f3ea] bg-[#0c0d12] pl-4 pr-2.5 shadow-[6px_6px_0_#4285f4]"
      >
        <Link href="/" aria-label="Dev-o-lution home" className="mr-auto flex items-center gap-3">
          <GdgMark className="h-7 w-auto sm:h-8" />
          <span aria-hidden className="h-8 w-0.5 bg-[#f6f3ea]/40 max-sm:hidden" />
          <Image
            src="/dev_logo_cropped.png"
            alt=""
            width={1875}
            height={320}
            className="h-7 w-auto invert max-sm:hidden sm:h-8"
          />
        </Link>
        <ul className="flex text-base font-bold max-lg:hidden">
          {links.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="block px-3 py-2 transition-colors duration-150 hover:bg-[#f6f3ea] hover:text-black aria-[current=location]:bg-[#f6f3ea] aria-[current=location]:text-black"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={REGISTER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center bg-[#fbbc05] px-4 text-base font-bold text-black transition-colors duration-150 hover:bg-[#f6f3ea] sm:px-5"
        >
          Register
        </a>
        <MobileMenu links={links} />
      </nav>
    </header>
  );
}
