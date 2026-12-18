// Folds free links that experts approved on the Review screen (table link_reviews, week10.sql) into the
// app's own files, so they also work offline and without the database:
//   books -> data/links.tsv (check "expert"), then run tools/apply_links.mjs
//   alts  -> data/alts.json (only where the stage has no free option yet)
// Approved links are removed from data/link_candidates.json. Uses the public anon key: approved rows
// are readable by anyone. Rejected rows stay in the candidates file and show as Rejected on Review.
// Usage: node tools/pull_link_reviews.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../src/config.js";

const F = p => new URL(`../${p}`, import.meta.url);
const rows = [];
for (let from = 0; ; from += 1000) {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/link_reviews?select=kind,path,ref,url,item&decision=eq.approve&order=path`, {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, Range: `${from}-${from + 999}` } });
  if (!r.ok) throw new Error(`link_reviews: ${r.status} ${await r.text()}`);
  const page = await r.json(); rows.push(...page);
  if (page.length < 1000) break;
}
const ok = rows.filter(r => /^https:\/\/\S+$/.test(r.url));

const links = readFileSync(F("data/links.tsv"), "utf8").trimEnd().split(/\r?\n/);
const have = new Set(links.slice(1).map(l => l.split("\t").slice(0, 2).join("\t")));
const alts = JSON.parse(readFileSync(F("data/alts.json"), "utf8"));
let books = 0, stages = 0;
for (const r of ok) {
  if (r.kind === "book" && !have.has(`${r.path}\t${r.ref}`)) { links.push([r.path, r.ref, r.url, "expert", "approved on the Review screen"].join("\t")); have.add(`${r.path}\t${r.ref}`); books++; }
  if (r.kind === "alt" && r.item?.title && !alts[r.path]?.[r.ref]) { (alts[r.path] ||= {})[r.ref] = { ...r.item, url: r.url }; stages++; }
}
writeFileSync(F("data/links.tsv"), links.join("\n") + "\n");
writeFileSync(F("data/alts.json"), JSON.stringify(alts) + "\n");

const cand = JSON.parse(readFileSync(F("data/link_candidates.json"), "utf8"));
const done = new Set(ok.map(r => `${r.kind}|${r.path}|${r.ref}|${r.url}`));
let left = 0;
for (const [slug, list] of Object.entries(cand)) {
  cand[slug] = list.filter(c => !done.has(`${c.k}|${slug}|${c.r}|${c.u}`));
  if (!cand[slug].length) delete cand[slug]; else left += cand[slug].length;
}
writeFileSync(F("data/link_candidates.json"), JSON.stringify(cand));
console.log(`${ok.length} approved: ${books} book links added, ${stages} free options added; ${left} candidates left. Now run tools/apply_links.mjs`);
