import type {WorkPageExperience} from "../types";

export const dacosSrlExperience = {
  id: "dacos-srl",
  sortStart: "2025-05",
  showOnLandingPage: true,
  landingPageDescription: "Software Developer Intern",
  logoSrc: "/work/logos/dacos-srl.webp",
  dateRange: "May 2025 — Jun 2025",
  role: "Software Developer Intern",
  company: "Dacos S.r.l.",
  location: "Venice, Italy",
  description:
    "During my internship, I built a Vue.js e-commerce prototype with another developer. Optimizing database queries and caching helped the application handle up to 100 concurrent users in load tests. I presented the finished prototype to the team and documented the key technical decisions.",
  tags: [
    {label: "Vue.js"},
    {label: "Docker"},
    {label: "Git"},
    {label: "Query Optimization"},
    {label: "E-commerce"},
  ],
} as const satisfies WorkPageExperience;
