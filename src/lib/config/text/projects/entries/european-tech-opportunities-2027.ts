import CaseStudyContent, {
  galleryCaptions,
  galleryThumbnailDescriptions,
  keyPhrase,
} from "../content/european-tech-opportunities-2027.mdx";
import type {ProjectsPageProject} from "../types";

const website = "https://techopportunities.eu/";
const githubUrl = "https://github.com/simonesiega/european-tech-opportunities-2027";

const project = {
  slug: "european-tech-opportunities-2027",
  title: "European Tech Opportunities 2027",
  pinned: true,
  showOnLandingPage: true,
  landingPageDescription:
    "An open-source directory of tech internships and new grad roles across Europe",
  githubUrl,
  demoUrls: [
    {
      label: "Website",
      href: website,
    },
  ],
  showcaseAction: {
    kind: "external",
    label: "Website",
    href: website,
  },
  developmentPeriod: "2026",
  keyPhrase,
  caseStudy: {
    readTimeMinutes: 9,
    quickFacts: [
      {
        label: "Type",
        value: "Open-source directory and data pipeline",
      },
      {
        label: "Reach",
        value: "10,000+ users across 70+ countries",
      },
      {
        label: "Open roles",
        value: "700+ internships and new grad roles at once",
      },
      {
        label: "Stack",
        value: "Python, SQLite, Next.js, TypeScript",
      },
      {
        label: "Infrastructure",
        value: "Docker, GitHub Actions, self-managed VPS",
      },
    ],
    gallery: [
      {
        src: "/projects/european-tech-opportunities-2027/light-theme.webp",
        width: 1920,
        height: 911,
        alt: "Search filters and a table of European tech roles in light mode",
        caption: galleryCaptions[0],
        thumbnailDescription: galleryThumbnailDescriptions[0],
        href: website,
      },
      {
        src: "/projects/european-tech-opportunities-2027/dark-theme.webp",
        width: 1920,
        height: 911,
        alt: "The internship and new grad directory in dark mode",
        caption: galleryCaptions[1],
        thumbnailDescription: galleryThumbnailDescriptions[1],
        href: website,
      },
      {
        src: "/projects/european-tech-opportunities-2027/diagram.svg",
        width: 1600,
        height: 900,
        alt: "Job listings pass through eligibility checks into SQLite, which feeds the public directory",
        caption: galleryCaptions[2],
        thumbnailDescription: galleryThumbnailDescriptions[2],
        href: `${githubUrl}/blob/main/docs/maintainers/engineering/architecture.md`,
        invertInLightTheme: true,
      },
    ],
    Content: CaseStudyContent,
  },
} as const;

export const europeanTechOpportunities2027Project = project satisfies ProjectsPageProject;
