export const SITE_NAME = "Rohan Sudheer";
export const SITE_TAGLINE = "AI Software Engineer";
export const SITE_DESCRIPTION =
  "Portfolio of Rohan Sudheer — an AI software engineer building LLM-powered products, RAG systems, and intelligent platforms, with robotics and full-stack engineering to back it up.";

export const CONTACT_EMAIL = "rohansudheer05@gmail.com";
export const CONTACT_PHONE = "+91-7012511561";

export const SOCIAL_LINKS = {
  github: "https://github.com/Rohan-sudheer",
  linkedin: "https://www.linkedin.com/in/rohan-sudheer-139607290/",
  email: `mailto:${CONTACT_EMAIL}`,
};

export interface NavLink {
  id: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const PROJECT_TYPES = [
  "Full-time opportunity",
  "Internship",
  "Freelance / Contract project",
  "Research collaboration",
  "Other",
];
