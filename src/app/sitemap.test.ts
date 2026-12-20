import {readdirSync} from "node:fs";
import {expect, it} from "vitest";
import {entryIds} from "@/lib/config/test-helpers";
import {getSiteOrigin} from "@/lib/site-url";
import sitemap from "./sitemap";

it("publishes every static page and MDX case study exactly once at the canonical origin", () => {
  const pages = readdirSync(new URL("./", import.meta.url), {recursive: true, encoding: "utf8"})
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => /(?:^|\/)page\.tsx$/.test(file) && !file.includes("["))
    .map((file) => file.replace(/\/?page\.tsx$/, ""));
  const studies = entryIds(
    new URL("../lib/config/text/projects/content/", import.meta.url),
    ".mdx"
  ).map((slug) => `projects/${slug}`);
  const origin = getSiteOrigin();
  const expected = [...pages, ...studies].map((path) => `${origin}/${path}`);

  expect(
    sitemap()
      .map(({url}) => url)
      .sort()
  ).toEqual(expected.sort());
});
