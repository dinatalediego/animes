import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const dataSource = readFileSync(new URL("../data.js", import.meta.url), "utf8");
const appSource = readFileSync(new URL("../app.js", import.meta.url), "utf8");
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
  archive.every((universe) =>
    ["signature", "atmosphere", "palette"].every((key) => universe[key]),
  ),
  "Every universe needs its own visual identity.",
);
assert.equal(
  new Set(archive.map((universe) => universe.palette.room)).size,
  5,
  "Every universe needs a distinct room palette.",
);
assert.ok(
  archive.flatMap((universe) => universe.moments).every((moment) =>
    ["title", "arc", "scene", "meaning", "legacy", "pulse"].every((key) => moment[key]),
  ),
  "Every memory needs complete museum interpretation.",
);
assert.match(html, /<title>Archivo de lo imposible/);
assert.match(html, /data-universe-tabs/);
assert.match(html, /aria-live="polite"/);
assert.match(html, /data-save-memory/);
assert.match(html, /data-personal-grid/);
assert.match(html, /01 · Dato/);
assert.match(appSource, /localStorage\.setItem/);
assert.match(appSource, /renderPersonalArchive/);
assert.match(css, /body\[data-universe="one-piece"\]/);
assert.match(css, /body\[data-universe="death-note"\]/);
assert.match(css, /@media \(max-width: 680px\)/);
assert.match(css, /prefers-reduced-motion/);

console.log("Validated: 5 distinct rooms, 15 memories, persistent choices and an observable personal archive.");
