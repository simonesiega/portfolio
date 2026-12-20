import {expect, it} from "vitest";
import {mediaConfig} from "./media";

it("uses positive whole pixels for Next Image dimensions", () => {
  for (const [page, presets] of Object.entries(mediaConfig)) {
    for (const [name, {width, height}] of Object.entries(presets)) {
      for (const size of [width, height]) {
        expect(Number.isInteger(size), `${page}.${name}`).toBe(true);
        expect(size, `${page}.${name}`).toBeGreaterThan(0);
      }
    }
  }
});
