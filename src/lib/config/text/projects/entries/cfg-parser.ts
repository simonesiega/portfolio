import CaseStudyContent, {galleryCaptions, keyPhrase} from "../content/cfg-parser.mdx";
import type {ProjectsPageProject} from "../types";

const githubUrl = "https://github.com/simonesiega/cfg-parser";

const project = {
  slug: "cfg-parser",
  title: "CFG Parser",
  pinned: false,
  showOnLandingPage: false,
  githubUrl,
  developmentPeriod: "2024",
  keyPhrase,
  caseStudy: {
    readTimeMinutes: 6,
    quickFacts: [
      {
        label: "Background",
        value: "My first Rust project",
      },
      {
        label: "Development time",
        value: "About a month",
      },
      {
        label: "Parser",
        value: "Handwritten recursive descent",
      },
      {
        label: "Operations",
        value: "Arithmetic, powers, and nth roots",
      },
      {
        label: "Run locally",
        value: "Cargo or Docker",
      },
    ],
    gallery: [
      {
        src: "/projects/cfg-parser/diagram.svg",
        width: 1200,
        height: 840,
        alt: "CFG Parser diagram showing tokenization, five levels of grammar rules, and where errors can occur",
        caption: galleryCaptions[0],
        href: `${githubUrl}/blob/master/docs/guides/architecture.md`,
        invertInLightTheme: true,
      },
    ],
    Content: CaseStudyContent,
  },
} as const;

export const cfgParserProject = project satisfies ProjectsPageProject;
