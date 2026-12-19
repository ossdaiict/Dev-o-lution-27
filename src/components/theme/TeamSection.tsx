import { GREEN } from "@/lib/event";
import { SectionHeading } from "./SectionHeading";

// `wide` teams span the full row and get larger name tags in an even 4-column grid.
// A `tall` team runs two rows high beside its neighbours with its names in two columns, so no panel is left half empty.
const TEAMS: { name: string; color: string; className: string; members: string[]; wide?: boolean; tall?: boolean }[] = [
  {
    name: "CORE TEAM",
    color: "#fbbc05",
    className: "sm:col-span-2",
    wide: true,
    members: [
      "Aditya Vaish",
      "Zalak Thakkar",
      "Om Patel",
      "Chiklit Gohil",
      "Harshraj Gohil",
      "Kushi Gadhi",
      "Pushkar Patel",
      "Jeel Aghera",
    ],
  },
  {
    name: "SPEAKERS",
    color: "#4285f4",
    className: "",
    members: [
      "Abdullah Attarwala",
      "Mridul Pandey",
      "Aniket Ahuja",
      "Dhyey Patel",
      "Mohit Dua",
      "Havish Trivedi",
      "Pranav Birajdar",
      "Harshul Jindal",
      "Arjun Tandon",
    ],
  },
  {
    name: "SPONSORS",
    color: "#ea4335",
    className: "sm:row-span-2",
    tall: true,
    members: [
      "Manav Chauhan",
      "Foram Patel",
      "Abdullah Attarwala",
      "Mridul Pandey",
      "Tanisha Patel",
      "Krish Jindal",
      "Ridham Patel",
      "Laher Soni",
      "Tanvi Kariya",
      "Aarav Arora",
      "Harshul Jindal",
      "Moksh Chaudhary",
      "Vansh Shiroya",
      "Arjun Tandon",
      "Taksh Patel",
      "Kushagra Goyal",
    ],
  },
  {
    name: "PR TEAM",
    color: "#34a853",
    className: "",
    members: [
      "Pal Savani",
      "Manav Patel",
      "Dhyey Patel",
      "Tanish Patel",
      "Foram Patel",
    ],
  },
  {
    name: "WEBSITE / TECH",
    color: "#fbbc05",
    className: "sm:col-span-2",
    wide: true,
    members: ["Pushkar Patel", "Jeel Aghera", "Tanvi Kariya", "Laher Soni"],
  },
];

export function TeamSection() {
  return (
    <section
      id="team"
      className="relative mx-auto w-full max-w-5xl scroll-mt-28 overflow-hidden px-5 py-14 sm:py-20"
    >
      {/* Decorative orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-12 h-72 w-72 rounded-full border border-[#4285f4]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-24 h-48 w-48 rounded-full border border-dashed border-[#fbbc05]/25"
      />

      <SectionHeading
        eyebrow="The people behind it"
        title="Our"
        accent="team."
        color={GREEN}
        className="relative z-10 mb-10 sm:mb-14"
      />

      {/* Team panels */}
      <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {TEAMS.map((team) => (
          <article
            key={team.name}
            data-reveal="up"
            className={`group relative min-h-28 overflow-hidden border-2 border-[#f6f3ea]/80 bg-[#15171f] p-6 sm:min-h-48 transition-[translate] duration-300 hover:-translate-y-2 sm:p-8 ${team.className}`}
            style={
              {
                boxShadow: `6px 6px 0 ${team.color}`,
                "--accent": `${team.color}aa`,
              } as React.CSSProperties
            }
          >
            {/* Decorative orbit */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full border transition-transform duration-700 group-hover:scale-125"
              style={{ borderColor: `${team.color}55` }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-4 h-24 w-24 rounded-full border border-dashed transition-transform duration-700 group-hover:-rotate-45"
              style={{ borderColor: `${team.color}75` }}
            />

            {/* Decorative dot */}
            <span
              aria-hidden="true"
              className="absolute right-14 top-9 h-3 w-3 rounded-full transition-transform duration-500 group-hover:translate-x-3 group-hover:-translate-y-2"
              style={{ backgroundColor: team.color }}
            />

            <div className="relative z-10 flex h-full flex-col gap-6 sm:gap-8">
              <h3 className="text-3xl font-bold uppercase leading-none tracking-tight sm:text-4xl">
                {team.name}
                <span style={{ color: team.color }}>.</span>
              </h3>

              {team.members.length > 0 && (
                <ul
                  data-stagger
                  className={
                    team.wide
                      ? "grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap md:grid md:grid-cols-4 md:gap-3"
                      : team.tall
                        ? "grid grid-cols-2 gap-2.5"
                        : "flex flex-wrap gap-2"
                  }
                >
                  {team.members.map((member) => (
                    <li
                      key={member}
                      className={`border-2 border-[#f6f3ea]/25 font-medium text-[#f6f3ea]/85 transition-colors group-hover:border-[var(--accent)] ${
                        team.wide
                          ? "px-3 py-1.5 text-sm min-[360px]:text-base sm:whitespace-nowrap sm:text-lg lg:px-3.5 lg:text-xl"
                          : team.tall
                            ? "px-3 py-1.5 text-sm sm:text-base"
                            : "px-2.5 py-1 text-sm sm:text-base"
                      }`}
                    >
                      {member}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
