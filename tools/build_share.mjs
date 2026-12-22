// Builds p/<slug>.html (one tiny page per path, so shared links show the path's own title and
// description) and sitemap.xml. Each page sends people straight on to the path in the app.
// Run after adding or changing paths.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { parsePath, splitGoals } from "../src/content.js";
import { PATHS } from "../src/paths.js";

const BASE = "https://wasiulbahar.com/ascent/";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const plain = s => s.replace(/\*\*?|_|`|\[|\]\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
mkdirSync(new URL("../p/", import.meta.url), { recursive: true });

const urls = [BASE];
for (const m of PATHS) {
  const p = parsePath(readFileSync(new URL(`../paths/${m.slug}.md`, import.meta.url), "utf8"));
  const title = `${m.title}: a guided learning path | Ascent`;
  const desc = plain(p.lede).slice(0, 200);
  const skills = splitGoals(p.blocks.find(b => b.kind === "goals")?.body).skills.map(plain);
  const url = `${BASE}p/${m.slug}.html`, app = `../#/path/${m.slug}`;
  writeFileSync(new URL(`../p/${m.slug}.html`, import.meta.url), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Ascent">
<meta property="og:title" content="${esc(m.title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${BASE}icons/share-card.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0;url=${app}"><script>location.replace("${app}")</script>
</head><body><h1>${esc(m.title)}</h1><p>${esc(desc)}</p><h2>By the end, you'll be able to</h2><ul>${skills.map(s => `<li>${esc(s)}</li>`).join("")}</ul><p><a href="${app}">Open the path in Ascent</a></p></body></html>
`);
  urls.push(url);
}
writeFileSync(new URL("../sitemap.xml", import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `<url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`);
console.log(`share pages: ${PATHS.length}, sitemap: ${urls.length} urls`);
