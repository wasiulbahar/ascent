// Writes verified direct links from data/links.tsv into paths/<slug>.md as "- link: URL" lines
// (right after each work's "- access:" line). Safe to rerun; run after re-rendering any path.
// data/links.tsv columns: slug, id, url, check, note (header line first).
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const rows = readFileSync(new URL("../data/links.tsv", import.meta.url), "utf8").trim().split(/\r?\n/).slice(1).map(l => l.split("\t"));
const bySlug = new Map();
for (const [slug, id, url] of rows) {
  if (!/^https:\/\/\S+$/.test(url || "")) continue;
  (bySlug.get(slug) || bySlug.set(slug, new Map()).get(slug)).set(id, url);
}
let n = 0;
for (const [slug, links] of bySlug) {
  const f = new URL(`../paths/${slug}.md`, import.meta.url);
  if (!existsSync(f)) { console.warn(`no path: ${slug}`); continue; }
  let id = null;
  const out = [];
  for (const l of readFileSync(f, "utf8").split("\n")) {
    if (/^- link: /.test(l)) continue; // old links are replaced
    const m = l.match(/^- id: ([\w-]+)/); if (m) id = m[1];
    if (/^## /.test(l)) id = null;
    out.push(l);
    if (id && /^- access: /.test(l) && links.has(id)) { out.push(`- link: ${links.get(id)}`); n++; }
  }
  writeFileSync(f, out.join("\n"));
}
console.log(`links written: ${n} in ${bySlug.size} paths`);
