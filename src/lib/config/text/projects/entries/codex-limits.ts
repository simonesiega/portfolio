import CaseStudyContent, {
  galleryCaptions,
  galleryThumbnailDescriptions,
  keyPhrase,
} from "../content/codex-limits.mdx";
import type {ProjectsPageProject} from "../types";

const githubUrl = "https://github.com/simonesiega/codex-limits";
const npmUrl = "https://www.npmjs.com/package/@simonesiega/codex-limits";

const project = {
  slug: "codex-limits",
  title: "Codex Limits",
  pinned: false,
  showOnLandingPage: true,
  landingPageDescription: "A cross-platform CLI for tracking Codex usage and reset times",
  githubUrl,
  demoUrls: [
    {
      label: "View on npm",
      href: npmUrl,
    },
  ],
  showcaseAction: {
    kind: "external",
    label: "npm",
    href: npmUrl,
  },
  developmentPeriod: "2026",
  keyPhrase,
  caseStudy: {
    readTimeMinutes: 8,
    quickFacts: [
      {
        label: "Type",
        value: "Cross-platform CLI and terminal dashboard",
      },
      {
        label: "npm downloads",
        value: "4,000+",
      },
      {
        label: "Stack",
        value: "TypeScript, React, Ink, Bun",
      },
      {
        label: "Runtime",
        value: "Node.js 20+ on Linux, macOS, and Windows",
      },
      {
        label: "Integrations",
        value: "OpenCode, pi, and GitHub Copilot CLI",
      },
    ],
    gallery: [
      {
        src: "/projects/codex-limits/final-result-large.webp",
        width: 964,
        height: 783,
        alt: "Codex Limits terminal dashboard showing usage limits, reset times, and available credits",
        caption: galleryCaptions[0],
        thumbnailDescription: galleryThumbnailDescriptions[0],
        href: githubUrl,
      },
      {
        src: "/projects/codex-limits/opencode-result.webp",
        width: 1760,
        height: 937,
        alt: "Codex Limits read-only dashboard opened inside OpenCode",
        caption: galleryCaptions[1],
        thumbnailDescription: galleryThumbnailDescriptions[1],
        href: `${githubUrl}#agent-integrations`,
      },
      {
        src: "/projects/codex-limits/npm-package.webp",
        width: 1233,
        height: 880,
        alt: "Public npm page for the @simonesiega/codex-limits package",
        caption: galleryCaptions[2],
        thumbnailDescription: galleryThumbnailDescriptions[2],
        href: npmUrl,
      },
      {
        src: "/projects/codex-limits/publish-workflow.webp",
        width: 1902,
        height: 746,
        alt: "Successful GitHub Actions workflow publishing Codex Limits to npm",
        caption: galleryCaptions[3],
        thumbnailDescription: galleryThumbnailDescriptions[3],
        href: `${githubUrl}/actions/workflows/publish.yml`,
      },
    ],
    Content: CaseStudyContent,
  },
} as const;

export const codexLimitsProject = project satisfies ProjectsPageProject;
