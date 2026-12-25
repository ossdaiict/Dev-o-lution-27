"use client";

import { useEffect, useState } from "react";

const CODE = "EARLYBIRD100";

// Offer runs through 31 December 2026, India time
const ENDS = new Date("2027-01-01T00:00:00+05:30").getTime();

export function EarlyBird() {
  // hidden until mounted: the page is prerendered, so only the browser knows the date
  const [active, setActive] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const tick = () => setActive(Date.now() < ENDS);
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  if (!active) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE);
      setCopied(true);
    } catch {
      // clipboard blocked: the code is still visible
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      title="Copy coupon code"
      className="flex cursor-pointer flex-col items-center justify-center gap-2 whitespace-nowrap border-3 border-dashed border-black bg-[#34a853] px-1.5 py-3 text-black sm:px-3 shadow-[6px_6px_0_#f6f3ea] transition-[translate,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-[7px_10px_0_#f6f3ea] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_#f6f3ea]"
    >
      <span className="text-xs font-bold min-[390px]:text-sm sm:text-base">
        <span className="max-sm:hidden">Early bird: </span>₹100 off till 31 Dec
      </span>
      <span className="flex flex-col items-center gap-2 sm:flex-row sm:gap-2.5">
        <span className="bg-[#f6f3ea] px-2 py-1 font-mono text-sm font-bold min-[390px]:text-base sm:px-2.5 sm:py-1.5">
          {CODE}
        </span>
        <span
          aria-live="polite"
          className="min-w-28 border-2 border-black bg-[#fbbc05] px-2 py-1 text-sm font-bold sm:py-1.5 sm:leading-6"
        >
          {copied ? "Copied!" : "Click to copy"}
        </span>
      </span>
    </button>
  );
}
