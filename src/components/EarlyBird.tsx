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
      className="flex cursor-pointer flex-col items-center justify-center whitespace-nowrap border-3 border-dashed border-black bg-[#34a853] px-1 text-black shadow-[6px_6px_0_#f6f3ea] transition-[translate,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-[7px_10px_0_#f6f3ea] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_#f6f3ea]"
    >
      <span className="text-sm font-bold leading-tight min-[360px]:text-base sm:text-lg sm:leading-tight">
        {CODE}
      </span>
      <span aria-live="polite" className="text-[0.65rem] font-bold min-[360px]:text-xs">
        {copied ? "Copied!" : "₹100 off till 31 Dec"}
      </span>
    </button>
  );
}
