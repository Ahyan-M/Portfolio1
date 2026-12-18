export type Experience = {
  id: string;
  company: string;
  role: string;
  type?: string;
  period: string;
  duration?: string;
  location?: string;
  status?: string;
  logo?: string;
  logoAlt?: string;
  logoBg?: string;
  highlights: string[];
};

export const experiences: Experience[] = [
  {
    id: "rbc-data-analyst",
    company: "RBC",
    role: "Data Analyst",
    period: "Upcoming",
    status: "Incoming",
    logo: "/experience/rbc.png",
    logoAlt: "RBC Royal Bank logo",
    logoBg: "#006ac3",
    highlights: [],
  },
  {
    id: "td-business-systems-analyst",
    company: "TD",
    role: "Business Systems Analyst Intern",
    type: "Internship",
    period: "Sep 2026 — Dec 2026",
    duration: "3 mos",
    location: "Toronto, Ontario",
    logo: "/experience/td.png",
    logoAlt: "TD Bank logo",
    logoBg: "#008a00",
    highlights: [
      "Participated in Agile ceremonies and collaborated with software engineers, product owners, and quality engineers across requirements, testing, and production.",
      "Gathered, analyzed, and documented business and technology requirements, translating needs into functional requirements and acceptance criteria.",
      "Conducted user research and usability testing to inform and iterate on wireframes and prototypes.",
      "Contributed to a design system and style guide to maintain consistency across platforms.",
    ],
  },
];
