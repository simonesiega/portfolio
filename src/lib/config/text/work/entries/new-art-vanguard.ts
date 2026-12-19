import type {WorkPageExperience} from "../types";

export const newArtVanguardExperience = {
  id: "new-art-vanguard",
  sortStart: "2026-02",
  showOnLandingPage: true,
  landingPageDescription: "Full-Stack Developer",
  logoSrc: "/work/logos/new-art-vanguard.webp",
  dateRange: "Feb 2026 — Jul 2026",
  role: "Full-Stack Developer — Contract",
  company: "New Art Vanguard",
  location: "Miami, FL (Remote)",
  description:
    "As part of a three-developer team, I updated more than five existing pages and built three new ones to match the site’s visual identity. I also introduced Docker to our development workflow, reducing setup and release preparation time by 25%.",
  tags: [
    {label: "HTML"},
    {label: "CSS"},
    {label: "JavaScript"},
    {label: "PHP"},
    {label: "Docker"},
    {label: "Live site ↗", href: "https://www.newartvanguard.com/"},
  ],
} as const satisfies WorkPageExperience;
