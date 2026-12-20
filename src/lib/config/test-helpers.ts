import {readdirSync} from "node:fs";
import {expect} from "vitest";

export function expectSecureUrl(value: string, label: string) {
  const url = new URL(value);
  expect(url.protocol, label).toBe("https:");
  expect(url.username, label).toBe("");
  expect(url.password, label).toBe("");
}

export function entryIds(directory: URL, extension: ".ts" | ".mdx") {
  return readdirSync(directory)
    .filter((name) => name.endsWith(extension))
    .map((name) => name.slice(0, -extension.length))
    .sort();
}
