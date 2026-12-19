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
    type: "Internship",
    period: "Present",
    status: "Current",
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
      "Supported business systems analysis for TD's credit platform, collaborating across requirements, testing, and production.",
      "Gathered, analyzed, and documented business and technology requirements, translating needs into functional requirements and acceptance criteria.",
      "Conducted user research and usability testing to inform and iterate on wireframes and prototypes.",
      "Contributed to a design system and style guide to maintain consistency across platforms.",
    ],
  },
  {
    id: "vosyn-ui-ux-design-intern",
    company: "Vosyn",
    role: "UI/UX Design Intern",
    type: "Internship",
    period: "Sep 2025 — Dec 2025",
    duration: "4 mos",
    location: "Etobicoke, Ontario, Canada · Remote",
    logo: "/experience/vosyn.png",
    logoAlt: "Vosyn logo",
    logoBg: "#000000",
    highlights: [
      "Built responsive, accessible web and mobile interfaces from Figma designs using HTML, CSS, and JavaScript.",
      "Created and refined wireframes and prototypes using user research, usability testing, analytics, and feedback.",
      "Worked with product, design, and engineering to develop reusable components and maintain a consistent design system.",
    ],
  },
];
