import {expect, test} from "@playwright/test";
import {getProjectRoutes} from "./helpers/sitemap";

test("project navigation resets scroll before rendering the case study", async ({page}) => {
  await page.setViewportSize({width: 375, height: 400});
  await page.goto("/projects");

  const caseStudyLinks = page.getByRole("link", {name: /^Open case study /i});
  await expect(caseStudyLinks.first()).toBeVisible();

  const caseStudyLink = caseStudyLinks.last();
  const href = await caseStudyLink.getAttribute("href");
  const projectTitle = (await caseStudyLink.textContent())?.trim();

  expect(href).toMatch(/^\/projects\/[a-z0-9-]+$/);
  expect(projectTitle).toBeTruthy();

  await caseStudyLink.scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

  await caseStudyLink.click();
  await expect(page).toHaveURL(href!);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.getByRole("heading", {name: projectTitle!, level: 1})).toBeVisible();
});

test("project link accessible names include their visible text", async ({page}) => {
  await page.goto("/projects");
  const links = page.locator("article a[aria-label]");
  expect(await links.count()).toBeGreaterThan(0);

  for (const link of await links.all()) {
    const text = (await link.innerText()).trim();
    const name = await link.getAttribute("aria-label");
    expect(text).not.toBe("");
    expect(name?.toLowerCase()).toContain(text.toLowerCase());
  }
});

test("every project case study renders its content links", async ({page, request}) => {
  const projectRoutes = await getProjectRoutes(request);

  expect(projectRoutes.length).toBeGreaterThan(0);

  for (const route of projectRoutes) {
    await test.step(route, async () => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);

      const links = page.locator(".project-case-study-mdx").getByRole("link");
      await links.first().scrollIntoViewIfNeeded();
      await expect(links.first()).toBeVisible();
      for (const link of await links.all()) {
        await expect(link).toHaveAccessibleName(/\S/);
        await expect(link).toHaveAttribute("href", /^https:\/\//);
        await expect(link).toHaveAttribute("target", "_blank");
        await expect(link).toHaveAttribute("rel", /\bnoopener\b/);
      }
    });
  }
});

test("galleries reserve their final size before images load", async ({page, request}) => {
  await page.emulateMedia({reducedMotion: "reduce"});
  for (const projectRoute of await getProjectRoutes(request)) {
    await test.step(projectRoute, async () => {
      const imagesReady = Promise.withResolvers<void>();
      await page.route("**/*", async (route) => {
        if (route.request().resourceType() === "image") await imagesReady.promise;
        await route.continue();
      });
      try {
        await page.goto(projectRoute, {waitUntil: "domcontentloaded"});
        const image = page.locator("figure > div img").first();
        await expect(image).toHaveJSProperty("naturalWidth", 0);
        const before = await image.boundingBox();
        expect(before).not.toBeNull();
        imagesReady.resolve();
        await image.evaluate((element) => (element as HTMLImageElement).decode());
        const after = await image.boundingBox();
        expect(after?.width).toBeCloseTo(before!.width, 1);
        expect(after?.height).toBeCloseTo(before!.height, 0);
      } finally {
        imagesReady.resolve();
        await page.unroute("**/*");
      }
    });
  }
});

test("multi-image project galleries switch the selected image", async ({page, request}) => {
  const projectRoutes = await getProjectRoutes(request);
  let testedGallery = false;

  for (const route of projectRoutes) {
    await page.goto(route);

    const previews = page.getByRole("group", {name: "Project image previews"}).getByRole("button");

    if ((await previews.count()) < 2) {
      continue;
    }

    await test.step(route, async () => {
      testedGallery = true;
      const selectedImage = page.locator("figure > div img").first();
      const caption = page.locator("figure figcaption");
      const initialSource = await selectedImage.getAttribute("src");
      const initialCaption = await caption.innerText();
      const nextPreview = previews.nth(1);

      await nextPreview.click();
      await expect(nextPreview).toHaveAttribute("aria-pressed", "true");
      await expect(previews.first()).toHaveAttribute("aria-pressed", "false");
      await expect(selectedImage).not.toHaveAttribute("src", initialSource!);
      await expect(caption).not.toHaveText(initialCaption);
      await selectedImage.evaluate((image) => (image as HTMLImageElement).decode());

      await previews.first().press("Enter");
      await expect(previews.first()).toHaveAttribute("aria-pressed", "true");
      await expect(nextPreview).toHaveAttribute("aria-pressed", "false");
      await expect(selectedImage).toHaveAttribute("src", initialSource!);
      await expect(caption).toHaveText(initialCaption);
    });
  }

  expect(testedGallery, "Expected at least one project with a multi-image gallery").toBe(true);
});
