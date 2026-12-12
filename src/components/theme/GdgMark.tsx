// Hand-drawn version of the GDG bracket mark. Swap in the official asset if the chapter has one.
const BARS = [
  { d: "M14 35 44 17", color: "#ea4335" },
  { d: "M14 35 44 53", color: "#4285f4" },
  { d: "M106 35 76 17", color: "#34a853" },
  { d: "M106 35 76 53", color: "#fbbc05" },
];

export function GdgMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 70" role="img" aria-label="GDG" className={className}>
      {BARS.map(({ d, color }) => (
        <g key={color} strokeLinecap="round">
          <path d={d} stroke="#0c0d12" strokeWidth="24" />
          <path d={d} stroke={color} strokeWidth="19" />
        </g>
      ))}
    </svg>
  );
}
