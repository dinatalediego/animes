import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const dataSource = readFileSync(new URL("../data.js", import.meta.url), "utf8");
const appSource = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const loginHtml = readFileSync(new URL("../login.html", import.meta.url), "utf8");
const gameHtml = readFileSync(new URL("../game.html", import.meta.url), "utf8");
const gameSource = readFileSync(new URL("../game-data.js", import.meta.url), "utf8");
const context = {};
const gameContext = {};

vm.runInNewContext(dataSource, context);
vm.runInNewContext(gameSource, gameContext);
const archive = context.ANIME_ARCHIVE;
const game = gameContext.ANIME_GAME;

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

assert.equal(game.length, 5, "The private game must contain exactly five decision trees.");
assert.deepEqual(
  [...game.map((universe) => universe.id)].sort(),
  [...archive.map((universe) => universe.id)].sort(),
  "The game must cover the same universes as the public museum.",
);
assert.ok(
  game.every((universe) => universe.nodes.start && universe.nodes.trivia),
  "Every decision tree needs a mystery entrance and a trivia node.",
);
assert.ok(
  game.every((universe) =>
    Object.values(universe.nodes).every((node) =>
      node.options.every((option) => option.tag && option.reaction && option.next),
    ),
  ),
  "Every choice needs an observable reaction and a next decision.",
);
assert.ok(
  game.every((universe) => universe.ranks.some((rank) => rank.min === 6)),
  "Every universe needs an expert verdict for the maximum score.",
);
assert.match(loginHtml, /¿Eres Cristian\?/);
assert.match(loginHtml, /autocomplete="current-password"/);
assert.match(gameHtml, /data-path-list/);
assert.match(gameHtml, /data-score-grid/);

process.env.GAME_USERNAME = "cristian";
process.env.GAME_PASSWORD_HASH = createHash("sha256").update("test-password").digest("hex");
process.env.SESSION_SECRET = "test-session-secret-with-at-least-32-characters";

const auth = await import("../lib/auth.js");
assert.equal(auth.validCredentials("cristian", "test-password"), true);
assert.equal(auth.validCredentials("cristian", "wrong-password"), false);
const token = auth.createSession("cristian");
assert.equal(auth.readSession(auth.SESSION_COOKIE + "=" + token).sub, "cristian");
assert.equal(auth.readSession(auth.SESSION_COOKIE + "=" + token + "tampered"), null);

console.log("Validated: public museum plus 5 protected decision trees, signed sessions, trivia and persistent verdicts.");
