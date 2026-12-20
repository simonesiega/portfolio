import {expect, it} from "vitest";
import {appConfig} from "./app-config";
import {appRoutes, contentPageSeo} from "./site-routes";

it("provides search metadata for every listing in the navigation", () => {
  const listings = appConfig.navigation.headerLinks.map(({href}) => href);
  expect(Object.keys(contentPageSeo).sort()).toEqual(listings.sort());

  for (const [route, seo] of Object.entries(contentPageSeo)) {
    expect(appRoutes).toContain(route);
    expect(seo.title).toMatch(/\S/);
    expect(seo.description).toMatch(/\S/);
  }
});
