// Builds data/index.json: the stages and works of every path, small enough for search to load
// once instead of fetching all ~800 path files. Run after adding or changing paths.
import { readFileSync, writeFileSync } from "node:fs";
import { parsePath } from "../src/content.js";
import { PATHS } from "../src/paths.js";

const out = {};
for (const m of PATHS) {
  const p = parsePath(readFileSync(new URL(`../paths/${m.slug}.md`, import.meta.url), "utf8"));
  out[m.slug] = {
    s: p.stages.map(s => [s.name, s.level || "", s.covers || []]),
    w: p.works.map(w => [w.id, w.title, w.creator, w.stage.num]),
    f: p.works.filter(w => w.access.key.startsWith("free")).length, // works free to read online
  };
}
writeFileSync(new URL("../data/index.json", import.meta.url), JSON.stringify(out));
console.log(`index: ${Object.keys(out).length} paths`);
