import { BLUE, GREEN, RED } from "@/lib/event";
import { SectionHeading } from "./SectionHeading";

const TAGS = [
  { label: "Workshops", color: BLUE },
  { label: "Talks", color: RED },
  { label: "Innovation", color: GREEN },
];

export function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-5xl scroll-mt-28 px-5 py-14 sm:py-20">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
        <SectionHeading eyebrow="Get to know us" title="About" accent="us." size="lg" stacked>
          Where coding meets chaos and creativity.
        </SectionHeading>

        {/* The story, on a taped-up sheet of paper */}
        <div
          data-reveal="right"
          data-tilt="4"
          className="tape relative rotate-1 border-3 border-black bg-[#f6f3ea] p-6 text-black shadow-[8px_8px_0_#4285f4] sm:p-9 sm:shadow-[12px_12px_0_#4285f4]"
        >
          <h3 className="text-2xl font-bold leading-snug sm:text-3xl">
            More than a conference. <mark data-highlight className="highlight px-1">A place to evolve.</mark>
          </h3>

          <div className="mt-5 space-y-4 text-base leading-relaxed sm:text-lg">
            <p>
              Dev-o-lution is GDG DAU&apos;s flagship tech event. It&apos;s not just a conference;
              it&apos;s a collision of ideas, code, and future tech.
            </p>
            <p>
              Join us for workshops, inspiring talks and hands-on learning with industry experts
              and community leaders.
            </p>
          </div>

          <ul data-stagger className="mt-7 flex flex-wrap gap-3">
            {TAGS.map(({ label, color }) => (
              <li
                key={label}
                className="flex items-center gap-2 border-2 border-black px-3 py-1.5 text-sm font-bold uppercase"
              >
                <span aria-hidden className="size-2.5 border border-black" style={{ background: color }} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
