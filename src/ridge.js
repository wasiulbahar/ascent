// The path page's mountain: one function, no images. The slug decides the shape, so every path has its own.
// Six bands, one per stage: pale is still ahead, full colour is climbed. fill[i] is how much of stage i is done, 0 to 1; the trail is solid up to `t`, 0 to 1. `top` is the space above the summit, in the same units as h.
// Returns the picture and the six stops on the trail, one per stage. No words go on the mountain. `bare` leaves out the trail and flag; `marker` adds the climber's dot.
let made = 0; // several mountains can share a page, so each needs its own ids
export function ridge(slug, { w, h, top, fill = [], t = 0, bare, marker }) {
  const id = `rg${made++}`; let s = 2166136261; for (const c of slug) s = Math.imul(s ^ c.charCodeAt(0), 16777619);
  const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  for (let i = 0; i < 7; i++) r();
  const H = h - top, px = w * (.42 + r() * .16), N = 5, kl = .8 + r() * .55, kr = .8 + r() * .55;
  const side = (end, k) => Array.from({ length: N }, (_, i) => { const t = (i + 1) / N, j = i < N - 1 ? (r() - .5) * .13 : 0;
    return [px + (end - px) * Math.pow(t, k) * (1 + j * .6), top + H * Math.min(1, Math.max(.06, t + j * .7))]; });
  const L = side(-w * .02, kl), R = side(w * 1.02, kr), a = [(px + L[0][0]) / 2, (top + L[0][1]) / 2];
  const smooth = P => P.map((p, i) => i === P.length - 1 ? `L${p}` : `Q${p} ${[(p[0] + P[i + 1][0]) / 2, (p[1] + P[i + 1][1]) / 2]}`).join("");
  const shape = `M${a}Q${[px, top]} ${[(px + R[0][0]) / 2, (top + R[0][1]) / 2]}${smooth(R)}L${L[N - 1][0]},${h}${smooth([...L].reverse().slice(1).concat([a]))}Z`;
  const rise = (i, f) => h - i * H / 6 + H * .02 - f * (H / 6 + H * .04); // where the colour in stage i reaches; the wavy edges need the extra .02
  const waves = Array.from({ length: 6 }, () => r() * 6);
  const bands = waves.map((_, k) => { const i = 5 - k, y = h - (i + 1) * H / 6;
    let d = `M-20,${h + 5}L-20,${i === 5 ? 0 : y}`;
    if (i < 5) for (let x = 0; x <= 8; x++) d += `L${x * w / 8},${(y + Math.sin(x * 1.4 + waves[i]) * H * .018).toFixed(1)}`; else d += `L${w + 20},0`;
    d += `L${w + 20},${h + 5}Z`;
    return `<path d="${d}" fill="var(--t${i + 1})"/><clipPath id="${id}b${i}"><rect data-band="${i}" x="-20" y="${rise(i, fill[i] || 0)}" width="${w + 40}" height="${h + 10}"/></clipPath><path d="${d}" fill="var(--c${i + 1})" clip-path="url(#${id}b${i})"/>`; }).join("");
  // the trail swings from side to side, one swing per stage, and ends at the summit
  const dir = r() > .5 ? 1 : -1, lean = (w * .5 - px) * .35, turn = i => px + lean * (1 - i / 6) + (i >= 6 ? 0 : (i % 2 ? 1 : -1) * dir * w * .115 * Math.pow(1 - i / 6, .45));
  const at = t => { t = Math.min(1, Math.max(0, t)); const i = Math.min(5, Math.floor(t * 6)), u = t * 6 - i, e = u * u * (3 - 2 * u); return [turn(i) + (turn(i + 1) - turn(i)) * e, h - t * H]; };
  const trail = "M" + Array.from({ length: 73 }, (_, i) => at(i / 72).map(v => v.toFixed(1))).join("L");
  const hill = (x, y, s) => `<path d="M${x - w * s},${h}Q${x - w * s * .3},${y} ${x},${y}Q${x + w * s * .3},${y} ${x + w * s},${h}Z" fill="var(--far)"/>`, tall = r() > .5;
  const m = at(t);
  return { at, rise, stops: Array.from({ length: 6 }, (_, i) => at((i + .42) / 6)), svg: `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">
    <defs><clipPath id="${id}m"><path d="${shape}"/></clipPath><clipPath id="${id}f"><rect data-trail x="-20" y="${m[1]}" width="${w + 40}" height="${h + 10}"/></clipPath></defs>
    ${hill(w * .14, top + H * (tall ? .42 : .6), .3)}${hill(w * .87, top + H * (tall ? .6 : .42), .3)}
    <g clip-path="url(#${id}m)">${bands}</g>
    ${bare ? "" : `<g fill="none" stroke="var(--ink)" stroke-linecap="round"><path d="${trail}" stroke-opacity=".5" stroke-width="2.6" stroke-dasharray=".1 8"/><path d="${trail}" stroke-width="3.2" clip-path="url(#${id}f)"/></g>
    <path d="M${px},${top + 2}v-34l20,8l-20,8" fill="var(--lilac-ink)" stroke="var(--lilac-ink)" stroke-width="2" stroke-linejoin="round"/>`}
    ${marker ? `<circle data-marker cx="${m[0]}" cy="${m[1]}" r="9" fill="var(--ink)" stroke="var(--bg)" stroke-width="4"/>` : ""}</svg>` };
}
// Move the climber and let the colour rise behind it. Only for something really finished, never on load or a re-draw.
export function climb(host, rg, from, to, ms = 1500) {
  const bands = host.querySelectorAll("[data-band]"), trail = host.querySelector("[data-trail]"), dot = host.querySelector("[data-marker]"), mix = (a, b, e) => a + (b - a) * e;
  const set = e => { bands.forEach(r => r.setAttribute("y", rg.rise(+r.dataset.band, mix(from.fill[r.dataset.band] || 0, to.fill[r.dataset.band] || 0, e))));
    const [x, y] = rg.at(mix(from.t, to.t, e)); trail.setAttribute("y", y); dot.setAttribute("cx", x); dot.setAttribute("cy", y); };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return set(1);
  let t0; requestAnimationFrame(function go(n) { t0 ??= n; const u = Math.min(1, Math.max(0, n - t0 - 250) / ms); set(1 - (1 - u) ** 3); if (u < 1 && host.isConnected) requestAnimationFrame(go); });
}
