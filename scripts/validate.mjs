import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const dataSource = readFileSync(new URL("../data.js", import.meta.url), "utf8");
const context = {};

vm.runInNewContext(dataSource, context);
const archive = context.ANIME_ARCHIVE;

assert.equal(archive.length, 5, "The museum must contain exactly five universes.");
assert.equal(
  archive.reduce((total, universe) => total + universe.moments.length, 0),
  15,
  "The museum must contain exactly fifteen memories.",
);
assert.equal(new Set(archive.map((universe) => universe.id)).size, 5, "Universe IDs must be unique.");
assert.ok(archive.every((universe) => universe.moments.length === 3), "Each room needs three memories.");
assert.ok(
  archive.flatMap((universe) => universe.moments).every((moment) =>
    ["title", "arc", "scene", "meaning", "legacy", "pulse"].every((key) => moment[key]),
  ),
  "Every memory needs complete museum interpretation.",
);
assert.match(html, /<title>Archivo de lo imposible/);
assert.match(html, /data-universe-tabs/);
assert.match(html, /aria-live="polite"/);
assert.match(css, /@media \(max-width: 680px\)/);
assert.match(css, /prefers-reduced-motion/);

console.log("Validated: 5 rooms, 15 memories, responsive and accessible museum shell.");
