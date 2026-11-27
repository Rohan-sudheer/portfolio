export const CATEGORIES = [
  { id: "robotics", label: "Robotics", heading: "Machines that sense and act",
    blurb: "Embedded hardware, control and perception, built so a robot can work safely in the real world." },
  { id: "ai", label: "AI & ML", heading: "Models that turn data into decisions",
    blurb: "Applied machine learning, from clinical risk scoring to space-weather anomaly detection and LLM assistants." },
  { id: "software", label: "Software", heading: "Products people actually use",
    blurb: "Full-stack web platforms with clean APIs, real workflows and production deployments." },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export type Project = {
  slug: string;
  title: string;
  category: CategoryId;
  year: string;
  role: string;
  summary: string;
  /** Paragraphs separated by blank lines. */
  description: string;
  highlights: string[];
  tech: string[];
  image: string; // file name in data/uploads, or ""
  github: string;
  demo: string;
  order: number;
};

export const isCategory = (v: string): v is CategoryId => CATEGORIES.some((c) => c.id === v);
