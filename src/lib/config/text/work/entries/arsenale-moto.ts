import type {WorkPageExperience} from "../types";

export const arsenaleMotoExperience = {
  id: "arsenale-moto",
  sortStart: "2026-05",
  showOnLandingPage: true,
  landingPageDescription: "Full-Stack Developer",
  logoSrc: "/work/logos/arsenale-moto.webp",
  dateRange: "May 2026 — Jul 2026",
  role: "Full-Stack Developer — Contract",
  company: "Arsenale Moto",
  location: "Venice, Italy (Remote)",
  description:
    "I worked directly with the client to plan Arsenale Moto’s first website, then built and deployed it as the sole developer. I configured Strapi so staff could publish a motorcycle listing in about a minute once the photos and details were ready. After launch, the dealership received 10–20 valuation requests a day through the site.",
  tags: [
    {label: "Next.js"},
    {label: "TypeScript"},
    {label: "Strapi"},
    {label: "Resend"},
    {label: "Docker"},
    {label: "Dokploy"},
    {label: "Live site ↗", href: "https://arsenalemoto.it/"},
  ],
} as const satisfies WorkPageExperience;
