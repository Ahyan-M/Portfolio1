export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  github: string;
  demo?: string;
  featured?: boolean;
  color: string;
  role?: string;
  image?: string;
  imageAlt?: string;
  /** cover for photos, contain for logos */
  imageFit?: "cover" | "contain";
  imageBg?: string;
  location?: string;
  period?: string;
};

export const projects: Project[] = [
  {
    id: "resume-optimization",
    title: "AI Resume Optimization App",
    location: "Oshawa, Ontario · Personal Project",
    period: "Mar 2025 — Aug 2025",
    description:
      "Built a full-stack AI resume optimization platform with ATS scoring and keyword matching, improving match accuracy by up to 30% for 20 active users. Flask APIs used parallel processing, retries, and circuit breakers to handle 10 concurrent optimizations in an average of 2.5 seconds. Supabase supported authentication and job tracking, while the responsive React and Tailwind interface connected users to real-time dashboards and stored job data with 99% uptime.",
    tags: ["Python", "Flask", "React", "Tailwind CSS", "Supabase"],
    github: "https://github.com/Ahyan-M/Tailrd",
    demo: "https://tailrd.vercel.app",
    featured: true,
    color: "#B6512F",
    image: "/projects/tailrd-logo.png",
    imageAlt: "AI Resume Optimization App logo",
    imageFit: "contain",
    imageBg: "#FFFFFF",
  },
  {
    id: "metrolinx",
    title: "Metrolinx Transit Analytics Dashboard",
    period: "Mar 2026 — May 2026",
    location: "Oshawa, Ontario · Personal Project",
    description:
      "Processed over 1.1 million GO Transit records from GTFS datasets and public APIs. Built pandas ETL workflows with Python and PostgreSQL for data cleaning, temporal feature engineering, and route-level aggregation, then analyzed operational performance in Power BI. Documented business rules and system flows and used SQL and Excel to develop insights and recommendations.",
    tags: ["Python", "PostgreSQL", "Power BI", "pandas", "SQL", "Excel", "GTFS"],
    github: "https://github.com/Ahyan-M/Metrolinx-Project",
    featured: true,
    color: "#3D6B4F",
    image: "/projects/metrolinx-go.png",
    imageAlt: "GO Transit logo — Metrolinx Transit Analytics Dashboard",
    imageFit: "contain",
    imageBg: "#FFFFFF",
  },
  {
    id: "soccer-predictor",
    title: "Machine Learning Model",
    location: "Oshawa, Ontario · Personal Project",
    period: "Jan 2025 — Apr 2025",
    description:
      "Built a logistic regression model to predict Premier League outcomes, achieving 68% accuracy. Engineered features and evaluated results with confusion matrices, improving predictive power by 15%.",
    tags: ["Python", "NumPy", "pandas", "scikit-learn"],
    github: "https://github.com/Ahyan-M/Soccer-Match-Predictor",
    featured: true,
    color: "#2C4A6E",
    image: "/projects/soccer.png",
    imageAlt: "Soccer balls on a stadium pitch — Soccer Match Predictor project",
    imageFit: "cover",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
