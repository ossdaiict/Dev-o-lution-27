import {
  BrainCircuit,
  CloudCog,
  Database,
  Link2,
  Rocket,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

export const BLUE = "#4285f4";
export const RED = "#ea4335";
export const YELLOW = "#fbbc05";
export const GREEN = "#34a853";

/** `about` is the track's subject; `pitch` is the line shown to attendees. */
export const TRACKS = [
  {
    name: "AI/ML & GenAI",
    about: "Artificial Intelligence & Machine Learning",
    pitch: "Explore the future of artificial intelligence and machine learning",
    Icon: BrainCircuit,
    color: BLUE,
  },
  {
    name: "Web3 & Blockchain",
    about: "Decentralized Technologies",
    pitch: "Build the decentralized web and explore blockchain technology",
    Icon: Link2,
    color: YELLOW,
  },
  {
    name: "Cloud & DevOps",
    about: "Infrastructure & Operations",
    pitch: "Scale your infrastructure and automate deployments",
    Icon: CloudCog,
    color: GREEN,
  },
  {
    name: "Mobile & Web",
    about: "Application Development",
    pitch: "Create amazing cross-platform user experiences",
    Icon: Smartphone,
    color: RED,
  },
  {
    name: "Data Engineering",
    about: "Data Architecture & Analytics",
    pitch: "Power insights with data pipelines and analytics",
    Icon: Database,
    color: BLUE,
  },
  {
    name: "Cyber Security",
    about: "Security & Privacy",
    pitch: "Protect and secure systems, networks and data",
    Icon: ShieldCheck,
    color: YELLOW,
  },
  {
    name: "Startup & Innovation",
    about: "Entrepreneurship & Product Development",
    pitch: "Turn ideas into products through entrepreneurship and product development",
    Icon: Rocket,
    color: GREEN,
  },
];

/** When and where, as shown in the hero. */
export const EVENT = {
  date: "17 January 2027",
  dateTime: "2027-01-17",
  city: "Gandhinagar",
};

/** Ticketing page on Unstop. */
export const REGISTER_URL =
  "https://unstop.com/p/devolution-devolution-google-developers-group-dau-1872417?lb=4B4kkdta&utm_medium=Share&utm_source=conferences&utm_campaign=Dscdau58565";

/** Partner logos sit on a dark card, so use the light version. `width` and `height` are the file's own. */
export const PARTNERS = [
  {
    name: "Google Developer Groups Cloud Gandhinagar",
    kind: "Community partner",
    logo: "/partners/gdg-cloud-gandhinagar.png",
    width: 1168,
    height: 182,
    color: BLUE,
  },
  {
    name: "GDG On Campus Shree Swaminarayan Institute of Technology",
    kind: "Community partner",
    logo: "/partners/gdg-on-campus-ssit.png",
    width: 953,
    height: 949,
    color: RED,
  },
];

/** Public contact details, shown in the site footer. */
export const CONTACT = {
  email: "devolution.gdg.daiict@gmail.com",
  phone: "+919157891418", // tel: link
  phoneLabel: "+91 91578 91418",
};
