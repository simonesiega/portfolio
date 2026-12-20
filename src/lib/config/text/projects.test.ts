import {entryIds, expectSecureUrl} from "../test-helpers";
import {featuredFirst} from "./projects/project-entries";
import {describe, expect, it} from "vitest";
import {
  getProjectBySlug,
  getProjectCaseStudyHref,
  projectsText,
  type ProjectsPageProject,
} from "./projects";

const projects: readonly ProjectsPageProject[] = projectsText.projects;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe("projects text model", () => {
  it("keeps shared page copy complete", () => {
    const copy = [
      projectsText.hero.sectionId,
      projectsText.hero.title,
      projectsText.hero.subtitle,
      ...Object.values(projectsText.sections),
      ...Object.values(projectsText.seo),
      ...Object.values(projectsText.caseStudyPage),
    ];

    for (const value of copy) {
      expect(value.trim().length).toBeGreaterThan(0);
    }
  });

  it("registers every project entry and case-study file", () => {
    const projectSlugs = projects.map((project) => project.slug).sort();
    expect(entryIds(new URL("./projects/entries/", import.meta.url), ".ts")).toEqual(projectSlugs);
    expect(entryIds(new URL("./projects/content/", import.meta.url), ".mdx")).toEqual(projectSlugs);
  });

  it("keeps project identity, routes, links, and SEO valid", () => {
    const projectSlugs = new Set<string>();
    const projectTitles = new Set<string>();

    expect(projects.length).toBeGreaterThan(0);
    expect(projects.some((project) => project.showOnLandingPage)).toBe(true);

    for (const project of projects) {
      expect(project.slug).toMatch(slugPattern);
      expect(project.title.trim().length).toBeGreaterThan(0);
      expect(project.keyPhrase.trim().length).toBeGreaterThan(0);
      expect(projectSlugs.has(project.slug), `Duplicate project slug: ${project.slug}`).toBe(false);
      expect(projectTitles.has(project.title), `Duplicate project title: ${project.title}`).toBe(
        false
      );
      projectSlugs.add(project.slug);
      projectTitles.add(project.title);

      if (project.showOnLandingPage) {
        expect(project.landingPageDescription.trim().length).toBeGreaterThan(0);
      }

      if (project.githubUrl) {
        expectSecureUrl(project.githubUrl, `${project.slug}.githubUrl`);
      }

      if (project.demoUrls) {
        expect(project.demoUrls.length).toBeGreaterThan(0);
        expect(new Set(project.demoUrls.map((demo) => demo.href)).size).toBe(
          project.demoUrls.length
        );

        for (const demo of project.demoUrls) {
          expect(demo.label.trim().length).toBeGreaterThan(0);
          expectSecureUrl(demo.href, `${project.slug}.demoUrls`);
        }
      }

      if (project.showcaseAction) {
        expect(project.showcaseAction.label.trim().length).toBeGreaterThan(0);

        if (project.showcaseAction.kind === "external") {
          expectSecureUrl(project.showcaseAction.href, `${project.slug}.showcaseAction`);
        }
      }

      expect(getProjectBySlug(project.slug)).toBe(project);
      expect(getProjectCaseStudyHref(project.slug)).toBe(`/projects/${project.slug}`);
    }

    expect(getProjectBySlug("unknown-project-slug")).toBeUndefined();
  });

  it("enforces complete case-study summaries, media, and MDX content", () => {
    for (const project of projects) {
      const {caseStudy} = project;

      expect(Number.isInteger(caseStudy.readTimeMinutes)).toBe(true);
      expect(caseStudy.readTimeMinutes).toBeGreaterThan(0);
      expect(caseStudy.quickFacts.length).toBeGreaterThan(0);
      expect(typeof caseStudy.Content).toBe("function");

      const quickFactLabels = new Set<string>();
      for (const quickFact of caseStudy.quickFacts) {
        expect(quickFact.label.trim().length).toBeGreaterThan(0);
        expect(quickFact.value.trim().length).toBeGreaterThan(0);
        expect(
          quickFactLabels.has(quickFact.label),
          `Duplicate quick fact label in ${project.slug}: ${quickFact.label}`
        ).toBe(false);
        quickFactLabels.add(quickFact.label);
      }

      if (!caseStudy.gallery) {
        continue;
      }

      expect(caseStudy.gallery.length).toBeGreaterThan(0);
      const gallerySources = new Set<string>();
      const galleryCaptions = new Set<string>();

      for (const image of caseStudy.gallery) {
        expect(image.src).toMatch(/^\/[^/]/);
        expect(image.alt.trim().length).toBeGreaterThan(0);
        expect(image.caption?.trim().length).toBeGreaterThan(0);
        expect(
          gallerySources.has(image.src),
          `Duplicate gallery image in ${project.slug}: ${image.src}`
        ).toBe(false);
        gallerySources.add(image.src);

        if (image.caption) {
          expect(
            galleryCaptions.has(image.caption),
            `Duplicate gallery caption in ${project.slug}: ${image.caption}`
          ).toBe(false);
          galleryCaptions.add(image.caption);
        }

        if (image.thumbnailDescription !== undefined) {
          expect(image.thumbnailDescription.trim().length).toBeGreaterThan(0);
        }

        if (image.href) {
          expectSecureUrl(image.href, `${project.slug}.gallery.href`);
        }
      }
    }
  });

  it("shows featured projects first and keeps the remaining projects in registry order", () => {
    const entries = [
      {slug: "b", pinned: false},
      {slug: "d", pinned: true},
      {slug: "a", pinned: false},
      {slug: "c", pinned: true},
    ];
    expect(featuredFirst(entries).map(({slug}) => slug)).toEqual(["d", "c", "b", "a"]);
    expect(projects).toEqual(featuredFirst(projects));
  });
});
