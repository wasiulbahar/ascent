// Merge free-alternative search results (TSV: slug stage type title creator length url check covers)
// into data/alts.json = {slug: {stage: {type,title,creator,length,url,covers}}}. Only confirmed (200) https links
// from official sources; the stage must exist and still contain a paid work.
// Usage: node tools/build_alts.mjs <file.tsv>...  (then rerun tools/pull_link_reviews.mjs: this rewrites alts.json)
import { readFileSync, writeFileSync } from "node:fs";
import { parsePath } from "../src/content.js";
import { PATHS } from "../src/paths.js";

const BAD = /wikipedia\.org|scribd\.com|coursehero\.com|blinkist|sparknotes|bit\.ly|tinyurl|libgen|z-lib|pdfdrive|shmoop|gradesaver|cliffsnotes/i;
const TYPES = new Set(["watch", "listen", "read", "course"]);
const paidStages = {};
for (const m of PATHS) {
  const p = parsePath(readFileSync(new URL(`../paths/${m.slug}.md`, import.meta.url), "utf8"));
  paidStages[m.slug] = new Set(p.stages.filter(s => s.works.some(w => w.access.key === "paid")).map(s => String(s.num)));
}
const out = {}; let kept = 0, dropped = 0;
for (const f of process.argv.slice(2)) {
  for (const line of readFileSync(f, "utf8").split(/\r?\n/).slice(1)) {
    const [slug, stage, type, title, creator, length, url, check, covers] = line.split("\t").map(x => (x || "").trim());
    if (!url) continue;
    const ok = paidStages[slug]?.has(stage) && TYPES.has(type) && title && /^https:\/\/\S+$/.test(url) && !BAD.test(url) && check === "200"; // anything unconfirmed waits for human review
    if (!ok) { dropped++; continue; }
    (out[slug] ||= {})[stage] = { type, title, creator, length, url, ...(covers ? { covers } : {}) };
    kept++;
  }
}
writeFileSync(new URL("../data/alts.json", import.meta.url), JSON.stringify(out) + "\n");
console.log(`${kept} alternatives kept, ${dropped} dropped, ${Object.keys(out).length} paths`);
