import CaseStudyContent, {
  galleryCaptions,
  galleryThumbnailDescriptions,
  keyPhrase,
} from "../content/first-client-projects.mdx";
import type {ProjectsPageProject} from "../types";

const newArtVanguard = "https://www.newartvanguard.com/";
const arsenaleMoto = "https://arsenalemoto.it/";

const project = {
  slug: "first-client-projects",
  title: "Client Web Delivery",
  pinned: false,
  showOnLandingPage: true,
  landingPageDescription:
    "My first two paid client projects, completed during my final year of high school",
  demoUrls: [
    {label: "New Art Vanguard", href: newArtVanguard},
    {label: "Arsenale Moto", href: arsenaleMoto},
  ],
  showcaseAction: {
    kind: "contact",
    label: "Contact",
  },
  developmentPeriod: "2026",
  keyPhrase,
  caseStudy: {
    readTimeMinutes: 3,
    quickFacts: [
      {
        label: "Role",
        value: "Full-stack developer",
      },
      {
        label: "Period",
        value: "February–July 2026",
      },
      {
        label: "New Art Vanguard",
        value: "Three new pages and updates to over five others",
      },
      {
        label: "Arsenale Moto",
        value: "Sole developer for the dealership’s first website",
      },
      {
        label: "Valuation requests",
        value: "10–20 per day at Arsenale Moto after launch",
      },
    ],
    gallery: [
      {
        src: "/projects/first-client-projects/new-art-vanguard.webp",
        width: 1600,
        height: 900,
        alt: "New Art Vanguard’s animated coming-soon page",
        caption: galleryCaptions[0],
        thumbnailDescription: galleryThumbnailDescriptions[0],
        href: newArtVanguard,
      },
      {
        src: "/projects/first-client-projects/arsenale-moto.webp",
        width: 1920,
        height: 1080,
        alt: "Homepage of the Arsenale Moto motorcycle dealership",
        caption: galleryCaptions[1],
        thumbnailDescription: galleryThumbnailDescriptions[1],
        href: arsenaleMoto,
      },
    ],
    Content: CaseStudyContent,
  },
} as const;

export const firstClientProjects = project satisfies ProjectsPageProject;
