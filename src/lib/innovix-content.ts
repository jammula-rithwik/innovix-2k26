export const SITE = {
  name: "INNOVIX 2026",
  shortName: "INNOVIX",
  edition: "2K26",
  festLine: "INNOVIX 2K26",
  college: "Guru Nanak Institute of Technology",
  collegeShort: "GNIT",
  department: "Department of Computer Science & Engineering",
  club: "HackerRank Club CSE, GNIT",
  tagline: "Innovate • Code • Compete • Conquer",
  dates: "29th December 2026",
  time: "9:10 AM – 4:00 PM",
  year: "2026",
  targetDate: "2026-12-29T09:10:00+05:30",
  register: "/events",
  email: "hackerrank.csegnit@gniindia.org",
  phone: "9666134763",
  website: "https://gnithyd.ac.in/",
  instagram: "https://instagram.com/hackerrank.cse",
  address: "Department of CSE, GNIT Campus, Ibrahimpatnam, Hyderabad, Telangana 501506, India",
  coords: "17.3036° N, 78.4810° E",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.187091882168!2d78.4788211749339!3d17.30360308805792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9e7c5a8c8e7b%3A0x5c8e8e8e8e8e8e8e!2sGuru%20Nanak%20Institute%20of%20Technology%20(GNIT)!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin",
  mapLink: "https://www.google.com/maps/place/Guru+Nanak+Institute+of+Technology+(GNIT)/@17.3036031,78.4788212,17z/data=!3m1!4b1!4m5!3m4!1s0x3bcb9e7c5a8c8e7b:0x5c8e8e8e8e8e8e8e!8m2!3d17.3036031!4d78.4810099",
};

export const REGISTER_FORMS = {
  "code-debugging":
    "https://docs.google.com/forms/d/e/1FAIpQLSe075jwrRnkfdvS6B7nr3FIl0mcT9FuOztwFyPHToP9OWqzPw/viewform",
  quiz: "https://docs.google.com/forms/d/e/1FAIpQLSfTkvQQv6zv6JtTe6zDM-Xfpsv8NWMQGsYKBq3i_dISdj-uYQ/viewform",
  "paper-presentation":
    "https://docs.google.com/forms/d/e/1FAIpQLSf-tD7nm_NM8GJxCVZn39hrjZ33CxSOd8yjfTraP8s7TGMxdw/viewform",
  "art-craft":
    "https://docs.google.com/forms/d/e/1FAIpQLSfQ6vm-Li3SDyakd5sjurup-kLPGcBgeMc0IjNJmGGo3DtBlA/viewform?usp=header",
};

export const NAV = {
  primary: [{ label: "CONTACT", href: "/contact" }],
  register: { label: "REGISTER", cta: "2K26 ↗", href: "/events" },
  railLeft: [
    { label: "Home", href: "/", icon: "home" },
    { label: "Register", href: "/events", icon: "calendar" },
    { label: "Contact", href: "/contact", icon: "mail" },
  ] as const,
  railRight: [
    { label: "Instagram @hackerrank.cse", href: SITE.instagram, icon: "instagram" },
    { label: "GNIT Institute Website", href: SITE.website, icon: "globe" },
  ] as const,
};

export type EventCategory = "Coding" | "Quiz" | "Paper Presentation" | "Art & Craft";

export type InnovixEvent = {
  id: string;
  index: number;
  title: string;
  category: EventCategory;
  logo: string;
  code: string;
  premise: string;
  register?: string;
  explore?: string;
};

export const EVENTS: InnovixEvent[] = [
  {
    id: "code-debugging",
    index: 1,
    title: "Code Debugging",
    category: "Coding",
    code: "dbg",
    logo: "/sites/innovix/assets/events/event_logos/code-debugging.jpg",
    premise:
      "The main event, featuring three technical sub-events focused on coding, software development, innovation, and real-world problem solving.",
    register: REGISTER_FORMS["code-debugging"] || undefined,
  },
  {
    id: "quiz",
    index: 2,
    title: "Quiz",
    category: "Quiz",
    code: "quiz",
    logo: "/sites/innovix/assets/events/event_logos/quiz.jpg",
    premise:
      "An intellectually charged event, featuring multiple rapid-fire rounds focused on core computing concepts, emerging technologies, logical reasoning, and general tech awareness.",
    register: REGISTER_FORMS["quiz"] || undefined,
  },
  {
    id: "paper-presentation",
    index: 3,
    title: "Paper Presentation",
    category: "Paper Presentation",
    code: "paper",
    logo: "/sites/innovix/assets/events/event_logos/paper-presentation.jpg",
    premise:
      "A flagship academic event, featuring structured sessions focused on original research, innovative ideas, technical analysis, and impactful real-world solutions.",
    register: REGISTER_FORMS["paper-presentation"] || undefined,
  },
  {
    id: "art-craft",
    index: 4,
    title: "Art & Craft",
    category: "Art & Craft",
    code: "art",
    logo: "/sites/innovix/assets/events/event_logos/art-craft.jpg",
    premise:
      "Vibrant artistic showcases featuring singing and dancing, encouraging creativity, self-expression, and stage confidence.",
    register: REGISTER_FORMS["art-craft"] || undefined,
  },
];

export type Contact = {
  name: string;
  role: string;
  email?: string;
  phone?: string;
  instagram?: string;
};

export const CONTACTS: Contact[] = [
  {
    name: "Dr. M Sreenivasulu",
    role: "CSE HOD",
  },
  {
    name: "Dr. B Ranjitha",
    role: "Faculty Coordinator 1 · CSE",
    email: "ranjithab.csegnit@gniindia.org",
  },
  {
    name: "Mr. K Vigneshwar",
    role: "Faculty Coordinator 2 · CSE",
    email: "kvigneshwar.gnit@gniindia.org",
  },
  {
    name: "Jawandh Singh",
    role: "President · CSE",
    email: "24831A0563@gniindia.org",
    phone: "8121887297",
  },
  {
    name: "B Sai Sri",
    role: "Vice President · CSE",
    phone: "97017 09955",
  },
];
