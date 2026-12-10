
"use client";

import { useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "Timeline", href: "#timeline" },
  { label: "Speakers", href: "#speakers" },
  { label: "2027", href: "#home" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar-reveal absolute top-0 left-0 z-50 w-full px-5 pt-5 sm:px-8 lg:px-12">
      <nav className="glass mx-auto flex max-w-[1600px] items-center justify-between rounded-full px-6 py-3 sm:px-8">

        {/* Planet Logo */}
        <a
          href="#home"
          aria-label="Dev-o-lution Home"
          className="group shrink-0"
        >
          <svg
            viewBox="0 0 64 64"
            className="h-10 w-10 text-white transition-transform duration-500 group-hover:scale-110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="32" cy="32" r="17" fill="currentColor" />
            <ellipse
              cx="32"
              cy="32"
              rx="29"
              ry="10"
              transform="rotate(-42 32 32)"
              stroke="currentColor"
              strokeWidth="5"
              className="planet-orbit"
            />
          </svg>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link text-base font-medium text-white/90 hover:text-white xl:text-lg"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Register Button */}
        <a
          href="#register"
          className="glow-button glass hidden items-center gap-2 rounded-full px-7 py-2.5 text-base font-semibold text-white sm:inline-flex"
        >
          Register Now
          <span aria-hidden="true">→</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="glass flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform duration-300 hover:scale-105 lg:hidden"
        >
          <span className="text-2xl leading-none">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`glass absolute left-5 right-5 top-20 rounded-2xl p-5 transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="nav-link w-fit text-base font-medium text-white/90 hover:text-white"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#register"
            onClick={() => setMenuOpen(false)}
            className="glow-button glass rounded-full px-5 py-3 text-center font-semibold text-white"
          >
            Register Now →
          </a>
        </div>
      </div>
    </header>
  );
}
