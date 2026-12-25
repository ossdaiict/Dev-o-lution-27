import { BLUE, GREEN, RED, YELLOW } from "@/lib/event";
import { SectionHeading } from "./SectionHeading";

const TEAMS = [
  {
    name: "Core team",
    color: YELLOW,
    members: [
      "Aditya Vaish",
      "Zalak Thakkar",
      "Om Patel",
      "Chiklit Gohil",
      "Harshraj Gohil",
      "Khushi Gandhi",
      "Pushkar Patel",
      "Jeel Aghera",
    ],
  },
  {
    name: "Speakers team",
    color: BLUE,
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
    name: "Sponsors team",
    color: RED,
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
    name: "PR team",
    color: GREEN,
    members: [
      "Pal Savani",
      "Manav Chauhan",
      "Dhyey Patel",
      "Tanish Patel",
      "Foram Patel",
    ],
  },
  {
    name: "Website team",
    color: YELLOW,
    members: [
      "Pushkar Patel",
      "Jeel Aghera",
      "Tanvi Kariya",
      "Laher Soni",
    ],
  },
];

/** The crew list: one row per team, its name on the left and its people on the right. */
export function TeamSection() {
  return (
    <section id="team" className="mx-auto w-full max-w-5xl scroll-mt-28 px-5 py-16 sm:py-24">
      <SectionHeading title="The crew behind it" color={GREEN} className="mb-10 sm:mb-14" />

      <div className="border-b-3 border-[#f6f3ea]">
        {TEAMS.map(({ name, color, members }) => (
          <div
            key={name}
            className="grid gap-x-8 gap-y-4 border-t-3 border-[#f6f3ea] py-7 md:grid-cols-[13rem_1fr] md:py-9"
          >
            <h3 className="font-display text-3xl leading-none" style={{ color }}>
              {name}
            </h3>
            <ul
              data-stagger
              className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-base min-[400px]:text-lg sm:grid-cols-3 lg:grid-cols-4"
            >
              {members.map((member) => (
                <li key={member}>{member}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
