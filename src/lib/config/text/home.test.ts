import {describe, expect, it} from "vitest";
import {appConfig} from "../app-config";
import {appRoutes} from "../site-routes";
import {expectSecureUrl} from "../test-helpers";
import {homeText} from "./home";
import {projectsText} from "./projects";
import {workText} from "./work";

const {intro} = homeText;

describe("home page", () => {
  it("offers a local résumé download, direct email, and secure profile and school links", () => {
    const icons = intro.socialLinks.map(({icon}) => icon);
    expect(new Set(icons).size).toBe(icons.length);
    expect(icons).toEqual(expect.arrayContaining(["resume", "email"]));

    for (const link of intro.socialLinks) {
      expect(link.label).toMatch(/\S/);
      if (link.icon === "email") {
        expect(link.href).toBe(`mailto:${appConfig.contact.email}`);
      } else if (link.icon === "resume") {
        expect(link.href).toMatch(/^\/(?!\/)[^/]+\.pdf$/i);
        expect(link.href).not.toContain("..");
        expect(link.download).toMatch(/\.pdf$/i);
      } else {
        expectSecureUrl(link.href, link.label);
      }
    }

    for (const item of intro.education.items) {
      expect(item.school).toMatch(/\S/);
      expect(item.description).toMatch(/\S/);
      expectSecureUrl(item.href, item.school);
    }
  });

  it("links only visible projects to their own case studies in registry order", () => {
    const visible = projectsText.projects.filter((project) => project.showOnLandingPage);
    expect(appRoutes).toContain(intro.projects.seeAllHref);
    expect(intro.projects.items).toHaveLength(visible.length);
    visible.forEach((project, index) => {
      const href = `/projects/${project.slug}`;
      expect(appRoutes).toContain(href);
      expect(intro.projects.items[index]).toEqual({
        href,
        title: project.title,
        description: project.landingPageDescription,
      });
    });
  });

  it("pairs each visible job with the right company, logo, role and dates", () => {
    const visible = workText.experiences.filter((job) => job.showOnLandingPage);
    expect(appRoutes).toContain(intro.works.seeAllHref);
    expect(intro.works.items).toHaveLength(visible.length);
    visible.forEach((job, index) => {
      expect(intro.works.items[index]).toEqual({
        title: job.company,
        description: job.landingPageDescription,
        dateRange: job.dateRange,
        imageSrc: job.logoSrc,
      });
    });
  });

  it("provides alternative text and labels for personal images", () => {
    expect(intro.profileImage.alt).toMatch(/\S/);
    for (const image of intro.about.images) {
      expect(image.label).toMatch(/\S/);
      expect(image.alt).toMatch(/\S/);
    }
  });
});
