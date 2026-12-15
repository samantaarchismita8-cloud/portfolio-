import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { traceSort } from "../src/lib/quicksort.ts";
import { emailLink } from "../src/lib/utils.ts";
import {
  person,
  stories,
  social,
  achievements,
  instagramReel,
} from "../src/data/portfolio.ts";

test("Sorting trace handles duplicates, negatives, small arrays and does not mutate input", () => {
  for (const values of [
    [],
    [1],
    [2, 1],
    [7, 3, 9, 1, 6, 2, 8, 4, 5],
    [5, 3, 5, -1, 2],
  ]) {
    const before = values.slice();
    assert.deepEqual(
      traceSort(values).at(-1)?.values,
      values.toSorted((a, b) => a - b),
    );
    assert.deepEqual(before, values);
  }
});
test("Mail draft keeps user content out of the recipient and headers", () => {
  const body = "Brand #1 & UGC\n+ a meeting?";
  const url = new URL(emailLink(person.email, "Hello\r\n&bcc=other", body));
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, person.email);
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.equal(url.searchParams.get("subject"), "Hello &bcc=other");
  assert.equal(url.searchParams.get("body"), body);
});
test("Public assets and PDF downloads exist", () => {
  for (const file of [
    person.resume,
    person.kit,
    person.portrait,
    ...stories.map((s) => s.cover),
    "/mark.svg",
    "/images/social.jpg",
    "/images/camera.webp",
    "/manifest.webmanifest",
  ]) {
    if (file) assert.ok(existsSync("public" + file), file);
  }
});
test("Public profile, video and event links use HTTPS", () => {
  for (const href of [
    ...Object.values(social),
    ...stories.map((s) => s.url),
    ...achievements.map((s) => s.url),
    instagramReel,
  ]) {
    if (href) assert.equal(new URL(href).protocol, "https:");
  }
});
