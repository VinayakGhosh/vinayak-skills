#!/usr/bin/env node
// Build the explainer page: node build.mjs <data.json> <out.html>
// Checks the data's shape and that every email and phone number on the page is synthetic,
// then inlines the data into assets/template.html.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const [, , dataPath, outPath] = process.argv;
if (!dataPath || !outPath) {
  console.error("usage: node build.mjs <data.json> <out.html>");
  process.exit(2);
}

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(dataPath, "utf8");
const data = JSON.parse(raw);
const problems = [];

// --- shape ---
for (const k of ["title", "headline", "lede", "slices"]) if (!data[k]) problems.push(`missing top-level "${k}"`);
if (data.headline && (!Array.isArray(data.headline) || data.headline.length !== 2))
  problems.push(`"headline" must be [firstLine, cutWord]`);
(data.slices || []).forEach((s, i) => {
  const at = `slices[${i}] (${s.id || "no id"})`;
  for (const k of ["id", "badge", "heading", "story", "cells"]) if (!s[k]) problems.push(`${at}: missing "${k}"`);
  if (s.story && !Array.isArray(s.story)) problems.push(`${at}: "story" must be an array of paragraphs`);
  if (!s.decisions?.length && !s.matrix && !s.l2callouts?.length) problems.push(`${at}: nothing for level 2 (add "decisions", "matrix" or "l2callouts")`);
  if (s.status && !(Array.isArray(s.status) && ["ok", "warn", "bad", "now"].includes(s.status[0]))) problems.push(`${at}: "status" must be [ok|warn|bad|now, text]`);
  if ((s.refs || []).some((r) => r.n) && !data.repo) problems.push(`${at}: refs use PR or issue numbers ("n") but top-level "repo" is not set`);
  if (!s.deep) problems.push(`${at}: no "deep" (level 3 would be empty)`);
  const d = s.demo;
  if (d && !["player", "beforeAfter"].includes(d.type)) problems.push(`${at}: demo.type must be "player" or "beforeAfter"`);
  if (d?.type === "player") d.steps?.forEach((st, j) => { if (!st.screen?.cards) problems.push(`${at}: demo.steps[${j}].screen.cards missing`); });
  if (d?.type === "beforeAfter" && d.labels?.length !== d.panes?.length) problems.push(`${at}: demo.labels and demo.panes differ in length`);
  if (s.matrix) s.matrix.roles.forEach((r) => { if (r.results.length !== s.matrix.actions.length) problems.push(`${at}: matrix role "${r.name}" has ${r.results.length} results for ${s.matrix.actions.length} actions`); });
});
(data.quiz || []).forEach((q, i) => { if (!(q.answer >= 0 && q.answer < q.options.length)) problems.push(`quiz[${i}]: answer index out of range`); });

// --- synthetic people only: every email and phone number must be obviously invented ---
const text = raw.replace(/https?:\/\/[^\s"<]+/g, " ");
for (const m of text.matchAll(/[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+)/g)) {
  const dom = m[1].toLowerCase();
  if (!(dom === "example.com" || dom.endsWith(".example.com") || dom.endsWith(".test") || dom.endsWith(".example") || dom.endsWith(".invalid")))
    problems.push(`email "${m[0]}" is not on a reserved domain (example.com, .test)`);
}
for (const m of text.matchAll(/(?:\+?1[\s.-]?)?\(?(\d{3})\)?[\s.-]?(\d{3})[\s.-]?(\d{4})\b/g)) {
  if (m[1] !== "555" && !(m[2] === "555" && m[3].startsWith("01"))) problems.push(`phone-like "${m[0].trim()}" is outside the +1555 range`);
}

if (problems.length) {
  console.error("Not built:\n- " + problems.join("\n- "));
  process.exit(1);
}

const json = JSON.stringify(data).replace(/</g, "\\u003c");
const html = readFileSync(join(here, "../assets/template.html"), "utf8")
  .replace("__TITLE__", data.title.replace(/[<&]/g, ""))
  .replace("__DATA__", () => json);
writeFileSync(outPath, html);
console.log(`Built ${outPath}: ${data.slices.length} slices, ${(html.length / 1024).toFixed(0)} KB`);
