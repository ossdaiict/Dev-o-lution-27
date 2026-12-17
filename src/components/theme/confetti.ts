const COLORS = ["#4285f4", "#ea4335", "#fbbc05", "#34a853", "#f6f3ea"];

/** Throws a handful of coloured scraps from a point on screen. */
export function confetti(x: number, y: number, count = 40) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  for (let i = 0; i < count; i++) {
    const bit = document.createElement("span");
    const size = 6 + Math.random() * 10;
    Object.assign(bit.style, {
      position: "fixed",
      left: `${x}px`,
      top: `${y}px`,
      width: `${size}px`,
      height: `${size * (Math.random() > 0.5 ? 1 : 0.45)}px`,
      borderRadius: Math.random() > 0.7 ? "50%" : "0",
      background: COLORS[i % COLORS.length],
      pointerEvents: "none",
      zIndex: "50",
    });
    document.body.append(bit);

    const angle = Math.random() * Math.PI * 2;
    const reach = 60 + Math.random() * 200;
    const dx = Math.cos(angle) * reach;
    const dy = Math.sin(angle) * reach - 90;
    bit
      .animate(
        [
          { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) rotate(360deg)`, opacity: 1, offset: 0.55 },
          { transform: `translate(${dx * 1.2}px, ${dy + 260}px) rotate(720deg)`, opacity: 0 },
        ],
        { duration: 900 + Math.random() * 700, easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
      )
      .finished.finally(() => bit.remove());
  }
}
