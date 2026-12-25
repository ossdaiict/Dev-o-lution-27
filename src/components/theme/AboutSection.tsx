import { BLUE } from "@/lib/event";
import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-5xl scroll-mt-28 px-5 py-16 sm:py-24">
      <div className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr] md:gap-14">
        <SectionHeading title="Where coding meets chaos and creativity" color={BLUE} />

        {/* The story, on a sheet of paper hanging from its tape */}
        <div
          data-reveal="hang"
          data-tilt="4"
          className="tape relative rotate-1 border-3 border-black bg-[#f6f3ea] p-6 text-black shadow-[8px_8px_0_#4285f4] sm:p-9"
        >
          <h3 className="text-2xl font-bold leading-snug">
            More than a conference. <mark data-highlight className="highlight px-1">A place to evolve.</mark>
          </h3>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            <p>
              Dev-o-lution is GDG DAU&apos;s flagship tech event: a collision of ideas, code and
              future tech.
            </p>
            <p>
              Join us for workshops, inspiring talks and hands-on learning with industry experts and
              community leaders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
