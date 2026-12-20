import {expect, it} from "vitest";
import {appRoutes, contentPageSeo} from "./site-routes";
import {projectsText} from "./text/projects";
import {workText} from "./text/work";

it("gives each listing a search description that names a published entry", () => {
  const titles = projectsText.projects.map(({title}) => title);
  const companies = workText.experiences.map(({company}) => company);

  for (const [route, seo] of Object.entries(contentPageSeo)) {
    const names = route === "/projects" ? titles : companies;
    expect(appRoutes).toContain(route);
    expect(seo.title).toMatch(/\S/);
    expect(
      names.some((name) => seo.description.includes(name)),
      route
    ).toBe(true);
  }
});
