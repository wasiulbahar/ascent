// Ascent app: hash router and screens. Content comes from paths/*.md (parsed by content.js).
import { parsePath, blankOk, parseGuide, splitGoals } from "./content.js?v=37";
import { PATHS, DOMAINS } from "./paths.js?v=37";
import { loadTax, children, routes, search, nameOf, pathsFor, TYPE_LABEL, codesFor, MAP_TYPE, loadPoi, poisUnder, searchPoi, poiDetail, POI_LABEL, hooks } from "./taxonomy.js?v=37";
// approved map edits (supabase/week7.sql) are applied on top of the published map for everyone
hooks.changes = async () => { if (!sb) return []; const { data, error } = await sb.from("tax_changes").select("id,kind,target,payload,note").eq("status", "approved").order("id"); return error ? [] : data; };
import { sb, auth, initAuth, sendLink, signOut, loadProfile, isStaff, isReviewer } from "./auth.js?v=37";
// Admin and reviewer screens load only when someone opens them (most visitors never do).
let adminMod = null;
const admin = () => adminMod ||= import("./admin.js?v=37").then(m => { m.useHelpers({ esc, C, ico, inline, getPath, toast, refresh: () => refresh() }); return m; });
import { progress, loadProgress, isDone, setDone, best, isSkipped, recordAttempt, skipStage } from "./progress.js?v=37";
import { pathStatuses, PASS_MARK, placementId, MASTERY_MARK, masteryId, masteryState } from "./status.js?v=37";

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const C = c => `background:var(--${c});color:var(--${c}-ink)`;
const STAGE_COLORS = ["mint", "lilac", "peach", "sky", "butter", "rose"];
const ACCESS = { free: ["free", "Free"], "free-and-paid": ["mixed", "Free + paid"], paid: ["paid", "Paid"] };
const VERB = { read: "Read", listen: "Listen", watch: "Watch", course: "Course" };
const GET_TITLE = { read: "Read it", listen: "Listen to it", watch: "Watch it", course: "Take the course" };
const DONE_VERB = { read: "Read", listen: "Listened", watch: "Watched", course: "Done" };

const IC = {
  home: '<path d="M3 11l9-8 9 8v10H3z"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  read: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/>',
  listen: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>',
  watch: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M10 9l4 2-4 2z"/>',
  course: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  chev: '<path d="M9 6l6 6-6 6"/>', logo: '<path d="M3 20l6-8 4 4 8-11"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  check: '<path d="M5 12l5 5L20 7"/>', play: '<path d="M7 4v16l13-8z"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  tree: '<circle cx="12" cy="4.5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="12" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7v9.5M12 12H5v4.5M12 12h7v4.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
  branch: '<path d="M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>', scale: '<path d="M12 4v16M7 20h10M5 8h14M5 8l-3 6a3 3 0 0 0 6 0zM19 8l-3 6a3 3 0 0 0 6 0z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>', hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v8c0 4-3 7-7 7-3 0-5-2-6-4l-2-4a1.5 1.5 0 0 1 2.6-1.5L8 15"/>', ifthen: '<path d="M4 7h6M4 12h6M4 17h6M13 12h7M17 9l3 3-3 3"/>', spiral: '<path d="M12 12a1 1 0 1 1 1-1 3 3 0 0 1-3 3 5 5 0 0 1-5-5 7 7 0 0 1 7-7 9 9 0 0 1 9 9"/>', wheat: '<path d="M12 22V8M12 8c-2-1-3-3-3-5 2 1 3 3 3 5zM12 8c2-1 3-3 3-5-2 1-3 3-3 5zM12 13c-2-1-4-3-4-5 2 1 4 3 4 5zM12 13c2-1 4-3 4-5-2 1-4 3-4 5zM12 18c-2-1-4-3-4-5 2 1 4 3 4 5zM12 18c2-1 4-3 4-5-2 1-4 3-4 5z"/>', wave: '<path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0 2 1 2 1M2 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/>', dna: '<path d="M7 3c0 6 10 6 10 12s-10 6-10 6M17 3c0 6-10 6-10 12s10 6 10 6M8 6h8M9 9.5h6M9 14.5h6M8 18h8"/>', rocket: '<path d="M12 2c3 2 5 6 5 10l-2 4H9l-2-4c0-4 2-8 5-10z"/><circle cx="12" cy="9" r="1.5"/><path d="M9 16l-3 3v-4l1-1M15 16l3 3v-4l-1-1M10 19l2 3 2-3"/>', bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', handshake: '<path d="M2 11l4-4 4 2 3-2 4 1 5 4M2 11l3 3M22 11l-4 4-5 3-3-2-4-2M9 14l2 2M11 12l3 3M14 11l3 3"/>', microscope: '<path d="M6 21h12M9 21v-3h6M10 18a6 6 0 0 0 8-6M9 3l4 2-3 7-4-2zM11 12l1 2"/>', quill: '<path d="M20 3C11 4 6 10 5 19l-1 2M5 19c6-1 10-4 12-9M9 15c3-1 5-3 6-5"/>', swords: '<path d="M4 4l10 10M4 4h3l9 9M20 4L10 14M20 4h-3L8 13M13 17l4 4M17 17l-4 4M7 17l4 4M11 17l-4 4"/>', split: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M7 9h2M15 15h2"/>', castle: '<path d="M3 21V9h3v2h2V9h3v2h2V9h3v2h2V9h3v12zM10 21v-5a2 2 0 0 1 4 0v5M5 9V6M19 9V6"/>', runner: '<circle cx="14" cy="4" r="2"/><path d="M10 21l3-6-3-3 2-5 4 3h4M12 7L7 9l-2 4M13 15l4 2 1 4"/>', dancer: '<circle cx="12" cy="4" r="2"/><path d="M12 6v7M12 8l-6-3M12 8l5 4M12 13l-4 8M12 13l5 3 3-2"/>', lotus: '<path d="M12 19c-3-2-4-6-4-9 2 1 3.5 3 4 5 .5-2 2-4 4-5 0 3-1 7-4 9zM12 19c-4 0-8-2-9-6 3 0 6 1 8 3M12 19c4 0 8-2 9-6-3 0-6 1-8 3M4 21h16"/>', dome: '<path d="M3 21h18M5 21v-8h14v8M5 13a7 7 0 0 1 14 0M12 6V3M9 21v-4a3 3 0 0 1 6 0v4"/>', ankh: '<ellipse cx="12" cy="6" rx="3.5" ry="4"/><path d="M12 10v12M6 12h12"/>', easel: '<path d="M5 4h14v11H5zM12 15v6M8 21l2-6M16 21l-2-6M12 2v2"/>', bridge: '<path d="M2 18h20M4 18v-6M20 18v-6M2 12c4 0 6-5 10-5s6 5 10 5M8 18v-4M12 18v-4M16 18v-4"/>', megaphone: '<path d="M3 10v4h4l9 5V5L7 10zM19 9a4 4 0 0 1 0 6M7 14l1 6h3l-1-5"/>', ledger: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18M12 8h4M12 12h4M12 16h4"/>', thermo: '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 10v7M17 6h3M17 10h3"/>', paw: '<circle cx="7" cy="9" r="1.8"/><circle cx="11" cy="5.5" r="1.8"/><circle cx="16" cy="6.5" r="1.8"/><circle cx="18.5" cy="11" r="1.8"/><path d="M12 12c-3 0-6 4-6 6.5 0 1.5 1.5 2 3 1.5s2-.5 3-.5 1.5 0 3 .5 3 0 3-1.5C18 16 15 12 12 12z"/>', robot: '<rect x="5" y="8" width="14" height="10" rx="2"/><path d="M12 8V4M10 4h4M9 12h.01M15 12h.01M9 15h6M3 12v3M21 12v3"/>', figure: '<circle cx="12" cy="5" r="2.5"/><path d="M12 8v4M8 21l2-9h4l2 9M8 13l4-1 4 1"/>', canoe: '<path d="M2 14c4 3 16 3 20 0l-2 3c-3 2-13 2-16 0zM12 4v10M12 4l-3 7M12 4l3 7"/>', violin: '<path d="M14 3l7 7M17 6l-6 6M10 9c-2-1-5 0-6 2s0 4 1 5-1 3 1 4 3 0 4-1 3 1 5-1 2-4 1-6"/><path d="M8 14l2 2"/>', sax: '<path d="M15 3h4M17 3v9c0 5-3 9-7 9s-6-3-5-6l2-3M9 12l2 2M12 9l2 2M14 6l2 2"/>', hanger: '<path d="M12 6a2 2 0 1 1 2 2c-1 .5-2 1-2 2l9 6c.8.6.4 2-.6 2H3.6c-1 0-1.4-1.4-.6-2l9-6"/>', whisk: '<path d="M4 20l7-7M11 13c-1-5 3-11 7-10s1 8-4 10c3-1 5 1 4 3M11 13c2 1 5 0 7-3"/>', bubble: '<path d="M4 5h16v10H10l-5 4v-4H4zM8 9h8M8 12h5"/>', screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M10 8l4 2-4 2z"/>', care: '<path d="M12 9c-1.5-2-5-2-5 1 0 2 3 4 5 5 2-1 5-3 5-5 0-3-3.5-3-5-1zM3 15l4 4h7l5-3"/>', frame: '<rect x="4" y="4" width="16" height="16" rx="1"/><rect x="7" y="7" width="10" height="10"/><path d="M7 15l3-3 2 2 2-3 3 4"/>', translate: '<path d="M3 5h8M7 3v2M5 5c0 4 3 7 6 8M9 5c0 3-2 6-5 8M13 21l4-10 4 10M14.5 17h5"/>', wheel: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4v6M12 14v6M4 12h6M14 12h6M6.3 6.3l4.3 4.3M13.4 13.4l4.3 4.3M17.7 6.3l-4.3 4.3M10.6 13.4l-4.3 4.3"/>', diya: '<path d="M3 15c2 3 5 4 9 4s7-1 9-4H3zM12 13c-2-2-1-5 0-8 1 3 2 6 0 8z"/>', scroll: '<path d="M6 4h11a2 2 0 0 1 0 4H8v10a2 2 0 1 1-4 0V6a2 2 0 0 1 2-2zM8 8v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1H10M11 11h5M11 14h5"/>', chapel: '<path d="M12 2v4M10 4h4M5 21V11l7-5 7 5v10M3 21h18M10 21v-4a2 2 0 0 1 4 0v4"/>', yinyang: '<circle cx="12" cy="12" r="9"/><path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9"/><circle cx="12" cy="7.5" r="1"/><circle cx="12" cy="16.5" r="1"/>', baobab: '<path d="M10 21c0-4 0-8-1-12M14 21c0-4 0-8 1-12M9 9c-3 0-5-2-5-4M9 9c0-3-1-5-3-6M12 9V4M15 9c3 0 5-2 5-4M15 9c0-3 1-5 3-6M8 21h8"/>', lattice: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="12" cy="12" r="2"/><path d="M8 6h8M6 8v8M18 8v8M8 18h8M7.5 7.5l3 3M16.5 7.5l-3 3M7.5 16.5l3-3M16.5 16.5l-3-3"/>', circuit: '<path d="M3 12h4l2-4 4 8 2-4h6"/><circle cx="3" cy="12" r="1"/><circle cx="21" cy="12" r="1"/><path d="M7 4h10M7 20h10"/>', nodes: '<circle cx="5" cy="12" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 11l3-4M7 13l3 4M14 7l3 4M14 17l3-4M12 7v10"/>', pill: '<rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-35 12 12.5)"/><path d="M9.5 8.5l5 7"/>', singer: '<circle cx="10" cy="6" r="3"/><path d="M4 21c0-4 3-7 6-7s6 3 6 7M15 5c2 1 3 2.5 3 4.5M17 3c3 1.5 4.5 4 4.5 6.5"/>', scales: '<path d="M12 3v18M5 21h14M4 7h16M7 7l-3 6a3 3 0 0 0 6 0zM17 7l-3 6a3 3 0 0 0 6 0z"/>', khanda: '<path d="M12 2v14M10 4h4M8 9a5 5 0 0 0 8 0M6 13c1 4 4 6 6 6s5-2 6-6M9 21h6"/>', island: '<path d="M2 18c3-2 5-2 8 0s5 2 8 0 3-1 4-1M8 16c0-3 2-5 4-5s4 2 4 5M12 11V5M12 5c-2-1-4 0-5 1M12 5c2-1 4 0 5 1"/>', route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>', map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>', integral: '<path d="M15 4c-2-1-4 0-4.5 3L9 17c-.5 3-2.5 4-4.5 3M7 10h6"/>', body: '<circle cx="12" cy="4.5" r="2.5"/><path d="M12 7v7M6 9l6 1 6-1M9 21l3-7 3 7"/>', browser: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M6 6.5h.01M9 6.5h.01M9 13l-2 2 2 2M15 13l2 2-2 2"/>', matrix: '<path d="M7 4H4v16h3M17 4h3v16h-3"/><circle cx="9" cy="9" r=".8"/><circle cx="15" cy="9" r=".8"/><circle cx="9" cy="15" r=".8"/><circle cx="15" cy="15" r=".8"/>', hexagon: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 7l4.5 2.5v5L12 17l-4.5-2.5v-5"/>', flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>', neural: '<circle cx="5" cy="7" r="1.6"/><circle cx="5" cy="17" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/><circle cx="19" cy="12" r="1.6"/><path d="M6.5 7.5l4 4M6.5 6.5l4-1M6.5 16.5l4-4M6.5 17.5l4 1M13.5 5.5l4 5.5M13.5 12h4M13.5 18.5l4-5.5"/>', dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.5" cy="8.5" r="1"/><circle cx="15.5" cy="15.5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="15.5" cy="8.5" r="1"/><circle cx="8.5" cy="15.5" r="1"/>', plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>', virus: '<circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5L19 19M19 5l-3.5 3.5M8.5 15.5L5 19"/>', antibody: '<path d="M12 21v-8M12 13L7 8M12 13l5-5M7 8L4 5M17 8l3-3M7 8L5 10M17 8l2 2"/>', beaker: '<path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 15h9"/>', lectern: '<path d="M6 8h12l-2 4H8zM12 12v8M8 21h8M12 3v2M9 5h6"/>', gantt: '<path d="M4 4v16h16M7 7h6M10 11h7M8 15h5"/>', sine: '<path d="M3 12h18M3 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/>', cell: '<ellipse cx="12" cy="12" rx="9" ry="7"/><circle cx="11" cy="12" r="2.5"/><path d="M16 9.5h.01M7 15h.01M16.5 14.5h.01"/>', venn: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>', plane: '<path d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0v5l-8 5v2l8-2.5v5l-2 1.5v1.5l3.5-1 3.5 1v-1.5l-2-1.5v-5z"/>', network: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>', petri: '<ellipse cx="12" cy="13" rx="9" ry="5"/><path d="M3 13v2c0 2.8 4 5 9 5s9-2.2 9-5v-2"/><circle cx="9" cy="12" r="1"/><circle cx="14" cy="14" r="1"/><circle cx="15" cy="11" r=".7"/>', cylinder: '<ellipse cx="12" cy="5" rx="7" ry="2.5"/><path d="M5 5v14c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>', terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/>', crate: '<path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"/>', limit: '<path d="M3 18c4 0 6-12 9-12s4 5 9 5M3 6h18"/>', flamegauge: '<path d="M12 3c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-1.5.8-2.6 1.5-3.4.2 1.2 1 1.9 1.5 1.9 0-2.4-.7-4 1-6.5z"/><path d="M5 21h14M8 18h8"/>', braces: '<path d="M8 4c-2 0-3 1-3 3v2c0 1.5-1 3-2 3 1 0 2 1.5 2 3v2c0 2 1 3 3 3M16 4c2 0 3 1 3 3v2c0 1.5 1 3 2 3-1 0-2 1.5-2 3v2c0 2-1 3-3 3"/>', cpu: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><rect x="10" y="10" width="4" height="4"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>', badge: '<rect x="4" y="5" width="16" height="15" rx="2"/><circle cx="12" cy="11" r="2.5"/><path d="M8 17c1-2 2.5-3 4-3s3 1 4 3M10 3h4v3h-4z"/>', droplet: '<path d="M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>', trend: '<path d="M3 20h18M4 16l5-5 4 3 7-8M15 6h5v5"/>', curves: '<path d="M4 4v16h16M6 6c3 8 7 11 13 12M6 18c4-1 8-5 12-12"/>', sprout: '<path d="M12 21v-9M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 10c0-3 2-6 7-6 0 4-3 6-7 6zM7 21h10"/>', galaxy: '<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5c-4-3-9 0-8 4 1 3 6 4 9 1M12 13.5c4 3 9 0 8-4-1-3-6-4-9-1"/>', barchart: '<path d="M3 21h18M6 17v-5M11 17V7M16 17v-8M21 17v-3" stroke-linecap="round"/>', gavel: '<path d="M14 4l6 6M11 7l6 6M12.5 5.5l-4 4 6 6 4-4zM10.5 11.5L4 18l2 2 6.5-6.5M3 21h9"/>', bird: '<path d="M16 7h.01M3 18c5 0 9-3 10-8a4 4 0 0 1 8 0l-3 1c0 6-5 9-11 9-2 0-3-1-4-2z"/><path d="M9 18l-1 3M12 17l1 4"/>', medkit: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M12 10v7M8.5 13.5h7"/>', pentool: '<path d="M12 19l7-7 3 3-7 7zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18zM2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>', phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>', cloud: '<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 8.5a4.5 4.5 0 0 1-.5 9.5z"/>', magnify: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 10.5h5M10.5 8v5"/>', sdgwheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>', heartbeat: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/><path d="M5 12h3l1.5-3 2 6 1.5-3h3"/>', handsdeal: '<path d="M3 12l4-4 3 2 3-2 3 1 5 5-4 4-4-3-3 2-3-2-4-3zM10 10l3 3M13 9l3 3"/>', cloudrain: '<path d="M7 15a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 7a4 4 0 0 1 0 8z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>', blocks: '<rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><rect x="8" y="3" width="8" height="8" rx="1"/>', wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>', tooth: '<path d="M7 3c-2.5 0-4 2-4 5 0 3 1.5 5 2 8 .5 3 1 5 2.5 5s1.5-3 2.5-5c.5-1 1.5-1 2 0 1 2 1 5 2.5 5s2-2 2.5-5c.5-3 2-5 2-8 0-3-1.5-5-4-5-2 0-3 1-5 1s-3-1-5-1z"/>', pencil: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4M4 20l5-1"/>', hourglass: '<path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9"/>', cradle: '<circle cx="12" cy="7" r="3"/><path d="M4 12c0 5 3.5 8 8 8s8-3 8-8zM2 12h20"/>', sliders: '<path d="M6 3v18M12 3v18M18 3v18"/><rect x="4" y="13" width="4" height="3" rx="1"/><rect x="10" y="7" width="4" height="3" rx="1"/><rect x="16" y="15" width="4" height="3" rx="1"/>', filmstrip: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/>', stretch: '<circle cx="13" cy="4" r="2"/><path d="M13 6l-2 6 4 3v6M11 12l-5-3M15 15l-6 6M13 8l5-2"/>', umbrella: '<path d="M3 12a9 9 0 0 1 18 0zM12 12v7a2 2 0 0 1-4 0M12 3v-1"/>', astrolabe: '<circle cx="12" cy="13" r="8"/><circle cx="12" cy="13" r="3"/><path d="M12 2v3M10 3h4M5 13h14M7 8l10 10"/>', payoff: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18"/><circle cx="7.5" cy="7.5" r="1"/><circle cx="16.5" cy="16.5" r="1"/>', hexsym: '<path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z"/><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>', prime: '<path d="M4 20V4M4 4h4M10 20V9M10 9h4M16 20V14M16 14h4"/>', pyramidpop: '<path d="M12 3v18M8 6h8M6 10h12M4 14h16M3 18h18"/>', suitcase: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3M9 11v5M15 11v5"/>', torus: '<ellipse cx="12" cy="12" rx="9" ry="5.5"/><path d="M8 12c1.2-1.6 6.8-1.6 8 0M9.5 11.2c1 1.3 4 1.3 5 0"/>', balance: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/><circle cx="12" cy="5" r="1"/>', prism: '<path d="M10 4L3 18h14z"/><path d="M2 12h5M14 11l7-2M14 12.5l7 1M14 14l7 4"/>', fingerprint: '<path d="M12 4a7 7 0 0 0-7 7v3M19 11a7 7 0 0 0-3-5.7M8 18c1-2 1.5-4 1.5-7a2.5 2.5 0 0 1 5 0c0 3-.5 6-2 9M12 11c0 4-1 7-3 9M16.5 12c0 3-.5 5.5-1.5 8"/>', vial: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/>', speech: '<path d="M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-4-3h-3"/>', swirl: '<path d="M3 8c3-3 7-3 9 0s6 3 9 0M3 14c3-3 7-3 9 0s6 3 9 0"/><path d="M6 20c2-1.5 4-1.5 6 0s4 1.5 6 0"/>', charter: '<path d="M6 3h10l3 3v15H6z"/><path d="M16 3v3h3M9 9h7M9 12h7M9 15h4"/><circle cx="16" cy="17" r="2"/>', crowd: '<circle cx="12" cy="7" r="2.5"/><circle cx="5.5" cy="9" r="2"/><circle cx="18.5" cy="9" r="2"/><path d="M7.5 20v-3a4.5 4.5 0 0 1 9 0v3M2 19v-2a3.5 3.5 0 0 1 4.5-3.3M22 19v-2a3.5 3.5 0 0 0-4.5-3.3"/>', board: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><rect x="9" y="9" width="6" height="6"/><path d="M7 2v3M12 2v3M17 2v3M7 19v3M12 19v3M17 19v3"/>', cube: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>', key: '<circle cx="7.5" cy="14.5" r="4.5"/><path d="M11 11l9-9M16 6l3 3M14 8l2 2"/>', shovel: '<path d="M14 3l7 7M17.5 6.5L10 14"/><path d="M10 14l-2-2-5 5a3 3 0 0 0 4 4l5-5z"/>', river: '<path d="M4 3c4 3-4 6 0 9s-4 6 0 9M14 3c4 3-4 6 0 9s-4 6 0 9"/>', trefoil: '<circle cx="12" cy="12" r="1.8"/><path d="M12 9.5L9 4.3a8 8 0 0 1 6 0zM14.2 13.3l5.2 3a8 8 0 0 1-3 5.2zM9.8 13.3l-5.2 3a8 8 0 0 0 3 5.2z"/>', crystal: '<path d="M12 2l6 6-6 14-6-14z"/><path d="M6 8h12M12 2v20M9 8l3 14M15 8l-3 14"/>', slide: '<rect x="2" y="8" width="20" height="8" rx="1"/><circle cx="12" cy="12" r="2.5"/><path d="M5 10v4M19 10v4"/>', cuffs: '<circle cx="7" cy="15" r="4"/><circle cx="17" cy="15" r="4"/><path d="M7 11V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/>', regress: '<path d="M3 3v18h18"/><path d="M6 17L19 7"/><circle cx="8" cy="13" r="1"/><circle cx="11" cy="14" r="1"/><circle cx="13" cy="10" r="1"/><circle cx="17" cy="11" r="1"/><circle cx="16" cy="7" r="1"/>', tokens: '<rect x="2" y="9" width="5" height="6" rx="1.5"/><rect x="9.5" y="9" width="5" height="6" rx="1.5"/><rect x="17" y="9" width="5" height="6" rx="1.5"/><path d="M4.5 6V4h15v2"/>', eyescan: '<path d="M3 7V4h3M18 4h3v3M21 17v3h-3M6 20H3v-3"/><path d="M5 12s2.5-4.5 7-4.5 7 4.5 7 4.5-2.5 4.5-7 4.5S5 12 5 12z"/><circle cx="12" cy="12" r="2"/>', cursor: '<path d="M5 3l14 8-6 1.5L10 19z"/><path d="M13 12.5l5 6"/>', seismo: '<path d="M2 12h4l2-5 3 11 3-14 2 8 2-3h4"/>', quote: '<path d="M4 11a4 4 0 0 1 4-4M4 11v5h5v-5H4zM14 11a4 4 0 0 1 4-4M14 11v5h5v-5h-5z"/>', pendulum: '<path d="M4 3h16M12 3l5 13"/><circle cx="17.6" cy="17.6" r="3"/>', magnet: '<path d="M6 3v9a6 6 0 0 0 12 0V3h-4v9a2 2 0 0 1-4 0V3z"/><path d="M6 7h4M14 7h4"/>', bubbles: '<circle cx="8" cy="15" r="5"/><circle cx="16.5" cy="7.5" r="3.5"/><circle cx="18" cy="17" r="2"/>', ribbon: '<path d="M7 3c0 4.5 10 4.5 10 9s-10 4.5-10 9M17 3c0 4.5-10 4.5-10 9s10 4.5 10 9"/><path d="M9 6h6M9 18h6M10 12h4"/>', mindleaf: '<path d="M12 21v-7"/><path d="M12 14c-5 0-8-3-8-8 5 0 8 3 8 8zM12 14c0-4 2.5-7 7-7 0 4-2.5 7-7 7z"/>', signature: '<path d="M3 17c3-6 5-10 6-8s-3 8-1 8 3-5 5-5 1 4 3 4 3-2 5-2"/><path d="M3 21h18"/>', nudge: '<path d="M4 12h11M11 7l5 5-5 5"/><circle cx="19.5" cy="12" r="1.5"/>', servers: '<rect x="3" y="3" width="8" height="6" rx="1"/><rect x="13" y="15" width="8" height="6" rx="1"/><rect x="3" y="15" width="8" height="6" rx="1"/><path d="M7 9v6M11 18h2M7 12h10v3"/>', question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><circle cx="12" cy="17" r=".6"/>', ammonite: '<path d="M12 12a1.5 1.5 0 0 1 1.5 1.5 3 3 0 0 1-3 3 4.5 4.5 0 0 1-4.5-4.5 6 6 0 0 1 6-6 7.5 7.5 0 0 1 7.5 7.5 9 9 0 0 1-9 9"/>', spacetime: '<path d="M3 8c6 0 6 8 9 8s3-8 9-8"/><path d="M3 4h18M3 20h18"/><circle cx="12" cy="11" r="2"/>', titration: '<path d="M10 2h4M12 2v8"/><path d="M8 10h8l-1 4H9z"/><path d="M7 16h10l2 6H5z"/>', gridpoints: '<path d="M3 21V3M3 21h18"/><circle cx="7" cy="16" r="1.2"/><circle cx="11" cy="11" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="19" cy="5" r="1.2"/><path d="M7 16l4-5 4-2 4-4"/>', hazard: '<path d="M12 3l10 18H2z"/><path d="M12 10v5"/><circle cx="12" cy="18" r=".6"/>', embryo: '<circle cx="12" cy="12" r="9"/><path d="M15 9a4 4 0 1 0 0 6"/><circle cx="13" cy="12" r="1"/>', brainbulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/><path d="M12 7v5M10 9.5h4"/>', brackets: '<path d="M8 4H5v16h3M16 4h3v16h-3"/><path d="M10 15l4-6"/>', bits: '<rect x="3" y="5" width="4" height="14" rx="2"/><path d="M12 5v14M10 7l2-2"/><rect x="16" y="5" width="4" height="14" rx="2"/>', infinity: '<path d="M12 12c-2-3-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1 6-4zm0 0c2 3 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1-6 4z"/>', factory: '<path d="M3 21V11l5 3v-3l5 3v-3l5 3V4h3v17z"/><path d="M7 18h2M12 18h2"/>', complexplane: '<path d="M3 12h18M12 3v18"/><circle cx="16" cy="8" r="1.5"/><path d="M12 12l4-4"/><path d="M15 12a3 3 0 0 0-1-2.2"/>', protractor: '<path d="M3 18a9 9 0 0 1 18 0z"/><path d="M12 18l5-6M7 18v-1M12 18V10M17 18v-1"/>', quark: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.6"/><circle cx="15" cy="10" r="1.6"/><circle cx="12" cy="15.5" r="1.6"/><path d="M10.5 10h3M10 11.5l1.2 2.6M14 11.5l-1.2 2.6"/>', crystalgrid: '<path d="M4 4h16v16H4zM4 12h16M12 4v16"/><circle cx="4" cy="4" r="1.2"/><circle cx="20" cy="20" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="20" cy="4" r="1.2"/><circle cx="4" cy="20" r="1.2"/>', qubit: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="3"/><path d="M12 12l4-6"/><circle cx="16" cy="6" r="1"/>', capsid: '<path d="M12 4l6 3.5v7L12 18l-6-3.5v-7z"/><path d="M12 18v3M9 21h6M12 4V2M18 7.5l2-1M6 7.5l-2-1"/>', deed: '<path d="M6 3h9l3 3v15H6z"/><path d="M9 9h6M9 12h6M9 15h3"/><circle cx="15" cy="17" r="1.5"/>', cargo: '<path d="M2 16h20l-2 4H4z"/><rect x="5" y="10" width="5" height="6"/><rect x="10" y="10" width="5" height="6"/><rect x="7.5" y="5" width="5" height="5"/>', abyss: '<path d="M3 4h18"/><path d="M6 4c0 6 3 10 6 16 3-6 6-10 6-16"/><circle cx="12" cy="9" r="1.2"/>', empire: '<path d="M4 21h16M5 21V10M19 21V10M9 21v-8M15 21v-8M3 10l9-6 9 6z"/>', redshift: '<path d="M3 12c1.5-3 3-3 4.5 0s3 3 4.5 0 3.5-3 6 0"/><path d="M19 9l2 3-2 3"/>', kelp: '<path d="M9 22c-2-4 2-6 0-10s2-6 0-10M15 22c2-4-2-6 0-10s-2-6 0-10"/><path d="M9 12l-3-2M15 8l3-2M15 16l3-1"/>', axon: '<circle cx="6" cy="6" r="3"/><path d="M8.5 8.5L18 18M3 3l1 1M6 1v2M1 6h2"/><path d="M12 12l1-2M15 15l1-2M18 18l3 1M18 18l1 3"/>', mitosis: '<ellipse cx="12" cy="12" rx="9" ry="6"/><path d="M12 6v12"/><circle cx="8" cy="12" r="1.5"/><circle cx="16" cy="12" r="1.5"/>', ecgtrace: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M4 13h4l1.5-4 2 8 1.5-6 1 2h6"/>', thyroid: '<path d="M12 9c-1-4-7-5-7 1 0 4 3 7 6 5zM12 9c1-4 7-5 7 1 0 4-3 7-6 5z"/><path d="M12 4v5M11 14h2"/>', scalpel: '<path d="M3 21l9-9M12 12l7-8c1 1 1 3 0 5l-5 5z"/>', ribcage: '<path d="M12 3v18M12 6c-3 0-6 1-7 3M12 6c3 0 6 1 7 3M12 10c-3 0-6 1-7 3M12 10c3 0 6 1 7 3M12 14c-3 0-5 1-6 3M12 14c3 0 5 1 6 3"/>', mortar: '<path d="M4 11h16c0 5-3.5 8-8 8s-8-3-8-8zM9 21h6M14 11l6-8"/>', kinesin: '<path d="M2 20h20"/><circle cx="9" cy="16" r="2"/><circle cx="15" cy="16" r="2"/><path d="M9 14l3-5 3 5M12 9V5"/><rect x="9" y="2" width="6" height="3" rx="1"/>', dingvessel: '<path d="M5 8h14l-1 8H6zM8 16l-1 5M16 16l1 5M12 16v5M8 8V4M16 8V4"/>', phrygiancap: '<path d="M5 19h14c0-6-1-12-6-14-3-1-6 1-5 4 1 2 3 1 3 3M5 19c0-2 .5-4 1.5-5.5"/>', poppyfield: '<path d="M12 21v-9"/><circle cx="12" cy="8" r="4"/><circle cx="12" cy="8" r="1"/><path d="M12 16c-2-1-4-1-5 0"/>', memorialflame: '<path d="M12 3c1 3 4 4 4 7.5a4 4 0 0 1-8 0c0-1.5.8-2.5 1.5-3.2.2 1 1 1.7 1.5 1.7 0-2-.5-3.5 1-6z"/><path d="M8 17h8l1 4H7z"/>', domeminaret: '<path d="M3 21h14M5 21v-6h10v6M5 15a5 5 0 0 1 10 0M10 10V8M20 21V8M19 8l1-4 1 4z"/>', redbanner: '<path d="M5 21V3M5 4c3-1 5 1 8 0s5-1 6 0v8c-1-1-3-1-6 0s-5-1-8 0"/>', crackedbell: '<path d="M6 18h12c-1.5-2-2-4-2-8a4 4 0 0 0-8 0c0 4-.5 6-2 8zM12 4V2M11 9l1 3-1 2 1 3M12 18v2"/>', goldenframe: '<rect x="3" y="3" width="18" height="18"/><path d="M12 3v18M12 12h9M16.5 12v9"/><path d="M12 3a9 9 0 0 1 9 9"/>', rufflequill: '<path d="M4 6l2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2"/><path d="M19 11c-6 0-10 4-11 10M12 15c3 0 5-2 6-4"/>', lightquestion: '<path d="M12 2v3M5 5l2 2M19 5l-2 2"/><path d="M9.5 11a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V16"/><circle cx="12" cy="19.5" r=".6"/>', spectrogram: '<path d="M3 21h18M5 18v-4M8 18V9M11 18V5M14 18v-8M17 18v-5M20 18v-2"/>', cognates: '<path d="M12 3v6M12 9l-6 5M12 9l6 5M6 14l-2 7M6 14l2 7M18 14l-2 7M18 14l2 7"/>', lexicon: '<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-5a2 2 0 0 0-2 2"/><circle cx="18" cy="15" r="3"/><path d="M20 17l2 2"/>', handshape: '<path d="M9 12V4.5a1.5 1.5 0 0 1 3 0V11M12 11V3.5a1.5 1.5 0 0 1 3 0V12M15 12V7a1.5 1.5 0 0 1 3 0v7c0 4-3 7-7 7-2.5 0-4-1.5-5-3l-2-4"/>', picturebook: '<path d="M2 5h8a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H2zM22 5h-8a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h8z"/><circle cx="6" cy="10" r="1.5"/><path d="M15 14l2-3 3 4"/>', venusquill: '<circle cx="10" cy="8" r="5"/><path d="M10 13v8M7 18h6M15 4l6-2-2 6"/>', policycycle: '<path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>', bureau: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 9h16M4 15h16M10 6h4M10 12h4M10 18h4"/>', wagecurve: '<path d="M3 3v18h18"/><path d="M6 17c4-1 7-4 12-11"/><path d="M14 4h1v1"/><circle cx="12" cy="12" r="1"/>', spotlight: '<path d="M4 4l5 3-2 3z"/><path d="M8 8l10 11H4z"/><path d="M2 21h20"/>', leafgavel: '<path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14zM5 19l7-7"/><path d="M3 22h8"/>', patentbulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/><path d="M10 7h3a1.5 1.5 0 0 1 0 3h-3V7v6"/>', sharecert: '<rect x="3" y="5" width="18" height="14" rx="1"/><rect x="5.5" y="7.5" width="13" height="9"/><path d="M9 11h6M9 14h3"/>', hearthscale: '<path d="M3 11l9-7 9 7M5 9.5V21h14V9.5"/><path d="M8 14h8M10 14l-1.5 3h3zM14 14l-1.5 3h3z"/>', redtape: '<path d="M3 6c3 2 6-2 9 0s6-2 9 0M3 12c3 2 6-2 9 0s6-2 9 0"/><rect x="6" y="15" width="12" height="6" rx="1"/>', starcircle: '<circle cx="12" cy="4" r="1"/><circle cx="18" cy="6" r="1"/><circle cx="20" cy="12" r="1"/><circle cx="18" cy="18" r="1"/><circle cx="12" cy="20" r="1"/><circle cx="6" cy="18" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="6" cy="6" r="1"/>', payslip: '<path d="M6 2h12v20l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 22z"/><path d="M9 7h6M9 11h6M9 15h3"/>', orgchart: '<rect x="9" y="2" width="6" height="4" rx="1"/><rect x="2" y="17" width="6" height="4" rx="1"/><rect x="9" y="17" width="6" height="4" rx="1"/><rect x="16" y="17" width="6" height="4" rx="1"/><path d="M12 6v11M5 17v-4h14v4"/>', knightmove: '<path d="M7 21h11M8 21v-3c-1-2 0-5 3-7l-3-1 1-3 4-3c4 1 6 5 5 10l-1 4v3"/><circle cx="12.5" cy="7" r=".6"/>', simplex: '<path d="M3 3v18h18"/><path d="M3 15l6-8 9 3 1 11"/><circle cx="18" cy="10" r="1.5"/>', pascaltri: '<circle cx="12" cy="4" r="1.2"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="6" cy="14" r="1.2"/><circle cx="12" cy="14" r="1.2"/><circle cx="18" cy="14" r="1.2"/><circle cx="3" cy="19" r="1.2"/><circle cx="9" cy="19" r="1.2"/><circle cx="15" cy="19" r="1.2"/><circle cx="21" cy="19" r="1.2"/>', aleph: '<path d="M6 4l12 16M8 13c-2 1-3 3-2 7M16 11c2-1 3-3 2-7"/>', seqalign: '<path d="M3 7h3M8 7h3M13 7h3M18 7h3M3 17h3M8 17h3M13 17h3M18 17h3"/><path d="M4.5 9v6M9.5 9v6M19.5 9v6"/>', parsetree: '<circle cx="12" cy="4" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="3" cy="20" r="1.5"/><circle cx="9" cy="20" r="1.5"/><path d="M11 5.7L7 10.3M13 5.7l4 4.6M5.2 13.8L3.6 18.6M6.8 13.8l1.6 4.8"/>', caldera: '<path d="M2 21l6-10h2l2 2 2-2h2l6 10z"/><path d="M10 8c0-2 1-3 2-5M14 8c0-2 1-3 0-5"/>', serac: '<path d="M2 21l4-9 3 4 3-11 4 8 2-3 4 11z"/><path d="M9 16l3-4 2 4"/>', biosig: '<circle cx="12" cy="12" r="9"/><path d="M8 12c1-3 3-3 4 0s3 3 4 0"/><path d="M5 5l2 2M19 19l-2-2"/>', chladni: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 12c4-4 14-4 18 0M3 12c4 4 14 4 18 0M12 3c-4 4-4 14 0 18M12 3c4 4 4 14 0 18"/>', chisel: '<path d="M14 3l4 4-7 7-4-4zM7 10l-4 7 4 4 7-4"/><path d="M17 2l5 5"/>', mbira: '<rect x="4" y="9" width="16" height="12" rx="2"/><path d="M7 3v10M10 2v11M13 4v9M16 2v11"/><circle cx="12" cy="17" r="1.5"/>', ringworld: '<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(-20 12 12)"/>', transit: '<circle cx="12" cy="10" r="7"/><circle cx="9" cy="9" r="2"/><path d="M3 20h4l2 2h6l2-2h4"/>', tokamak: '<ellipse cx="12" cy="12" rx="10" ry="6"/><ellipse cx="12" cy="12" rx="4" ry="2"/><path d="M6 7v10M18 7v10"/>', dosimeter: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 8h6"/><circle cx="12" cy="14" r="3"/><path d="M12 14l1.5-1.5"/>', galvanic: '<path d="M4 8h16v12H4z"/><path d="M8 4v10M16 4v10"/><path d="M6 4h4M14 4h4M15 2v4"/>', smokestack: '<path d="M5 21V11h4v10M9 21V7h4v14"/><path d="M3 21h18"/><path d="M13 5c1-2 3-2 4 0s3 2 4 0"/>', monomer: '<circle cx="4" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="20" cy="12" r="2"/><path d="M6 12h4M14 12h4"/><path d="M12 10V5M12 19v-5"/>', helix: '<path d="M7 3c0 4 10 5 10 9s-10 5-10 9"/><path d="M17 3c0 4-10 5-10 9s10 5 10 9"/><path d="M9 7h6M9 17h6"/>', biocircuit: '<circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="12" cy="11" r="2"/><path d="M6.5 6.5l4 3M17.5 6.5l-4 3M12 13v4"/>', anvil: '<path d="M2 7h14l5-3v4l-5 3H2z"/><path d="M7 11h6v4H7z"/><path d="M5 20h10l-2-5H7z"/>', nanotube: '<ellipse cx="12" cy="5" rx="6" ry="2"/><path d="M6 5v14M18 5v14"/><ellipse cx="12" cy="19" rx="6" ry="2"/><path d="M6 10l3 2 3-2 3 2 3-2M6 15l3 2 3-2 3 2 3-2"/>', conifer: '<path d="M12 2l5 7h-3l4 6H6l4-6H7z"/><path d="M12 15v7"/>', fishpond: '<path d="M3 12c3-4 8-4 11 0-3 4-8 4-11 0z"/><path d="M14 12l4-3v6z"/><circle cx="7" cy="11" r="0.8"/><path d="M3 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>', seedling: '<path d="M12 22v-9"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6z"/><path d="M12 11c0-4 3-6 7-6 0 4-3 6-7 6z"/><path d="M5 22h14"/>', butterfly: '<path d="M12 7v13"/><path d="M12 10C9 4 3 4 3 8s4 5 9 3"/><path d="M12 10c3-6 9-6 9-2s-4 5-9 3"/><path d="M12 13c-3 0-7 2-6 5s5 1 6-3M12 13c3 0 7 2 6 5s-5 1-6-3"/>', cyclone: '<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 3-7 8-7M14 12c4 0 7 3 7 8M12 14c0 4-3 7-8 7M10 12c-4 0-7-3-7-8"/>', recycle: '<path d="M20 12a8 8 0 0 1-13.7 5.7"/><path d="M4 12a8 8 0 0 1 13.7-5.7"/><path d="M18 3v4h-4M6 21v-4h4"/>', signpost: '<path d="M12 3v18"/><path d="M5 6h11l3 2.5-3 2.5H5z"/><path d="M19 13H8l-3 2.5L8 18h11z"/>', cogwheel: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/><circle cx="12" cy="12" r="7"/>', levy: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 15l6-6"/><circle cx="9.5" cy="9.5" r="1"/><circle cx="14.5" cy="14.5" r="1"/>', antitrust: '<circle cx="8" cy="12" r="5"/><circle cx="16" cy="12" r="5"/><path d="M4 4l16 16"/>', datashield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10 11V9a2 2 0 0 1 4 0v2"/>', presslaw: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M7 9h7M7 13h7M7 16h4"/>', admiralty: '<circle cx="12" cy="5" r="2"/><path d="M12 7v14M8 11h8M5 14a7 7 0 0 0 14 0"/>', orbiter: '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"/><circle cx="19" cy="7" r="1.5"/>', armistice: '<path d="M5 21V3"/><path d="M5 4h12l-2 4 2 4H5"/><path d="M9 7l4 2"/>', visa: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>', jurist: '<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/><path d="M20 4h-5a2 2 0 0 0-2 2"/><path d="M15 9h5M17.5 7v4"/>', cellbars: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 3v18M12 3v18M16 3v18M4 12h16"/>', utensil: '<path d="M9 3v7a3 3 0 0 0 6 0V3"/><path d="M12 13v8"/><rect x="9.5" y="15" width="5" height="6" rx="2"/>', voicewave: '<path d="M4 5h16v10H9l-5 4z"/><path d="M8 10h1M11 8v4M14 9v2M17 10h0"/>', earwave: '<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/><path d="M19 7a4 4 0 0 1 0 6M21 5a7 7 0 0 1 0 10"/>', kneebrace: '<path d="M9 3v7l-2 4v7M15 3v7l2 4v7"/><rect x="7" y="9" width="10" height="5" rx="2"/><path d="M12 10.5v2M11 11.5h2"/>', spectacles: '<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 14h4M3 14l1-6h2M21 14l-1-6h-2"/>', healthdata: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M6 12h3l2-4 2 7 2-3h3"/><path d="M8 21h8"/>', walkingcane: '<circle cx="10" cy="4" r="2"/><path d="M10 7v6l-2 8M10 13l3 8M10 9l4 2"/><path d="M14 11v10M14 11a2 2 0 0 1 3 0"/>', babybump: '<circle cx="11" cy="4" r="2"/><path d="M10 7c-2 2-2 6 0 8l-1 6M12 21l-1-6"/><path d="M11 9c4 0 6 2 6 4s-2 3-6 3"/>', intercrop: '<path d="M3 20h18"/><path d="M7 20V9M7 13c-2 0-3-2-3-4 2 0 3 2 3 4zM7 11c2 0 3-2 3-4-2 0-3 2-3 4z"/><path d="M16 20v-6M16 16c-2 0-3-1.5-3-3 2 0 3 1.5 3 3zM16 15c2 0 3-1.5 3-3-2 0-3 1.5-3 3z"/>', flowerpot: '<path d="M6 14h12l-2 7H8z"/><path d="M12 14V8"/><circle cx="12" cy="6" r="2"/><path d="M12 11c-2 0-3-1-3-3 2 0 3 1 3 3zM12 11c2 0 3-1 3-3-2 0-3 1-3 3z"/>', nebula: '<circle cx="7" cy="15" r="2.5"/><circle cx="16" cy="17" r="2.5"/><circle cx="12" cy="8" r="2.5"/><path d="M8.5 13 10.8 10M13.3 10.2 15.2 14.6M9.5 15.5h4"/><path d="M19 3v4M17 5h4"/>', strata: '<path d="M3 8h18M3 13h18M3 18h18"/><path d="M12 3v17"/><path d="M9 3h6"/>', cloverleaf: '<path d="M12 2v20M2 12h20"/><circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><circle cx="8" cy="16" r="3"/><circle cx="16" cy="16" r="3"/>', feedback: '<rect x="9" y="4" width="6" height="5" rx="1"/><path d="M3 6.5h6M15 6.5h6"/><path d="M18 6.5v10H6v-10"/><path d="M4 8.5l2-2 2 2"/>', waveform: '<path d="M2 12h3l2-6 3 12 3-15 3 18 2-9h4"/>', antenna: '<path d="M12 10v11M8 21h8"/><circle cx="12" cy="8" r="2"/><path d="M7.8 3.8a6 6 0 0 0 0 8.4M16.2 3.8a6 6 0 0 1 0 8.4"/>', conveyor: '<rect x="5" y="7" width="5" height="5"/><rect x="14" y="7" width="5" height="5"/><path d="M2 14h20"/><circle cx="5" cy="18" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="19" cy="18" r="2"/>', servo: '<circle cx="9" cy="12" r="3"/><path d="M9 5v2M9 17v2M2 12h2M14 12h2M4.1 7.1l1.4 1.4M12.5 15.5l1.4 1.4M4.1 16.9l1.4-1.4M12.5 8.5l1.4-1.4"/><path d="M16 12h3V6h2M19 12v6h2"/>', piston: '<rect x="7" y="3" width="10" height="8" rx="1"/><path d="M7 6h10"/><circle cx="12" cy="9" r="1"/><path d="M12 10l-2 9"/><circle cx="10" cy="20" r="2"/>', airfoil: '<path d="M2 13c3-6 13-7 20-1-7 2-15 3-20 1z"/><path d="M3 6h6M2 9h4M16 19h6"/>', reactor: '<path d="M7 21c1-5 1-9-1-15h12c-2 6-2 10-1 15z"/><path d="M5 21h14"/><path d="M10 3c0-1 1-1 1-2M14 4c0-1 1-1 1-2"/>', pieslice: '<path d="M21 13A9 9 0 1 1 11 3v10z"/><path d="M14 2a8 8 0 0 1 8 8h-8z"/>', mindchart: '<path d="M9 21v-3a7 7 0 1 1 9-6.7l1.5 3.2H18v3a2 2 0 0 1-2 2h-2v1.5"/><path d="M8 12l2.5-2.5 2 2L16 8"/>', shopbasket: '<path d="M3 9h18l-2 11H5z"/><path d="M8 9l4-6 4 6"/><path d="M9 13v4M15 13v4"/>', clickcursor: '<path d="M5 3l6 16 2.5-6.5L20 10z"/><path d="M14 14l5 5"/>', billboard: '<rect x="3" y="4" width="18" height="10" rx="1"/><path d="M8 14v7M16 14v7M6 21h12"/>', pressmic: '<rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>', rocketship: '<path d="M12 2c3 2.5 4.5 6 4.5 10L14 17h-4l-2.5-5C7.5 8 9 4.5 12 2z"/><circle cx="12" cy="9" r="1.5"/><path d="M10 17l-1 4M14 17l1 4M7.5 12L5 15l2.5 1M16.5 12L19 15l-2.5 1"/>', fairbrief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3"/><path d="M8.5 13.5l2.5 2.5 4.5-4.5"/>', checkmagnify: '<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/><path d="M7 10l2 2 4-4"/>', bulbspark: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/><path d="M12 7v3M20 4l-1.5 1.5M4 4l1.5 1.5"/>', amphora: '<path d="M9 3h6M10 3v3c-3 1-5 4-5 8 0 4 3 7 7 7s7-3 7-7c0-4-2-7-5-8V3"/><path d="M5 9c-2 0-2 4 0 4M19 9c2 0 2 4 0 4"/><path d="M7 14h10"/>', chronicle: '<path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6"/><path d="M6 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2"/><path d="M9 8h7M9 12h7M9 16h4"/><circle cx="18" cy="17" r="3"/><path d="M18 15.5V17l1 1"/>', earthleaf: '<circle cx="11" cy="13" r="8"/><path d="M3 13h16M11 5c-3 3-3 13 0 16M11 5c3 3 3 13 0 16"/><path d="M15 6c1-3 4-4 7-4 0 3-2 6-6 5z"/>', spurgear: '<circle cx="12" cy="12" r="3"/><path d="M10 3h4l.6 2.6 2.3 1 2.3-1.4 2.8 2.8-1.4 2.3 1 2.3L21 14v-4M3 10v4l2.6.6 1 2.3-1.4 2.3 2.8 2.8 2.3-1.4 2.3 1L14 21h-4"/>', lens: '<path d="M4 5h10M4 9h7M4 13h5"/><circle cx="15" cy="14" r="5"/><path d="M18.5 17.5L22 21"/>', parallel: '<rect x="3" y="4" width="7" height="16" rx="1"/><rect x="14" y="4" width="7" height="16" rx="1"/><path d="M10 9h4M12 7l2 2-2 2M14 15h-4M12 13l-2 2 2 2"/>', torii: '<path d="M3 6c6 1 12 1 18 0"/><path d="M5 10h14"/><path d="M7 7v14M17 7v14"/><path d="M12 7v3"/>', kente: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/><path d="M3 3l6 6M15 15l6 6M15 3l6 6M3 15l6 6"/>', brushstroke: '<path d="M14 4l6 6-8 8-6-6z"/><path d="M6 12l-2 6 6-2"/><path d="M3 21c2 0 3-1 3-3"/>', clapper: '<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 9l2-5 16 3-1 2"/><path d="M8 5l-1 4M13 6l-1 3M18 7l-1 2"/><path d="M7 14h10M7 17h6"/>', circadian: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/><path d="M12 1v2M12 21v2M1 12h2M21 12h2"/>', flock: '<path d="M3 8l3 2 3-2M10 5l3 2 3-2M14 12l3 2 3-2M5 16l3 2 3-2"/>', rattle: '<circle cx="9" cy="9" r="6"/><path d="M13.5 13.5L20 20"/><circle cx="20.5" cy="20.5" r="1.5"/><path d="M6 9h6M9 6v6"/>', epidermis: '<path d="M3 9c3-2 6 2 9 0s6-2 9 0"/><path d="M3 14h18M3 19h18"/><path d="M12 9V3"/>', retina: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="1"/>', oxymask: '<path d="M7 9a5 5 0 0 1 10 0v4a5 5 0 0 1-10 0z"/><path d="M4 9l3 2M20 9l-3 2"/><path d="M12 18v4"/>', candle: '<rect x="9" y="10" width="6" height="11" rx="1"/><path d="M12 10V8"/><path d="M12 2c1.5 2 1.5 3.5 0 5-1.5-1.5-1.5-3 0-5z"/>', worldaid: '<circle cx="11" cy="11" r="8"/><path d="M3 11h16M11 3a12 12 0 0 1 0 16M11 3a12 12 0 0 0 0 16"/><path d="M19 16v6M16 19h6"/>', bellcurve: '<path d="M3 20h18"/><path d="M3 19c4 0 5-13 9-13s5 13 9 13"/><path d="M12 6v14"/>', healthcoin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/><path d="M12 9v6M9 12h6"/>', assembly: '<path d="M4 21V11a8 8 0 0 1 16 0v10"/><circle cx="8" cy="15" r="1.5"/><circle cx="12" cy="13" r="1.5"/><circle cx="16" cy="15" r="1.5"/><path d="M3 21h18"/>', skyline: '<path d="M3 21h18"/><path d="M5 21V10h4v11"/><path d="M9 21V5h6v16"/><path d="M15 21v-8h4v8"/><circle cx="12" cy="9" r="1"/><path d="M11 13h2"/>', persona: '<circle cx="12" cy="12" r="9"/><path d="M8 10h.01M16 10h.01"/><path d="M8 15c2 2 6 2 8 0"/><path d="M12 3v18"/>', learner: '<path d="M2 6c3-1 7-1 10 1 3-2 7-2 10-1v13c-3-1-7-1-10 1-3-2-7-2-10-1z"/><path d="M12 7v13"/><path d="M12 2v2M8 3l1 1.5M16 3l-1 1.5"/>', vitals: '<path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z"/><path d="M6 12h3l1.5-3 3 6 1.5-3h3"/>', witness: '<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/><path d="M6 10s1.5-2.5 4-2.5 4 2.5 4 2.5-1.5 2.5-4 2.5S6 10 6 10z"/><circle cx="10" cy="10" r="1"/>', lineage: '<path d="M12 22V12M12 12L5 5M12 12l7-7M8.5 8.5L5 9M15.5 8.5L19 9"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/>', flourish: '<circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/><path d="M10 13.5c1 1 3 1 4 0"/>', tapestry: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 9l4-3 4 3 4-3 4 3M4 15l4-3 4 3 4-3 4 3"/>', remedy: '<path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z"/><path d="M5 19l8-8"/><path d="M17 15v6M14 18h6"/>', risingbars: '<path d="M3 21h18M6 21v-5M11 21v-8M16 21v-11"/><path d="M4 10l5-5 3 3 7-6"/><path d="M15 2h4v4"/>', leafcoin: '<circle cx="12" cy="12" r="9"/><path d="M8 16c0-5 3-8 8-8 0 5-3 8-8 8z"/><path d="M8 16l4-4"/>', banknote: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9v.01M18 15v.01"/>', budgetpie: '<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>', statemarket: '<path d="M3 10l6-4 6 4M4 10v8M8 10v8M12 10v8M2 18h14"/><circle cx="18.5" cy="7" r="3"/><path d="M18.5 5.5v3"/>', flagpair: '<path d="M4 21V4M4 4h6l-1 3 1 3H4"/><path d="M14 21V4M14 4h6l-1 3 1 3h-6"/>', ballot: '<rect x="4" y="11" width="16" height="10" rx="1"/><path d="M8 11h8"/><path d="M9 3h6v8H9z"/><path d="M10.5 7l1 1 2-2"/>', bastion: '<path d="M5 21V8h3V5h2v3h4V5h2v3h3v13z"/><path d="M10 21v-5a2 2 0 0 1 4 0v5"/>', spyglass: '<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L21 21"/><path d="M6.5 10s1.5-2.5 3.5-2.5 3.5 2.5 3.5 2.5-1.5 2.5-3.5 2.5-3.5-2.5-3.5-2.5z"/><circle cx="10" cy="10" r="0.8"/>', safetynet: '<path d="M3 8c3 4 15 4 18 0"/><path d="M5 10.5l3 8M12 12v8M19 10.5l-3 8M3 8l2 2.5M21 8l-2 2.5"/><path d="M6 16h12"/><circle cx="12" cy="4" r="2"/>', platoform: '<circle cx="12" cy="7" r="4"/><ellipse cx="12" cy="19" rx="6" ry="2"/><path d="M12 11v6" stroke-dasharray="2 2"/>', lifetable: '<path d="M3 3v18h18"/><path d="M6 6c5 0 8 2 10 6s2 6 3 7"/><path d="M8 13h.01M12 15h.01M8 17h.01"/>', sandpile: '<path d="M3 20h18"/><path d="M5 20l7-9 7 9"/><circle cx="12" cy="5" r="1"/><circle cx="15" cy="8" r="1"/>', cardcatalog: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 12h18M12 4v16"/><path d="M6 8h3M15 8h3M6 16h3M15 16h3"/>', dossier: '<path d="M3 6h6l2 2h10v12H3z"/><circle cx="15" cy="14" r="2"/><path d="M15 16v4"/>', iceberg: '<path d="M2 10h20"/><path d="M9 10l3-6 3 6"/><path d="M6 10l2 9h8l2-9"/>', wateringcan: '<path d="M5 9h9v10H5z"/><path d="M14 13l6-5v2"/><path d="M8 9V7a2 2 0 0 1 4 0"/>', ramp: '<path d="M3 20h18"/><path d="M3 20l12-8h6"/><path d="M15 12v8"/>', lessonplan: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><rect x="8" y="8" width="3" height="3"/><rect x="13" y="14" width="3" height="3"/><path d="M11 9.5h3.5V14"/>', elearn: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M8 9l4-2 4 2-4 2z"/><path d="M14 10v2.5"/><circle cx="12" cy="18.5" r=".8"/>', stethoscope: '<path d="M6 3v6a5 5 0 0 0 10 0V3"/><path d="M11 14v2a4 4 0 0 0 8 0v-3"/><circle cx="19" cy="11" r="2"/>', homeheart: '<path d="M3 11l9-8 9 8v10H3z"/><path d="M12 18s-3.5-2-3.5-4.2a1.8 1.8 0 0 1 3.5-.6 1.8 1.8 0 0 1 3.5.6C15.5 16 12 18 12 18z"/>', radiotracer: '<path d="M18 2l4 4M20 4l-4 4"/><path d="M14 6l4 4-8 8-4-4z"/><path d="M6 18l-4 4M9 11l2 2"/><circle cx="9" cy="15" r="1"/>', venusmars: '<circle cx="9" cy="10" r="4"/><path d="M9 14v7M6 18h6"/><circle cx="15" cy="10" r="4"/><path d="M18 7l3-3M17 4h4v4"/>', faucet: '<path d="M3 8h10a4 4 0 0 1 4 4v1"/><path d="M7 8V5M5 5h4"/><path d="M17 16c-1 1.4-1.5 2.3-1.5 3a1.5 1.5 0 0 0 3 0c0-.7-.5-1.6-1.5-3z"/>', hardhat: '<path d="M3 17h18v2H3z"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M10 10V7h4v3"/>', healthbill: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M12 10v6M9 13h6"/>', heartrise: '<path d="M12 21s-6-3.6-6-8a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 4.4-6 8-6 8z"/><path d="M12 8V2M9 5l3-3 3 3"/>', medbook: '<path d="M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z"/><path d="M12 6v14"/><path d="M17 9v4M15 11h4"/>', tuberack: '<path d="M4 10h16M4 18h16"/><path d="M7 4v13a1.5 1.5 0 0 0 3 0V4M14 4v13a1.5 1.5 0 0 0 3 0V4"/><path d="M6 4h5M13 4h5"/>', levels: '<path d="M4 5h10M4 12h10M4 19h10"/><path d="M8 5v12M6 15l2 2 2-2"/><path d="M15 9c1-1.5 2 1.5 3 0s2 1.5 3 0"/>', phasespace: '<path d="M3 3v18h18"/><ellipse cx="13" cy="11" rx="6" ry="4"/><path d="M17.5 6.5l1.5 1.5-2 .5"/>', corona: '<circle cx="11" cy="13" r="6"/><path d="M14 7.8c1-4 7-3.5 6 1.5-.5 2.5-2.5 3.5-4 3.7"/>', barred: '<path d="M8 12h8"/><path d="M16 12c0-4-3-7-8-7M8 12c0 4 3 7 8 7"/><circle cx="12" cy="12" r="1"/>', telescope: '<path d="M3 12.5l14-6 1.6 3.6-14 6z"/><path d="M11 13.5L8 21M11 13.5L14 21M18.6 6.6l1.4-.6"/>', mantle: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="2"/><path d="M12 3v9h9"/>', valley: '<path d="M2 5c3 0 5 2 7 7l2 5h2l2-5c2-5 4-7 7-7"/><path d="M11 17c.5 1 1.5 1 2 0"/>', icecore: '<rect x="8" y="2" width="8" height="20" rx="2"/><path d="M8 7h8M8 11h8M8 16h8"/><circle cx="12" cy="13.5" r=".8"/>', photolysis: '<path d="M3 4c1.5 0 1.5 2 3 2s1.5-2 3-2 1.5 2 3 2"/><path d="M11 4.5l1.5 1.5-1.5 1.5"/><circle cx="10" cy="16" r="3"/><circle cx="19" cy="14" r="2"/><path d="M13 15.5l1.5-.5M16 14.7l1-.3"/>', chemscreen: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M12 6l3 1.75v3.5L12 13l-3-1.75v-3.5z"/>', crossborder: '<path d="M12 2v3M12 8v3M12 14v3M12 20v2"/><path d="M3 8h13M13 5l3 3-3 3M21 16H8M11 13l-3 3 3 3"/>', webcart: '<rect x="2" y="3" width="20" height="16" rx="2"/><path d="M2 7h20M6 10h2l1.5 4h6.5l1.5-3H8.7"/><circle cx="10" cy="16.5" r="1"/><circle cx="15.5" cy="16.5" r="1"/>', brandtag: '<path d="M3 3h8l10 10-8 8L3 11z"/><circle cx="7.5" cy="7.5" r="1.5"/><path d="M11 14l2-2 2 2-2 2z"/>', morphshift: '<rect x="3" y="3" width="7" height="7" rx="1"/><circle cx="17.5" cy="17.5" r="3.5"/><path d="M14 6.5h4a2 2 0 0 1 2 2V11M18 9l2 2 2-2M10 17.5H6a2 2 0 0 1-2-2V13M6 15l-2-2-2 2"/>', boardroom: '<rect x="7" y="6" width="10" height="12" rx="5"/><circle cx="4" cy="9" r="1.5"/><circle cx="4" cy="15" r="1.5"/><circle cx="20" cy="9" r="1.5"/><circle cx="20" cy="15" r="1.5"/><circle cx="12" cy="3" r="1.5"/><circle cx="12" cy="21" r="1.5"/>', crescentcoin: '<circle cx="12" cy="12" r="9"/><path d="M15 7a5.5 5.5 0 1 0 0 10 4.5 4.5 0 0 1 0-10z"/>', palmcoin: '<path d="M3 15h4l4 2h5a2 2 0 0 0 0-4h-4M7 15v5H3M16 13l4-2a1.5 1.5 0 0 1 1.5 2.5L16 18H9"/><circle cx="14" cy="6" r="3"/>', tappay: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/><path d="M10 8.5a3 3 0 0 1 0 5M12.5 7a5.5 5.5 0 0 1 0 8"/>', atlaw: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a2.5 2.5 0 0 0 5 0v-1a9 9 0 1 0-3.5 7.1"/>', candlestick: '<path d="M6 3v18M12 6v14M18 4v12"/><rect x="4" y="7" width="4" height="8"/><rect x="10" y="9" width="4" height="6"/><rect x="16" y="6" width="4" height="6"/>', sluice: '<path d="M3 20h18"/><path d="M8 20V6h8v14"/><path d="M10 10h4v5h-4z"/><path d="M2 9c1.5-1 3-1 4.5 0M17.5 17c1.5 1 3 1 4.5 0"/>', breakwater: '<path d="M2 20h20"/><path d="M6 20l5-8h4l5 8"/><circle cx="10" cy="17" r="1.2"/><circle cx="14" cy="17" r="1.2"/><path d="M2 10c2-2 4-2 5 0s3 2 4 0"/>', crane: '<path d="M7 21V4M10 21V4M7 8l3-3M7 12l3-3M7 16l3-3"/><path d="M4 4h17M7 4l3-2"/><path d="M18 4v6"/><rect x="16.5" y="10" width="3" height="2"/><path d="M4 21h9"/>', theodolite: '<rect x="9" y="4" width="6" height="5" rx="1"/><path d="M15 6h3"/><path d="M12 9v3"/><path d="M12 12l-6 9M12 12l6 9M12 12v9"/>', derrick: '<path d="M8 21l3-17h2l3 17"/><path d="M9.2 14h5.6M10 9h4M8.5 18l7-4M15.5 18l-7-4"/><path d="M4 21h16"/><path d="M12 2v2"/>', propeller: '<circle cx="12" cy="12" r="2"/><path d="M12 10c-1-3 0-6 2-7 1 2 0 5-2 7zM13.7 13c3 .5 5 3 4.6 5.3-2.2.2-4.2-2-4.6-5.3zM10.3 13c-3 .5-5 3-4.6 5.3 2.2.2 4.2-2 4.6-5.3z"/>', pressuregauge: '<circle cx="12" cy="14" r="7"/><path d="M12 7V3M9 3h6M12 14l3.5-3.5M6.5 14h1.5M16 14h1.5"/>', battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 10v4"/><path d="M6 10v4M10 10v4M14 10v4"/>', wafer: '<path d="M8 20.2A9 9 0 1 1 16 20.2Z"/><path d="M8 8h8v8H8zM12 8v8M8 12h8"/>', stopwatch: '<circle cx="12" cy="13" r="8"/><path d="M12 13V9M10 2h4M12 2v3M18.5 6.5l1.5-1.5"/>', hipjoint: '<path d="M8 21l4.5-9.5"/><circle cx="14.5" cy="8.5" r="3"/><path d="M9.5 5.5a6.5 6.5 0 0 1 10.8 2.5"/>', laminate: '<path d="M3 8l9-4 9 4-9 4z"/><path d="M3 12l9 4 9-4"/><path d="M3 16l9 4 9-4"/><path d="M7.5 6l9 4M16.5 6l-9 4"/>', nozzle: '<path d="M9 3h6v4l3 7H6l3-7z"/><path d="M9 17l-1 4M12 17v4M15 17l1 4"/>', cubesat: '<rect x="9" y="9" width="6" height="6"/><rect x="2" y="10" width="5" height="4"/><rect x="17" y="10" width="5" height="4"/><path d="M7 12h2M15 12h2M12 9V4M10.5 4h3"/>', horizon: '<circle cx="12" cy="12" r="9"/><path d="M3.5 13.5l17-3"/><path d="M7 12h3l2 2 2-2h3"/>', distiller: '<rect x="4" y="3" width="5" height="18" rx="2.5"/><path d="M4 8h5M4 13h5"/><path d="M9 6h4v12h3"/><circle cx="18.5" cy="18" r="2.5"/>', automaton: '<circle cx="6" cy="13" r="3"/><circle cx="18" cy="13" r="3"/><circle cx="18" cy="13" r="1.6"/><path d="M9 13h6M13 11l2 2-2 2"/><path d="M4.5 10.5a3 3 0 1 1 3 0"/>', postings: '<rect x="3" y="4" width="5" height="4"/><rect x="3" y="10" width="5" height="4"/><rect x="3" y="16" width="5" height="4"/><path d="M8 6h4M8 12h4M8 18h4M15 6h2M15 18h2"/><circle cx="13.5" cy="6" r="1.5"/><circle cx="18.5" cy="6" r="1.5"/><circle cx="13.5" cy="12" r="1.5"/><circle cx="13.5" cy="18" r="1.5"/><circle cx="18.5" cy="18" r="1.5"/>', pipeline: '<rect x="2" y="9" width="5" height="6" rx="1"/><rect x="9.5" y="9" width="5" height="6" rx="1"/><rect x="17" y="9" width="5" height="6" rx="1"/><path d="M7 12h2.5M14.5 12H17"/><path d="M4.5 9V5h15v4"/><path d="M17.5 7l2 2 2-2"/>', stencil: '<circle cx="12" cy="12" r="2"/><circle cx="12" cy="4.5" r="1.5"/><circle cx="12" cy="19.5" r="1.5"/><circle cx="4.5" cy="12" r="1.5"/><circle cx="19.5" cy="12" r="1.5"/><path d="M12 6v4M12 14v4M6 12h4M14 12h4"/>', ovum: '<circle cx="14" cy="13" r="7"/><circle cx="14" cy="13" r="2.5"/><circle cx="5" cy="5" r="1.6"/><path d="M6.2 6.2l2.6 2.6M3.8 3.8c-1-1-1-2 0-2.6"/>', mosaic: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10c4 1 6-2 9-1s5 3 9 2M10 3c1 3-1 5 0 7M14 21c-1-3 1-6 0-10"/><circle cx="17" cy="16" r="1.5"/>', cattail: '<path d="M8 17V6M13 17V4M17 17l-2-9"/><rect x="6.8" y="5" width="2.4" height="5" rx="1.2"/><rect x="11.8" y="3" width="2.4" height="5" rx="1.2"/><path d="M2 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>', toad: '<path d="M4 16c0-4 3.6-7 8-7s8 3 8 7c0 2-2 3-4 3H8c-2 0-4-1-4-3z"/><circle cx="8.5" cy="8.5" r="2"/><circle cx="15.5" cy="8.5" r="2"/><path d="M9 14c1.8 1 4.2 1 6 0"/>', turtle: '<ellipse cx="12" cy="12" rx="5" ry="6.5"/><circle cx="12" cy="3.8" r="1.8"/><path d="M7.5 8.5L4 6.5M16.5 8.5L20 6.5M7.5 15.5L5 18.5M16.5 15.5L19 18.5M12 18.5v2M9.5 10h5M9.5 14h5"/>', antler: '<path d="M9 21v-4l-2-5h10l-2 5v4M7 12C5 10 4 7 4 4M4 7l-2-1M5.5 9.5L3 10M17 12c2-2 3-5 3-8M20 7l2-1M18.5 9.5L21 10"/>', blight: '<path d="M12 21v-6M12 15c-5 0-8-3-8-7 0-3 3-5 8-5s8 2 8 5c0 4-3 7-8 7z"/><circle cx="9" cy="8" r="1.2"/><circle cx="14.5" cy="7" r=".9"/><circle cx="13" cy="11" r="1.4"/>', maize: '<path d="M12 3c3 0 4 4 4 9s-1 8-4 8-4-3-4-8 1-9 4-9z"/><path d="M9 8h6M8.5 12h7M9 16h6M12 3v17"/><path d="M8 13c-3 1-4 4-4 8 3 0 5-2 6-4M16 13c3 1 4 4 4 8-3 0-5-2-6-4"/>', platecheck: '<circle cx="12" cy="13" r="7"/><circle cx="12" cy="13" r="4"/><path d="M10.3 13l1.2 1.2 2.3-2.4M3 4v5a1.5 1.5 0 0 0 3 0V4M4.5 9v11M20 4c-1.5 1-2 3-2 6h2v10"/>', crock: '<path d="M8 3h8M9 3v3l-3 3v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9l-3-3V3"/><circle cx="10" cy="14" r="1.2"/><circle cx="14" cy="16.5" r="1"/><circle cx="13.5" cy="12" r=".8"/>', armchair: '<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v4H3z"/><path d="M6 17v3M18 17v3"/>', workdesk: '<circle cx="12" cy="7" r="3"/><path d="M6 15a6 6 0 0 1 12 0"/><path d="M3 15h18M5 15v6M19 15v6"/>', lesion: '<path d="M6 21v-4a7 7 0 1 1 10-6l2 3-2 1v2a2 2 0 0 1-2 2h-2v2"/><path d="M9 7l2 3-2 2 2 2"/>', mullerlyer: '<path d="M6 7h12M3 4l3 3-3 3M21 4l-3 3 3 3"/><path d="M6 17h12M9 14l-3 3 3 3M15 14l3 3-3 3"/>', treeview: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="10" r="4"/><path d="M12 14v5M8 19h8"/>', likert: '<circle cx="3.5" cy="12" r="1.5"/><circle cx="8" cy="12" r="1.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="16" cy="12" r="1.5"/><circle cx="20.5" cy="12" r="1.5"/><path d="M3 18h18M3 6h18"/>', palaver: '<path d="M3 21v-7l5-4 5 4v7z"/><path d="M8 21v-3"/><path d="M14 3h7v6h-3l-2 2V9h-2z"/>', cowrie: '<ellipse cx="12" cy="12" rx="6" ry="9"/><path d="M12 4c-1 3-1 13 0 16"/><path d="M10 8h1M10 11h1M10 14h1M13 8h1M13 11h1M13 14h1"/>', femur: '<circle cx="5" cy="7" r="2"/><circle cx="7" cy="5" r="2"/><circle cx="17" cy="19" r="2"/><circle cx="19" cy="17" r="2"/><path d="M7 8.5l8.5 8.5M8.5 7l8.5 8.5"/>', shipwreck: '<path d="M2 6c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M4 15l14-4 2 4-14 5z"/><path d="M10 13l-2-6"/><path d="M2 21h20"/>', ladder: '<path d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10"/>', satchel: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2M4 13h16M12 13v2"/>', soapbox: '<rect x="6" y="15" width="12" height="6"/><circle cx="12" cy="5" r="2"/><path d="M12 7v5M9 15l3-3 3 3M12 9l4-2"/>', clinicqueue: '<circle cx="5" cy="9" r="2"/><circle cx="12" cy="9" r="2"/><path d="M2 20v-3a3 3 0 0 1 6 0v3M9 20v-3a3 3 0 0 1 6 0v3"/><rect x="17" y="4" width="5" height="16" rx="1"/><path d="M19.5 8v3M18 9.5h3"/>', timeclock: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="4"/><path d="M12 8v2l1.5 1M8 17h8"/>', hashtag: '<path d="M9 4L7 20M17 4l-2 16M4 9h16M3 15h16"/>', turbine: '<path d="M12 11v10M9 21h6"/><circle cx="12" cy="9" r="1.5"/><path d="M12 7.5V2M13.3 9.8l4.7 2.7M10.7 9.8L6 12.5"/>', facesmany: '<circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><circle cx="12" cy="14" r="3"/><path d="M6 21a6 6 0 0 1 12 0"/>', pram: '<path d="M3 11h16a8 8 0 0 0-8-8v8"/><path d="M5 11a7 4 0 0 0 14 0M19 11l2-3"/><circle cx="8" cy="19" r="2"/><circle cx="16" cy="19" r="2"/>', yardsign: '<rect x="4" y="4" width="16" height="10" rx="1"/><path d="M8 14v7M16 14v7M8 8h8M10 11h4"/>', pylon: '<path d="M12 2L7 22M12 2l5 20M4 6h16M6 11h12M4 6v2M20 6v2M6 11v2M18 11v2M9 16h6"/>', whistle: '<path d="M3 10h11a5 5 0 1 1-5 5H5a2 2 0 0 1-2-2z"/><circle cx="14" cy="15" r="1.5"/><path d="M14 10V6h5"/>', codices: '<rect x="2" y="5" width="8" height="14" rx="1"/><rect x="14" y="5" width="8" height="14" rx="1"/><path d="M5 9h2M5 12h2M17 9h2M17 12h2M11 10h2M11 14h2"/>', cuneiform: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 8l2 1-2 1M12 8l2 1-2 1M8 13l2 1-2 1M12 13l2 1-2 1M16 8v2M16 13v2"/>', tribunal: '<path d="M3 20h18M4 20v-7h16v7M4 13l1-3h14l1 3"/><circle cx="8" cy="6" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="16" cy="6" r="2"/>', inkwell: '<path d="M6 21h12l-1-7H7zM9 14v-2h6v2"/><path d="M14 12l6-9"/>', fan: '<path d="M12 20L3 10a12 12 0 0 1 18 0z"/><path d="M12 20L7.5 6M12 20V5M12 20l4.5-14"/>', cogworker: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="9" r="2"/><path d="M8 17a4 4 0 0 1 8 0"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>', cassette: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><circle cx="16" cy="11" r="2"/><path d="M10 11h4M6 19l2-4h8l2 4"/>', hammer: '<path d="M4 20l9-9M11 9l4-4 2 2c1-1 3-1 4 0-2 0-3 1-3 2l-3 3z"/>', tripod: '<rect x="7" y="3" width="10" height="6" rx="1"/><path d="M17 5l3-1v4l-3-1"/><path d="M12 9v4M12 13l-6 8M12 13l6 8M12 13v8"/>', splice: '<rect x="2" y="7" width="9" height="10"/><rect x="13" y="7" width="9" height="10"/><path d="M5 7v10M19 7v10"/><path d="M12 3v18" stroke-dasharray="2 2"/>', viewfinder: '<path d="M3 8V4h4M17 4h4v4M21 16v4h-4M7 20H3v-4"/><circle cx="12" cy="12" r="3"/><circle cx="8" cy="8" r="1"/>', chroma: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M5 20c0-3 2-5 4-5s4 2 4 5"/><path d="M17 7v4M15 9h4"/>', projector: '<circle cx="7" cy="6" r="3"/><circle cx="14" cy="6" r="3"/><rect x="4" y="10" width="13" height="8" rx="1"/><path d="M17 12l5-2v8l-5-2"/>', gaze: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M6 12s2.5-4 6-4 6 4 6 4-2.5 4-6 4-6-4-6-4z"/><circle cx="12" cy="12" r="1.5"/>', foley: '<ellipse cx="8" cy="9" rx="3" ry="5"/><ellipse cx="8" cy="18.5" rx="2.5" ry="2"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>', presspass: '<path d="M9 2l3 4 3-4"/><rect x="5" y="6" width="14" height="16" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M8 18h8"/>', headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1"/><rect x="17" y="14" width="4" height="7" rx="1"/>', tvset: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 3l4 4 4-4"/><rect x="6" y="10" width="9" height="7" rx="1"/><path d="M18 11h.01M18 14h.01"/>', brainwave: '<path d="M14 21v-3h2.5a2 2 0 0 0 2-2v-2.5l2-.5-2-3.5A7.5 7.5 0 1 0 6 15.5V21"/><path d="M6.5 10.5h2l1.5-3 2 6 1.5-3h1.5"/>', langgear: '<path d="M3 4h12v8H8l-4 3v-3H3z"/><circle cx="17" cy="17" r="3"/><path d="M17 12v2M17 20v2M12 17h2M20 17h2"/>', concordance: '<path d="M3 6h7M14 6h7M3 10h7M14 10h7M3 14h7M14 14h7M3 18h7M14 18h7"/><rect x="10.5" y="4" width="3" height="16" rx="1"/>', transcript: '<path d="M5 3h11l4 4v14H5zM16 3v4h4M8 10h3M13 10h4M8 14h6M8 18h4M12 13v2"/>', babble: '<circle cx="9" cy="14" r="6"/><path d="M7 13h.01M11 13h.01M7.5 16.5a2 2 0 0 0 3 0M14 3h7v5h-4l-3 2z"/>', headword: '<path d="M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1zM12 6v14"/><path d="M5 9h4M15 9h4M5 12h3M15 12h3"/>', isogloss: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4c2 4-2 8 1 16"/><circle cx="15" cy="9" r="1.5"/><circle cx="16" cy="15" r="1.5"/><circle cx="5.5" cy="12" r="1"/>', fadingword: '<path d="M4 4h12v8H9l-4 3v-3H4z"/><circle cx="17" cy="15" r="1.6"/><circle cx="19.5" cy="18" r="1.1"/><circle cx="21.5" cy="20.5" r=".6"/>', polyglot: '<circle cx="9" cy="9" r="5"/><circle cx="15" cy="9" r="5"/><circle cx="12" cy="15" r="5"/>', relaytalk: '<path d="M3 4h8v6H6l-3 2zM21 12h-8v6h5l3 2z"/><path d="M12 7h4l-1.5-1.5M12 15H8l1.5 1.5"/>', qasida: '<path d="M15 3a6 6 0 1 0 5 9 5 5 0 0 1-5-9z"/><path d="M3 16c2-2 4 2 6 0s4 2 6 0 4 2 6 0M3 20h14"/>', fleurdelis: '<path d="M12 3c-2 3-2 6 0 9 2-3 2-6 0-9z"/><path d="M12 12c-2-3-6-4-8-2 1 3 4 4 6 3M12 12c2-3 6-4 8-2-1 3-4 4-6 3"/><path d="M8 15h8M12 12v9"/>', lorelei: '<path d="M8 4c-3 3-3 9 0 12h8c3-3 3-9 0-12"/><path d="M10 6v8M12 5v9M14 6v8"/><path d="M3 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>', whale: '<path d="M2 12c0 5 5 7 10 7 6 0 9-4 9-8l1-3-3 1c-2-1-4 0-5 2-2 2-7 2-12 1z"/><path d="M7 8V5M7 5c-1-1-2-1-3 0M7 5c1-1 2-1 3 0"/><circle cx="16" cy="13" r="0.8"/>', banyan: '<path d="M4 11a8 6 0 0 1 16 0z"/><path d="M12 11v10M8 11v7M16 11v7M6 11v4M18 11v4M9 21h6"/>', brokenchain: '<path d="M9 15l-2 2a3 3 0 0 1-4-4l3-3a3 3 0 0 1 4 0"/><path d="M15 9l2-2a3 3 0 0 1 4 4l-3 3a3 3 0 0 1-4 0"/><path d="M8 5l1 2M5 8l2 1M16 19l-1-2M19 16l-2-1"/>', storyfire: '<path d="M4 20h16M7 20l5-4 5 4"/><path d="M12 14c-2-2-1-5 0-7 1 2 2 5 0 7z"/><path d="M5 9c1-2 3-3 5-3M19 9c-1-2-3-3-5-3"/>', masks: '<path d="M3 4h8v6a4 4 0 0 1-8 0z"/><path d="M13 9h8v6a4 4 0 0 1-8 0z"/><path d="M5 7h1M8 7h1M5.5 10a2 2 0 0 0 3 0M15 12h1M18 12h1M15.5 16a2 2 0 0 1 3 0"/>', stupa: '<path d="M12 2v4M10 6h4"/><path d="M6 14a6 6 0 0 1 12 0z"/><path d="M4 14h16v3H4zM3 21h18M6 17v4M18 17v4"/>', forgetmenot: '<circle cx="12" cy="12" r="2"/><circle cx="12" cy="6" r="3"/><circle cx="17.7" cy="10.2" r="3"/><circle cx="15.5" cy="17" r="3"/><circle cx="8.5" cy="17" r="3"/><circle cx="6.3" cy="10.2" r="3"/>', carbontag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/><path d="M14 12.5a2 2 0 1 0 0 3"/>', stilthouse: '<path d="M5 11l7-6 7 6v4H5z"/><path d="M7 15v4M17 15v4"/><path d="M2 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>', thermoscale: '<path d="M12 3v14"/><circle cx="12" cy="19" r="2"/><path d="M5 7h14"/><path d="M5 7l-3 6h6z"/><path d="M19 7l-3 6h6z"/>', isobars: '<path d="M3 13c0-5 5-9 10-8s8 5 6 9-8 7-12 5-4-3-4-6z"/><path d="M8 12c0-2 2-4 4-3.5s3 2.5 2 4-4 2.5-5 1.5-1-1-1-2z"/><path d="M11.5 11.5h1"/>', sunturbine: '<circle cx="6" cy="6" r="2.5"/><path d="M6 1v1M1 6h1M2.5 2.5l.7.7M9.5 2.5l-.7.7"/><path d="M16 22V11"/><path d="M16 11l-4-5M16 11l6-1M16 11l-1 5"/><path d="M3 22h18"/>', atomorbit: '<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.5"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(-60 12 12)"/>', powermeter: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 11a4 4 0 0 1 8 0"/><path d="M12 11l2-3"/><path d="M8 16h8"/>', electrolyser: '<path d="M6 4v11a6 6 0 0 0 12 0V4"/><path d="M10 4v11a2 2 0 0 0 4 0V4"/><circle cx="8" cy="8" r=".8"/><circle cx="16" cy="9" r=".8"/><path d="M4 4h4M16 4h4"/>', nimby: '<path d="M2 21V12l5-4 5 4v9z"/><path d="M14 21V10h3V5h3v16z"/><path d="M18.5 3c1-1 2 0 3-1"/><path d="M1 21h22"/>', leafclip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2"/><path d="M9 16c0-4 3-6 6-6 0 4-2 6-6 6z"/><path d="M9 16l3-3"/>', abacus: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M3 15h18"/><circle cx="7" cy="9" r="1.5"/><circle cx="11" cy="9" r="1.5"/><circle cx="9" cy="15" r="1.5"/><circle cx="15" cy="15" r="1.5"/><circle cx="18" cy="15" r="1.5"/>', testtubes: '<path d="M7 3v13a2 2 0 0 0 4 0V3M13 3v13a2 2 0 0 0 4 0V3M6 3h6M12 3h6M4 11h16"/>', lingua: '<path d="M3 4h10v7H7l-4 3z"/><path d="M11 13h10v7l-4-3h-6z"/><path d="M6 9l2-4 2 4M6.8 7.5h2.4"/><path d="M14 16h4M16 15v4"/>', diploma: '<rect x="3" y="6" width="16" height="8" rx="4"/><path d="M19 10h2M14 14l-1 6 2.5-1.5L18 20l-1-6"/>', nightschool: '<path d="M3 6c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1zM12 7v13"/><path d="M19 1.5a2.5 2.5 0 1 0 2.5 3 2 2 0 0 1-2.5-3z"/>', schoolhouse: '<path d="M3 11l9-6 9 6M5 10v10h14V10M10 20v-5h4v5M12 5V2h4v2h-4"/>', markedpaper: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><circle cx="10" cy="11" r="2.5"/><path d="M9 16h7M9 19h5"/>', jigsaw: '<path d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4v-4a2 2 0 1 0 0-4z"/>', slate: '<rect x="3" y="4" width="18" height="14" rx="1"/><rect x="5.5" y="6.5" width="13" height="9"/><path d="M8 10h3M8 13h6M12 18v3"/>', owl: '<circle cx="9" cy="10" r="2.5"/><circle cx="15" cy="10" r="2.5"/><path d="M6 5l2 2.5M18 5l-2 2.5M5 8c0 7 3 12 7 12s7-5 7-12c-2-2-5-2-7 0-2-2-5-2-7 0z"/><path d="M11 13l1 1.5 1-1.5"/>', stave: '<path d="M3 7h18M3 11h18M3 15h18M3 19h18"/><circle cx="9" cy="15" r="2"/><path d="M11 15V4l4 2"/>', baton: '<path d="M8 16L20 4"/><circle cx="6.5" cy="17.5" r="2"/><path d="M3 9a9 9 0 0 1 6-6M3 13a13 13 0 0 1 10-10"/>', lyre: '<path d="M7 3c-3 4-2 11 5 13 7-2 8-9 5-13"/><path d="M12 16v4M8 21h8M10 8v6M12 7v7M14 8v6"/>', metronome: '<path d="M9 3h6l4 18H5z"/><path d="M5.8 17h12.4M12 17l4-9"/><circle cx="15" cy="10" r="1"/>', tuningfork: '<path d="M9 2v8a3 3 0 0 0 6 0V2"/><path d="M12 13v8"/><path d="M4 6a4 4 0 0 0 0 4M20 6a4 4 0 0 1 0 4"/>', soliloquy: '<circle cx="9" cy="6" r="2.5"/><path d="M5 21v-6a4 4 0 0 1 8 0v6M14 4h7v5h-4l-3 2zM2 21h20"/>', chair: '<path d="M6 3v18M18 3v18M6 4h12v4H6M6 13h12M7 14l10 6M17 14L7 20"/>', script: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 11h4M11 14h5M9 17h4"/>', marionette: '<path d="M5 3h14M12 3v4M7 3v9M17 3v9"/><circle cx="12" cy="9" r="2"/><path d="M12 11v5M7 12l5 1 5-1M12 16l-3 5M12 16l3 5"/>', bigtop: '<path d="M3 20l2-8 7-7 7 7 2 8z"/><path d="M12 5V2l3 1-3 1"/><path d="M10 20v-4h4v4"/>', ionic: '<circle cx="6" cy="8" r="2"/><circle cx="18" cy="8" r="2"/><path d="M4 5h16M8 8h8M9 10v10M15 10v10M12 10v10M6 21h12"/>', parterre: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/><circle cx="12" cy="12" r="3"/>', piazza: '<path d="M3 3h7v5H3zM14 3h7v5h-7zM3 16h7v5H3zM14 16h7v5h-7z"/><circle cx="12" cy="12" r="2"/>', ecohouse: '<path d="M4 11l8-6 8 6v10H4z"/><path d="M12 18c0-4 2-7 6-7 0 4-2 7-6 7zM12 18v3"/>', badgir: '<path d="M9 3h6v18H9z"/><path d="M9 7h6M11 4v3M13 4v3"/><path d="M3 21v-7h6M15 14h6v7M3 21h18"/>', scaffold: '<path d="M7 21V8l5-4 5 4v13"/><path d="M3 21V9M21 21V9M3 13h18M3 17h18"/>', wallflux: '<path d="M10 3v18M14 3v18"/><path d="M3 8h5M6 6l2 2-2 2M16 16h5M19 14l2 2-2 2"/>', busfront: '<rect x="5" y="3" width="14" height="15" rx="2"/><path d="M5 11h14M8 18v3M16 18v3"/><circle cx="8.5" cy="14.5" r="1"/><circle cx="15.5" cy="14.5" r="1"/>', sensorpost: '<path d="M12 21V8M9 21h6M12 8h4"/><path d="M8 6a5 5 0 0 1 8 0M6 4a8 8 0 0 1 12 0"/>', terrace: '<path d="M2 21V12l5-4 5 4v9M12 21V12l5-4 5 4v9"/><path d="M2 21h20M6 21v-4h2v4M16 21v-4h2v4"/>', keyhole: '<rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="12" cy="9" r="3"/><path d="M10.5 11.5L9 18h6l-1.5-6.5"/>', datapage: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 18v-4M12 18v-6M15 18v-3"/>', labtalk: '<path d="M4 4h16v11H9l-4 4v-4H4z"/><path d="M11 6.5v2.5l-2.5 4h7L13 9V6.5M10.5 6.5h3"/>', crosstalk: '<path d="M3 4h10v7H7l-3 3v-3H3z"/><path d="M21 10h-6v7h4l2 2z"/>', medtalk: '<path d="M4 4h16v11H9l-4 4v-4H4z"/><path d="M12 6.5v6M9 9.5h6"/>', siren: '<path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M5 18h14v3H5z"/><path d="M12 3v2M4.5 6l1.5 1.5M19.5 6L18 7.5"/>', bobodoll: '<circle cx="12" cy="6" r="3"/><path d="M12 9c-4 0-6 4-6 7a6 5 0 0 0 12 0c0-3-2-7-6-7z"/><path d="M3 21h18"/>', feedscroll: '<rect x="6" y="2" width="12" height="20" rx="2"/><rect x="8.5" y="5" width="7" height="5" rx="1"/><rect x="8.5" y="12" width="7" height="5" rx="1"/>', anchordesk: '<rect x="3" y="3" width="18" height="9" rx="1"/><circle cx="12" cy="12" r="2.5"/><path d="M2 16h20M5 16v5M19 16v5M8 16c.5-1.5 2-2 4-2s3.5.5 4 2"/>', ethicpad: '<path d="M6 4h12v17H6z"/><path d="M9 2v4M12 2v4M15 2v4"/><path d="M9 13l2 2 4-4"/>', brayer: '<rect x="3" y="4" width="14" height="6" rx="3"/><path d="M17 7h3v6h-8v8"/>', letterform: '<path d="M5 20l7-16 7 16M8 14h8M3 20h5M16 20h5"/>', kettle: '<path d="M5 20h12l-1.5-10h-9z"/><path d="M15.5 12l4-3M8 10a3 3 0 0 1 6 0"/>', settee: '<path d="M4 12V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M2 12h20v5H2zM4 17v3M20 17v3"/>', wireframe: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18M8 8v13M11 12h7M11 16h5"/>', keyframe: '<path d="M15 6l6 6-6 6-6-6z"/><path d="M3 9h4M2 12h5M3 15h4"/>', plinth: '<rect x="8" y="3" width="8" height="8" rx="1"/><path d="M6 11h12M7 11v10M17 11v10M5 21h14"/>', swab: '<path d="M4 20L15 9"/><ellipse cx="17.5" cy="6.5" rx="2.5" ry="4" transform="rotate(45 17.5 6.5)"/><path d="M5 5l1.5 1.5M9 3v2M3 9h2"/>', loom: '<path d="M3 4h18M3 20h18M6 4v16M10 4v16M14 4v16M18 4v16M4 12c2-2 4 2 6 0s4 2 6 0 3 1 4 0"/>', ecodesign: '<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M17 2v4h4"/><path d="M9 15c0-4 3-6 6-6 0 3-2 6-6 6zM9 15l3-3"/>', ecotrip: '<rect x="4" y="10" width="13" height="10" rx="2"/><path d="M8 10V7h5v3M17 13c0-4 2-7 5-8 0 4-2 7-5 8z"/>', cloche: '<path d="M2 18h20M4 18a8 8 0 0 1 16 0M12 10V8M10 7h4"/>', tickets: '<path d="M3 8h13v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM8 8V5h13v3a2 2 0 0 0 0 4v3h-3M11 10v1M11 13v1M11 16v1"/>', sportmind: '<path d="M8 21v-3.5A7 7 0 1 1 18 14l1.5 2.5H17v2a2 2 0 0 1-2 2h-1"/><circle cx="12" cy="10" r="3"/><circle cx="12" cy="10" r="0.6"/>', bidon: '<path d="M11 2h2v3h-2zM8 8l2-3h4l2 3v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2zM8 12h8M8 16h8"/>', pennant: '<path d="M5 21V3M5 4l14 5-14 5"/><path d="M9 7.5v3"/>', shotmap: '<path d="M3 4h18M6 4v6a6 6 0 0 0 12 0V4"/><circle cx="12" cy="7" r="1"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="17" r="1"/><circle cx="12" cy="20" r="1"/>', controltower: '<path d="M10 22V12M14 22V12M7 12h10M6 8h12l-2 4H8zM9 8V5h6v3M12 5V2M8 22h8"/>', evacuate: '<rect x="14" y="3" width="7" height="18"/><circle cx="7" cy="5" r="2"/><path d="M7 7l-2 5 3 2-1 6M5 12l-2 1M7 9l3 2"/>', bluehelmet: '<path d="M4 15a8 8 0 0 1 16 0M2 15h20l-1 3H3zM12 7v4M10 9h4"/>', medscales: '<path d="M12 3v18M7 21h10M4 8h16"/><path d="M4 8l-2 6a3 2 0 0 0 4 0zM20 8l-2 6a3 2 0 0 0 4 0z"/><path d="M10.5 5h3M12 3.5v3"/>', casefinder: '<path d="M3 20h10M4 20V9h3v11M8 20V7h3v13"/><circle cx="17" cy="10" r="3.5"/><path d="M19.5 12.5L22 15"/>', oath: '<path d="M9 13V5a1.5 1.5 0 0 1 3 0v6M12 6a1.5 1.5 0 0 1 3 0v5M15 7a1.5 1.5 0 0 1 3 0v6a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-3-4a1.5 1.5 0 0 1 2.5-1.5L9 13"/>', lawchip: '<rect x="6" y="6" width="12" height="12" rx="1"/><path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/><path d="M9.5 10.5l2-2 2 2-2 2zM11.5 12.5l3 3"/>', helmet: '<path d="M5 13a7 7 0 0 1 14 0v5h-4v-4H9v4H5z"/><path d="M12 6v8M9 10h6"/>', headframe: '<circle cx="12" cy="5" r="2.5"/><path d="M12 5L5 21M12 5l7 16M7 15h10M12 7.5V21M3 21h18"/>', bookstand: '<path d="M3 8c3-1 6-1 9 1 3-2 6-2 9-1v6c-3-1-6-1-9 1-3-2-6-2-9-1zM12 9v6M12 15v6M8 21h8"/>', ahimsa: '<path d="M7 21v-8L5 9a1.3 1.3 0 0 1 2.2-1.3L9 10V4a1.3 1.3 0 0 1 2.6 0v5V3.5a1.3 1.3 0 0 1 2.6 0V9V5a1.3 1.3 0 0 1 2.6 0v9a7 7 0 0 1-2 5v2"/><circle cx="12.3" cy="15" r="2"/>', confluence: '<path d="M4 3c0 6 8 6 8 12M12 3v12M20 3c0 6-8 6-8 12M12 15v6"/>', separation: '<path d="M3 21h18M5 21V7M9 21V7M4 7h6M15 21V7M19 21V7M14 7h6M12 10v11"/>', lemniscate: '<path d="M12 12c-2-3-4-4.5-6-4.5a4.5 4.5 0 0 0 0 9c2 0 4-1.5 6-4.5s4-4.5 6-4.5a4.5 4.5 0 0 1 0 9c-2 0-4-1.5-6-4.5z"/>', catenane: '<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/><circle cx="4" cy="12" r="1"/><circle cx="20" cy="12" r="1"/>', halflife: '<path d="M3 3v18h18"/><path d="M5 5c3 0 4 7 8 7s5 5 8 5"/><path d="M5 12h8v9M5 17h12"/>', ethogram: '<path d="M4 10c2-4 6-5 9-3l3-2 1 2-2 2c1 3-1 6-5 6-3 0-5-2-6-5z"/><circle cx="14" cy="8.5" r="0.6"/><path d="M5 20v-2M9 20v-2M13 20v-2M17 20v-2M3 20h17"/>', misboxes: '<rect x="8" y="3" width="8" height="5" rx="1"/><rect x="2" y="16" width="7" height="5" rx="1"/><rect x="15" y="16" width="7" height="5" rx="1"/><path d="M12 8v4M5.5 16v-4h13v4"/>', crossroads: '<path d="M12 21v-8M12 13L6 6M12 13l6-7M3 6h5V3M21 6h-5V3"/><path d="M16 21v-3M19 21v-5"/>', bulletgraph: '<rect x="2" y="8" width="20" height="8" rx="1"/><path d="M9 8v8M15 8v8"/><path d="M3 12h10"/><path d="M17 6v12"/>', serverpolicy: '<rect x="3" y="3" width="12" height="5" rx="1"/><rect x="3" y="10" width="12" height="5" rx="1"/><path d="M6 5.5h1M6 12.5h1M3 20h8"/><path d="M18 11l3 1.5v3a4 4 0 0 1-3 4 4 4 0 0 1-3-4v-3z"/>', nugget: '<circle cx="4" cy="5" r="1"/><circle cx="8" cy="3" r="1"/><circle cx="4" cy="11" r="1"/><circle cx="18" cy="4" r="1"/><circle cx="12" cy="13" r="4"/><circle cx="11" cy="12" r="0.8"/><circle cx="13.5" cy="13.5" r="0.8"/><path d="M15 16l5 5"/>', cocitation: '<rect x="2" y="15" width="6" height="7" rx="1"/><rect x="16" y="15" width="6" height="7" rx="1"/><rect x="9" y="2" width="6" height="7" rx="1"/><path d="M12 9c0 3-7 3-7 6M12 9c0 3 7 3 7 6"/>', sparkgear: '<path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5V18h-7z"/><circle cx="12" cy="9" r="2"/><path d="M12 6v1M12 11v1M9 9h1M14 9h1"/>', launchpad: '<path d="M12 2c3 3 4 7 3 11h-6c-1-4 0-8 3-11z"/><circle cx="12" cy="8" r="1.5"/><path d="M9 13l-3 3h3M15 13l3 3h-3M10 17l1 3M14 17l-1 3M3 22h18"/>', umbrellas: '<path d="M2 11a10 8 0 0 1 20 0z"/><path d="M12 11v9a2 2 0 0 1-4 0"/><path d="M6 15a4 3 0 0 1 6 0"/>', nestegg: '<ellipse cx="12" cy="9" rx="4" ry="5"/><path d="M3 14c2 5 16 5 18 0M4 16c3 2 13 2 16 0"/>', codex: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M8 3v18"/><path d="M11 10c1 3 4 3 5 0M11 10c0-2 1-3 2.5-3s2.5 1 2.5 3"/><path d="M11 15h5"/>', testament: '<path d="M6 3h11a2 2 0 0 1 0 4H8v12a2 2 0 0 1-4 0V5a2 2 0 0 1 2-2z"/><path d="M11 10h6M11 13h4"/><circle cx="15" cy="18" r="2.5"/><path d="M14 20.5l-1 2.5M16 20.5l1 2.5"/>', tariffgate: '<path d="M3 21V8h18v13M3 8l9-5 9 5"/><rect x="7" y="13" width="10" height="5"/><path d="M10 13v5M14 13v5"/>', shieldcoin: '<circle cx="9" cy="12" r="6"/><path d="M3 12h12M9 6c-2 3-2 9 0 12"/><path d="M17 9l4 1.5v3.5a4.5 4.5 0 0 1-4 4.5 4.5 4.5 0 0 1-4-4.5v-3.5z"/>', pouch: '<path d="M6 8h12l1 12H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><circle cx="12" cy="14" r="2"/><path d="M12 16v3"/>', arbiters: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="8" r="1.6"/><circle cx="19" cy="8" r="1.6"/><path d="M9 21v-9h6v9M2.5 21v-7.5h5V21M16.5 21v-7.5h5V21M1 21h22"/>', chalkscreen: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M1 19h22M6 8h7M6 11h5M15 10l3 3-1.5.5 1 2-1 .5-1-2-1 1z"/>', remixbook: '<path d="M2 12c3-1 7-1 10 1 3-2 7-2 10-1v9c-3-1-7-1-10 1-3-2-7-2-10-1zM12 13v9"/><path d="M8 7a4 4 0 0 1 7-2M16 3v2.5h-2.5M16 7a4 4 0 0 1-7 2M8 11V8.5h2.5"/>', leafslate: '<rect x="3" y="4" width="18" height="15" rx="1"/><rect x="5.5" y="6.5" width="13" height="10"/><path d="M9 14c0-4 3-5.5 6-5.5 0 3-2 5.5-6 5.5zM9 14l3-3M8 22l1-3M16 22l-1-3"/>', catchment: '<path d="M3 4c2 6 6 10 9 12 3-2 7-6 9-12"/><path d="M6 6l3 5M18 6l-3 5M12 4v7M12 16v5"/>', conurbation: '<circle cx="12" cy="12" r="2.5"/><circle cx="4" cy="5" r="1.5"/><circle cx="20" cy="5" r="1.5"/><circle cx="4" cy="19" r="1.5"/><circle cx="20" cy="19" r="1.5"/><path d="M5 6l5 4.5M19 6l-5 4.5M5 18l5-4.5M19 18l-5-4.5"/>', brickstack: '<path d="M3 21h18M3 21v-4h9v4M12 21v-4h9v4M7 17v-4h10v4M2 10h20v3H2z"/>', plantroom: '<path d="M3 21V9l9-6 9 6v12z"/><circle cx="12" cy="14" r="3"/><path d="M12 9.5V11M12 17v1.5M7.5 14H9M15 14h1.5M3 21h18"/>', cranelot: '<path d="M6 21V4M3 4h17M6 4l3-2M17 4v5M15 9h4v3h-4zM3 21h18"/><path d="M10 21v-5h8v5" stroke-dasharray="2 2"/>', orgchat: '<rect x="9" y="2" width="6" height="4" rx="1"/><rect x="2" y="16" width="6" height="4" rx="1"/><rect x="16" y="16" width="6" height="4" rx="1"/><path d="M12 6v5M5 16v-5h14v5"/><path d="M16 3h5v4h-2l-2 2V7h-1z"/>', villageradio: '<rect x="3" y="12" width="18" height="9" rx="2"/><circle cx="8" cy="16.5" r="2.5"/><path d="M14 15h4M14 18h4M6 12l10-6"/><path d="M17 4a3 3 0 0 1 3 3M18 1.5a6 6 0 0 1 4.5 4.5"/>', stork: '<path d="M3 9c3-3 7-3 9-1l4-1 5-3-4 5c0 4-3 6-7 6-3 0-5-2-7-6z"/><path d="M12 15l-1 4M15 13l2 3"/><path d="M15 17h5l-1 4h-3z"/>', lifecurve: '<path d="M3 3v18h18"/><path d="M5 5h7c3 0 4 3 5 7s2 7 3 8"/><path d="M8 5v16M12 5.5v15.5M16 10v11" stroke-dasharray="1.5 2"/>', welfarenet: '<path d="M3 21V8M21 21V8M3 12c3 5 15 5 18 0M5 14l2-2.5M9 16l1.5-3.5M13.5 16.5L13 13M17.5 15L16 12.5"/><circle cx="12" cy="4" r="1.8"/><path d="M12 6v2M10 7l2 1 2-1"/>', profiler: '<path d="M8 21v-3.5A7 7 0 1 1 18 14l1.5 2.5H17v2a2 2 0 0 1-2 2h-1"/><path d="M10 8a2 2 0 1 1 2.5 2c-.5.2-.5.7-.5 1.2"/><circle cx="12" cy="13.5" r="0.5"/>', greenbond: '<circle cx="11" cy="14" r="7"/><path d="M11 10v8M13.5 11.5c-1-1-5-1-5 .8s5 1 5 3-4 2-5 .7"/><path d="M15 7c0-3 2-5 6-5 0 3-2 5-6 5zM15 7l3-3"/>', storefront: '<path d="M3 8l2-5h14l2 5M3 8v13h18V8M3 8c0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0"/><path d="M10 21v-6h4v6"/>', loyaltyheart: '<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/><path d="M8 11h3l1-2 1.5 4 1-2H16"/>', salesfunnel: '<path d="M2 4h20l-7 8v6l-6 3v-9z"/><path d="M5 7.5h14M8 11h8"/>', familyshop: '<path d="M3 10l9-7 9 7M5 9v12h14V9"/><circle cx="9" cy="13" r="1.5"/><circle cx="15" cy="13" r="1.5"/><path d="M6.5 19a2.5 2.5 0 0 1 5 0M12.5 19a2.5 2.5 0 0 1 5 0"/>', stratknight: '<path d="M7 21h10M8 21l1-4c-2-1-3-3-2-6l5-7 1 3 3 2-1 3-3-1-1 4 3 4"/><circle cx="12" cy="8" r="0.6"/>', helixhorn: '<path d="M8 9h8l1 6a5 5 0 0 1-10 0z"/><circle cx="10" cy="15" r="0.6"/><circle cx="14" cy="15" r="0.6"/><path d="M8 9C5 9 3 7 3 3M16 9c3 0 5-2 5-6M4 5.5h2M18 5.5h2"/>', milkchurn: '<path d="M8 3h8v3H8zM7 6h10l1 4v10a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V10z"/><path d="M6 12h12M6 16h12"/>', henegg: '<path d="M4 15c0-4 3-6 6-6V6a2 2 0 0 1 4 0l2 1-2 1v2c2 1 3 3 3 5a6 4 0 0 1-13 0z"/><circle cx="12" cy="6" r="0.5"/><ellipse cx="20" cy="18" rx="2" ry="2.6"/><path d="M2 21h20"/>', crook: '<path d="M8 21V7a4 4 0 0 1 8 0v1"/><path d="M2 21h20"/><path d="M13 17c0-2 2-3 4-3s4 1 4 3-2 2-4 2-4 0-4-2zM14 19v2M20 19v2"/>', ringcoin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3"/>', woodgrain: '<rect x="2" y="4" width="20" height="4" rx="1"/><rect x="2" y="10" width="20" height="4" rx="1"/><rect x="2" y="16" width="20" height="4" rx="1"/><path d="M5 6c3-1 5 1 8 0M9 12c3-1 5 1 9 0M4 18c3-1 6 1 8 0"/>', treerow: '<circle cx="12" cy="7" r="5"/><path d="M12 12v9M2 21h20M4 21v-3M7 21v-2M17 21v-2M20 21v-3"/>', rivernet: '<path d="M4 2c5 4-4 8 2 12s-2 6 2 8M16 2c5 4-4 8 2 12s-2 6 2 8"/><path d="M9 12c2-2 4-2 6 0-2 2-4 2-6 0zM15 12l2-1.5v3z"/>', fishscale: '<path d="M12 3v18M7 21h10M4 7h16"/><path d="M2 13l2-6 2 6zM18 13l2-6 2 6"/><path d="M1.5 13h5M17.5 13h5"/>', pawslide: '<rect x="2" y="7" width="20" height="10" rx="1"/><circle cx="12" cy="13.5" r="1.8"/><circle cx="9" cy="10.5" r="0.9"/><circle cx="11" cy="9.5" r="0.9"/><circle cx="13" cy="9.5" r="0.9"/><circle cx="15" cy="10.5" r="0.9"/>', termbank: '<path d="M2 14c3-1 7-1 10 1 3-2 7-2 10-1v7c-3-1-7-1-10 1-3-2-7-2-10-1zM12 15v7"/><circle cx="12" cy="3" r="1.5"/><circle cx="7" cy="9" r="1.5"/><circle cx="17" cy="9" r="1.5"/><path d="M11 4.2L8 7.8M13 4.2l3 3.6M12 4.5V11"/>', storyarc: '<path d="M2 19c4 0 6-14 10-14s6 14 10 14"/><circle cx="3" cy="19" r="1.2"/><circle cx="12" cy="5" r="1.2"/><circle cx="21" cy="19" r="1.2"/>', dieline: '<path d="M8 2h5v5h5v5h-5v5H8v-5H3V7h5z"/><path d="M8 7h5v5H8z" stroke-dasharray="1.5 1.5"/><path d="M8 17h5v5H8z"/>', vitrine: '<rect x="5" y="3" width="10" height="10"/><path d="M4 13h12v8H4zM3 21h14"/><circle cx="10" cy="10" r="2"/><rect x="18" y="8" width="4" height="3"/>', proscenium: '<path d="M2 21V4h20v17M2 4c3 4 4 8 4 17M22 4c-3 4-4 8-4 17"/><path d="M12 4l-3 13h6z"/><path d="M1 21h22"/>', actionbody: '<circle cx="12" cy="12" r="10" stroke-dasharray="2 2"/><circle cx="12" cy="7" r="1.8"/><path d="M12 9v6M9 11l3-1 3 1M10 19l2-4 2 4"/>', flowfield: '<path d="M4 4l2 1M10 4l2 2M16 4l1 2M4 10l2 2M10 10l2 1M16 10l2 0M4 16l2 1M16 16l2 2"/><path d="M2 20c5-3 6-12 12-12s6 4 8 2M2 13c4-2 8 6 14 3"/>', crtloop: '<rect x="3" y="4" width="16" height="13" rx="3"/><path d="M11 10.5a1 1 0 0 1 1.5 1 2 2 0 0 1-3-.5 3 3 0 0 1 4-3 4 4 0 0 1 1 6"/><path d="M19 13c2 0 3 2 3 4v4M7 17l-1 3M15 17l1 3"/>', branchplay: '<path d="M3 4v16l8-8z"/><path d="M11 12h3M14 12l5-6M14 12h7M14 12l5 6"/><circle cx="20" cy="5.5" r="1"/><circle cx="21.5" cy="12" r="1"/><circle cx="20" cy="18.5" r="1"/>', beeptest: '<path d="M2 21l2-6 2 6zM18 21l2-6 2 6zM1 21h22"/><circle cx="12" cy="6" r="1.6"/><path d="M12 8l-1 5 2 3-1 4M11 10l-3 1M12 9l3 2M11 13l-3 3"/>', vetpill: '<path d="M4 14l8-8a3.5 3.5 0 0 1 5 5l-8 8a3.5 3.5 0 0 1-5-5zM8 10l5 5"/><circle cx="19" cy="18" r="1.5"/><circle cx="17" cy="15" r="0.8"/><circle cx="19.5" cy="14.5" r="0.8"/><circle cx="21.5" cy="16" r="0.8"/>', vetscalpel: '<path d="M3 21L14 10M14 10l3-6c2 1 3 3 2 5l-5 1z"/><circle cx="7" cy="8" r="1.8"/><circle cx="4.5" cy="5" r="0.9"/><circle cx="7" cy="4" r="0.9"/><circle cx="9.5" cy="5" r="0.9"/>', tickmite: '<ellipse cx="12" cy="13" rx="5" ry="6"/><circle cx="12" cy="5.5" r="1.5"/><path d="M7.5 10L3 8M7 13H2.5M7.5 16L3 18M8.5 18.5L6 21.5M16.5 10L21 8M17 13h4.5M16.5 16l4.5 2M15.5 18.5l2.5 3"/>', regionbars: '<path d="M2 21l3-6 5 2 4-4 5 2 3 6z"/><path d="M6 12V8M11 12V4M16 12V6"/>', econgrid: '<circle cx="12" cy="12" r="9"/><path d="M9 9l-3 3 3 3M15 9l3 3-3 3M13 8l-2 8"/>', hamlet: '<path d="M2 21h20M3 21v-6l3-3 3 3v6M10 21v-8l3-3 3 3v8"/><path d="M20 21V9M20 9c-1.5 0-2-1-2-2.5 1.5 0 2 1 2 2.5zM20 12c1.5 0 2-1 2-2.5-1.5 0-2 1-2 2.5z"/>', townhall: '<path d="M3 9l9-5 9 5zM5 9v10M9 9v10M15 9v10M19 9v10M2 21h20M3 19h18M12 4V1l3 1-3 1"/>', suitcasepin: '<rect x="3" y="11" width="13" height="10" rx="2"/><path d="M7 11V9h5v2M7 15v2M12 15v2"/><path d="M19 10s-3-3-3-5.5a3 3 0 0 1 6 0C22 7 19 10 19 10z"/><circle cx="19" cy="4.5" r="0.9"/>', diseasemap: '<path d="M12 22s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12z"/><path d="M12 6v7M8.5 9.5h7"/>', turbofan: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/><path d="M12 10c0-3 2-5 4-6M14 12c3 0 5 2 6 4M12 14c0 3-2 5-4 6M10 12c-3 0-5-2-6-4"/>', phugoid: '<path d="M2 14c3-6 6-6 9 0s6 6 9 0"/><path d="M14 5l6-2-2 2 3 1-3 1 2 2-6-2-2 3-1-1 1-3z"/>', plowshare: '<circle cx="7" cy="17" r="4"/><circle cx="17" cy="18.5" r="2.5"/><path d="M4 13V7h6l2 6h7v3M10 7V4"/><path d="M21 16l2 2-2 3"/>', carehands: '<path d="M2 14c2 0 4 1 6 3h4M2 20h10l9-6a2 2 0 0 0-3-2l-4 3"/><path d="M14 9s-4-2.5-4-5a2 2 0 0 1 4-.5 2 2 0 0 1 4 .5c0 2.5-4 5-4 5z"/>', clipcross: '<rect x="4" y="4" width="16" height="18" rx="2"/><path d="M9 2h6v4H9z"/><path d="M12 9v5M9.5 11.5h5M8 18h8"/>', advisor: '<circle cx="6" cy="6" r="2"/><path d="M6 8v7M3 11l3-2 4 2M4 21l2-6 2 6"/><path d="M17 21v-6M17 15c-3 0-4-2-4-4 3 0 4 2 4 4zM17 13c0-2 1-4 4-4 0 2-1 4-4 4z"/><path d="M12 3h8v4h-5l-2 2z"/><path d="M2 21h20"/>', agriflask: '<path d="M9 3h6M10 3v6l-5 10a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2l-5-10V3"/><path d="M12 17c0-3 2-4 4-4 0 2-1.5 4-4 4zM12 17v-2"/>', gridfield: '<path d="M2 21l4-9h12l4 9zM4 16.5h16M9 12l-1 9M15 12l1 9"/><path d="M15 3a6 6 0 0 1 5 5"/><rect x="11" y="2" width="4" height="3" rx="0.5"/>', compost: '<path d="M3 20c2-4 16-4 18 0z"/><path d="M12 17v-6M12 11c-3 0-4-2-4-4 3 0 4 2 4 4zM12 13c0-2 1-4 4-4 0 2-1 4-4 4z"/><path d="M4 12a8 8 0 0 1 3-7M20 12a8 8 0 0 0-3-7M7 5H4.5M17 5v-2.5"/>', millet: '<path d="M12 22V10"/><path d="M12 10c-1.5 0-2-2-2-4s1-4 2-4 2 2 2 4-.5 4-2 4z"/><path d="M12 15l-4-3M12 17l4-3"/><path d="M2 22h20M5 22l2-2 1 2M15 22l1-2 2 2"/><path d="M18 6a2 2 0 1 0 0-.01"/>', bitrot: '<path d="M4 3h13l3 3v8M4 3v17h10"/><path d="M8 3v5h8V3M8 20v-6h6"/><path d="M17 17h2v2h-2zM20 20h2v2h-2zM16 21h1.5v1.5H16z"/>', tagstack: '<path d="M3 4h9l7 7-8 8-8-8z"/><circle cx="7" cy="8" r="1.5"/><path d="M14 4l7 7-7 7"/>', manhole: '<ellipse cx="12" cy="9" rx="9" ry="5"/><path d="M5 7.5h14M4 10.5h16M9 4.3v9.4M15 4.3v9.4"/><path d="M8 17v4h8v-2h3"/>', transmitter: '<path d="M3 15a9 9 0 0 1 18 0z"/><path d="M12 15l4-6M6 11l1 1M12 7v1.5M18 11l-1 1"/><path d="M7 19h10M7 22h10"/>', geartrain: '<circle cx="8" cy="10" r="5"/><circle cx="8" cy="10" r="1.5"/><circle cx="17" cy="16" r="3.5"/><circle cx="17" cy="16" r="1"/><path d="M8 3v2M8 15v2M1 10h2M13 10h2M3 5l1.5 1.5M13 5l-1.5 1.5M17 11v1.5M21.5 16H20"/>', stirtank: '<path d="M5 6h14v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M12 2v14M9 16h6M2 9h3M19 17h3"/>', fraccolumn: '<path d="M9 2h6v19H9zM15 6h4M15 11h4M15 16h4M5 21h14"/><path d="M11 21c0-2 1-2.5 1-4 1 1.5 1 2 1 4"/>', tabletpress: '<path d="M9 2h6v3H9zM10 5h4v6h-4zM8 11h8v2H8z"/><ellipse cx="12" cy="18" rx="6" ry="3"/><path d="M12 15v6"/>', retort: '<rect x="5" y="10" width="11" height="11" rx="1"/><path d="M5 13h11M5 18h11M8 7c0-1.5 1-1.5 1-3M12 7c0-1.5 1-1.5 1-3"/><path d="M20 4v12M20 18a1.5 1.5 0 1 0 .01 0"/>', kiln: '<path d="M3 21v-9a9 9 0 0 1 18 0v9z"/><path d="M10 21v-2c-1-1-1-3 1-4v-2h2v2c2 1 2 3 1 4v2"/><path d="M5 21c0-1.5 1-2 1-3 1 1 1 2 1 3M17 21c0-1.5 1-2 1-3 1 1 1 2 1 3"/>', quaternion: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="6" cy="18" r="2"/><path d="M8 6h8M18 8v8M16 18H8M6 16V8"/><path d="M10 10a3 3 0 0 1 4 0l-1-1.5M14 10l-1.5.5"/>', hilbertspace: '<path d="M4 20V4M4 20h16M4 20l-2.5 2.5"/><path d="M4 20L17 7M17 7h-4M17 7v4"/><path d="M7 12c2-3 3 3 5 0s3 3 5 0"/>', fourierwave: '<path d="M2 5h3v4h4V5h4v4h4V5h4"/><path d="M2 14c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M2 20c1-2 2-2 3 0s2 2 3 0 2-2 3 0 2 2 3 0 2-2 3 0 2 2 3 0"/>', lebesgue: '<path d="M3 21h18M3 21V3"/><path d="M4 19c4-1 6-14 8-14s4 13 8 14"/><path d="M6 17h12M8 13h8M10 9h4" stroke-dasharray="1.5 1.5"/>', cubiccurve: '<path d="M4 3c3 4 7 9 7 11s-2 3-4 2-3-3 0-5 7-4 11-9M7 16c3 1 7 2 13 5"/><path d="M2 10l20 6"/>', ultraproduct: '<path d="M7 3l3 7 3-7M8 6.5h4M17 3v7"/><path d="M12 11v4M10 13.5l2 2 2-2"/><circle cx="6" cy="19" r="1.5"/><circle cx="12" cy="21" r="1.5"/><circle cx="18" cy="19" r="1.5"/><path d="M7.5 19.5l3 1M13.5 20.5l3-1"/>', sequent: '<path d="M3 5h7M14 5h7M5 10h14M8 15h8"/><path d="M6 3v2M17 3v2M12 10v-2"/><path d="M9 20h6M11 18v4"/>', leastsquares: '<path d="M3 20L21 6"/><circle cx="5" cy="15" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="13" cy="10" r="1"/><circle cx="17" cy="12" r="1"/><path d="M5 16v2.5M9 16v-1.5M13 11v1.5M17 11v-1.8"/>', ellipsoid: '<ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(-30 12 12)"/><path d="M5 16l14-8M9.5 7.5l5 9"/>', kaplanmeier: '<path d="M3 3v18h18"/><path d="M3 5h5v4h4v4h3v4h5"/><path d="M10 8v2M17 16v2"/>', suspender: '<path d="M2 16h20M5 16V4M19 16V4M5 4c3 8 11 8 14 0M2 6c1 4 2 6 3 7M22 6c-1 4-2 6-3 7M9 9.5V16M12 10.5V16M15 9.5V16"/>', pilecap: '<rect x="7" y="3" width="10" height="7"/><path d="M4 10h16v3H4zM7 13v8M12 13v8M17 13v8M2 16h3M19 16h3M2 19h3M19 19h3"/>', jointblock: '<path d="M3 20l2-11 6-5 9 3 2 13z"/><path d="M5 9l12 6M11 4l3 16"/><path d="M8 20v-2a2 2 0 0 1 4 0v2"/>', carriageway: '<path d="M2 21L10 3M22 21L14 3M12 21v-3M12 15v-3M12 9V7M12 5V4"/>', sleepers: '<path d="M7 21l3-17M17 21l-3-17M5 18h14M6 14h12M7.5 10h9M8.5 6.5h7"/><path d="M20 3v10M18 4h4"/>', signalhead: '<rect x="3" y="2" width="7" height="17" rx="2"/><circle cx="6.5" cy="5.5" r="1.5"/><circle cx="6.5" cy="10.5" r="1.5"/><circle cx="6.5" cy="15.5" r="1.5"/><path d="M6.5 19v3M13 20c2-8 5-8 9 0"/>', meander: '<path d="M6 2c-4 4 8 5 4 9s-8 5-4 9M11 2c-4 4 8 5 4 9s-8 5-4 9"/><path d="M15.5 9l4-1.5"/>', turbinehall: '<path d="M3 21l2-6c-1-4 0-8 1-11h5c1 3 2 7 1 11l2 6z"/><path d="M18 4l-3 6h4l-3 6"/>', gridnode: '<path d="M5 21L8 4l3 17M6 12h4M6 8h4"/><path d="M13 9h3M18 6l2 3-2 3"/><path d="M14 16l3-2.5 3 2.5v5h-6z"/><rect x="18.5" y="3" width="4" height="2"/>', steamwell: '<path d="M10 12V4h4v8M9 4h6"/><path d="M11 2c0-1 1-1 1-2M13.5 2.5c0-1 1-1 1-2"/><path d="M2 14c3-1 5 1 10 0s7 1 10 0M2 18c3-1 5 1 10 0s7 1 10 0"/><path d="M8 22c1-2 7-2 8 0"/>', receptor: '<path d="M2 12h7M15 12h7M2 15h7M15 15h7"/><path d="M9 6l3 4 3-4M12 10v9M10 17l2 2 2-2"/><circle cx="12" cy="4" r="1.8"/>', hairpin: '<path d="M8 22V10a4 4 0 0 1 8 0v12"/><path d="M8 13h8M8 16h8M8 19h8"/><circle cx="12" cy="5" r="0.8"/>', forking: '<path d="M12 22v-8M12 14L6 6M12 14l6-8"/><circle cx="6" cy="4.5" r="1.8"/><circle cx="18" cy="4.5" r="1.8"/>', plume: '<path d="M5 21C8 14 13 7 20 3"/><path d="M20 3c0 6-4 11-11 14M20 3c-6 0-11 4-13 11"/><path d="M14 9l3 1M11 12l4 1.5M12 7l-1-2.5M9 10l-2-2"/>', fishbone: '<path d="M2 12c3-5 10-6 15 0-5 6-12 5-15 0zM17 12l5-4v8z"/><path d="M7 9v6M10 8.5v7M13 9v6"/><circle cx="4.5" cy="11" r="0.6"/>', gecko: '<path d="M12 3c1 0 1.5 1 1.5 2v12c0 3 3 3 3 5"/><path d="M12 3c-1 0-1.5 1-1.5 2v12"/><path d="M11 8L6 6M13 8l5-2M11 14l-5 2M13 14l5 2"/><circle cx="5.5" cy="6" r="0.9"/><circle cx="18.5" cy="6" r="0.9"/><circle cx="5.5" cy="16" r="0.9"/><circle cx="18.5" cy="16" r="0.9"/>', shrew: '<path d="M3 15c0-4 4-7 9-7 3 0 5 1 7 3l3 1-3 1c-1 2-4 3-7 3H6"/><circle cx="16" cy="11" r="0.6"/><path d="M12 8a2 2 0 0 1 3-1M8 16v3M13 16v3M3 15c-1 2 0 4 2 4"/>', toadstool: '<path d="M3 11a9 7 0 0 1 18 0z"/><path d="M10 11v7a2 2 0 0 0 4 0v-7"/><circle cx="8" cy="8" r="0.8"/><circle cx="13" cy="6" r="0.8"/><circle cx="16.5" cy="9" r="0.8"/><path d="M10 20l-4 2M14 20l4 2"/>', alkaloid: '<path d="M10 4l6 3.5v7L10 18l-6-3.5v-7z"/><path d="M7 9v4M10 7l3 1.7"/><path d="M16 7.5c0-3 2-5 6-5 0 3-2 5-6 5zM16 7.5l3-3"/>', simian: '<circle cx="12" cy="12" r="8"/><circle cx="3.5" cy="12" r="1.8"/><circle cx="20.5" cy="12" r="1.8"/><path d="M12 9c-2-2-5-1-5 2 0 2 1 3 2 4M12 9c2-2 5-1 5 2 0 2-1 3-2 4"/><circle cx="10" cy="11" r="0.6"/><circle cx="14" cy="11" r="0.6"/><ellipse cx="12" cy="16" rx="3" ry="2"/>', thistle: '<path d="M12 22V11"/><path d="M8 8a4 3 0 0 1 8 0c0 2-2 3-4 3s-4-1-4-3z"/><path d="M9 5l-1-3M12 4.5V1.5M15 5l1-3M10.5 4.8l-.5-2.5M13.5 4.8l.5-2.5"/><path d="M12 17l-5-2 1.5-1L6 13M12 15l5-2-1.5-1 2.5-1"/>', germling: '<ellipse cx="12" cy="15" rx="6" ry="4.5"/><path d="M12 10.5V19"/><path d="M12 10.5c0-3 1-5 4-6-1 2-2 3-4 3"/><path d="M12 19.5c0 1.5-1 2.5-2 2.5"/>', orchard: '<path d="M12 8c-4-2-8 1-7 6s4 8 7 7c3 1 6-2 7-7s-3-8-7-6z"/><path d="M12 8V4M12 5c1-2 3-3 5-2-1 2-3 2-5 2M10 2.5l4 2"/>', corolla: '<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C10 6 10 3 12 2c2 1 2 4 0 7.5M14.4 11.2c3-2.5 6-3 7-1.2-.6 2-3.5 3-7 2.3M13.5 14.2c1.3 3.5 1 6.5-1 7-1.7-.8-2.2-3.8-.5-7M10.5 14.2c-1.3 3.5-1 6.5 1 7M9.6 11.2c-3-2.5-6-3-7-1.2.6 2 3.5 3 7 2.3"/>', canopy: '<path d="M12 22V9M12 9c-1.5 0-2-2-2-3.5S11 3 12 3s2 1 2 2.5S13.5 9 12 9zM12 16c-3 0-5-2-6-4 3 0 5 1 6 4zM12 13c3 0 5-2 6-4-3 0-5 1-6 4z"/><path d="M2 2l5 5M5 1l2 4M1 5l4 2"/>', pedigree: '<rect x="2" y="3" width="6" height="4" rx="1"/><rect x="16" y="3" width="6" height="4" rx="1"/><path d="M5 7v3h14V7M12 10v3"/><path d="M8 14h8l1 4a5 5 0 0 1-10 0z"/><path d="M8 14c-2 0-3-1-3-2.5M16 14c2 0 3-1 3-2.5"/>', pinehelix: '<path d="M12 2l5 7h-3l4 6H6l4-6H7z"/><path d="M10 15c0 2 4 2 4 4s-4 2-4 3M14 15c0 2-4 2-4 4s4 2 4 3"/>', vetembryo: '<circle cx="10" cy="12" r="8"/><circle cx="8" cy="9.5" r="2.5"/><circle cx="12.5" cy="9.5" r="2.5"/><circle cx="8" cy="14.5" r="2.5"/><circle cx="12.5" cy="14.5" r="2.5"/><path d="M19 17v4M22 17v4M19 17c0-1.5 3-1.5 3 0"/>', tidal: '<path d="M2 7c3-4 6-4 8 0s5 4 7 0c1-2 3-3 5-2"/><circle cx="12" cy="16" r="1.5"/><path d="M12 14.5V10M13.3 16.8l3.9 2.2M10.7 16.8l-3.9 2.2M12 17.5V22"/>', oreaxe: '<path d="M4 8c4-5 12-5 16 0M12 5.5V22"/><path d="M14 15l3-3 4 2-1 4-4 1z"/><path d="M17 12v3l-3 0M17 15l3 2"/>', specscroll: '<path d="M6 3h12v18H6z"/><path d="M8.5 7.5l1 1 2-2M8.5 12l1 1 2-2M8.5 16.5l1 1 2-2M13.5 7.5H16M13.5 12H16M13.5 16.5H16"/>', lambdafold: '<path d="M6 4h2l8 16M11 10l-5 10"/><path d="M18 9a5 5 0 0 0-5-5M18 9l-2-.5M18 9l.5-2"/>', classbox: '<rect x="7" y="2" width="10" height="7" rx="1"/><rect x="5" y="14" width="14" height="8" rx="1"/><path d="M5 17h14M5 19.5h14M12 14v-3M10 11h4l-2-2z"/>', rewardloop: '<circle cx="5" cy="12" r="3"/><rect x="15" y="8" width="7" height="8" rx="1"/><path d="M8 9c2-3 5-3 7-1M14 8l1-1v2M15 16c-2 3-5 3-7 1M9 17l-1 1v-2"/><path d="M11.5 3l.7 1.5 1.6.2-1.2 1 .3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1 1.6-.2z"/>', noisebloom: '<circle cx="3" cy="4" r="0.7"/><circle cx="6" cy="9" r="0.7"/><circle cx="3" cy="15" r="0.7"/><circle cx="7" cy="20" r="0.7"/><circle cx="9" cy="3" r="0.7"/><circle cx="16" cy="12" r="2"/><path d="M16 10c-1-3 0-5 0-5s1 2 0 5M18 12c3-1 4 0 4 0s-1 1.5-4 0.5M16 14c1 3 0 5 0 5s-1-2 0-5M14 12c-3 1-4 0-4 0s1-1.5 4-.5"/>', glassbox: '<path d="M3 7l7-4 7 4v8l-7 4-7-4z" stroke-dasharray="2 1.5"/><circle cx="10" cy="11" r="2"/><path d="M10 8.5v.5M10 13v.5M7.5 11H8M12 11h.5"/><circle cx="17" cy="16" r="3"/><path d="M19.2 18.2L22 21"/>', journeyface: '<path d="M3 19c3-10 8-4 11-9s4-6 7-6"/><circle cx="3" cy="19" r="1.2"/><circle cx="11" cy="12" r="1.2"/><circle cx="20" cy="5" r="3"/><path d="M18.8 5.8a1.5 1.5 0 0 0 2.4 0"/>', overlens: '<rect x="3" y="6" width="10" height="16" rx="2"/><path d="M12 4l5-2 5 2v6l-5 2-5-2zM12 4l5 2 5-2M17 6v6" stroke-dasharray="2 1.2"/>', fogmast: '<path d="M8 21L11 8l3 13M9.2 15h3.6"/><path d="M8 7a4 4 0 0 1 6 0M6 5a7 7 0 0 1 10 0"/><rect x="15" y="16" width="7" height="2.5" rx="0.5"/><rect x="15" y="19.5" width="7" height="2.5" rx="0.5"/><path d="M16 4a2 2 0 0 1 4-.5 1.5 1.5 0 0 1 1 2.8H16a1.2 1.2 0 0 1 0-2.3z"/>', rulecrown: '<path d="M3 14h4M3 12v4M9 14h6M13 12l2 2-2 2M17 12h4M19 12v4"/><circle cx="12" cy="6" r="3"/><circle cx="12" cy="6" r="1"/><path d="M8 4l-2-1M16 4l2-1"/>', gutloop: '<path d="M8 3c4 0 6 2 5 5H7c-3 0-3 4 0 4h10c3 0 3 4 0 4H7c-3 0-3 4 0 4h6"/><path d="M8 3c-2 0-3 1-3 3"/>', kidneybean: '<path d="M12 4C7 2 4 6 4 11s3 9 7 8c2-.5 2-3 1-4s-1-3 1-4 2-4-1-7z"/><path d="M12.5 11c3 0 4 2 4 5v6"/>', bronchi: '<path d="M12 2v8M12 10l-3 3M12 10l3 3M9 13l-2 3M15 13l2 3"/><path d="M9 6C5 6 3 11 3 16c0 3 2 5 5 4l2-2V9M15 6c4 0 6 5 6 10 0 3-2 5-5 4l-2-2V9"/>', knucklejoint: '<path d="M4 3v6a3 3 0 0 0 6 0V3M14 21v-6a3 3 0 0 1 6 0v6"/><path d="M7 12c0 4 4 5 6 2M11 10c2-2 6-1 6 2"/><path d="M3 13l-1 1M21 11l1-1"/>', trephine: '<path d="M4 15a8 8 0 0 1 16 0c0 3-2 5-5 5H9c-3 0-5-2-5-5z"/><path d="M12 7v13M8 11c1 1 3 1 4 0M12 14c1 1 3 1 4 0"/><circle cx="15" cy="4" r="2" stroke-dasharray="1.5 1"/>', crookedtree: '<path d="M16 2v20M4 22h16"/><path d="M10 22c0-4-3-6-2-10s3-5 3-8"/><path d="M9 9l7 1M8 15l8 1"/><path d="M11 4c-2-1-4 0-5 2 2 1 4 0 5-2z"/>', skinflap: '<path d="M14 2c-4 0-7 3-7 7l-3 4h3v3c0 2 1 3 3 3h1v3"/><path d="M10 5c2-1 4 0 4 2s-2 3-4 4" stroke-dasharray="1.5 1.5"/><path d="M17 8l3-2M17 12h4"/>', cystoscope: '<path d="M6 8c0-4 12-4 12 0v4c0 4-3 6-6 6s-6-2-6-6z"/><path d="M12 22v-9"/><circle cx="12" cy="12" r="1"/><path d="M8 4l-2-2M16 4l2-2"/>', foxglove: '<path d="M8 22V4c0 0 2-1 2 2"/><path d="M8 7c2 0 3 1 3 3-1 0-3 0-3-1M8 11c2 0 3 1 3 3-1 0-3 0-3-1M8 15c-2 0-3 1-3 3 1 0 3 0 3-1"/><path d="M14 17l4-4a2 2 0 0 1 3 3l-4 4a2 2 0 0 1-3-3zM16 15l3 3"/>', archwire: '<path d="M4 6c0 9 4 14 8 14s8-5 8-14"/><rect x="3" y="7" width="2" height="2"/><rect x="19" y="7" width="2" height="2"/><rect x="4.5" y="12" width="2" height="2"/><rect x="17.5" y="12" width="2" height="2"/><rect x="8" y="16.5" width="2" height="2"/><rect x="14" y="16.5" width="2" height="2"/>', brushwash: '<path d="M21 3l-8 8M13 11c-2-1-4 0-4 2 0 1-1 2-2 2 2 2 6 1 7-1 .5-1.5 0-2.5-1-3z"/><path d="M3 19c2-2 5-1 7 0s5 2 8 0c1 2-2 4-6 3s-6-1-9 0z"/>', frescowall: '<rect x="2" y="3" width="20" height="18"/><path d="M2 9h4M2 15h3M22 9h-3M22 15h-4M7 3v2M15 3v2M10 21v-2"/><circle cx="16" cy="9" r="2"/><circle cx="9" cy="10" r="1.3"/><path d="M9 11.5v4M7 13h4M8 18l1-2.5 1 2.5"/>', birdlens: '<rect x="2" y="8" width="7" height="9" rx="1"/><path d="M9 9h8v7H9M17 7h4v11h-4z"/><path d="M18 12c.5-1 1.5-1.5 2.5-1l-.5 1 .5.5-1.5.5c-.5 0-1-.5-1-1z"/>', ridgeframe: '<path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5"/><path d="M5 17l4-6 3 3 3-5 4 8z"/><circle cx="16" cy="7" r="1.2"/>', clapmic: '<path d="M3 11h14v10H3zM3 11l1-4 13-2.5.7 3.5"/><path d="M7 6.5l1 4M11 5.7l1 4.5"/><path d="M14 2c3-1 6 1 7 4M21 6v4"/><rect x="19.5" y="10" width="3" height="4" rx="1.5"/>', atompress: '<path d="M4 4h14v16H6a2 2 0 0 1-2-2zM18 8h2v10a2 2 0 0 1-2 2"/><ellipse cx="11" cy="13" rx="5" ry="2"/><ellipse cx="11" cy="13" rx="5" ry="2" transform="rotate(60 11 13)"/><ellipse cx="11" cy="13" rx="5" ry="2" transform="rotate(-60 11 13)"/><path d="M7 7h8"/>', leafpen: '<path d="M12 2c5 4 6 10 2 15h-4C6 12 7 6 12 2z"/><path d="M12 5v11M12 9l-2-1.5M12 12l2-1.5"/><path d="M10 17l2 5 2-5"/>', megaphonearc: '<path d="M3 10v4h3l7 4V6L6 10zM6 14l1 5h2"/><path d="M16 9a4 4 0 0 1 0 6M18.5 7a7 7 0 0 1 0 10"/><circle cx="22" cy="6" r="0.8"/><circle cx="22.5" cy="12" r="0.8"/><circle cx="22" cy="18" r="0.8"/>', compasshelm: '<path d="M4 12a8 8 0 0 1 16 0H4zM2 12h20"/><path d="M8 22l8-6M8 16l8 6"/><circle cx="12" cy="19" r="1"/>', lilycandle: '<path d="M16 22V12h4v10M18 12V10M18 10c-1-1.5 0-3 0-3s1 1.5 0 3z"/><path d="M8 22V12M8 12c-3 0-5-3-5-6 2 0 3 1 4 3 0-3 1-5 1-6 0 1 1 3 1 6 1-2 2-3 4-3 0 3-2 6-5 6z"/><path d="M8 17c-2 0-3-1-3-2.5"/>', variogram: '<path d="M3 3v18h18"/><path d="M4 19c3-8 6-11 10-12h7"/><circle cx="6" cy="15" r="0.8"/><circle cx="9" cy="10" r="0.8"/><circle cx="13" cy="9" r="0.8"/><circle cx="17" cy="6" r="0.8"/><circle cx="20" cy="8" r="0.8"/>', feasible: '<path d="M4 20V6l6-3 9 5 2 12z"/><path d="M4 20l8-8 7-4" stroke-dasharray="2 1.5"/><circle cx="19" cy="8" r="1.8"/>', queueline: '<circle cx="3.5" cy="12" r="1.8"/><circle cx="8" cy="12" r="1.8"/><circle cx="12.5" cy="12" r="1.8"/><path d="M15 7h5v10h-5"/><path d="M20 12h3M21.5 10.5L23 12l-1.5 1.5"/>', bintree: '<circle cx="4" cy="12" r="1.3"/><circle cx="11" cy="7" r="1.3"/><circle cx="11" cy="17" r="1.3"/><circle cx="19" cy="3" r="1.3"/><circle cx="19" cy="12" r="1.3"/><circle cx="19" cy="21" r="1.3"/><path d="M5 11.3l5-3.6M5 12.7l5 3.6M12 6.3l6-2.6M12 7.7l6 3.6M12 16.3l6-3.6M12 17.7l6 2.6"/>', fuzzysets: '<path d="M2 20h20"/><path d="M2 20l5-14 5 14M7 20l5-14 5 14M12 20l5-14 5 14"/>', governor: '<circle cx="12" cy="12" r="4"/><path d="M12 6v12M6 12h12M8 8l8 8M16 8l-8 8"/><path d="M20 8a9 9 0 0 1-12 12M4 16A9 9 0 0 1 16 4"/><path d="M8 20h-2.5M8 20v-2.5M16 4h2.5M16 4v2.5"/>', tensor: '<rect x="8" y="8" width="8" height="8"/><path d="M12 2v5M10.5 5.5L12 7l1.5-1.5M12 22v-5M10.5 18.5L12 17l1.5 1.5M2 12h5M5.5 10.5L7 12l-1.5 1.5M22 12h-5M18.5 10.5L17 12l1.5 1.5"/>', thinsection: '<circle cx="12" cy="12" r="9"/><path d="M3.5 10l5 1 3-7M8.5 11l2 5-4 3.5M10.5 16l6 1 2.5 1.5M11.5 4l3.5 6-4.5 6M15 10l6 1M16.5 17l-1.5-7"/>', ripples: '<path d="M2 13c2-2 4-2 5 0s3 2 5 0 3-2 5 0 3 2 5 0M2 17h20M2 21h20"/><circle cx="6" cy="5" r="0.8"/><circle cx="12" cy="3" r="0.8"/><circle cx="18" cy="6" r="0.8"/><circle cx="9" cy="8" r="0.8"/><circle cx="15" cy="9" r="0.8"/>', stratcol: '<path d="M3 4h18v17H3zM3 8h18M3 13h18M3 15h18"/><path d="M16 2l2 2-2 2M18 4v12"/>', spillover: '<path d="M3 21V9h3V5h3v16M3 21h18M14 21v-6l3.5-3 3.5 3v6"/><path d="M8 3c2-2 5 0 6-1 1 2 4 1 5 3"/>', lemoncar: '<path d="M2 16v-3l2-5h11l4 5h3v3z"/><circle cx="6.5" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M8 11a1.5 1.5 0 1 1 2 1.4V13M10 14.5v.1"/>', boombust: '<path d="M2 18L22 6M20 6h2v2"/><path d="M2 14c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/><circle cx="5" cy="9.5" r="1"/><circle cx="11" cy="18.5" r="1"/>', forex: '<circle cx="7" cy="12" r="5"/><circle cx="17" cy="12" r="5"/><path d="M7 2a8 8 0 0 1 10 0M15 1l2 1-1 2M17 22a8 8 0 0 1-10 0M9 23l-2-1 1-2"/>', rulebook: '<path d="M2 8c3-1 7-1 10 1 3-2 7-2 10-1v12c-3-1-7-1-10 1-3-2-7-2-10-1zM12 9v12"/><path d="M6 6l10-4M14 1l3 3M4 7l2-3"/>', revenueshare: '<circle cx="12" cy="5" r="3"/><circle cx="4" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="20" cy="19" r="2"/><path d="M10 8l-5 9M12 8v9M14 8l5 9"/>', rubberstamp: '<path d="M10 3h4v5h-4zM6 8h12v3H6z"/><path d="M4 14h16v3H4zM4 17l1 4h14l1-4"/><path d="M9.5 19l1.5 1 3-2"/>', hurdlerate: '<path d="M3 21h18M5 21v-4M9 21v-7M13 21v-10M17 21v-13"/><path d="M2 12h20" stroke-dasharray="2.5 1.5"/>', twotowers: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/><path d="M12 7v10"/>', ricefutures: '<path d="M5 22V10M5 10c-1.5 0-2-2-2-3.5S4 4 5 4s2 1 2 2.5S6.5 10 5 10zM5 15c-2 0-3-1-3-2.5M5 15c2 0 3-1 3-2.5"/><rect x="11" y="4" width="11" height="10" rx="1"/><path d="M11 7h11M14 2v3M19 2v3M11 19h10M19 17l2 2-2 2"/>', frontier: '<path d="M3 3v18h18"/><path d="M7 19c0-6 3-11 13-13"/><circle cx="10" cy="16" r="0.8"/><circle cx="13" cy="14" r="0.8"/><circle cx="15" cy="17" r="0.8"/><circle cx="18" cy="12" r="0.8"/>', coupon: '<rect x="3" y="3" width="18" height="12" rx="1"/><path d="M6 7h8M6 10h5"/><circle cx="17" cy="9" r="2"/><path d="M3 15v6h18v-6M9 15v6M15 15v6" stroke-dasharray="1.5 1.5"/>', ingotart: '<rect x="3" y="3" width="11" height="13"/><rect x="5" y="5" width="7" height="9"/><path d="M6 13l2-3 2 2 1-1"/><path d="M12 21l2-4h7l2 4z"/>', heirloom: '<path d="M10 14l11-11M17 7l2 2M19 5l2 2"/><circle cx="7" cy="17" r="4"/><path d="M7 19v-3M7 16l-1.5-1M7 16l1.5-1"/>', checklens: '<rect x="3" y="3" width="12" height="17" rx="1"/><path d="M6 7l1 1 2-2M6 12l1 1 2-2M11 7h2"/><circle cx="16" cy="15" r="4"/><path d="M19 18l3 3"/>', talentsprout: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3"/><path d="M9 5c0-2 1-3 3-3 0 2-1 3-3 3z"/><path d="M17 21h5v-4h-3v-4h-2z"/>', pallet: '<rect x="4" y="9" width="7" height="7"/><rect x="13" y="9" width="7" height="7"/><rect x="8.5" y="2" width="7" height="7"/><path d="M2 16h20v2H2zM4 18v3M12 18v3M20 18v3M6 12v2M7 12v2M8.5 12v2"/>', storycast: '<path d="M4 3h9l4 4v14H4z"/><path d="M8 10v6l5-3z"/><path d="M19 9a4 4 0 0 1 0 6M21 7a7 7 0 0 1 0 10"/>', oughtis: '<path d="M12 7v14M7 21h10M4 9h16"/><path d="M2 15l2-6 2 6zM18 15l2-6 2 6zM1.5 15h5M17.5 15h5"/><path d="M10.5 3.5a1.5 1.5 0 1 1 2 1.4V6"/>', mushaf: '<path d="M2 6c3-1 7-1 10 1 3-2 7-2 10-1v9c-3-1-7-1-10 1-3-2-7-2-10-1zM12 7v9"/><path d="M5 9h4M5 11.5h4M15 9h4M15 11.5h4"/><path d="M5 22l14-6M19 22L5 16"/>', star8: '<path d="M12 2l2.9 4.1L20 5l-1.1 5.1L22 12l-3.1 1.9L20 19l-5.1-1.1L12 22l-2.9-4.1L4 19l1.1-5.1L2 12l3.1-1.9L4 5l5.1 1.1z"/>', lantern: '<path d="M12 2v3M9 5h6M8 8c-3 2-3 8 0 10h8c3-2 3-8 0-10zM9 21h6M12 18v3"/>', pyramid: '<path d="M3 20h18M5 20l2-4h10l2 4M7 16l2-4h6l2 4M9 12l2-4h2l2 4"/>', pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>', city: '<path d="M3 21h18M5 21V9l5-3v15M10 21V4l6 3v14M16 21v-9h3v9"/>', dove: '<path d="M3 13c4 0 7-2 9-6 1 3 3 5 6 5l3-2-1 4c-1 4-5 6-9 6H5l2-3c-2 0-4-2-4-4z"/>', equal: '<path d="M5 9h14M5 15h14"/>', plus: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>', gamepad: '<path d="M7 8h10a4 4 0 0 1 4 4l-1 4a2.5 2.5 0 0 1-4.3 1L14 15h-4l-1.7 2A2.5 2.5 0 0 1 4 16l-1-4a4 4 0 0 1 4-4z"/><path d="M8 11v3M6.5 12.5h3M15 12h.01M17 13h.01"/>', drum: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6l2 13h10l2-13M8 9l8 8M16 9l-8 8"/>', column: '<path d="M4 21h16M5 18h14M7 18V8M12 18V8M17 18V8M4 8h16L12 3z"/>', feather: '<path d="M20 4c-8 0-14 6-14 14v2h2c8 0 14-6 14-14V4zM4 20L14 10"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>', coins: '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7M3 12v5c0 1.7 2.7 3 6 3 1.2 0 2.3-.2 3.2-.5M15 13.5c3.4 0 6 1.3 6 3s-2.6 3-6 3-6-1.3-6-3"/>', camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h1V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h-1V4z"/>', pen: '<path d="M4 20l4-1 11-11-3-3L5 16zM14 7l3 3"/>', apple: '<path d="M12 7c-2-1.5-7-1-7 5 0 4 3 8 5 8 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8 0-6-5-6.5-7-5z"/><path d="M12 7c0-2 1-3.5 3-4"/>', compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>', mountain: '<path d="M2 20l7-12 4 6 3-4 6 10z"/><path d="M7.5 10.5l1.5 1.5 1.5-1.5"/>', chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>', mask: '<path d="M4 5c5 2 11 2 16 0v6a8 8 0 0 1-16 0z"/><path d="M8.5 10h2M13.5 10h2M9 15c2 1.5 4 1.5 6 0"/>', star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>', arch: '<path d="M3 21h18M5 21V10a7 7 0 0 1 14 0v11M9 21v-8a3 3 0 0 1 6 0v8M3 6l9-3 9 3"/>', flame: '<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.7 1.3 2.5 2 2.5 0-3-1-5 1-8z"/>', trowel: '<path d="M14 3l7 7-6 6-7-7zM8 9l-5 9 3 3 9-5M10 14l-3 3"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', people: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 5"/>', palette: '<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>', building: '<path d="M4 21V5l8-3v19M12 9h8v12M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2M2 21h20"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
  sigma: '<path d="M18 5H6l6 7-6 7h12"/>', leaf: '<path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14zM5 19l8-8"/>', atom: '<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>', quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
};
const ico = (k, cls = "i") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[k] || IC.read}</svg>`;

function toast(m) { const t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => (t.hidden = true), 2600); }

// --- content -----------------------------------------------------------------
const cache = new Map();
async function getPath(slug) {
  if (!cache.has(slug)) {
    cache.set(slug, fetch(`paths/${slug}.md?v=37`).then(r => { if (!r.ok) throw new Error("This path could not be loaded."); return r.text(); }).then(parsePath)
      .then(async p => { const ok = (await approvedSoon())[slug]?.book || {}; for (const w of p.works) if (!w.link && ok[w.id]) w.link = ok[w.id].url; return p; }));
  }
  return cache.get(slug);
}
// Free links an expert approved on the Review screen (week10.sql), live before the next release folds
// them into the path files. One read per visit: {slug: {book: {workId: row}, alt: {stage: row}}}.
let approvedP;
const loadApproved = () => approvedP ||= (async () => {
  const out = {}; if (!sb) return out;
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.from("link_reviews").select("kind,path,ref,url,item").eq("decision", "approve").range(from, from + 999);
    if (error || !data) break;
    for (const r of data) if (/^https:\/\/\S+$/.test(r.url)) ((out[r.path] ||= {})[r.kind] ||= {})[r.ref] = r;
    if (data.length < 1000) break;
  }
  return out;
})().catch(() => ({}));
// never hold a path page for long if the database is slow: show it without the expert-approved links
const approvedSoon = () => Promise.race([loadApproved(), new Promise(r => setTimeout(() => r({}), 3000))]);

// Facts marked [verify] never reach learners: a list item carrying one is left out, other markers are removed.
const scrub = s => s.split("\n").filter(l => !(/^\s*-\s/.test(l) && /\[verify/.test(l))).join("\n").replace(/\s*\[verify(?::[^\]]*)?\]/g, "");
function md(s, { linkPaths = false, here = "" } = {}) {
  const box = document.createElement("div"); box.innerHTML = marked.parse(scrub(s || ""));
  box.querySelectorAll("p").forEach(p => { const n = p.nextElementSibling; if (p.textContent.trim() === "Trivia" && n?.tagName === "UL") { p.textContent = "Did you know?"; p.className = "trivia-h"; n.className = "trivia"; } });
  box.querySelectorAll("h3").forEach(h => { const n = h.nextElementSibling; if (/life in dates|timeline/i.test(h.textContent) && n?.tagName === "UL") n.className = "timeline"; });
  box.querySelectorAll("img").forEach(im => { im.loading = "lazy"; im.decoding = "async"; });
  box.querySelectorAll("table").forEach(t => { const w = document.createElement("div"); w.className = "tablewrap"; t.replaceWith(w); w.append(t); });
  if (linkPaths) box.querySelectorAll("li, td").forEach(el => el.innerHTML = linkPathNames(el.innerHTML, here));
  return box.innerHTML;
}
const inline = s => marked.parseInline(scrub(s || ""));
// Any subject that has its own path becomes a link to it.
function linkPathNames(html, here) {
  for (const p of PATHS) {
    if (p.slug === here) continue;
    const re = new RegExp(`\\b${p.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    if (re.test(html.replace(/<[^>]*>/g, "")) && !html.includes(`#/path/${p.slug}"`)) html = html.replace(re, m => `<a class="pathlink" href="#/path/${p.slug}">${m}</a>`);
  }
  return html;
}
// the work's direct link (free copy, video, course page…), opening in a new tab
const OPEN = { watch: "Watch it now", listen: "Listen now", course: "Open the course", read: "Read it now" };
const openBtn = (w, cls = "btn") => w.link ? `<a class="${cls} openlink" href="${esc(w.link)}" target="_blank" rel="noopener noreferrer">${ico(w.type)}${w.type === "read" && /hour/.test(w.length) ? "Read the free copy" : OPEN[w.type] || "Open it"}<span aria-hidden="true"> ↗</span><span class="sr-only"> (opens in a new tab)</span></a>` : "";
// YouTube videos and playlists play inside Ascent: the privacy-enhanced player, loaded only on a tap
const ytEmbed = url => {
  try {
    const u = new URL(url), h = u.hostname.replace(/^(www|m)\./, ""), list = u.searchParams.get("list");
    if (h !== "youtube.com" && h !== "youtu.be") return "";
    const id = h === "youtu.be" ? u.pathname.slice(1) : u.pathname === "/watch" ? u.searchParams.get("v") : u.pathname.startsWith("/embed/") ? u.pathname.split("/")[2] : "";
    if (/^[\w-]{11}$/.test(id || "")) return `https://www.youtube-nocookie.com/embed/${id}${list && /^[\w-]+$/.test(list) ? `?list=${list}` : ""}`;
    if (list && /^[\w-]+$/.test(list)) return `https://www.youtube-nocookie.com/embed/videoseries?list=${list}`;
  } catch { /* not a URL */ }
  return "";
};
const ytPlayer = w => { const src = ytEmbed(w.link); return src ? `<div class="ytbox"><button type="button" class="ytplay" data-yt="${esc(src)}" aria-label="Play ${esc(w.title)} here"><span class="ytbtn" aria-hidden="true"></span><small>Plays here · nothing loads from YouTube until you press play</small></button></div>` : ""; };
const ytOpen = w => `<a class="btn ghost small openlink" href="${esc(w.link)}" target="_blank" rel="noopener noreferrer">Open on YouTube<span aria-hidden="true"> ↗</span><span class="sr-only"> (opens in a new tab)</span></a>`;
// on the work page: the player with its tick, or the usual open button
const mediaHero = (slug, w) => {
  if (!ytEmbed(w.link)) return openBtn(w, "btn ghost"); // the lesson steps below hold the main action
  const done = isDone(slug, w.id);
  return `${ytPlayer(w)}<div class="row"><button class="btn ghost small donebtn" type="button" data-done="${w.id}" aria-pressed="${done}">${ico("check")}${done ? DONE_VERB[w.type] : "I've watched it"}</button>${ytOpen(w)}</div>`;
};

// reading plans: a long reading (6 hours or more) split into sittings, kept in this browser
const PLANS = "ascent-plans";
const plans = () => { try { return JSON.parse(localStorage.getItem(PLANS) || "{}"); } catch { return {}; } };
const hoursOf = len => { const m = String(len || "").match(/(\d+(?:\.\d+)?)(?:\s*(?:to|–|-)\s*(\d+(?:\.\d+)?))?\s*hours?/i); return m ? +(m[2] || m[1]) : 0; };
let lastSit = ""; // the sitting just ticked: its two questions show once
function planCard(slug, w) {
  const h = hoursOf(w.length); if (w.type !== "read" || h < 6) return "";
  const n = Math.min(12, Math.max(2, Math.round(h / 5))), key = `${slug}:${w.id}`, got = new Set(plans()[key] || []);
  const cur = [...Array(n).keys()].find(i => !got.has(i)), each = Math.max(1, Math.round(h / n));
  const at = i => Math.round((i / n) * 100);
  return `<section class="plan"><p class="label">Your reading plan</p>${bar(got.size, n)}<small class="muted">${got.size} of ${n} sittings done · about ${each} hour${each > 1 ? "s" : ""} each</small>
    <div class="planlist">${[...Array(n).keys()].map(i => `<button type="button" class="sit${got.has(i) ? " done" : ""}${i === cur ? " now" : ""}" data-sit="${i}" data-sitwork="${w.id}" aria-pressed="${got.has(i)}">
      <span class="tk">${got.has(i) ? ico("check") : ""}</span><span><b>Sitting ${i + 1}</b><small>${i === 0 ? "From the start" : `From about ${at(i)}% of the way in`} to ${i === n - 1 ? "the end" : `about ${at(i + 1)}%`}${i === cur ? " · then 2 quick questions" : ""}</small></span></button>
      ${lastSit === `${key}:${i}` && got.has(i) ? `<div class="sitq"><b>Two quick questions, just for you</b><ol><li>In a sentence or two, what happened or was argued in this part?</li><li>What do you expect, or want answered, next?</li></ol></div>` : ""}`).join("")}</div>
    ${cur === undefined ? `<p class="muted">Every sitting done. Mark it as read below.</p>` : ""}</section>`;
}

// a free option for each stage that has paid works (data/alts.json, from tools/build_alts.mjs)
let altsP;
const loadAlts = () => altsP ||= Promise.all([fetch("data/alts.json").then(r => r.ok ? r.json() : {}).catch(() => ({})), approvedSoon()]).then(([alts, ok]) => {
  for (const [slug, v] of Object.entries(ok)) for (const [stage, r] of Object.entries(v.alt || {}))
    if (!alts[slug]?.[stage] && r.item?.title) (alts[slug] ||= {})[stage] = { ...r.item, url: r.url };
  return alts;
});
const FREE_OPEN = { watch: "Watch it free", listen: "Listen free", course: "Open the free course", read: "Read it free" };
async function freeBox(slug, w) {
  if (w.access.key !== "paid") return "";
  const a = (await loadAlts())[slug]?.[w.stage.num]; if (!a) return "";
  const v = { link: a.url, title: a.title };
  return `<div class="freebox"><b>Can't get this one? Free option for this stage</b><span class="ft">${esc(a.title)}</span><small>${esc([VERB[a.type], a.creator, a.length].filter(Boolean).join(" · "))}</small>
    ${ytEmbed(a.url) ? ytPlayer(v) : ""}<a class="btn soft small openlink" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${ico(a.type)}${FREE_OPEN[a.type] || "Open it free"}<span aria-hidden="true"> ↗</span><span class="sr-only"> (opens in a new tab)</span></a></div>`;
}
async function stageFree(slug, s) {
  const a = (await loadAlts())[slug]?.[s.num];
  return a && s.works.some(w => w.access.key === "paid") ? `<div class="status free"><b>This stage can be done free.</b> Its paid works have a free option: <a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.title)}<span aria-hidden="true"> ↗</span></a></div>` : "";
}

// latest research: recent free-to-read articles from OpenAlex in the path's research field
// (data/research.json: slug -> OpenAlex subfield id, chosen offline), kept for a month in this browser
const RS = "ascent-research2:";
let researchMap;
const loadResearch = () => researchMap ||= fetch("data/research.json").then(r => r.ok ? r.json() : {}).catch(() => ({}));
async function mountResearch(el) {
  const slug = el.dataset.research, q = el.dataset.q; let items = null;
  const sf = (await loadResearch())[slug]; if (!sf) return;
  try { const c = JSON.parse(localStorage.getItem(RS + slug) || "null"); if (c && Date.now() - c.t < 30 * 864e5) items = c.items; } catch { /* storage blocked */ }
  if (!items) {
    const from = new Date(Date.now() - 730 * 864e5).toISOString().slice(0, 10);
    const get = async search => {
      const r = await fetch(`https://api.openalex.org/works?${search ? `search=${encodeURIComponent(q)}&` : "sort=cited_by_count:desc&"}filter=primary_topic.subfield.id:${sf},is_oa:true,type:article|review,from_publication_date:${from},primary_location.source.is_core:true,cited_by_count:>2&per_page=6&select=title,publication_date,primary_location,open_access`);
      if (!r.ok) throw new Error(r.status);
      return (await r.json()).results.map(x => ({ t: String(x.title || "").replace(/<[^>]+>/g, ""), d: x.publication_date, s: x.primary_location?.source?.display_name || "", u: x.open_access?.oa_url || "" }))
        .filter(x => x.t && /^https:\/\/\S+$/.test(x.u)).slice(0, 3);
    };
    try {
      items = await get(true); if (items.length < 3) items = await get(false);
      try { localStorage.setItem(RS + slug, JSON.stringify({ t: Date.now(), items })); } catch { /* storage blocked */ }
    } catch { items = []; }
  }
  if (!el.isConnected || !items.length) return;
  const month = d => { const t = new Date(d); return isNaN(t) ? "" : t.toLocaleDateString("en", { month: "short", year: "numeric" }); };
  el.innerHTML = `<p class="label">Latest research</p><p class="muted">Recent, free-to-read articles in this field, picked automatically from OpenAlex. An extra for the curious: research papers can be hard going.</p>
    <div class="rlist">${items.map(x => `<a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer"><b>${esc(x.t)}</b><small><span class="ftag">Free</span>${esc([x.s, month(x.d)].filter(Boolean).join(" · "))}<span aria-hidden="true"> ↗</span><span class="sr-only"> (opens in a new tab)</span></small></a>`).join("")}</div>`;
}
const accessBadge = a => ACCESS[a.key] ? `<span class="acc ${ACCESS[a.key][0]}">${ACCESS[a.key][1]}</span>` : "";
const stageColor = s => STAGE_COLORS[s.index % STAGE_COLORS.length];
const doneCount = (slug, works) => works.filter(w => isDone(slug, w.id)).length;
const nextWork = (slug, p) => p.works.find(w => !isDone(slug, w.id));
const bar = (n, total) => `<div class="bar"><i style="width:${total ? (n / total) * 100 : 0}%"></i></div>`;
const accOf = slug => ({ isDone: id => isDone(slug, id), best: id => best(slug, id), isSkipped: n => isSkipped(slug, n) });
const statuses = (slug, p) => pathStatuses(p, accOf(slug));
const CHIP = { passed: ["ok", "Passed"], notfinished: ["warn", "Not finished"], failed: ["warn", "Not finished yet"], locked: ["lock", "Locked"], open: ["", ""] };
const chip = st => CHIP[st.state][1] ? `<span class="chip ${CHIP[st.state][0]}">${CHIP[st.state][1]}</span>` : "";
const pct = x => `${Math.round(x * 100)}%`;

// --- screens -----------------------------------------------------------------
const POPULAR = ["psychology", "programming", "history", "personal-finance", "astronomy", "philosophy"];
const FIRST = ["psychology", "astronomy", "philosophy"];
const pathCard = (m, sub) => `<a class="card" href="#/path/${m.slug}" style="${C(m.color)}">${ico(m.icon)}<div style="display:grid;gap:6px"><h2>${esc(m.title)}</h2>${stTag(m.slug)}<small>${sub}</small></div></a>`;
async function homeView() {
  const seen = visited(), begun = PATHS.filter(m => seen.has(m.slug + ":warmup") || [...progress.done].some(k => k.startsWith(m.slug + ":")));
  const [paths] = await Promise.all([Promise.all(begun.map(async m => ({ ...m, data: await getPath(m.slug).catch(() => null) }))), loadStatus()]);
  const started = paths.filter(p => p.data && nextWork(p.slug, p.data)).sort((a, b) => !!doneCount(b.slug, b.data.works) - !!doneCount(a.slug, a.data.works));
  const cont = started[0];
  const nx = cont && nextWork(cont.slug, cont.data);
  const picks = prefs() ? picksFor(prefs()) : FIRST.map(x => PATHS.find(p => p.slug === x)).filter(Boolean);
  const topic = a => { const k = PATHS.filter(p => p.doms.includes(a.slug)).length;
    return `<a class="topic" href="#/area/${a.slug}" style="${C(a.color)}">${ico(a.icon)}<span><b>${esc(a.short)}</b><small>${k ? `${k} path${k > 1 ? "s" : ""}` : "Coming soon"}</small></span></a>`; };
  return `<div class="stack">
    <div style="display:grid;gap:6px">${cont ? `<p class="muted" style="font-weight:700">Welcome back</p><h1>Ready for your next lesson?</h1>`
      : `<h1>What do you want to learn?</h1><p class="lede">Pick a subject. Your first step takes two minutes and costs nothing.</p>
         <button class="linkbtn" type="button" data-welcome>New here? How Ascent works in 30 seconds</button>`}</div>
    ${xpState().total ? todayCard() : ""}
    ${await (async () => { const n = await rvDueCount().catch(() => 0); return n ? `<a class="hero continue" href="#/practice" style="${C("mint")}"><small style="font-weight:700">Daily review</small><h2>${n} question${n > 1 ? "s" : ""} ready</h2><span>About ${Math.max(1, Math.round(n * 0.4))} minute${n > 2 ? "s" : ""}, from works you've finished</span></a>` : ""; })()}
    <form id="homesearch" role="search" class="row" style="flex-wrap:nowrap"><input type="search" id="homeq" class="bigsearch" placeholder="Try psychology, black holes, Darwin…" aria-label="Search everything" autocomplete="off"><button class="btn" type="submit">${ico("search")}<span class="sr-only">Search</span></button></form>
    ${cont ? "" : `<div class="picks popular" aria-label="Popular subjects">${POPULAR.map(x => PATHS.find(p => p.slug === x)).filter(Boolean).map(m => `<a class="pick" href="#/path/${m.slug}">${ico(m.icon)}${esc(m.title)}</a>`).join("")}</div>`}
    ${cont ? `<a class="hero continue" href="#/path/${cont.slug}/work/${nx.id}" style="${C(stageColor(nx.stage))}">
      <small style="font-weight:700">${esc(cont.title)} · Stage ${nx.stage.num}: ${esc(nx.stage.name)}</small><h2>${esc(nx.title)}</h2>
      <span>${esc([VERB[nx.type], nx.creator, nx.length].filter(Boolean).join(" · "))}</span><span class="btn" style="justify-self:start">${ico("play")}Continue</span></a>` : ""}
    <section><p class="label">${prefs() ? "Picked for you" : "Good first paths"}</p><div class="grid">${picks.map(m => pathCard(m, "First step: two minutes, free")).join("")}</div></section>
    <section><p class="label">Browse by topic</p>
      <div class="topics">${DOMAINS.slice(0, 6).map(topic).join("")}</div>
      <details class="more"><summary>Show all ${DOMAINS.length} topics</summary><div class="topics">${DOMAINS.slice(6).map(topic).join("")}</div></details>
    </section>
    <a class="hero maplink" href="#/atlas" style="${C("sky")}"><span class="row" style="align-items:center;gap:12px;flex-wrap:nowrap">${ico("tree")}<span><b>Explore all subjects</b><br><small>Every subject, grouped, and which paths are ready</small></span></span></a>
    ${!auth.user && sb ? `<p class="muted small"><a href="#/signin">Sign in</a> to save your progress on every device. No password needed.</p>` : ""}
    ${footer()}
  </div>`;
}
const footer = () => `<footer class="foot"><a href="#/privacy">Privacy</a><button class="linkbtn" type="button" data-feedback>Send feedback</button><button class="linkbtn" type="button" data-welcome>How Ascent works</button></footer>`;

// --- XP, daily goal and streak: small rewards that make a habit of it --------------------------
// ponytail: kept in this browser only; syncing to the account needs a table (add when it matters).
const XP_KEY = "ascent-xp", DAY_GOAL = 30;
const XP = { right: 10, pass: 20, done: 15, story: 5, stage: 50 };
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function xpState() { try { return JSON.parse(localStorage.getItem(XP_KEY)) || { total: 0, days: {} }; } catch { return { total: 0, days: {} }; } }
function streakOf(s = xpState()) {
  const d = new Date(); if (!s.days[dayKey(d)]) d.setDate(d.getDate() - 1); // today not started yet: the streak still stands
  let n = 0; while (s.days[dayKey(d)] > 0) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function addXp(n) {
  const s = xpState(), k = dayKey(), before = s.days[k] || 0;
  s.total += n; s.days[k] = before + n;
  try { localStorage.setItem(XP_KEY, JSON.stringify(s)); } catch { /* storage blocked */ }
  floatXp(n); renderStreak();
  if (before < DAY_GOAL && s.days[k] >= DAY_GOAL) setTimeout(() => toast(`Daily goal reached! Your streak: ${streakOf(s)} day${streakOf(s) > 1 ? "s" : ""}`), 700);
}
function floatXp(n) {
  const f = document.createElement("span"); f.className = "xpfloat"; f.textContent = `+${n} XP`; f.setAttribute("aria-hidden", "true");
  document.body.appendChild(f); setTimeout(() => f.remove(), 1300);
}
function renderStreak() {
  const el = $("#streak"); if (!el) return;
  const s = xpState(), n = streakOf(s), today = s.days[dayKey()] || 0;
  el.hidden = !s.total;
  el.innerHTML = `${ico("flame")}<b>${n}</b><span class="sr-only"> day streak,</span><i class="xpring" style="--p:${Math.min(1, today / DAY_GOAL)}" title="${today} of ${DAY_GOAL} XP today"></i>`;
  el.classList.toggle("lit", today >= DAY_GOAL);
}
function todayCard() {
  const s = xpState(), today = s.days[dayKey()] || 0, n = streakOf(s), p = Math.min(1, today / DAY_GOAL);
  const week = Array.from({ length: 7 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() - 6 + k); return { l: "SMTWTFS"[d.getDay()], on: (s.days[dayKey(d)] || 0) > 0, now: k === 6 }; });
  return `<a class="today" href="#/practice" style="${C(today >= DAY_GOAL ? "mint" : "peach")}">
    <span class="ring" style="--p:${p}"><b>${today}</b><small>/ ${DAY_GOAL} XP</small></span>
    <span style="display:grid;gap:6px"><b class="tday-h">${today >= DAY_GOAL ? "Daily goal done!" : today ? "Keep going today" : "Start today's goal"}</b>
      <span class="row" style="gap:6px;align-items:center">${ico("flame")}<b>${n}-day streak</b><span class="muted">· ${s.total.toLocaleString("en")} XP in all</span></span>
      <span class="week">${week.map(w => `<i class="${w.on ? "on" : ""}${w.now ? " now" : ""}" title="${w.on ? "Learned" : "No learning"}">${w.l}</i>`).join("")}</span></span></a>`;
}
const PRAISE = ["Right!", "Nice!", "Great!", "Spot on!", "Excellent!", "You got it!"];

// --- welcome page: what Ascent is and how to use it (first visit, and "How Ascent works") ---
function welcomeView() {
  const step = (n, icon, color, h, p) => `<li class="wl-step"><span class="wl-n">${n}</span><span class="ni" style="${C(color)}">${ico(icon)}</span><div><h3>${h}</h3><p>${p}</p></div></li>`;
  const tile = (icon, color, h, p, href, cta) => `<a class="card wl-tile" href="${href}" style="${C(color)}">${ico(icon)}<div style="display:grid;gap:6px"><h3>${h}</h3><small>${p}</small><span class="go-pill">${cta}</span></div></a>`;
  return `<div class="stack welcome">
    <section class="hero wl-hero" style="${C("lilac")}"><span class="medal small">${ico("logo")}</span>
      <h1>Learn any subject, one step at a time</h1>
      <p class="lede">Ascent gives you guided paths from curious beginner to real expertise. Each path picks the best books, films, podcasts and courses, in order, with short lessons and quizzes to make it stick.</p>
      <div class="row"><button class="btn" type="button" data-welcome="2">${ico("spark")}Pick what interests me</button><a class="btn ghost" href="#/" data-welcomedone>Browse all paths</a></div></section>

    <section><p class="label">How it works</p><ol class="wl-steps">
      ${step(1, "compass", "sky", "Choose a path", `There are ${PATHS.length} paths, from Physics to Poetry. Find one on the home page, by searching, or under Explore.`)}
      ${step(2, "trophy", "mint", "Climb six stages", "Every path rises from <b>First Encounters</b> to <b>Expert</b>. Each stage has four works: a book, film, podcast or course.")}
      ${step(3, "play", "peach", "Do one short lesson per work", "Each work is a lesson: a quick story card, where to find the work, a guide to help you understand it, and a short quiz.")}
      ${step(4, "quiz", "butter", "Pass the quizzes", "Score 70% across a stage's quizzes to pass it. Missed it? Try again, or continue anyway and come back later.")}
      ${step(5, "star", "rose", "Earn badges and mastery", "Pass all six stages, then the mastery check, to earn a certificate you can share and verify.")}
    </ol></section>

    <section class="section"><h2>Inside a lesson</h2><p class="muted">Tap a work and you'll see its steps as a path of circles. Do them in order; the next one is highlighted.</p>
      <ol class="steps wl-demo" aria-label="Example lesson steps">${[["play", "The story", "Who made it, and why it matters", true], ["read", "Read it", "Where to find it, free or paid", true], ["eye", "Understand", "Context and a guide", false], ["quiz", "Quiz", "A few quick questions", false]]
        .map(([i, t, s, d], k) => `<li class="step s${k % 2}"><span class="wl-fake"><span class="node-c${d ? " done" : ""}${k === 2 ? " cur" : ""}" style="${d || k === 2 ? C("mint") : ""}">${ico(d ? "check" : i)}</span><span class="st-t"><b>${t}</b><small>${s}</small>${k === 2 ? '<span class="go-pill">Next</span>' : ""}</span></span></li>`).join("")}</ol></section>

    <section><p class="label">Keep going every day</p><div class="grid">
      ${tile("flame", "peach", "Streaks and XP", "Earn XP for every right answer and finished work. Learn a little each day to grow your streak.", "#/", "See your stats")}
      ${tile("pulse", "mint", "Daily review", "A few questions from works you've finished, timed so you remember them for good.", "#/practice", "Open review")}
      ${tile("quiz", "butter", "Know some already?", "Take a path's placement test to skip the stages you already know.", "#/", "Find a path")}
    </div></section>

    <section><p class="label">Explore beyond the paths</p><div class="grid">
      ${tile("tree", "sky", "Explore all subjects", "Every subject, grouped by area, with which paths are ready. Open any subject to see what it covers and which paths teach it.", "#/atlas", "Explore")}
      ${tile("star8", "lilac", "Points of interest", "The people, places, events, works and ideas each field studies. Open one to see where it fits and which lessons include it.", "#/atlas", "Explore")}
      ${tile("compass", "rose", "Timeline and world map", "See points of interest across history and around the world, and filter them by field.", "#/explore?view=timeline", "Open the timeline")}
    </div><p class="muted">New to these? A short guided tour starts the first time you open them, and the <b>How this page works</b> button replays it.</p></section>

    <section class="section"><h2>Your progress</h2>
      <p>Your ticks, quiz scores, badges and XP are saved in this browser straight away. ${sb ? "Sign in with your email (no password) to keep them on every device." : ""} Everything you've earned is in <a href="#/collection">Collection</a>.</p>
      <p class="muted">Every path is a draft until subject experts review and endorse it. Spot a mistake? Each lesson has a <b>Report a problem</b> link.</p></section>

    <div class="row"><button class="btn" type="button" data-welcome="2">${ico("spark")}Pick what interests me</button><a class="btn ghost" href="#/" data-welcomedone>Go to the home page</a></div>
    ${footer()}
  </div>`;
}

function privacyView() {
  return `<div class="stack prose"><div class="crumbs"><a href="#/">Home</a>›<span>Privacy</span></div><h1>Your privacy</h1>
    <p>Ascent keeps only what it needs to remember your progress. It doesn't show adverts, and nothing about you is sold or shared with anyone.</p>
    <h2>What's stored</h2><ul>
      <li><b>Your email address</b>, so you can sign in with a link. There are no passwords.</li>
      <li><b>Your progress:</b> the works you tick off, your quiz scores, and stages you continue past.</li>
      <li><b>What you choose to send:</b> problem reports, feedback and, if you review paths, your name, affiliation and comments.</li></ul>
    <h2>Who can see it</h2><ul>
      <li>You can see everything about yourself.</li>
      <li>Ascent's editors can see progress and quiz results, to improve the paths (for example, where people get stuck).</li>
      <li>If you endorse a path as a reviewer, learners see your name and affiliation. They never see your email.</li></ul>
    <h2>Where it's kept</h2><p>Accounts and progress are stored with Supabase, a database service. Texts and images load from this site; fonts load from Google Fonts. If you're not signed in, your progress stays only in this browser.</p>
    <h2>Deleting your account</h2><p>You can delete your account at any time from your <a href="#/account">account page</a>. That permanently removes your email, progress, scores, reports and reviews. Editors' records of decisions stay, without your name attached.</p>
    <h2>Questions</h2><p>Use <button class="linkbtn" type="button" data-feedback>Send feedback</button> and we'll reply.</p>
  </div>`;
}

// --- welcome tour, shown once on a first visit (replay: footer or account page) ----------
// Five cards: how it works, the climb, interests, level, and picked paths. Choices are kept
// in this browser (ascent-prefs) to pick paths for the home page.
const LEVELS = ["New to all of this", "I know a little", "I've studied some of it"];
const tour = { n: 0, areas: new Set(), level: 0 };
const TOUR_N = 5;
function prefs() { try { return JSON.parse(localStorage.getItem("ascent-prefs") || "null"); } catch { return null; } }
function savePrefs() { try { localStorage.setItem("ascent-prefs", JSON.stringify({ areas: [...tour.areas], level: tour.level })); localStorage.setItem("ascent-welcomed", "1"); } catch { /* storage blocked */ } }
// up to n live paths in the chosen areas (all areas if none chosen, or if those have none yet)
function picksFor(pr, n = 3) {
  // take turns between the chosen areas, so every choice is represented
  const from = ds => { const ls = ds.map(d => PATHS.filter(p => p.doms.includes(d.slug)).map(p => p.slug)), out = [];
    for (let r = 0; ls.some(l => l[r]); r++) ls.forEach(l => l[r] && !out.includes(l[r]) && out.push(l[r])); return out; };
  let s = from(DOMAINS.filter(a => pr?.areas?.includes(a.slug)));
  if (!s.length) s = from(DOMAINS);
  return s.slice(0, n).map(x => PATHS.find(p => p.slug === x)).filter(Boolean);
}
function openWelcome(start = 0) {
  const pr = prefs();
  Object.assign(tour, { n: start, areas: new Set(pr?.areas || []), level: pr?.level || 0 });
  $("#layer").innerHTML = `<div class="scrim" data-close data-welcomedone></div><div class="full enter" style="${C("lilac")}" role="dialog" aria-modal="true" aria-label="Welcome to Ascent">
    <div class="segs">${Array.from({ length: TOUR_N }, (_, k) => `<i class="${k <= tour.n ? "on" : ""}"></i>`).join("")}</div>
    <div class="fullhead"><small style="font-weight:700">Ascent</small><button class="close" type="button" data-close data-welcomedone aria-label="Close">${ico("x")}</button></div>
    <div class="cardslot">${tourCard()}</div></div>`;
}
function drawTour(dir) {
  const f = $("#layer .full"); if (!f) return;
  f.querySelectorAll(".segs i").forEach((s, k) => s.classList.toggle("on", k <= tour.n));
  const slot = f.querySelector(".cardslot"); swapSlot(slot, tourCard(), dir);
  slot.querySelector("h2")?.focus({ preventScroll: true });
}
function tourCard() {
  const n = tour.n, back = n ? `<button class="btn ghost" type="button" data-tstep="-1">Back</button>` : `<button class="btn ghost" type="button" data-close data-welcomedone>Skip</button>`;
  const nav = label => `<div class="row tournav">${back}<button class="btn" type="button" data-tstep="1">${label}</button></div>`;
  const card = (icon, h, p, body) => `<div class="story"><span class="medal small">${ico(icon)}</span><h2 tabindex="-1">${h}</h2><p class="lede">${p}</p>${body}</div>`;
  if (n === 0) return card("logo", "Welcome to Ascent", "Guided paths that take you from curious beginner to someone who really knows a subject.",
    `<ol class="tsteps">${["Pick a path", "Read, watch or listen, one work at a time", "Pass a short quiz after each work", "Earn stage badges, all the way to mastery"].map(s => `<li>${s}</li>`).join("")}</ol>`) + nav("Show me how");
  if (n === 1) return card("trophy", "Every path is a climb", "Six stages, from First Encounters to Expert. Each work is a short lesson: a story, the work itself, a guide, and a quiz.",
    `<div class="climb" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map(k => `<i style="height:${12 + k * 13}%"${k < 3 ? ' class="on"' : ""}></i>`).join("")}</div>
     <p class="muted">Score 70% across a stage's quizzes to pass it. Fall short? Retry, or continue anyway. Already know some? A placement test lets you skip ahead.</p>`) + nav("Got it");
  if (n === 2) return card("globe", "What are you curious about?", "Pick as many as you like.",
    `<div class="picks">${DOMAINS.map(a => `<button type="button" class="pick${tour.areas.has(a.slug) ? " on" : ""}" aria-pressed="${tour.areas.has(a.slug)}" data-tarea="${a.slug}">${ico(a.icon)}${esc(a.short)}</button>`).join("")}</div>`)
    + nav(tour.areas.size ? "Next" : "Show me everything");
  if (n === 3) return card("spark", "Where are you starting from?", "There's no wrong answer, and you can change it later.",
    `<div class="levels" role="radiogroup" aria-label="Your level">${LEVELS.map((l, k) => `<button type="button" role="radio" class="level${tour.level === k ? " on" : ""}" aria-checked="${tour.level === k}" data-tlevel="${k}">${l}</button>`).join("")}</div>`) + nav("Show my paths");
  const picks = picksFor({ areas: [...tour.areas] });
  return card("check", "Your first climb", tour.level ? "Picked for you. Start a path, or take its placement test to skip what you know." : "Picked for you. Start with Stage 1: every path begins with works anyone can enjoy.",
    `<div class="tpicks">${picks.map(m => `<div class="tpick"><span class="ni" style="${C(m.color)}">${ico(m.icon)}</span><span><b>${esc(m.title)}</b>
      <span class="row"><a href="#/path/${m.slug}" data-close>Start</a>${tour.level ? `<a href="#/path/${m.slug}/placement" data-close>Placement test</a>` : ""}</span></span></div>`).join("")}</div>
     <p class="badgeline">${ico("trophy")}Badge earned: Explorer</p>`)
    + `<div class="row tournav" style="flex-direction:column"><a class="btn" href="#/atlas" data-close>${ico("tree")}Explore all subjects</a>${!auth.user && sb ? `<a class="btn ghost" href="#/signin" data-close>Sign in to save progress</a>` : `<button class="btn ghost" type="button" data-close>Close</button>`}</div>`;
}

// --- map of knowledge: 17 domains, their fields as a graph, and cross-cutting collections ---
// Data and rules: src/taxonomy.js. A field with several homes appears under each of them,
// but it is one entity with one page (#/field/<id>).
const atlas = { open: new Set(), q: "", view: "domains", live: {}, t: null, ready: false, soon: false, lit: new Map() };
const domSlug = id => id.replace(/^d:/, "");
// Paths with any progress. Only these are fetched for lists: fetching all ~800 path files was 24 MB.
// Review status of each path, from path_status (set in Admin › Paths): shown as a coloured dot.
let pathSt = null;
async function loadStatus() {
  if (pathSt) return pathSt;
  const r = sb ? await sb.from("path_status").select("path,status").then(x => x, () => ({})) : {};
  return pathSt = Object.fromEntries((r.data || []).map(x => [x.path, x.status]));
}
const STAT = { verified: "ready", "editor-reviewed": "checking", "in-review": "checking" };
const ST_LABEL = { ready: "Ready", checking: "Being checked", draft: "Draft", soon: "Coming soon" };
const ST_RANK = { ready: 0, checking: 1, draft: 2 };
const stOf = slug => STAT[pathSt?.[slug]] || "draft";
const sdot = k => `<span class="sdot s-${k}" aria-hidden="true"></span>`;
const stTag = slug => `<span class="stag">${sdot(stOf(slug))}${ST_LABEL[stOf(slug)]}</span>`;
const stCounts = ps => { const c = { ready: 0, checking: 0, draft: 0 }; ps.forEach(p => c[stOf(p.slug)]++);
  return `<span class="stcount">${["ready", "checking", "draft"].filter(k => c[k]).map(k => `<span title="${ST_LABEL[k]}">${sdot(k)}${c[k]} ${ST_LABEL[k].toLowerCase()}</span>`).join("")}</span>`; };
const legend = () => `<div class="legend" aria-label="What the dots mean">
  <span>${sdot("ready")}<b>Ready</b> · checked and endorsed by experts</span><span>${sdot("checking")}<b>Being checked</b> · usable, experts are reviewing it</span>
  <span>${sdot("draft")}<b>Draft</b> · usable, not yet checked</span><span>${sdot("soon")}<b>Coming soon</b> · no path yet</span></div>`;
// data/index.json (tools/build_index.mjs): every path's stages, works and free-work count
let ixP = null;
const loadIx = () => ixP ||= fetch("data/index.json?v=37").then(r => r.json()).catch(() => ({}));
const freeLine = (ix, slug) => ix[slug] ? `${ix[slug].s.length} stages · ${ix[slug].f} of ${ix[slug].w.length} works free` : "6 stages";
const touched = () => { const s = new Set(); for (const k of [...progress.done, ...progress.best.keys(), ...progress.skips]) s.add(k.split(":")[0]); return s; };
async function liveStats() {
  const T = touched();
  atlas.live = Object.fromEntries(await Promise.all(PATHS.map(async m => {
    const p = T.has(m.slug) ? await getPath(m.slug).catch(() => null) : null;
    return [m.slug, { m, stages: p?.stages.length || 0, passed: p ? statuses(m.slug, p).filter(s => s.state === "passed").length : 0, started: p ? doneCount(m.slug, p.works) > 0 : false, mastered: p ? mastery(m.slug, p).passed : false }];
  })));
}
const pathNode = s => { const L = atlas.live[s]; if (!L) return "";
  const prog = L.mastered ? "Mastery earned" : L.passed ? `${L.passed} of ${L.stages} stages passed` : L.started ? "Started" : "";
  return `<a class="node" href="#/path/${s}" style="${C(L.m.color)}"><span class="ni">${ico(L.m.icon)}</span><span><b>${esc(L.m.title)}</b><small>${stTag(s)}${prog ? ` · ${prog}` : ""}</small></span></a>`; };
// how many paths sit at or below each field (only "Ready" ones when that filter is on)
function litCounts(t) {
  const n = new Map();
  for (const p of PATHS) { if (atlas.ready && stOf(p.slug) !== "ready") continue;
    const seen = new Set(), up = id => { if (seen.has(id)) return; seen.add(id); n.set(id, (n.get(id) || 0) + 1); (t.ups[id] || []).forEach(u => up(u.p)); };
    p.fields.forEach(up); p.doms.forEach(d => seen.has("d:" + d) || (seen.add("d:" + d), n.set("d:" + d, (n.get("d:" + d) || 0) + 1))); }
  return n;
}
const showsField = id => atlas.soon || atlas.lit.get(id);
const treeFilters = () => `<div class="row seg" role="group" aria-label="Which subjects to show">
  ${[["all", "All paths", !atlas.ready], ["ready", "Ready only", atlas.ready]].map(([v, l, on]) => `<button type="button" class="btn small ${on ? "" : "ghost"}" data-tfilt="${v}" aria-pressed="${on}">${l}</button>`).join("")}
  <button type="button" class="btn small ${atlas.soon ? "" : "ghost"}" data-tfilt="soon" aria-pressed="${atlas.soon}">Show coming soon</button></div>`;
async function atlasView() {
  const [t, p] = await Promise.all([loadTax(), loadPoi().catch(() => null), liveStats(), loadStatus()]); atlas.t = t; atlas.p = p; atlas.lit = litCounts(t);
  const E = Object.values(t.entities), fields = E.filter(e => ["discipline", "subdiscipline", "specialisation"].includes(e.t)).length;
  const L = Object.values(atlas.live), passed = L.reduce((n, x) => n + x.passed, 0);
  return `<div class="stack">
    <div style="display:grid;gap:8px"><h1>Explore all subjects</h1><p class="lede">Subjects are grouped in three levels: <b>Area › Subject › Topic</b>. Open an area to see what's inside it, and which paths are ready.</p></div>
    ${touched().size ? "" : `<a class="hero" href="#/" style="${C("lilac")}"><span><b>New here?</b> You don't need to explore everything to start. <u>Pick a first path</u></span></a>`}
    ${legend()}
    <div class="row atlasbar"><input type="search" id="atlasq" placeholder="Find a subject, such as genetics" aria-label="Find a subject" value="${esc(atlas.q)}" autocomplete="off"></div>
    ${treeFilters()}
    <div class="row seg" role="group" aria-label="Group by">${[["domains", "By area"], ["collections", "Themes across areas"]].map(([v, l]) => `<button type="button" class="linkbtn${atlas.view === v ? " on" : ""}" data-atlasview="${v}" aria-pressed="${atlas.view === v}">${l}</button>`).join("")}</div>
    <div id="atlasbody">${atlasBody()}</div>
    <section><p class="label">More ways to explore</p><div class="row"><a class="btn ghost" href="#/explore?view=timeline">${ico("chart")}Timeline</a><a class="btn ghost" href="#/explore?view=map">${ico("globe")}World map</a></div></section>
    <details class="more"><summary>Numbers</summary>
      <div class="stats">${[["Areas", t.domains.length], ["Subjects and topics", fields], ["Methods and themes", E.length - fields], ["Points of interest", p ? p.items.length.toLocaleString("en") : "–"], ["Paths", PATHS.length], ["Paths you've started", L.filter(x => x.started).length], ["Stages you've passed", passed]]
        .map(([k, v]) => `<div class="stat"><small>${k}</small><b>${v}</b></div>`).join("")}</div>
      <p class="muted small">Subject list: the Universal Academic Knowledge Base, version 1.1 (draft, 21 November 2026).</p></details>
  </div>`;
}
function atlasBody() {
  const t = atlas.t, q = atlas.q.trim();
  if (q) {
    const ids = search(t, q);
    return ids.length ? `<p class="label">${ids.length === 40 ? "First 40 matches" : `${ids.length} match${ids.length > 1 ? "es" : ""}`}</p><ul class="results">${ids.map(id => { const e = t.entities[id], r = routes(t, id)[0], k = atlas.lit.get(id) || 0;
      return `<li><a href="#/field/${id}"><b>${markQ(e.n, q)}</b><small>${r.length > 1 ? r.slice(0, -1).map(x => esc(nameOf(t, x))).join(" › ") + " › " : ""}${esc(nameOf(t, id))} · ${k ? `${k} path${k > 1 ? "s" : ""}` : "coming soon"}</small></a></li>`; }).join("")}</ul>`
      + poiResults(q) : poiResults(q) || `<p class="muted">Nothing matches “${esc(q)}” yet. Try a broader word.</p>`;
  }
  if (atlas.view === "collections") return `<ul class="tree atlas">${t.collections.map(c => { const ex = atlas.open.has(c.id);
    return `<li><button class="node" type="button" style="${C("lilac")}" data-atlas="${c.id}" aria-expanded="${ex}"><span class="ni">${ico("layers")}</span><span><b>${esc(c.n)}</b><small>${c.members.length} items</small></span>${ico("chev", "i chev")}</button>
      ${ex ? `<div class="subs">${c.members.map(m => `<a href="#/field/${m}">${esc(nameOf(t, m))}</a>`).join("")}</div>` : ""}</li>`; }).join("")}</ul>`;
  return `<ul class="tree atlas">${DOMAINS.map(D => { const id = "d:" + D.slug, ex = atlas.open.has(id), ds = children(atlas.t, id).filter(showsField), ps = PATHS.filter(p => p.doms.includes(D.slug));
    if (!atlas.soon && !atlas.lit.get(id)) return "";
    return `<li><button class="node" type="button" style="${C(D.color)}" data-atlas="${id}" aria-expanded="${ex}"><span class="ni">${ico(D.icon)}</span>
      <span><small class="lvl">Area</small><b>${esc(D.title)}</b><small>${ps.length ? `${stCounts(ps)} · ${ps.length} path${ps.length > 1 ? "s" : ""}` : "Paths coming soon"}</small></span>${ico("chev", "i chev")}</button>
      ${ex ? `<ul>${ds.map(f => fieldRow(f)).join("") || `<li class="muted">No ready paths here yet.</li>`}<li><a class="linkbtn" href="#/area/${D.slug}">Open ${esc(D.short)}: start-here picks and filters ›</a></li></ul>` : ""}</li>`; }).join("")}</ul>`;
}
// a subject row: first the paths you can start (cards with a Start button), then its topics as a plain list
const pathRow = slug => { const L = atlas.live[slug]; if (!L) return "";
  const prog = L.mastered ? "Mastery earned" : L.passed ? `${L.passed} of ${L.stages} stages passed` : L.started ? "Started" : "6 stages";
  return `<a class="prow" href="#/path/${slug}" style="${C(L.m.color)}"><span class="ni">${ico(L.m.icon)}</span><span class="pt"><b>${esc(L.m.title)}</b><small>${stTag(slug)} · ${prog}</small></span><span class="go">${L.started ? "Continue" : "Start"} ›</span></a>`; };
function fieldRow(id) {
  const t = atlas.t, kids = children(t, id).filter(showsField), ex = atlas.open.has(id), homes = (t.ups[id] || []).length, k = atlas.lit.get(id) || 0;
  const ps = pathsFor(id).filter(p => !atlas.ready || stOf(p.slug) === "ready"), N = 8;
  return `<li><div class="disc${k ? "" : " soon"}">
    <small class="lvl">Subject</small>
    <span class="row" style="align-items:baseline;gap:8px"><a href="#/field/${id}"><b>${esc(nameOf(t, id))}</b></a><small>${k ? `${k} path${k > 1 ? "s" : ""} in all` : `${sdot("soon")}Coming soon`}</small>${homes > 1 ? `<small class="also">also in ${homes - 1} other area${homes > 2 ? "s" : ""}</small>` : ""}</span>
    ${ps.length ? `<p class="sec">${ps.length > 1 ? "Paths you can start" : "Path you can start"}</p><div class="prows">${ps.map(p => pathRow(p.slug)).join("")}</div>` : ""}
    ${kids.length ? `<p class="sec">Topics in this subject (${kids.length})</p><ul class="tlist">${kids.slice(0, ex ? kids.length : N).map(c => { const n = atlas.lit.get(c) || 0;
      return `<li><a href="#/field/${c}"${n ? "" : ' class="soonl"'}><b>${esc(nameOf(t, c))}</b><span>${n ? `${n} path${n > 1 ? "s" : ""}` : "coming soon"} ›</span></a></li>`; }).join("")}</ul>
      ${kids.length > N ? `<button class="linkbtn" type="button" data-atlas="${id}" aria-expanded="${ex}">${ex ? "Show fewer topics" : `Show all ${kids.length} topics`}</button>` : ""}` : ""}
  </div></li>`;
}
const poiResults = q => { const r = atlas.p ? searchPoi(atlas.p, q) : []; return r.length ? `<p class="label" style="margin-top:14px">Points of interest</p><ul class="results">${r.map(it =>
  `<li><a href="#/poi/${it.id}"><b>${markQ(it.n, q)}</b><small>${esc(POI_LABEL[it.ty] || it.ty)} · studied in ${it.h.slice(0, 2).map(h => esc(nameOf(atlas.t, h))).join(", ")}</small></a></li>`).join("")}</ul>` : ""; };
const markQ = (s, q) => { const i = s.toLowerCase().indexOf(q.toLowerCase()); return i < 0 ? esc(s) : esc(s.slice(0, i)) + `<mark>${esc(s.slice(i, i + q.length))}</mark>` + esc(s.slice(i + q.length)); };

// --- one field: where it sits (every home), its branches, collections, paths and source ----
async function fieldView(id) {
  const [t] = await Promise.all([loadTax(), liveStats(), loadStatus()]); atlas.t = t; atlas.lit = litCounts(t);
  const e = t.entities[id]; if (!e) return notFound();
  const kids = children(t, id), cols = t.inCol[id] || [], ps = pathsFor(id), rs = routes(t, id);
  const link = x => t.dom[x] ? `<a href="#/area/${domSlug(x)}">${esc(nameOf(t, x))}</a>` : x === id ? `<span>${esc(e.n)}</span>` : `<a href="#/field/${x}">${esc(nameOf(t, x))}</a>`;
  const ed = (t.ups[id] || []).filter(u => u.src === "editorial");
  return `<div class="stack">
    <div class="crumbs"><a href="#/">Home</a>›<a href="#/atlas">Map</a>›<span>${esc(e.n)}</span></div>
    <div style="display:grid;gap:10px"><h1>${esc(e.n)}</h1>
      <div class="pills"><span class="pill">${TYPE_LABEL[e.t] || e.t}</span>${e.s === "approved" ? '<span class="pill endorsed">Approved</span>' : e.s === "deprecated" ? '<span class="pill">Deprecated</span>' : e.s === "merged" ? '<span class="pill">Merged</span>' : '<span class="pill draft">Proposed</span>'}${e.src === "editorial" ? '<span class="pill">Ascent addition</span>' : ""}${e.a ? `<span class="pill">Also called ${e.a.map(esc).join(", ")}</span>` : ""}</div></div>
    ${e.s === "merged" && t.entities[e.into] ? `<div class="status warn"><b>Merged.</b> This field is now part of <a href="#/field/${e.into}">${esc(nameOf(t, e.into))}</a>.</div>` : ""}
    ${e.s === "deprecated" ? `<div class="status warn"><b>Deprecated.</b> ${esc(e.why || "No longer used on the map.")}</div>` : ""}
    ${ps.length ? `<section><p class="label">Learn it</p><div class="row">${ps.map(p => pathNode(p.slug)).join("")}</div></section>` : ""}
    <section class="section"><h2>Where it sits</h2>${rs.length > 1 ? `<p class="muted">${esc(e.n)} belongs to more than one field, so it appears in ${rs.length} places on the map.</p>` : ""}
      <ul class="homes">${rs.map(r => `<li>${r.map(link).join(" › ")}</li>`).join("")}</ul></section>
    ${kids.length ? `<section class="section"><h2>Branches (${kids.length})</h2><div class="subs">${kids.map(k => { const n = (t.downs[k] || []).length; return `<a href="#/field/${k}">${esc(nameOf(t, k))}${n ? ` <i>${n}</i>` : ""}</a>`; }).join("")}</div></section>` : ""}
    ${cols.length ? `<section class="section"><h2>Also part of</h2><div class="subs">${cols.map(c => `<span>${esc(c.n)}</span>`).join("")}</div></section>` : ""}
    ${(cv => cv.length ? `<section class="section"><h2>Covered in</h2><p class="muted">Path stages that teach ${esc(e.n)}.</p><ul class="results">${cv.map(({ x, s, via }) => `<li><a href="#/path/${x.m.slug}/stage/${s.num}"><b>${esc(x.m.title)} · Stage ${s.num}: ${esc(s.name)}</b><small>${esc(s.level || "")}${via ? ` · through ${esc(nameOf(t, via))}` : ""}</small></a></li>`).join("")}</ul></section>` : "")(coveredIn(await searchData(), id))}
    <section class="section" id="guidesec"></section>
    <section class="section" id="poisec"><p class="muted">Loading points of interest…</p></section>
    ${(c => c.codes.length ? `<section class="section"><h2>Classification codes</h2>
      <p class="muted">How official classifications file this subject${c.via ? `, through ${esc(nameOf(t, c.via))}` : ""}. Every code still needs checking against the official documents.</p>
      <ul class="codes">${c.codes.map(([s, code, typ]) => `<li><b>${s === "OECD_FORD" ? "OECD research field" : "UNESCO education field"} ${esc(code)}</b> ${esc(t.schemes[s].codes[code])} <small>(${MAP_TYPE[typ] || typ})</small></li>`).join("")}</ul></section>` : "")(codesFor(t, id))}
    <section class="section"><h2>Source and status</h2>
      <p>${e.src === "editorial" ? `Added by Ascent's editors: ${esc(e.note || "")}` : `From the Universal Academic Knowledge Base, version 1.1 (draft, 21 November 2026).`}</p>
      ${ed.map(u => `<p>Its link to ${esc(nameOf(t, u.p))} was added by Ascent's editors: ${esc(u.note || "")}</p>`).join("")}
      <p class="muted">Status: proposed. Fields stay proposed until subject experts review them. <button class="linkbtn" type="button" data-feedback>Suggest a correction</button></p></section>
  </div>`;
}

// --- page tours: a card at the bottom that walks through a page, spotlighting each part ------
// Shown once per tour (kept in this browser), replayable with "How this page works".
// Steps whose target isn't on the page are skipped.
const TOURS = {
  field: [
    ["h1", "This is a field", "A field is one subject in Explore, like Optics or Medieval history. This page shows where it sits, how to learn it, and what it covers."],
    ["#poisec h2", "Points of interest", "These are the people, places, events, works and ideas this field studies: Isaac Newton, the Silk Road, the French Revolution. They aren't lessons. They're things to look up and connect."],
    ["#poisec .seg", "Filter them", "Show only people, only events, only places, and so on."],
    ["#poiq", "Search", "Type a name to find one quickly."],
    ["#poisec .subs a", "Open one", "Each has its own page: a short description, the fields that study it, and any Ascent lessons that feature it."],
    ["#poisec a[href^='#/explore']", "See them in time and space", "Put them on a timeline by century, or on a world map."]],
  poi: [
    ["h1", "A point of interest", "One person, place, event, work or idea, taken from Wikipedia's list of its most important articles."],
    [".poi-studied", "Studied in", "The fields that study it. One point of interest can belong to several fields. Tap a field to see what else it covers."],
    [".poi-paths", "In Ascent's lessons", "Lessons and paths that feature it. Tap one to start learning."],
    [".poi-more", "Read more", "Open Wikipedia or Wikidata for the full story."]],
  timeline: [
    ["h1", "The timeline", "Points of interest arranged by century, from about 3000 BCE to today."],
    [".seg[aria-label='Filter by type']", "Filter", "Show only people, events, works, places or ideas."],
    [".tl-row", "Open a century", "Tap a century's bar to see who and what belongs to it. Longer bars mean more."],
    [".seg[aria-label='View']", "Switch to the map", "See the same points of interest on a world map instead."]],
  map: [
    ["h1", "The world map", "Points of interest placed where they happened or lived."],
    ["#ex-from", "Pick the years", "Choose a span of years. Use minus for BCE, for example -500."],
    ["#worldmap", "Tap a dot", "Each dot is a point of interest. Tap one to see what it is, then open its page."],
    ["[data-zoom='1.6']", "Zoom", "Zoom in on crowded areas, or go back to the whole world."]],
};
const TOUR_KEY = "ascent-tours";
const tourSeen = k => { try { return JSON.parse(localStorage.getItem(TOUR_KEY) || "[]").includes(k); } catch { return true; } };
const tourDone = k => { try { const a = JSON.parse(localStorage.getItem(TOUR_KEY) || "[]"); if (!a.includes(k)) { a.push(k); localStorage.setItem(TOUR_KEY, JSON.stringify(a)); } } catch { /* storage blocked */ } };
const pt = { key: null, steps: [], n: 0 };
function pageTour(key, force = false) {
  if (!force && tourSeen(key)) return;
  const steps = (TOURS[key] || []).map(([sel, h, p]) => ({ el: $(sel), h, p })).filter(s => s.el);
  if (!steps.length) return;
  Object.assign(pt, { key, steps, n: 0 }); drawPageTour();
}
function endPageTour() {
  document.querySelector(".tour-hi")?.classList.remove("tour-hi");
  $("#pagetour")?.remove(); $("#pt-hole")?.remove(); removeEventListener("scroll", placeHole); removeEventListener("resize", placeHole);
  if (pt.key) tourDone(pt.key); pt.key = null;
}
// the spotlight: a fixed box over the target whose huge shadow dims everything else
function placeHole() {
  const el = document.querySelector(".tour-hi"), h = $("#pt-hole"); if (!el || !h) return;
  const r = el.getBoundingClientRect(), pad = 6;
  Object.assign(h.style, { top: `${r.top - pad}px`, left: `${r.left - pad}px`, width: `${r.width + pad * 2}px`, height: `${r.height + pad * 2}px` });
}
function drawPageTour() {
  const { steps, n } = pt, s = steps[n];
  document.querySelector(".tour-hi")?.classList.remove("tour-hi");
  s.el.classList.add("tour-hi"); s.el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  if (!$("#pt-hole")) { const h = document.createElement("div"); h.id = "pt-hole"; h.setAttribute("aria-hidden", "true"); document.body.appendChild(h);
    addEventListener("scroll", placeHole, { passive: true }); addEventListener("resize", placeHole); }
  placeHole(); setTimeout(placeHole, 450); // again after the smooth scroll settles
  let box = $("#pagetour");
  if (!box) { box = document.createElement("div"); box.id = "pagetour"; box.setAttribute("role", "dialog"); box.setAttribute("aria-live", "polite"); document.body.appendChild(box); }
  box.innerHTML = `<div class="pt-card"><div class="pt-top"><small>${n + 1} of ${steps.length}</small><button class="linkbtn" type="button" data-ptour="end">Skip tour</button></div>
    <h2>${esc(s.h)}</h2><p>${esc(s.p)}</p>
    <div class="row">${n ? `<button class="btn small ghost" type="button" data-ptour="-1">Back</button>` : ""}<button class="btn small" type="button" data-ptour="${n + 1 < steps.length ? 1 : "end"}">${n + 1 < steps.length ? "Next" : "Got it"}</button></div></div>`;
  box.querySelector(".pt-card").classList.remove("pt-in"); void box.offsetWidth; box.querySelector(".pt-card").classList.add("pt-in");
}
const tourButton = key => `<button class="btn small ghost helpbtn" type="button" data-tourstart="${key}">${ico("quiz")}How this page works</button>`;

// --- points of interest on a field page: filter by type, search, load more ---------------
const poiv = { field: null, type: "", q: "", n: 30, list: [] };
function poiSection() {
  const L = poiv.list, counts = {};
  for (const it of L) counts[it.ty] = (counts[it.ty] || 0) + 1;
  const q = poiv.q.trim().toLowerCase();
  const shown = L.filter(it => (!poiv.type || it.ty === poiv.type) && (!q || it.n.toLowerCase().includes(q)));
  return `<div class="row" style="justify-content:space-between;align-items:center"><h2>Points of interest (${L.length})</h2>${tourButton("field")}</div>
    <p class="muted">People, events, works, places and ideas studied in this field and its branches, from Wikipedia's list of vital articles. Placements are proposed by list section and still need review.</p>
    <div class="row"><a class="btn small ghost" href="#/explore?view=timeline&field=${poiv.field}">See them on a timeline</a><a class="btn small ghost" href="#/explore?view=map&field=${poiv.field}">On a world map</a></div>
    <div class="row seg" role="group" aria-label="Filter by type"><button type="button" class="btn small ${poiv.type ? "ghost" : ""}" data-poitype="" aria-pressed="${!poiv.type}">All</button>${Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<button type="button" class="btn small ${poiv.type === k ? "" : "ghost"}" data-poitype="${k}" aria-pressed="${poiv.type === k}">${esc(POI_LABEL[k] || k)} (${n})</button>`).join("")}</div>
    <input type="search" id="poiq" placeholder="Find a point of interest" aria-label="Find a point of interest" value="${esc(poiv.q)}" autocomplete="off">
    ${shown.length ? `<div class="subs">${shown.slice(0, poiv.n).map(it => `<a href="#/poi/${it.id}">${esc(it.n)}</a>`).join("")}</div>
      ${shown.length > poiv.n ? `<button class="btn small ghost" type="button" data-poimore>Show more (${shown.length - poiv.n} left)</button>` : ""}` : `<p class="muted">Nothing matches.</p>`}`;
}
const redrawPoi = () => { const s = $("#poisec"); if (s) s.innerHTML = poiSection(); };

async function poiLinksForWork(w) {
  const P = await loadPoi().catch(() => null); if (!P) return "";
  const byName = P.byName ||= Object.fromEntries(P.items.map(i => [plain(i.n), i]));
  const hits = [byName[plain(w.title)], ...(w.creator || "").split(/,| and /).map(s => byName[plain(s)])].filter((x, k, a) => x && a.indexOf(x) === k);
  return hits.length ? `<small class="poilinks">On the map: ${hits.map(i => `<a href="#/poi/${i.id}">${esc(i.n)}</a>`).join(", ")}</small>` : "";
}
// --- starter guides: a short way into any field that has no path yet --------------------------
let guideIndex = null;
const LEVEL_TEXT = { beginner: "Start here", intermediate: "Next", advanced: "Go deeper" };
async function mountGuide(id) {
  const box = $("#guidesec"); if (!box) return;
  guideIndex ||= await fetch("guides/index.json?v=37").then(r => r.json()).catch(() => ({}));
  if (!guideIndex[id]) return box.remove();
  const g = parseGuide(await fetch(`guides/${id}.md?v=37`).then(r => r.text()));
  box.innerHTML = `<h2>Starter guide <span class="pill draft">Draft</span></h2>
    <div class="txt">${md(g.intro)}</div>
    <ol class="guideworks">${g.works.map(w => `<li><span class="chip">${esc(LEVEL_TEXT[w.level] || w.level)}</span> <b>${inline(w.title)}</b>${accessBadge({ key: w.access })}<br><small class="muted">${esc([w.creator, w.year].filter(Boolean).join(" · "))}</small><br>${inline(w.why)}</li>`).join("")}</ol>
    <p class="muted">A starter guide is a short first step, written by Ascent and waiting for expert review. Check the access notes before buying anything.</p>
    ${g.quiz.length ? `<button class="btn ghost" type="button" data-guidequiz="${id}" style="justify-self:start">${ico("quiz")}Quick check (${g.quiz.length} questions)</button><div class="quizrun" id="guidequiz"></div>` : ""}`;
  box.dataset.title = g.title; guideCache[id] = g;
}
const guideCache = {};
function runGuideQuiz(id) {
  const g = guideCache[id], stage = { num: 1, index: 0, works: [] }, fake = { stages: [stage], works: [] };
  const box = $("#guidequiz"); $("[data-guidequiz]")?.remove();
  runQuiz(box, { slug: "guides", p: fake, w: { id, quiz: g.quiz, stage }, onDone: (pass, right) => {
    box.innerHTML = `<div class="qresult ${pass ? "pass" : "fail"}"><span class="medal small">${ico(pass ? "check" : "quiz")}</span><h1>${right} of ${g.quiz.length}</h1>
      <p>${pass ? "You've got the basics. Pick a work from the list to keep going." : "Read the introduction again, then have another go."}</p></div>${pass ? "" : `<button class="btn ghost" type="button" data-guidequiz="${id}">Try again</button>`}`;
  } });
}

// --- links between paths and the map ------------------------------------------------------
const plain = s => (s || "").replace(/[*_]/g, "").replace(/\s*\(.*?\)\s*$/, "").trim().toLowerCase();
// works and whole paths about a point of interest: same title, made by that person, or listed in PATHS.pois
function pathLinksForPoi(D, it) {
  const n = plain(it.n), out = [];
  for (const x of D.paths) {
    if ((x.m.pois || []).includes(it.id)) out.push({ href: `#/path/${x.m.slug}`, title: `${x.m.title}: the full path`, sub: `${x.p.stages.length} stages · ${x.p.works.length} works` });
    for (const w of x.p.works) {
      const made = it.ty === "person" && (w.creator || "").toLowerCase().includes(n);
      if (plain(w.title) === n || made) out.push({ href: `#/path/${x.m.slug}/work/${w.id}`, title: w.title, sub: `${made ? "by them · " : ""}${x.m.title}, Stage ${w.stage.num}` });
    }
  }
  return out.slice(0, 12);
}
// path stages that teach a field, directly or through its parent field
function coveredIn(D, id) {
  const parents = (D.t.ups[id] || []).map(u => u.p), out = [];
  for (const x of D.paths) for (const s of x.p.stages) {
    const c = s.covers || [];
    if (c.includes(id)) out.push({ x, s, via: null });
    else { const v = parents.find(p => c.includes(p)); if (v) out.push({ x, s, via: v }); }
  }
  return out;
}

// --- one point of interest ------------------------------------------------------------------
async function poiView(id) {
  const [t, p] = await Promise.all([loadTax(), loadPoi()]);
  const it = p.byId[id]; if (!it) return notFound();
  const d = await poiDetail(id).catch(() => null) || {};
  const wiki = `https://en.wikipedia.org/wiki/${encodeURIComponent((d.w || it.n).replace(/ /g, "_"))}`;
  return `<div class="stack">
    <div class="crumbs"><a href="#/">Home</a>›<a href="#/atlas">Map</a>›<span>${esc(it.n)}</span></div>
    <div style="display:grid;gap:10px"><h1>${esc(it.n)}</h1>
      <div class="pills"><span class="pill">${esc(POI_LABEL[it.ty] || it.ty)}</span>${it.ok ? '<span class="pill endorsed">Approved</span>' : '<span class="pill draft">Proposed</span>'}${it.rv ? '<span class="pill">Needs review</span>' : ""}</div>
      ${d.d ? `<p class="lede">${esc(d.d.charAt(0).toUpperCase() + d.d.slice(1))}.</p><p class="muted" style="margin:0">Short description from Wikidata.</p>` : ""}</div>
    ${tourButton("poi")}
    <section class="section poi-studied"><h2>Studied in</h2><p class="muted">A point of interest isn't a discipline: it's something several fields study. These are its proposed homes.</p>
      <ul class="homes">${it.h.map(h => { const r = routes(t, h)[0]; return `<li>${r.map(x => t.dom[x] ? `<a href="#/area/${x.slice(2)}">${esc(nameOf(t, x))}</a>` : `<a href="#/field/${x}">${esc(nameOf(t, x))}</a>`).join(" › ")}${pathsFor(h).length ? " · path ready" : ""}</li>`; }).join("")}</ul></section>
    ${(L => L.length ? `<section class="section poi-paths"><h2>In Ascent's paths</h2><ul class="results">${L.map(l => `<li><a href="${l.href}"><b>${esc(l.title)}</b><small>${esc(l.sub)}</small></a></li>`).join("")}</ul></section>` : "")(pathLinksForPoi(await searchData(), it))}
    <section class="section poi-more"><h2>Read more</h2><div class="row"><a class="btn small ghost" href="${wiki}" target="_blank" rel="noopener">Wikipedia article</a>${d.q ? `<a class="btn small ghost" href="https://www.wikidata.org/wiki/${esc(d.q)}" target="_blank" rel="noopener">Wikidata ${esc(d.q)}</a>` : ""}</div></section>
    <section class="section"><h2>Source and status</h2>
      <p>Listed in Wikipedia's <a href="${esc(p.meta.url)}" target="_blank" rel="noopener">Vital articles, Level 4</a>${(d.src || []).map(([s, tr]) => `, under ${esc(s)}${tr ? ` › ${esc(tr)}` : ""}`).join(";")} (list revision of ${esc((p.meta.revisions[(d.src || [[""]])[0][0]] || [])[1] || "")}).</p>
      <p>Its homes were proposed from that list section, not checked article by article${it.rv ? ", and its section is broad, so it's in the review queue" : ""}. ${esc(p.meta.licence)}</p>
      <p class="muted">Status: proposed. <button class="linkbtn" type="button" data-feedback>Suggest a correction</button></p></section>
  </div>`;
}
async function mountPoiSection(id) {
  const box = $("#poisec"); if (!box) return;
  const [t, p] = await Promise.all([loadTax(), loadPoi()]);
  if (poiv.field !== id) Object.assign(poiv, { field: id, type: "", q: "", n: 30 });
  poiv.list = poisUnder(t, p, id);
  if (poiv.list.length) { box.innerHTML = poiSection(); pageTour("field"); } else box.remove();
}

// --- search everything: paths, works, people who made them, stages, fields, points of interest ---
const srch = { data: null, q: "" };
async function searchData() {
  if (srch.data) return srch.data;
  // data/index.json (tools/build_index.mjs) holds every path's stage names and works: [id, title, creator, stage]
  const [t, p, ix] = await Promise.all([loadTax(), loadPoi().catch(() => null), loadIx()]);
  const paths = PATHS.filter(m => ix[m.slug]).map(m => ({ m, p: {
    stages: ix[m.slug].s.map(([name, level, covers], i) => ({ num: i + 1, name, level, covers })),
    works: ix[m.slug].w.map(([id, title, creator, num]) => ({ id, title, creator, stage: { num } })) } }));
  return srch.data = { t, p, paths };
}
function searchResults(q) {
  const D = srch.data; q = q.trim(); const l = q.toLowerCase();
  if (l.length < 2) return `<p class="muted">Type at least two letters. You can search paths, works, authors, fields and people, events or ideas.</p>`;
  const has = s => (s || "").toLowerCase().includes(l);
  const paths = D.paths.filter(x => has(x.m.title));
  const works = D.paths.flatMap(x => x.p.works.filter(w => has(w.title) || has(w.creator)).map(w => ({ x, w }))).slice(0, 25);
  const stages = D.paths.flatMap(x => x.p.stages.filter(s => has(s.name)).map(s => ({ x, s }))).slice(0, 10);
  const fields = search(D.t, q, 20), pois = D.p ? searchPoi(D.p, q, 25) : [];
  const group = (title, items) => items.length ? `<section><p class="label">${title} (${items.length})</p><ul class="results">${items.join("")}</ul></section>` : "";
  const out = group("Paths", paths.map(x => `<li><a href="#/path/${x.m.slug}"><b>${markQ(x.m.title, q)}</b><small>${x.p.stages.length} stages · ${x.p.works.length} works</small></a></li>`))
    + group("Works in the paths", works.map(({ x, w }) => `<li><a href="#/path/${x.m.slug}/work/${w.id}"><b>${markQ(w.title, q)}</b><small>${w.creator ? markQ(w.creator, q) + " · " : ""}${esc(x.m.title)}, Stage ${w.stage.num}</small></a></li>`))
    + group("Stages", stages.map(({ x, s }) => `<li><a href="#/path/${x.m.slug}/stage/${s.num}"><b>${markQ(s.name, q)}</b><small>${esc(x.m.title)}, Stage ${s.num}</small></a></li>`))
    + group("Fields of knowledge", fields.map(id => { const e = D.t.entities[id], r = routes(D.t, id)[0];
        return `<li><a href="#/field/${id}"><b>${markQ(e.n, q)}</b><small>${TYPE_LABEL[e.t] || e.t}${r.length > 1 ? " · " + r.slice(0, -1).map(x => esc(nameOf(D.t, x))).join(" › ") : ""}</small></a></li>`; }))
    + group("People, events, works and ideas", pois.map(it => `<li><a href="#/poi/${it.id}"><b>${markQ(it.n, q)}</b><small>${esc(POI_LABEL[it.ty] || it.ty)} · studied in ${it.h.slice(0, 2).map(h => esc(nameOf(D.t, h))).join(", ")}</small></a></li>`));
  return out || `<p class="muted">Nothing matches “${esc(q)}”. Try a shorter or different word.</p>`;
}
async function searchView(q = "") {
  srch.q = decodeURIComponent(q || "");
  await searchData();
  return `<div class="stack">
    <div class="crumbs"><a href="#/">Home</a>›<span>Search</span></div><h1>Search</h1>
    <input type="search" id="searchq" class="bigsearch" placeholder="Search paths, works, fields, people, events…" aria-label="Search everything" value="${esc(srch.q)}" autocomplete="off">
    <div id="searchres" class="stack" aria-live="polite">${searchResults(srch.q)}</div>
  </div>`;
}

// --- essays: Scholar challenges (one per stage) and the capstone, marked by reviewers ----------
const ESSAY_STATE = { submitted: ["", "Submitted: waiting for a reviewer"], passed: ["ok", "Passed"], revise: ["warn", "Revision asked"] };
async function mountEssays(slug) {
  const boxes = [...document.querySelectorAll("[data-essay]")]; if (!boxes.length) return;
  if (!sb || !auth.user) { boxes.forEach(b => b.innerHTML = `<p class="muted"><a href="#/signin">Sign in</a> to send your essay to a reviewer for marking.</p>`); return; }
  const { data, error } = await sb.from("submissions").select("id,ref,status,marks,feedback,created_at").eq("path", slug).order("created_at", { ascending: false });
  if (error) { boxes.forEach(b => b.innerHTML = `<p class="muted">Essay marking opens soon.</p>`); return; }
  for (const b of boxes) {
    const last = data.find(r => r.ref === b.dataset.essay), st = last && ESSAY_STATE[last.status];
    const marks = last?.marks ? Object.entries(last.marks).map(([k, v]) => `${esc(k)} ${v}/4`).join(" · ") : "";
    b.innerHTML = `${last ? `<div class="status ${st[0]}"><b>${st[1]}</b>${marks ? `<span>${marks}</span>` : ""}${last.feedback ? `<span>Reviewer's feedback: ${esc(last.feedback)}</span>` : ""}</div>` : ""}
      ${!last || last.status === "revise" ? `<div class="field"><label for="essay-${b.dataset.essay}">${last ? "Your revised essay" : "Your essay"}</label><textarea id="essay-${b.dataset.essay}" rows="10" data-wordcount></textarea><small class="muted" aria-live="polite">0 words</small></div>
        <button class="btn" type="button" data-essaysend="${b.dataset.essay}" style="justify-self:start">Send for marking</button>` : ""}`;
  }
}
async function sendEssay(slug, ref) {
  const body = $(`#essay-${ref}`).value.trim();
  if (body.split(/\s+/).length < 100) return toast("Write at least 100 words before sending");
  const { error } = await sb.from("submissions").insert({ user_id: auth.user.id, path: slug, ref, body });
  if (error) return toast(`Couldn't send: ${error.message}`);
  toast("Sent. A reviewer will mark it."); mountEssays(slug);
}

// --- verified certificates: issued by the database, checkable by anyone with the link ---------
async function verifyView(cid) {
  const { data, error } = sb ? await sb.rpc("verify_certificate", { cid }) : { data: null, error: true };
  const c = !error && data?.[0], m = c && PATHS.find(p => p.slug === c.path);
  if (!c) return `<div class="stack"><h1>Certificate not found</h1><p>This link doesn't match a certificate issued by Ascent. Check that it was copied in full.</p></div>`;
  return `<div class="stack">
    <div class="status ok"><b>Verified.</b> Ascent issued this certificate on ${esc(certDate(c.issued_at))}.</div>
    <div class="cert" style="${C(m?.color || "lilac")}">${certInner(m?.title || c.path, c.name, c, certDate(c.issued_at), m?.icon || "trophy")}</div>
    <p class="muted">${c.level === "full mastery" ? "Full mastery: every stage, the grand quiz, and a capstone essay passed by a reviewer." : "Grand quiz: every stage and the grand quiz passed. The capstone essay hasn't been marked yet."} Quiz answers are checked in the learner's browser; essays are marked by people.</p>
    <a class="btn ghost" href="#/" style="justify-self:start">What is Ascent?</a></div>`;
}

// --- explore: points of interest on a timeline and a world map ------------------------------
// Dates and places come from Wikidata (data/poi/when-where.json, built by tools/poi_when_where.py).
// The world outline is Natural Earth (public domain) via the world-atlas package.
const ex = { view: "timeline", type: "", field: "", from: -3000, to: 2025, open: null, vb: [0, 0, 1000, 500], sel: null, ww: null, land: null };
const TYPE_PLURAL = { person: "People", event: "Events", work: "Works", invention: "Inventions", place: "Places", institution: "Institutions", concept: "Ideas", species: "Species", law: "Laws", object: "Objects" };
const yearText = y => y == null ? "" : y < 0 ? `${-y} BCE` : `${y}`;
// buckets: before 3000 BCE; millennia until 500 BCE; then centuries. The number is the bucket's start year.
const centuryOf = y => y < -3000 ? -1e9 : y < -500 ? Math.floor(y / 1000) * 1000 : Math.floor(y / 100) * 100;
const centuryText = c => c === -1e9 ? "Before 3000 BCE" : c < -500 ? `${ordinal(-c / 1000)} millennium BCE` : c < 0 ? `${ordinal(-c / 100)} century BCE` : `${ordinal(c / 100 + 1)} century`;
function ordinal(n) { const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
async function exploreData() {
  const [t, p] = await Promise.all([loadTax(), loadPoi()]);
  ex.ww ||= await fetch("data/poi/when-where.json?v=37").then(r => r.json()).catch(() => ({}));
  let items = ex.field ? poisUnder(t, p, ex.field) : p.items;
  if (ex.type) items = items.filter(i => i.ty === ex.type);
  return { t, p, items: items.map(i => ({ i, w: ex.ww[i.id] })).filter(x => x.w) };
}
async function exploreView(qs = "") {
  const prm = new URLSearchParams(decodeURIComponent(qs || ""));
  ex.view = prm.get("view") === "map" ? "map" : "timeline"; ex.field = prm.get("field") || ""; ex.type = prm.get("type") || "";
  const { t, items } = await exploreData();
  const counts = {}; for (const x of items) counts[x.i.ty] = (counts[x.i.ty] || 0) + 1;
  const link = o => `#/explore?${new URLSearchParams({ view: ex.view, ...(ex.field ? { field: ex.field } : {}), ...(ex.type ? { type: ex.type } : {}), ...o })}`;
  return `<div class="stack">
    <div class="crumbs"><a href="#/">Home</a>›<a href="#/atlas">Explore</a>›<span>Explore</span></div>
    <div style="display:grid;gap:8px"><h1>${ex.view === "map" ? "World map" : "Timeline"}${ex.field ? `: ${esc(nameOf(t, ex.field))}` : ""}</h1>
      <p class="lede">${ex.view === "map" ? "Where the people, events, works and places of the map are on Earth. Pick a span of years, zoom in, and tap a dot." : "Five thousand years of people, events, works and ideas, century by century. Tap a century to see what was happening."}</p></div>
    <div class="row seg" role="group" aria-label="View"><a class="btn small ${ex.view === "timeline" ? "" : "ghost"}" href="${link({ view: "timeline" })}" aria-current="${ex.view === "timeline"}">Timeline</a><a class="btn small ${ex.view === "map" ? "" : "ghost"}" href="${link({ view: "map" })}" aria-current="${ex.view === "map"}">World map</a>
      ${ex.field ? `<a class="btn small ghost" href="#/explore?view=${ex.view}">Show every field</a>` : ""}</div>
    <div class="row seg" role="group" aria-label="Filter by type"><a class="btn small ${ex.type ? "ghost" : ""}" href="${link({ type: "" })}">All</a>${Object.entries(TYPE_PLURAL).filter(([k]) => counts[k] || ex.type === k).map(([k, l]) => `<a class="btn small ${ex.type === k ? "" : "ghost"}" href="${link({ type: k })}">${l}</a>`).join("")}</div>
    <div id="exbody">${ex.view === "map" ? mapShell() : timelineHtml(items)}</div>
    ${tourButton(ex.view === "map" ? "map" : "timeline")}
    <p class="muted">Dates and places from Wikidata, shown for ${items.length.toLocaleString("en")} points of interest that have them. The selection comes from English Wikipedia's list of vital articles, so some regions and periods are under-represented.</p>
  </div>`;
}
function timelineHtml(items) {
  const by = new Map();
  for (const x of items) if (x.w[0] != null && x.w[0] <= 2030) { const c = centuryOf(x.w[0]); (by.get(c) || by.set(c, []).get(c)).push(x); }
  const cs = [...by.keys()].sort((a, b) => a - b), max = Math.max(1, ...cs.map(c => by.get(c).length));
  if (!cs.length) return `<p class="muted">Nothing dated to show for this filter.</p>`;
  return `<ol class="timeline">${cs.map(c => { const L = by.get(c).sort((a, b) => a.w[0] - b.w[0]), open = ex.open === c;
    return `<li><button type="button" class="tl-row" data-tl="${c}" aria-expanded="${open}"><span class="tl-label">${centuryText(c)}</span><span class="tl-bar"><i style="width:${Math.max(2, (L.length / max) * 100)}%"></i></span><span class="tl-n">${L.length}</span></button>
      ${open ? `<div class="subs tl-items">${L.map(x => `<a href="#/poi/${x.i.id}"><i>${yearText(x.w[0])}</i> ${esc(x.i.n)}</a>`).join("")}</div>` : ""}</li>`; }).join("")}</ol>`;
}
function mapShell() {
  return `<div class="row" style="align-items:center"><label class="field" style="flex-direction:row;align-items:center;gap:8px">From <input type="number" id="ex-from" value="${ex.from}" step="50" style="width:7em"></label>
      <label class="field" style="flex-direction:row;align-items:center;gap:8px">to <input type="number" id="ex-to" value="${ex.to}" step="50" style="width:7em"></label><small class="muted">Use minus for BCE, e.g. -500.</small></div>
    <div class="worldmap" id="worldmap"><p class="muted">Loading the map…</p></div>
    <div class="row"><button class="btn small ghost" type="button" data-zoom="1.6" aria-label="Zoom in">+</button><button class="btn small ghost" type="button" data-zoom="0.625" aria-label="Zoom out">−</button><button class="btn small ghost" type="button" data-zoom="0">Whole world</button></div>
    <div id="mapcard" aria-live="polite"></div>
    <details><summary>List of what's on the map</summary><div class="subs" id="maplist"></div></details>`;
}
async function loadLand() {
  if (ex.land) return ex.land;
  const load = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  if (!window.topojson) await load("https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js");
  const topo = await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json").then(r => r.json());
  const geo = topojson.feature(topo, topo.objects.land), P = ([lon, lat]) => `${((lon + 180) / 360 * 1000).toFixed(1)},${((90 - lat) / 180 * 500).toFixed(1)}`;
  const polys = geo.features.flatMap(f => f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates);
  // a ring that crosses the 180° meridian would be drawn the long way round: start a new line at the seam
  const ring = r => r.map((pt, k) => (k && Math.abs(pt[0] - r[k - 1][0]) > 180 ? "M" : k ? "L" : "M") + P(pt)).join("");
  return ex.land = polys.map(rings => rings.map(ring).join("")).join("");
}
async function drawMap() {
  const box = $("#worldmap"); if (!box) return;
  const { items } = await exploreData();
  const from = ex.from, to = ex.to;
  const pts = items.filter(x => x.w[2] != null && (x.w[0] == null ? from <= -3000 && to >= 2025 : x.w[0] >= from && x.w[0] <= to));
  let land = ""; try { land = await loadLand(); } catch { land = ""; }
  const r = Math.max(0.8, 3 * ex.vb[2] / 1000);
  box.innerHTML = `<svg viewBox="${ex.vb.join(" ")}" role="img" aria-label="World map with ${pts.length} points of interest" id="mapsvg">
    <rect x="-1000" y="-500" width="3000" height="1500" class="sea"/><path d="${land}" class="land"/>
    ${pts.map(x => `<circle cx="${((x.w[3] + 180) / 360 * 1000).toFixed(1)}" cy="${((90 - x.w[2]) / 180 * 500).toFixed(1)}" r="${r}" class="dot t-${x.i.ty}${ex.sel === x.i.id ? " on" : ""}" data-pt="${x.i.id}"><title>${esc(x.i.n)}</title></circle>`).join("")}</svg>`;
  $("#maplist").innerHTML = pts.slice(0, 300).map(x => `<a href="#/poi/${x.i.id}">${esc(x.i.n)}${x.w[0] != null ? ` <i>${yearText(x.w[0])}</i>` : ""}</a>`).join("") + (pts.length > 300 ? `<span>…and ${pts.length - 300} more. Narrow the years or the type.</span>` : "");
}
function mapCard(id) {
  const x = ex.ww[id], it = loadPoiSync(id); if (!it) return;
  ex.sel = id;
  $("#mapcard").innerHTML = `<a class="results-card" href="#/poi/${id}"><b>${esc(it.n)}</b><small>${esc(POI_LABEL[it.ty] || it.ty)}${x?.[0] != null ? ` · ${yearText(x[0])}${x[1] != null ? `–${yearText(x[1])}` : ""}` : ""} · open its page</small></a>`;
  document.querySelectorAll("#mapsvg .dot.on").forEach(d => d.classList.remove("on"));
  document.querySelector(`#mapsvg [data-pt="${id}"]`)?.classList.add("on");
}
let poiRef = null; const loadPoiSync = id => poiRef?.byId[id];
function zoomMap(f) {
  if (!f) { ex.vb = [0, 0, 1000, 500]; return drawMap(); }
  const [x, y, w, h] = ex.vb, nw = Math.min(1000, Math.max(40, w / f)), nh = nw / 2;
  ex.vb = [x + (w - nw) / 2, y + (h - nh) / 2, nw, nh]; drawMap();
}
// drag to pan
let drag = null;
document.addEventListener("pointerdown", e => { const s = e.target.closest("#mapsvg"); if (!s || e.target.closest(".dot")) return; drag = { x: e.clientX, y: e.clientY, vb: [...ex.vb], k: ex.vb[2] / s.clientWidth }; s.setPointerCapture?.(e.pointerId); });
document.addEventListener("pointermove", e => { if (!drag) return; const s = $("#mapsvg"); if (!s) return; ex.vb = [drag.vb[0] - (e.clientX - drag.x) * drag.k, drag.vb[1] - (e.clientY - drag.y) * drag.k, drag.vb[2], drag.vb[3]]; s.setAttribute("viewBox", ex.vb.join(" ")); });
document.addEventListener("pointerup", () => { drag = null; });

// --- daily review: spaced repetition of questions from quizzes you've passed ------------------
// Leitner boxes: a right answer moves a question up a box (next review after 1, 3, 7, 16, 35 days);
// a wrong one sends it back to box 1 (tomorrow). Saved in this browser, and in the account when
// supabase/week8.sql is installed.
const RV = { key: "ascent-review", max: 10, newMax: 5, gaps: [1, 3, 7, 16, 35], state: null };
const today = () => new Date().toISOString().slice(0, 10);
const addDays = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const qhash = s => { let h = 5381; for (const c of s) h = (h * 33 + c.codePointAt(0)) >>> 0; return h.toString(36); };
function rvState() {
  if (!RV.state) { try { RV.state = JSON.parse(localStorage.getItem(RV.key) || "{}"); } catch { RV.state = {}; } }
  return RV.state;
}
async function rvSync() {
  rvState();
  if (!sb || !auth.user) return;
  const { data, error } = await sb.from("review_state").select("key,box,due");
  if (!error) for (const r of data) RV.state[r.key] = { b: r.box, d: r.due };
}
async function rvSave(key, rec) {
  RV.state[key] = rec;
  try { localStorage.setItem(RV.key, JSON.stringify(RV.state)); } catch { /* storage blocked */ }
  if (sb && auth.user) await sb.from("review_state").upsert({ user_id: auth.user.id, key, box: rec.b, due: rec.d, updated_at: new Date().toISOString() }).then(() => {}, () => {});
}
// every question from works whose quiz you've passed or that you've ticked off
async function rvPool() {
  const keys = [...progress.done, ...progress.best.keys()];  // only load paths the learner has touched
  const touched = PATHS.filter(m => keys.some(k => k.startsWith(m.slug + ":")));
  const paths = (await Promise.all(touched.map(async m => ({ m, p: await getPath(m.slug).catch(() => null) })))).filter(x => x.p), out = [];
  for (const x of paths) for (const w of x.p.works) {
    const b = best(x.m.slug, w.id);
    if (!(b && b.score / b.total >= PASS_MARK) && !isDone(x.m.slug, w.id)) continue;
    for (const q of w.quiz) if (!LESSON_ONLY.test(q.q)) out.push({ ...q, from: `${w.title} (${x.m.title})`, key: `${x.m.slug}:${w.id}:${qhash(q.q)}` });
  }
  return out;
}
function rvPick(pool) {
  const st = rvState(), t = today();
  const due = pool.filter(q => st[q.key] && st[q.key].d <= t).sort((a, b) => st[a.key].d.localeCompare(st[b.key].d));
  const fresh = shuffle(pool.filter(q => !st[q.key])).slice(0, RV.newMax);
  return [...due, ...fresh].slice(0, RV.max);
}
async function practiceView() {
  await rvSync();
  const pool = await rvPool(), pick = rvPick(pool), st = rvState();
  const later = Object.values(st).map(r => r.d).filter(d => d > today()).sort()[0];
  return `<div class="stack">
    <div class="crumbs"><a href="#/">Home</a>›<span>Daily review</span></div>
    <div data-practice><div class="hero" style="${C("mint")}"><span class="medal small">${ico("spark")}</span><h1>Daily review</h1>
      <p>A few questions from works you've already finished, spaced out so they come back just before you'd forget them. Right answers come back less often; wrong ones come back tomorrow.</p>
      ${pick.length ? `<button class="btn" type="button" data-practicestart>${ico("play")}Start: ${pick.length} question${pick.length > 1 ? "s" : ""}</button>`
        : pool.length ? `<p><b>You're all caught up.</b> ${later ? `Your next review is on ${esc(new Date(later).toLocaleDateString("en-GB", { day: "numeric", month: "long" }))}.` : ""}</p>`
        : `<p><b>Nothing to review yet.</b> Pass the quiz on any work, and its questions will start coming back here.</p><a class="btn ghost" href="#/" style="justify-self:start">Find a path</a>`}
    </div></div>
    <p class="muted">${pool.length} question${pool.length === 1 ? "" : "s"} in your review pile · ${Object.keys(st).length} already scheduled.</p>
  </div>`;
}
async function runPractice() {
  const root = $("[data-practice]"), pick = rvPick(await rvPool()); if (!pick.length) return;
  const stage = { num: 1, index: 0, works: [] };
  root.innerHTML = `<p class="label">Daily review</p><div class="quizrun"></div>`;
  runQuiz(root.querySelector(".quizrun"), { slug: "review", p: { stages: [stage], works: [] }, w: { id: "review", quiz: pick, stage }, noRecord: true,
    onAnswer: (q, ok) => { const b = ok ? Math.min((rvState()[q.key]?.b || 0) + 1, 5) : 1; rvSave(q.key, { b, d: addDays(ok ? RV.gaps[b - 1] : 1) }); },
    onDone: (pass, right) => { root.innerHTML = `<div class="qresult ${pass ? "pass" : "fail"}" style="${pass ? C("mint") : ""}"><span class="medal small">${ico(pass ? "check" : "spark")}</span>
      <h1>${right} of ${pick.length}</h1><p>${pass ? "Well remembered. These questions will come back later, at longer gaps." : "The ones you missed will come back tomorrow. That's how it sticks."}</p></div>
      <a class="btn wide ghost" href="#/">Back home</a>`; } });
}
const rvDueCount = async () => { if (!PATHS.length) return 0; return rvPick(await rvPool()).length; };

// --- classroom mode: teachers create a class for one path; learners join with a code ---------
// Tables and functions: supabase/week9.sql. Members agree to share their progress on that path only.
const cls = { confirmDelete: null };
const needAccount = what => `<div class="stack"><h1>${what}</h1><p class="notice"><a href="#/signin">Sign in</a> to create or join a class.</p></div>`;
async function classesView() {
  if (!sb || !auth.user) return needAccount("Classes");
  const [own, mine] = await Promise.all([
    sb.from("classes").select("id,name,path,join_code,created_at").eq("owner_id", auth.user.id).order("created_at"),
    sb.from("class_members").select("class_id, classes(id,name,path,owner_id)").eq("user_id", auth.user.id),
  ]);
  if (own.error || mine.error) return `<div class="stack"><h1>Classes</h1><p class="notice">Classes open soon.</p></div>`;
  const pathName = s => esc(PATHS.find(p => p.slug === s)?.title || s);
  return `<div class="stack">
    <div class="crumbs"><a href="#/">Home</a>›<span>Classes</span></div><h1>Classes</h1>
    <p class="lede">Teach a group with any Ascent path: you get a join code to share, and a table of everyone's progress.</p>
    <section class="section"><h2>Classes you teach</h2>${own.data.length ? `<ul class="results">${own.data.map(c => `<li><a href="#/class/${c.id}"><b>${esc(c.name)}</b><small>${pathName(c.path)} · join code ${esc(c.join_code)}</small></a></li>`).join("")}</ul>` : `<p class="muted">None yet.</p>`}
      <div class="field"><label for="cl-name">New class name</label><input id="cl-name" maxlength="80" placeholder="Year 11 history, Thursday group"></div>
      <div class="field"><label for="cl-path">Path</label><select id="cl-path">${PATHS.map(p => `<option value="${p.slug}">${esc(p.title)}</option>`).join("")}</select></div>
      <button class="btn" type="button" data-classcreate style="justify-self:start">Create class</button></section>
    <section class="section"><h2>Classes you've joined</h2>${mine.data.length ? `<ul class="results">${mine.data.filter(m => m.classes).map(m => `<li><a href="#/class/${m.class_id}"><b>${esc(m.classes.name)}</b><small>${pathName(m.classes.path)}</small></a></li>`).join("")}</ul>` : `<p class="muted">None yet.</p>`}
      <div class="field"><label for="cl-code">Join code from your teacher</label><input id="cl-code" maxlength="6" placeholder="AB12CD" autocomplete="off" style="text-transform:uppercase"></div>
      <p class="muted">When you join, your teacher sees your progress on that class's path: works ticked, quiz scores and stages. Nothing else. You can leave at any time.</p>
      <button class="btn ghost" type="button" data-classjoin style="justify-self:start">Join class</button></section>
  </div>`;
}
async function classView(id) {
  if (!sb || !auth.user) return needAccount("Class");
  const { data: c, error } = await sb.from("classes").select("id,name,path,join_code,owner_id").eq("id", id).maybeSingle();
  if (error || !c) return notFound();
  const m = PATHS.find(p => p.slug === c.path), p = await getPath(c.path).catch(() => null);
  const head = `<div class="crumbs"><a href="#/">Home</a>›<a href="#/classes">Classes</a>›<span>${esc(c.name)}</span></div><h1>${esc(c.name)}</h1>`;
  if (c.owner_id !== auth.user.id) return `<div class="stack">${head}
    <p>You're in this class for the <a href="#/path/${c.path}">${esc(m?.title || c.path)}</a> path. Your teacher sees your progress on that path only.</p>
    <a class="btn" href="#/path/${c.path}" style="justify-self:start">${ico("play")}Go to the path</a>
    <button class="btn ghost" type="button" data-classleave="${c.id}" style="justify-self:start">Leave this class</button></div>`;
  const { data: rows, error: e2 } = await sb.rpc("class_progress", { cid: c.id });
  if (e2) return `<div class="stack">${head}<p class="notice">Couldn't load progress: ${esc(e2.message)}</p></div>`;
  const people = new Map();
  for (const r of rows) {
    const x = people.get(r.user_id) || people.set(r.user_id, { name: r.display_name || "Learner", done: new Set(), best: {}, skips: new Set() }).get(r.user_id);
    if (r.kind === "done") x.done.add(r.work_id);
    if (r.kind === "quiz") x.best[r.work_id] = { score: r.score, total: r.total };
    if (r.kind === "skip") x.skips.add(r.stage);
  }
  const line = x => {
    const acc = { isDone: w => x.done.has(w), best: w => x.best[w] || null, isSkipped: n => x.skips.has(n) };
    const st = p ? pathStatuses(p, acc) : [], passed = st.filter(s => s.state === "passed").length;
    const qs = Object.entries(x.best).filter(([w]) => p?.works.some(k => k.id === w)), avg = qs.length ? qs.reduce((n, [, b]) => n + b.score / b.total, 0) / qs.length : null;
    return { passed, avg, mastered: p ? masteryState(p, acc).passed : false };
  };
  const list = [...people.entries()].sort((a, b) => a[1].name.localeCompare(b[1].name));
  return `<div class="stack">${head}
    <div class="hero" style="${C(m?.color || "lilac")}"><small style="font-weight:700">Join code</small><h2 class="joincode">${esc(c.join_code)}</h2>
      <p>Share this code with your learners. They open Ascent, go to <b>Settings › Classes</b>, and enter it. Path: <a href="#/path/${c.path}">${esc(m?.title || c.path)}</a>.</p></div>
    <section class="section"><h2>Progress (${list.length} learner${list.length === 1 ? "" : "s"})</h2>
      ${list.length ? `<div class="tablewrap"><table class="classtable"><thead><tr><th scope="col">Learner</th><th scope="col">Works ticked</th><th scope="col">Stages passed</th><th scope="col">Quiz average</th><th scope="col">Mastery</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>
        ${list.map(([uid, x]) => { const l = line(x); return `<tr><th scope="row">${esc(x.name)}</th><td>${x.done.size} of ${p?.works.length || "?"}</td><td>${l.passed} of ${p?.stages.length || "?"}</td><td>${l.avg == null ? "–" : pct(l.avg)}</td><td>${l.mastered ? "Yes" : "–"}</td>
          <td><button class="linkbtn" type="button" data-classremove="${uid}" data-cid="${c.id}">Remove</button></td></tr>`; }).join("")}</tbody></table></div>`
        : `<p class="muted">Nobody has joined yet. Share the code above.</p>`}</section>
    ${cls.confirmDelete === c.id ? `<div class="status warn"><b>Delete this class?</b> Learners keep their own progress; the class and its member list are removed. <span class="row"><button class="btn small" type="button" data-classdelete="${c.id}" data-confirm="1">Yes, delete</button><button class="btn small ghost" type="button" data-classdelete="${c.id}" data-confirm="0">Cancel</button></span></div>`
      : `<button class="btn ghost" type="button" data-classdelete="${c.id}" style="justify-self:start">Delete class</button>`}
  </div>`;
}
async function classAction(d) {
  const fail = e => toast(/relation|schema cache|function/i.test(e.message) ? "Classes open soon." : `Couldn't do that: ${e.message}`);
  if ("classcreate" in d) {
    const name = $("#cl-name").value.trim(); if (!name) return toast("Give the class a name");
    const { data, error } = await sb.from("classes").insert({ owner_id: auth.user.id, name, path: $("#cl-path").value }).select("id").single();
    if (error) return fail(error); location.hash = `#/class/${data.id}`; return;
  }
  if ("classjoin" in d) {
    const code = $("#cl-code").value.trim(); if (code.length !== 6) return toast("Join codes have 6 characters");
    const { data, error } = await sb.rpc("join_class", { code });
    if (error) return /No class/.test(error.message) ? toast("No class has that code. Check it with your teacher.") : fail(error);
    toast("You've joined the class"); location.hash = `#/class/${data}`; return;
  }
  if (d.classleave) { const { error } = await sb.from("class_members").delete().match({ class_id: d.classleave, user_id: auth.user.id }); if (error) return fail(error); toast("You've left the class"); location.hash = "#/classes"; return; }
  if (d.classremove) { const { error } = await sb.from("class_members").delete().match({ class_id: d.cid, user_id: d.classremove }); if (error) return fail(error); toast("Removed from the class"); refresh(); return; }
  if (d.classdelete) {
    if (d.confirm === "1") { const { error } = await sb.from("classes").delete().eq("id", d.classdelete); cls.confirmDelete = null; if (error) return fail(error); toast("Class deleted"); location.hash = "#/classes"; return; }
    cls.confirmDelete = d.confirm === "0" ? null : d.classdelete; refresh();
  }
}

// --- pilot survey: five quick questions, saved as a flag (category "survey") for Admin › Insights --
function surveyView() {
  const head = `<div class="crumbs"><a href="#/">Home</a>›<a href="#/settings">Settings</a>›<span>Pilot survey</span></div><h1>Pilot survey</h1>`;
  if (!sb || !auth.user) return `<div class="stack">${head}<p class="notice"><a href="#/signin">Sign in</a> to answer the survey, so we can match it to your progress.</p></div>`;
  const scale = (name, from, to, lo, hi) => `<div class="row" style="gap:6px;flex-wrap:wrap">${Array.from({ length: to - from + 1 }, (_, i) => from + i).map(n => `<label class="chip"><input type="radio" name="${name}" value="${n}"> ${n}</label>`).join("")}</div><small class="muted">${from} = ${lo}, ${to} = ${hi}</small>`;
  return `<div class="stack">${head}<p class="lede">Two minutes, five questions. Your answers help decide what to fix first.</p>
    <form id="survey" class="stack">
      <fieldset class="field"><legend>1. How useful has Ascent been for you so far?</legend>${scale("useful", 1, 5, "not useful", "very useful")}</fieldset>
      <div class="field"><label for="sv-path">2. Which path did you use most?</label><select id="sv-path"><option value="">None yet</option>${PATHS.map(p => `<option value="${p.slug}">${esc(p.title)}</option>`).join("")}</select></div>
      <div class="field"><label for="sv-good">3. What did you like most?</label><textarea id="sv-good" rows="3" maxlength="1000"></textarea></div>
      <div class="field"><label for="sv-bad">4. What was confusing or frustrating?</label><textarea id="sv-bad" rows="3" maxlength="1000"></textarea></div>
      <fieldset class="field"><legend>5. How likely are you to recommend Ascent to a friend?</legend>${scale("nps", 0, 10, "not at all likely", "extremely likely")}</fieldset>
      <button class="btn" type="submit" style="justify-self:start">Send answers</button></form></div>`;
}
document.addEventListener("submit", async e => {
  if (e.target.id !== "survey") return;
  e.preventDefault();
  const f = e.target, val = n => f.querySelector(`input[name="${n}"]:checked`)?.value || null;
  const a = { useful: val("useful"), path: $("#sv-path").value, good: $("#sv-good").value.trim(), bad: $("#sv-bad").value.trim(), nps: val("nps") };
  if (!a.useful && !a.nps && !a.good && !a.bad) return toast("Answer at least one question first");
  const { error } = await sb.from("flags").insert({ user_id: auth.user.id, path: "survey", category: "survey", note: JSON.stringify(a) });
  if (error) return toast(`Couldn't send: ${error.message}`);
  toast("Thank you! Your answers were sent."); location.hash = "#/";
});

// --- settings: appearance, the welcome tour, and resetting progress ------------------------
const THEMES = [["system", "Match my device"], ["light", "Light"], ["dark", "Dark"]];
const getTheme = () => { try { return localStorage.getItem("ascent-theme") || "system"; } catch { return "system"; } };
function setTheme(v) {
  try { localStorage.setItem("ascent-theme", v); } catch { /* storage blocked: this visit only */ }
  if (v === "system") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = v;
}
const resetting = { path: null };
function settingsView() {
  const th = getTheme(), r = resetting.path;
  return `<div class="stack">
    <div class="crumbs"><a href="#/">Home</a>›<span>Settings</span></div><h1>Settings</h1>
    <section class="section"><h2>Appearance</h2>
      <div class="levels" role="radiogroup" aria-label="Theme">${THEMES.map(([v, l]) => `<button type="button" role="radio" class="level${th === v ? " on" : ""}" aria-checked="${th === v}" data-theme-set="${v}">${l}</button>`).join("")}</div></section>
    <section class="section"><h2>Classes</h2><p>Teach a group with any path, or join your teacher's class with a code.</p>
      <a class="btn ghost" href="#/classes" style="justify-self:start">Open classes</a></section>
    <section class="section"><h2>Pilot survey</h2><p>Five quick questions about how Ascent is working for you.</p>
      <a class="btn ghost" href="#/survey" style="justify-self:start">Answer the survey</a></section>
    <section class="section"><h2>Getting started</h2><p>Take the short tour again, and pick new interests for your home page.</p>
      <button class="btn ghost" type="button" data-welcome style="justify-self:start">How Ascent works</button></section>
    <section class="section"><h2>Reset progress</h2>
      <p>Start a path again from the beginning: this clears its ticked works, quiz scores and stages you continued past. Badges and certificates for that path go too. ${auth.user ? "Your account and other paths aren't affected." : "You're not signed in, so this clears the progress kept in this browser."}</p>
      <div class="field"><label for="resetpath">What to reset</label><select id="resetpath"><option value="">Every path</option>${PATHS.map(p => `<option value="${p.slug}">${esc(p.title)}</option>`).join("")}</select></div>
      ${r === null ? `<button class="btn ghost" type="button" data-reset="ask" style="justify-self:start">Reset progress</button>`
        : `<div class="status warn"><b>Are you sure?</b> This clears ${r ? `your progress on ${esc(PATHS.find(p => p.slug === r)?.title || r)}` : "your progress on every path"}. It can't be undone.
          <span class="row"><button class="btn small" type="button" data-reset="yes">Yes, reset</button><button class="btn small ghost" type="button" data-reset="no">Cancel</button></span></div>`}
    </section>
    ${auth.user ? `<section class="section"><h2>Account</h2><p>Your name, sign-out and account deletion are on your <a href="#/account">account page</a>.</p></section>` : ""}
  </div>`;
}
async function resetProgress(path) {
  if (sb && auth.user) {
    const { error } = await sb.rpc("reset_my_progress", { p_path: path || null });
    if (error) return toast(/function|schema cache/i.test(error.message) ? "Reset isn't switched on yet: the site's admin needs to run week6.sql." : `Couldn't reset: ${error.message}`);
  }
  try {
    const key = { "ascent-progress": s => s.split(":")[0], "ascent-skips": s => s.split(":")[0] };
    for (const [k, f] of Object.entries(key)) localStorage.setItem(k, JSON.stringify(path ? JSON.parse(localStorage.getItem(k) || "[]").filter(s => f(s) !== path) : []));
    localStorage.setItem("ascent-attempts", JSON.stringify(path ? JSON.parse(localStorage.getItem("ascent-attempts") || "[]").filter(a => a.path !== path) : []));
    const rv = rvState(); for (const k of Object.keys(rv)) if (!path || k.startsWith(path + ":")) delete rv[k]; localStorage.setItem(RV.key, JSON.stringify(rv));
  } catch { /* storage blocked */ }
  await loadProgress();
  toast(path ? `Progress on ${PATHS.find(p => p.slug === path)?.title} has been reset` : "All your progress has been reset");
}

// --- one domain: its paths, then all its disciplines --------------------------------------
async function domainView(slug) {
  const D = DOMAINS.find(x => x.slug === slug); if (!D) return notFound();
  const [t, ix] = await Promise.all([loadTax(), loadIx(), liveStats(), loadStatus()]); atlas.t = t; atlas.lit = litCounts(t);
  const ps = PATHS.filter(p => p.doms.includes(slug)), ds = children(t, "d:" + slug).filter(showsField), T = touched();
  const free = m => ix[m.slug] ? ix[m.slug].f / ix[m.slug].w.length : 0;
  const start = ps.slice().sort((a, b) => ST_RANK[stOf(a.slug)] - ST_RANK[stOf(b.slug)] || free(b) - free(a)).slice(0, 3);
  dom.f = "all";
  const cards = await Promise.all(ps.map(async (m, i) => { const p = T.has(m.slug) ? await getPath(m.slug).catch(() => null) : null, n = p ? doneCount(m.slug, p.works) : 0, tot = p?.works.length || 0;
    return `<a class="card" href="#/path/${m.slug}" style="${C(m.color)}" data-i="${i}" data-st="${stOf(m.slug)}" data-free="${free(m) >= 0.6 ? 1 : 0}" data-title="${esc(m.title.toLowerCase())}">${ico(m.icon)}<div style="display:grid;gap:6px"><h2>${esc(m.title)}</h2>${stTag(m.slug)}${p ? `${bar(n, tot)}<small>${n} of ${tot} works done</small>` : `<small>${freeLine(ix, m.slug)}</small>`}</div></a>`; }));
  return `<div class="stack">
    <div class="crumbs"><a href="#/atlas">Explore</a>›<span>${esc(D.title)}</span></div>
    <div class="hero" style="${C(D.color)}">${ico(D.icon)}<h1>${esc(D.title)}</h1><p>${esc(D.blurb)} · ${ps.length} path${ps.length === 1 ? "" : "s"}</p></div>
    ${ps.length ? `<section><p class="label">Start here</p><div class="grid">${start.map(m => pathCard(m, freeLine(ix, m.slug))).join("")}</div></section>
    <section><p class="label">All paths in ${esc(D.short)}</p>
      <div class="row seg" role="group" aria-label="Filter paths">${[["all", "All"], ["ready", "Ready only"], ["free", "Mostly free"], ["az", "A–Z"]].map(([v, l], i) => `<button type="button" class="btn small ${i ? "ghost" : ""}" data-dfilt="${v}" aria-pressed="${!i}">${l}</button>`).join("")}</div>
      <input type="search" id="domq" placeholder="Filter these paths…" aria-label="Filter these paths" autocomplete="off" style="margin:10px 0">
      <div class="grid" id="dompaths">${cards.join("")}</div><p class="muted" id="domnone" hidden>No paths match. Try “All”.</p></section>`
      : `<p class="soon">Paths in this area are being written. See its subjects below in the meantime.</p>`}
    <section><p class="label">What's in this area</p><p class="muted small">Each subject shows the paths you can start, then the topics inside it.</p>${treeFilters()}<ul class="tree atlas">${ds.map(f => fieldRow(f)).join("") || `<li class="muted">No ready paths here yet.</li>`}</ul></section>
    ${legend()}
  </div>`;
}
// topic page filters: hide and sort the path cards in place
const dom = { f: "all" };
function filterDom() {
  const box = $("#dompaths"); if (!box) return;
  const q = ($("#domq")?.value || "").trim().toLowerCase(), cards = [...box.children];
  cards.sort((a, b) => dom.f === "az" ? a.dataset.title.localeCompare(b.dataset.title) : a.dataset.i - b.dataset.i).forEach(c => box.append(c));
  let shown = 0;
  for (const c of cards) { const ok = (!q || c.dataset.title.includes(q)) && (dom.f !== "ready" || c.dataset.st === "ready") && (dom.f !== "free" || c.dataset.free === "1"); c.hidden = !ok; shown += ok; }
  $("#domnone").hidden = !!shown;
}
async function pathView(slug) {
  const meta = PATHS.find(p => p.slug === slug); if (!meta) return notFound();
  const [p, t] = await Promise.all([getPath(slug), loadTax().catch(() => null), loadStatus()]);
  // related: paths on the same subject, then on a neighbouring one (same parent), then the same area; ready ones first
  const near = new Set(t ? meta.fields.flatMap(f => (t.ups[f] || []).flatMap(u => [u.p, ...(t.downs[u.p] || [])])) : []);
  const share = m => m.fields.filter(f => meta.fields.includes(f)).length * 3 + m.fields.filter(f => near.has(f)).length;
  const related = PATHS.filter(m => m.slug !== slug && (share(m) || m.doms.includes(meta.doms[0])))
    .sort((a, b) => share(b) - share(a) || ST_RANK[stOf(a.slug)] - ST_RANK[stOf(b.slug)]).slice(0, 4);
  const sections = p.blocks.filter(b => b.type === "section" && b.kind !== "internal");
  const about = sections.find(s => s.kind === "about"), goals = sections.find(s => s.kind === "goals");
  const prereq = sections.find(s => /^Before you start/i.test(s.title)); // science paths: what you need, before the climb
  const rest = sections.filter(s => s !== about && s !== goals && s !== prereq);
  const n = doneCount(slug, p.works), nx = nextWork(slug, p), sts = statuses(slug, p), fresh = !n && !visited().has(slug + ":warmup");
  const ab = splitAbout(about?.body || ""), go = splitGoals(goals?.body);
  // the long reading lives in closed dropdowns, so the stages and the start button come first
  const fold = (title, html, cls = "") => html ? `<details class="section fold ${cls}" data-fold="${esc(title)}"${foldOpen.get(slug)?.has(title) ? " open" : ""}><summary><h2>${esc(title)}</h2>${ico("chev", "i chev")}</summary><div class="txt">${html}</div></details>` : "";
  return `<div class="stack">
    <div class="crumbs"><a href="#/atlas">Explore</a>›${(a => a ? `<a href="#/area/${a.slug}">${esc(a.title)}</a>›` : "")(DOMAINS.find(a => a.slug === meta.doms[0]))}<span>${esc(p.title)}</span></div>
    <div style="display:grid;gap:12px"><h1>${esc(p.title)}</h1>
      <div class="pills"><span class="pill draft" id="trust">Draft · not yet endorsed</span><span class="pill">${n} of ${p.works.length} works done</span><span class="pill">${p.stages.length} stages</span></div>
      <div class="row"><a class="btn" href="#/path/${slug}/${fresh ? "start" : `work/${(nx || p.works[0]).id}`}">${ico("play")}${fresh ? "Take the first step" : nx ? `Continue: ${esc(nx.title)}` : "Review the path"}</a><a class="btn ghost" href="#/path/${slug}/map">${ico("tree")}Open the map</a>${sts[0]?.state !== "passed" ? `<a class="btn ghost" href="#/path/${slug}/placement">${ico("quiz")}Already know some? Take the placement test</a>` : ""}</div>
      ${n || touched().size ? "" : `<div class="howto" style="${C("lilac")}"><b>How a path works</b><span>${p.stages.length} stages, from beginner to expert, with about 4 works in each. You begin with a two-minute warm-up. After that, every work is a lesson that ends in a quick quiz. Score 70% across a stage to open the next one. Already know the basics? The placement test lets you skip ahead.</span></div>`}</div>
    ${go.skills.length ? `<section class="outcomes" aria-labelledby="outcomes-h"><h2 id="outcomes-h">By the end, you'll be able to</h2><ul>${go.skills.map(s => `<li>${inline(s)}</li>`).join("")}</ul></section>` : ""}
    <section><p class="label">Stages</p>
      <div class="stages">${p.stages.map(s => { const st = sts[s.index];
        return `<a class="card stage-card${st.state === "locked" ? " locked" : ""}" href="#/path/${slug}/stage/${s.num}" style="${C(stageColor(s))}">
        <span class="row" style="justify-content:space-between;align-items:center"><small><span class="stepno" aria-hidden="true">${s.num}</span>Stage ${s.num} of ${p.stages.length} · ${esc(s.level || "")}</small>${chip(st)}</span>
        <div style="display:grid;gap:6px"><h3>${esc(s.name)}</h3><small>${inline(s.intent || "")}</small><div class="dots">${s.works.map(w => `<i class="${isDone(slug, w.id) ? "on" : ""}"></i>`).join("")}</div></div></a>`; }).join("")}</div>
      ${(m => `<a class="card mastery-card${m.ready ? "" : " locked"}" href="#/path/${slug}/${m.passed ? "certificate" : "mastery"}" style="${C(meta.color)}">
        <span class="row" style="justify-content:space-between;align-items:center"><small>Final · Mastery</small>${m.passed ? '<span class="chip ok">Earned</span>' : ""}</span>
        <div style="display:grid;gap:6px"><h3>${ico("trophy")} Mastery check</h3><small>${m.passed ? "Certificate earned: see it" : m.ready ? `Ready: take the grand quiz (${pct(MASTERY_MARK)} to pass)` : `Pass all ${p.stages.length} stages to unlock: ${m.left} to go`}</small></div></a>`)(mastery(slug, p))}
    </section>
    <section class="folds"><p class="label">About this path</p>
    ${fold(about ? about.title : "About", md([p.lede, p.note, ab.text].filter(Boolean).join("\n\n")), /!\[/.test(ab.text) ? "about with-img" : "about")}
    ${fold("Did you know?", ab.trivia && md(ab.trivia), "trivia")}
    ${fold("Timeline", ab.timeline && md(ab.timeline), "timeline")}
    ${prereq ? fold(prereq.title, md(prereq.body), "prereq") : ""}
    ${go.rest ? fold("How this path is measured", md(go.rest), "goals") : ""}
    ${rest.map(s => fold(s.title, md(s.body, { linkPaths: s.kind === "branches", here: slug }))).join("")}
    </section>
    <section class="research" data-research="${slug}" data-q="${esc(p.title)}"></section>
    ${related.length ? `<section><p class="label">If you like ${esc(p.title)}</p><div class="grid">${related.map(m => pathCard(m, share(m) ? "A closely related subject" : `Also in ${esc(DOMAINS.find(a => a.slug === meta.doms[0])?.short || "this area")}`)).join("")}</div></section>` : ""}
  </div>`;
}
// which dropdowns are open on each path page, so going back restores the same page
const foldOpen = new Map();
document.addEventListener("toggle", e => {
  const f = e.target; if (!f.matches?.("details.fold")) return;
  const slug = (location.hash.match(/^#\/path\/([\w-]+)$/) || [])[1]; if (!slug) return;
  const set = foldOpen.get(slug) || new Set(); f.open ? set.add(f.dataset.fold) : set.delete(f.dataset.fold); foldOpen.set(slug, set);
}, true);
// split a path's "About" section into its prose, its trivia list and its timeline
function splitAbout(body) {
  const out = { text: [], trivia: [], timeline: [] }; let cur = "text";
  for (const l of body.split("\n")) {
    if (l.trim() === "**Trivia**") { cur = "trivia"; continue; }
    if (/^#{2,4}\s*Timeline\s*$/i.test(l.trim())) { cur = "timeline"; continue; }
    out[cur].push(l);
  }
  return { text: out.text.join("\n").trim(), trivia: out.trivia.join("\n").trim(), timeline: out.timeline.join("\n").trim() };
}

// --- the warm-up: a path's first two minutes, a short story and one question (data/warmups.json) ---
let warmP = null;
const loadWarm = () => warmP ||= fetch("data/warmups.json?v=37").then(r => { if (!r.ok) throw new Error("The first step didn't load."); return r.json(); }).catch(e => { warmP = null; throw e; });
async function warmView(slug) {
  if (!PATHS.some(m => m.slug === slug)) return notFound();
  const [p, all] = await Promise.all([getPath(slug), loadWarm()]), w = all[slug]; if (!w) return notFound();
  return `<div class="stack steppage"><div class="stephead"><a class="close" href="#/path/${slug}" aria-label="Back to ${esc(p.title)}">${ico("x")}</a>
      <div class="stepbar"><i class="on" style="background:var(--mint-ink)"></i><i id="warm2"></i></div></div>
    <div class="stack" id="warm"><h1>${esc(w.h)}</h1><p class="lede warmtxt">${esc(w.s)}</p><button class="btn wide" type="button" data-warmq>Try a question</button></div></div>`;
}
async function warmQuestion(slug) {
  const p = await getPath(slug), w = (await loadWarm())[slug], box = $("#warm"); if (!box) return;
  $("#warm2").style.background = "var(--mint-ink)";
  const quiz = [{ kind: "mc", q: w.q, opts: w.o.map((text, k) => ({ text, ok: !k })), why: "" }];
  runQuiz(box, { slug, p, w: { quiz, stage: p.stages[0] }, noRecord: true, onDone: async () => {
    markVisited(`${slug}:warmup`);
    const nx = nextWork(slug, p) || p.works[0], free = { free: ", free", "free-and-paid": ", partly free" }[nx.access.key] || "", alt = await freeBox(slug, nx);
    box.innerHTML = `<div class="qresult" style="${C("mint")}"><span class="medal small">${ico("check")}</span><h1>You've started ${esc(p.title)}</h1>
        <p>Next: <b>${esc(nx.title)}</b>${/[?!.]$/.test(nx.title) ? "" : "."} ${esc(VERB[nx.type])}${nx.length ? `, ${esc(nx.length)}` : ""}${free}.</p></div>
      <a class="btn wide" href="#/path/${slug}/work/${nx.id}">Go to your first lesson</a>${alt}<a class="linkbtn" href="#/path/${slug}">See the whole path</a>`;
    box.querySelector("h1").tabIndex = -1; box.querySelector("h1").focus();
  } });
  box.querySelector("[data-opt]")?.focus({ preventScroll: true });
}

async function stageView(slug, num) {
  const p = await getPath(slug); const s = p.stages[num - 1]; if (!s) return notFound();
  const color = stageColor(s), d = doneCount(slug, s.works), st = statuses(slug, p)[s.index];
  return `<div class="stack">
    <div class="crumbs"><a href="#/">Home</a>›<a href="#/path/${slug}">${esc(p.title)}</a>›<span>Stage ${s.num}</span></div>
    <div class="hero" style="${C(color)}"><span class="row" style="justify-content:space-between;align-items:center"><small style="font-weight:700">Stage ${s.num} · Level: ${esc(s.level || "")} · ${d} of ${s.works.length} done</small>${chip(st)}</span><h1>${esc(s.name)}</h1><p>${inline(s.intent || "")}</p>${bar(d, s.works.length)}</div>
    ${stageBox(slug, p, s, st)}${await stageFree(slug, s)}
    ${s.intro ? `<div class="txt">${md(s.intro)}</div>` : ""}
    <section><p class="label">Works in this stage</p><div class="worklist">${s.works.map(w => `<a class="work${isDone(slug, w.id) ? " isdone" : ""}" href="#/path/${slug}/work/${w.id}">
      <span class="ic" style="${C(color)}">${ico(w.type)}</span><span><b>${esc(w.title)}${accessBadge(w.access)}</b><span>${esc([VERB[w.type], w.creator, w.length].filter(Boolean).join(" · "))}</span></span>
      ${isDone(slug, w.id) ? `<span class="tick" title="${DONE_VERB[w.type]}">${ico("check")}</span>` : ico("chev")}</a>`).join("")}</div></section>
    ${s.extras.map(x => `<section class="layer"><span class="tag" style="${C(color)}">${esc(x.title)}</span><div class="txt">${md(x.body)}</div>${/^Scholar challenge/i.test(x.title) ? `<div class="stack essaybox" data-essay="stage-${s.num}"></div>` : ""}</section>`).join("")}
    <a class="btn ghost" href="#/path/${slug}/map" style="justify-self:start">${ico("tree")}See it on the map</a>
  </div>`;
}

// What the learner needs to know about passing this stage, and the continue-anyway choice.
const confirming = new Set();
function stageBox(slug, p, s, st) {
  const quizLine = st.quizzes ? `Quizzes taken: ${st.taken} of ${st.quizzes} · score so far ${st.taken ? pct(st.pct) : "–"} · pass mark ${pct(PASS_MARK)}` : "This stage has no quizzes: tick every work to pass it.";
  const prev = p.stages[s.index - 1];
  if (st.state === "passed") return `<div class="status ok"><b>Stage passed${st.quizzes ? ` with ${pct(st.pct)}` : ""}.</b> ${p.stages[s.index + 1] ? `Stage ${s.num + 1} is open.` : "You've finished the path's stages."}</div>`;
  if (st.state === "locked") return `<div class="status lock"><b>Locked.</b> Finish Stage ${prev.num} first, or choose to continue anyway on its page. You can still look around.</div>`;
  if (st.state === "notfinished") return `<div class="status warn"><b>Not finished.</b> You continued past this stage without passing it. Come back and raise your quiz score to ${pct(PASS_MARK)} to complete it. ${quizLine}.</div>`;
  if (st.state === "failed") {
    const weak = s.works.filter(w => w.quiz.length && best(slug, w.id) && best(slug, w.id).score / best(slug, w.id).total < PASS_MARK);
    return `<div class="status warn"><b>You haven't finished this stage properly yet.</b> Your score across its quizzes is ${pct(st.pct)}; the pass mark is ${pct(PASS_MARK)}.
      ${weak.length ? `<span>Retry these: ${weak.map(w => `<a href="#/path/${slug}/work/${w.id}">${esc(w.title)}</a>`).join(", ")}.</span>` : ""}
      ${p.stages[s.index + 1] ? (confirming.has(`${slug}:${s.num}`)
        ? `<span><b>Are you sure?</b> Later stages build on this one. Stage ${s.num} will stay marked "Not finished", and the Mastery certificate stays locked until you pass it.</span>
           <span class="row"><button class="btn small" type="button" data-skip="${s.num}" data-confirm="1">Yes, continue anyway</button><button class="btn small ghost" type="button" data-skip="${s.num}" data-confirm="0">Stay and retry</button></span>`
        : `<span class="row"><button class="btn small ghost" type="button" data-skip="${s.num}">Continue anyway</button></span>`) : ""}</div>`;
  }
  return `<div class="status"><b>To pass this stage:</b> score ${pct(PASS_MARK)} or more across its quizzes. ${quizLine}</div>`;
}

// --- a work is a short lesson: a path of steps, each on its own screen ----------------
// Visited steps are a per-browser convenience; ticks and quiz scores are the real record.
const VISITED = "ascent-visited";
const visited = () => { try { return new Set(JSON.parse(localStorage.getItem(VISITED) || "[]")); } catch { return new Set(); } };
const markVisited = k => { try { const s = visited(); s.add(k); localStorage.setItem(VISITED, JSON.stringify([...s])); } catch { /* storage blocked */ } };
const layerOf = (w, name) => w.layers.find(l => l.name === name);

function lessonSteps(slug, w) {
  const v = visited(), k = s => `${slug}:${w.id}:${s}`, b = best(slug, w.id);
  const steps = [];
  if (layerOf(w, "Introduction")) steps.push({ id: "story", title: "The story", sub: "Who made it, and why it matters", icon: "play", done: v.has(k("story")) });
  steps.push({ id: "get", title: GET_TITLE[w.type] || "Get it", sub: w.length ? `${w.length} · where to find it` : "Where to find it", icon: w.type, done: isDone(slug, w.id) });
  if (layerOf(w, "Understand")) steps.push({ id: "understand", title: "Understand", sub: "Context and a guide", icon: "eye", done: v.has(k("understand")) });
  if (layerOf(w, "Analyse")) steps.push({ id: "analyse", title: "Analyse", sub: "Themes and debates", icon: "layers", done: v.has(k("analyse")) });
  if (w.quiz.length) steps.push({ id: "quiz", title: "Quiz", sub: `${w.quiz.length} questions${b ? ` · best ${b.score} of ${b.total}` : ""}`, icon: "quiz", done: !!b && b.score / b.total >= PASS_MARK });
  if (layerOf(w, "Scholar")) steps.push({ id: "scholar", title: "Go deeper", sub: "Optional: scholarship and an essay question", icon: "course", done: v.has(k("scholar")), optional: true });
  return steps;
}

async function workView(slug, id) {
  const p = await getPath(slug); const w = p.works.find(x => x.id === id); if (!w) return notFound();
  const s = w.stage, i = p.works.indexOf(w), next = p.works[i + 1];
  const steps = lessonSteps(slug, w), nextStep = steps.find(x => !x.done && !x.optional);
  const facts = [VERB[w.type], w.creator, w.year, w.length].filter(Boolean).join(" · ");
  const color = stageColor(s);
  return `<div class="stack lesson">
    <div class="crumbs"><a href="#/path/${slug}">${esc(p.title)}</a>›<a href="#/path/${slug}/stage/${s.num}">Stage ${s.num}</a></div>
    <div class="hero" style="${C(color)}"><span class="blob">${ico(w.type)}</span><small style="font-weight:700">${esc(facts)}</small><h1>${esc(w.title)}${accessBadge(w.access)}</h1>${mediaHero(slug, w)}${await poiLinksForWork(w)}</div>
    ${await freeBox(slug, w)}
    ${statuses(slug, p)[s.index].state === "locked" ? `<div class="status lock"><b>This work is in a locked stage.</b> You can explore it, but Stage ${s.num} opens properly once Stage ${s.num - 1} is passed.</div>` : ""}
    <ol class="steps" aria-label="Lesson steps">${steps.map((st, k) => {
      const href = st.id === "story" ? "" : `#/path/${slug}/work/${w.id}/${st.id}`, cur = st === nextStep;
      const inner = `<span class="node-c${st.done ? " done" : ""}${cur ? " cur" : ""}" style="${st.done || cur ? C(color) : ""}">${ico(st.done ? "check" : st.icon)}</span><span class="st-t"><b>${esc(st.title)}</b><small>${esc(st.sub)}</small>${cur ? `<span class="go-pill">${k === 0 ? "Start" : "Next"}</span>` : ""}</span>`;
      return `<li class="step s${k % 2}${st.optional ? " opt" : ""}">${st.id === "story" ? `<button type="button" data-story="${w.id}">${inner}</button>` : `<a href="${href}">${inner}</a>`}</li>`; }).join("")}</ol>
    ${/^reading current research/i.test(w.title) ? `<section class="research" data-research="${slug}" data-q="${esc(p.title)}"></section>` : ""}
    ${next ? `<a class="nextwork" href="#/path/${slug}/work/${next.id}"><small>Next work</small><b>${esc(next.title)}</b>${ico("chev")}</a>` : ""}
    <button class="linkbtn" type="button" data-report="${w.id}">Report a problem with this work</button>
  </div>`;
}

async function stepView(slug, id, step) {
  const p = await getPath(slug); const w = p.works.find(x => x.id === id); if (!w) return notFound();
  const steps = lessonSteps(slug, w), k = steps.findIndex(x => x.id === step); if (k < 0) return notFound();
  if (["understand", "analyse", "scholar"].includes(step)) markVisited(`${slug}:${w.id}:${step}`);
  const after = steps.slice(k + 1).find(x => x.id !== "story");
  const back = `#/path/${slug}/work/${w.id}`, color = stageColor(w.stage);
  const head = `<div class="stephead"><a class="close" href="${back}" aria-label="Back to the lesson">${ico("x")}</a>
    <div class="stepbar">${steps.map((x, j) => `<i class="${j <= k ? "on" : ""}" style="${j <= k ? `background:var(--${color}-ink)` : ""}"></i>`).join("")}</div></div>`;
  const foot = (cls = "btn wide") => (after ? `<a class="${cls}" href="#/path/${slug}/work/${w.id}/${after.id}">Continue: ${esc(after.title)}</a>` : `<a class="${cls}" href="${back}">Back to the lesson</a>`)
    + `<button class="linkbtn" type="button" data-report="${w.id}">Report a problem</button>`;
  if (step === "quiz") return `<div class="stack steppage">${head}<div class="quizrun" data-quizrun="${w.id}"></div></div>`;
  if (step === "get") {
    const done = isDone(slug, w.id), yt = ytEmbed(w.link);
    const main = done ? "next" : w.link && !yt ? "open" : "done", cls = k => k === main ? "btn wide" : "btn wide ghost"; // one main button at a time
    return `<div class="stack steppage">${head}<p class="kick" style="color:var(--${color}-ink)">${esc(steps[k].title)}</p><h1>${esc(w.title)}</h1>${yt ? ytPlayer(w) + ytOpen(w) : openBtn(w, cls("open"))}
      <div class="getcard">${[["Length", esc(w.length)], ["Edition", w.edition && inline(w.edition)], ["Where to get it", w.access.note && `${accessBadge(w.access)} ${inline(w.access.note)}`], ["Note", w.note && inline(w.note)]].filter(([, v]) => v).map(([t, v]) => `<div><small>${t}</small><p>${v}</p></div>`).join("")}</div>
      ${await freeBox(slug, w)}${planCard(slug, w)}
      <p class="muted">Take your time with it. Come back and tick it off when you've finished.</p>
      <button class="${cls("done")} donebtn" type="button" data-done="${w.id}" aria-pressed="${done}">${done ? ico("check") + DONE_VERB[w.type] : `I've finished it: mark as ${DONE_VERB[w.type].toLowerCase()}`}</button>
      ${foot(done ? "btn wide" : "linkbtn")}</div>`;
  }
  const name = { understand: "Understand", analyse: "Analyse", scholar: "Scholar" }[step];
  return `<div class="stack steppage">${head}<p class="kick" style="color:var(--${color}-ink)">${esc(steps[k].title)}</p><h1>${esc(w.title)}</h1>
    <div class="txt">${md(layerOf(w, name).body)}</div>${foot()}</div>`;
}

// --- the map: depth gauge, stages, works, side branches and bridges ---------------
const mapOpen = new Map(); // slug -> Set of open stage numbers
function parseBranches(p) {
  const sec = p.blocks.find(b => b.type === "section" && /side branches/i.test(b.title));
  if (!sec) return [];
  return sec.body.split("\n").filter(l => /^\|/.test(l) && !/^\|\s*-/.test(l)).slice(1).map(l => {
    const [name, after, works] = l.split("|").slice(1).map(c => c.trim());
    return { name, after: +(after.match(/\d+/)?.[0] || 0), works };
  });
}
function parseBridges(p) {
  const sec = p.blocks.find(b => b.type === "section" && /bridges/i.test(b.title));
  if (!sec) return [];
  return sec.body.split("\n").map(l => l.match(/^- \*\*(.+?):\*\*\s*(.*)$/)).filter(Boolean).map(m => ({ name: m[1], text: m[2] }));
}
async function mapView(slug) {
  const p = await getPath(slug), meta = PATHS.find(x => x.slug === slug);
  const branches = parseBranches(p), bridges = parseBridges(p);
  const nx = nextWork(slug, p), here = nx ? nx.stage.index : p.stages.length - 1;
  if (!mapOpen.has(slug)) mapOpen.set(slug, new Set([here + 1]));
  const open = mapOpen.get(slug), n = doneCount(slug, p.works), sts = statuses(slug, p);
  return `<div class="stack">
    <div class="crumbs"><a href="#/">Home</a>›<a href="#/path/${slug}">${esc(p.title)}</a>›<span>Map</span></div>
    <div><h1>Your map</h1><p class="muted">How deep you've gone, what's left, and the side roads you can take.</p></div>
    <div class="mapgrid">
      <aside class="stack" style="gap:14px">
        <div class="gauge"><p class="label" style="margin:0">How deep you are</p><h2>${esc(p.stages[here].level || "")}</h2>
          <div class="levels">${p.stages.map((s, i) => `<i class="${i < here ? "on" : i === here ? "here" : ""}"></i>`).join("")}</div>
          <div class="lvlnames">${p.stages.map(s => `<span>${esc(s.level || "")}</span>`).join("")}</div>
          <div class="mstats"><div style="${C("mint")}"><b>${n}</b><span>works done</span></div><div style="${C("lilac")}"><b>${p.works.length - n}</b><span>left on the path</span></div><div style="${C("peach")}"><b>${branches.length}</b><span>side branches</span></div></div>
        </div>
        <div class="legend"><span><i style="background:var(--mint-ink)"></i>Done</span><span><i style="background:var(--lilac-ink)"></i>You are here</span><span><i class="dash"></i>Side branch</span></div>
        <div class="row"><button class="btn small ghost" type="button" data-expand="all">Expand all</button><button class="btn small ghost" type="button" data-expand="none">Collapse all</button></div>
      </aside>
      <ul class="tree" aria-label="Path map"><li><span class="node root" style="${C(meta.color)}"><span class="ni">${ico(meta.icon)}</span><span><b>${esc(p.title)}</b><small>${p.stages.length} stages · ${p.works.length} works</small></span></span>
        <ul>${p.stages.map(s => { const ex = open.has(s.num), d = doneCount(slug, s.works), st = sts[s.index];
          const side = branches.filter(b => b.after === s.num);
          return `<li><button class="node${st.state === "locked" ? " lockd" : ""}" type="button" style="${C(stageColor(s))}" data-toggle="${s.num}" aria-expanded="${ex}">
            <span class="ni">${ico(st.state === "passed" ? "check" : st.state === "locked" ? "lock" : "spark")}</span><span><b>Stage ${s.num}: ${esc(s.name)}</b><small>${CHIP[st.state][1] ? CHIP[st.state][1] + " · " : ""}${d} of ${s.works.length} done · ${esc(s.level || "")}${side.length ? ` · ${side.length} side branch${side.length > 1 ? "es" : ""}` : ""}</small></span>${ico("chev", "i chev")}</button>
            ${ex ? `<ul>${s.works.map(w => { const dn = isDone(slug, w.id), at = w === nx;
              return `<li><a class="node wn${dn ? " done" : ""}${at ? " here" : ""}" href="#/path/${slug}/work/${w.id}"><span class="ni" style="${C(stageColor(s))}">${ico(dn ? "check" : w.type)}</span><span><b>${esc(w.title)}</b><small>${esc([w.creator, w.length].filter(Boolean).join(" · "))}${at ? " · you are here" : ""}</small></span></a></li>`; }).join("")}
              ${side.map(b => `<li class="br"><span class="node branch" style="color:var(--${stageColor(s)}-ink)"><span class="ni" style="${C(stageColor(s))}">${ico("branch")}</span><span><b>${linkPathNames(esc(b.name), slug)}</b><small>Side branch · ${inline(b.works)}</small></span></span></li>`).join("")}</ul>` : ""}</li>`; }).join("")}
          ${bridges.length ? `<li class="br"><span class="node branch" style="color:var(--muted)"><span class="ni">${ico("link")}</span><span><b>Bridges to other subjects</b><small>Where this path connects</small></span></span>
            <ul>${bridges.map(b => `<li class="br"><span class="node branch" style="color:var(--sky-ink)"><span class="ni" style="${C("sky")}">${ico("link")}</span><span><b>${linkPathNames(esc(b.name), slug)}</b><small>${inline(b.text)}</small></span></span></li>`).join("")}</ul></li>` : ""}
        </ul></li></ul>
    </div>
  </div>`;
}

// --- quiz: one question at a time, check, then a feedback bar ---------------------------
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
async function mountQuizRun(slug) {
  const box = $("[data-quizrun]"); if (!box) return;
  const p = await getPath(slug); const w = p.works.find(x => x.id === box.dataset.quizrun);
  runQuiz(box, { slug, p, w });
}
function runQuiz(box, ctx) {
  const { slug, p, w } = ctx, qs = w.quiz, color = stageColor(w.stage);
  let i = 0, right = 0, combo = 0;
  const show = () => {
    const q = qs[i], opts = q.kind === "mc" ? shuffle(q.opts) : []; // options are written correct-first, so shuffle them
    box.innerHTML = `${qs.length > 1 ? `<div class="qprog"><i style="width:${(i / qs.length) * 100}%;background:var(--${color}-ink)"></i></div>` : ""}
      <div class="qcard"><span class="kind">${q.kind === "mc" ? "Choose the answer" : "Fill in the blank"}${qs.length > 1 ? ` · ${i + 1} of ${qs.length}` : ""}</span>${q.from ? `<span class="from">About: ${esc(q.from)}</span>` : ""}
        <h2 class="qt">${q.kind === "mc" ? inline(q.q) : inline(q.q).replace(/_{3,}|<strong>_<\/strong>|<em>_<\/em>/, '<input type="text" id="blank" aria-label="Your answer" autocomplete="off" spellcheck="false">')}</h2>
        ${q.kind === "mc" ? `<div class="opts">${opts.map((o, k) => `<button type="button" data-opt="${k}">${inline(o.text)}</button>`).join("")}</div>` : ""}</div>
      <div class="qfoot"><button class="btn wide" type="button" data-check disabled>Check</button></div>`;
    const check = box.querySelector("[data-check]");
    let pick = null;
    box.querySelectorAll("[data-opt]").forEach(b => b.addEventListener("click", () => {
      box.querySelectorAll("[data-opt]").forEach(x => x.classList.remove("picked")); b.classList.add("picked"); pick = +b.dataset.opt; check.disabled = false; }));
    const inp = box.querySelector("#blank");
    if (inp) { inp.addEventListener("input", () => (check.disabled = !inp.value.trim())); inp.addEventListener("keydown", e => { if (e.key === "Enter" && inp.value.trim()) check.click(); }); setTimeout(() => inp.focus(), 50); }
    check.addEventListener("click", () => {
      const ok = q.kind === "mc" ? opts[pick].ok : blankOk(q, inp.value);
      if (ok) { right++; combo++; addXp(XP.right); } else combo = 0;
      ctx.onAnswer?.(q, ok);
      const shown = q.kind === "mc" ? inline(q.opts.find(o => o.ok).text) : esc(q.shown);
      box.querySelectorAll("[data-opt]").forEach((b, k) => { b.disabled = true; if (opts[k].ok) b.classList.add("right"); else if (k === pick) b.classList.add("wrong"); });
      if (inp) { inp.disabled = true; inp.classList.add(ok ? "right" : "wrong"); }
      if (!ok) box.querySelector(".qcard").classList.add("shake");
      box.querySelector(".qfoot").outerHTML = `<div class="qfoot fb ${ok ? "ok" : "no"}"><div><b>${ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : "Not quite."}</b>${ok && combo >= 3 ? ` <span class="combo">${ico("flame")}${combo} in a row</span>` : ""} ${ok ? "" : `The answer is “${shown}”. `}${inline(q.why)}</div>
        <button class="btn wide" type="button" data-nextq>${i + 1 < qs.length || qs.length === 1 ? "Continue" : "See your result"}</button></div>`;
      const nx = box.querySelector("[data-nextq]"); nx.focus();
      nx.addEventListener("click", () => { i++; i < qs.length ? show() : finish(); });
    });
  };
  const finish = async () => {
    if (ctx.noRecord) return ctx.onDone(right / qs.length >= PASS_MARK, right);
    const before = statuses(slug, p)[w.stage.index].state;
    box.innerHTML = `<div class="qprog"><i style="width:100%;background:var(--${color}-ink)"></i></div><p class="status">Saving your result…</p>`;
    let pass;
    try { pass = await recordAttempt(slug, w.id, right, qs.length, ctx.mark); }
    catch (err) { box.innerHTML = `<p class="status warn">${right} of ${qs.length} right, but your score couldn't be saved: ${esc(err.message)}</p>`; return; }
    if (pass) addXp(XP.pass);
    if (ctx.onDone) return ctx.onDone(pass, right);
    if (pass && !isDone(slug, w.id)) await setDone(slug, w.id, true).catch(() => {});
    const after = statuses(slug, p)[w.stage.index], i2 = p.works.indexOf(w), nextW = p.works[i2 + 1];
    box.innerHTML = `<div class="qresult ${pass ? "pass" : "fail"}" style="${pass ? C(color) : ""}">
      <span class="medal small">${ico(pass ? "check" : "quiz")}</span>
      <h1>${right} of ${qs.length}</h1><p>${pass ? "Passed, and ticked off. Well done." : `You haven't finished this work properly yet. The pass mark is ${pct(PASS_MARK)}.`}</p>
      <div class="stats"><span><small>XP earned</small><b>+${right * XP.right + (pass ? XP.pass : 0)}</b></span><span><small>Accuracy</small><b>${pct(right / qs.length)}</b></span><span><small>Streak</small><b>${streakOf()} day${streakOf() === 1 ? "" : "s"}</b></span></div></div>
      <div class="stack" style="gap:10px">
        ${pass ? (nextW ? `<a class="btn wide" href="#/path/${slug}/work/${nextW.id}">Next work: ${esc(nextW.title)}</a>` : "") : `<button class="btn wide" type="button" data-retryquiz>Try again</button>`}
        ${!pass && after.state === "failed" ? `<a class="btn wide ghost" href="#/path/${slug}/stage/${w.stage.num}">See your options for this stage</a>` : ""}
        <a class="btn wide ghost" href="#/path/${slug}/work/${w.id}">Back to the lesson</a></div>`;
    box.querySelector("[data-retryquiz]")?.addEventListener("click", () => runQuiz(box, ctx));
    if (after.state === "passed" && before !== "passed") celebrate(slug, p, w.stage, after);
  };
  show();
}

// --- placement test: 4 questions per stage, in order; 3 of 4 passes the stage -------
// Stops at the first stage not passed. Passed sections are saved as quiz attempts
// (work id "placement-s<N>"), which status.js counts as passing that stage.
const PLACE_Q = 4;
// Questions about how to use the path ("How does the path suggest using it?", "What does it
// cost?") only make sense inside a lesson, so placement and mastery quizzes leave them out.
const LESSON_ONLY = /\b((how|why|when|where|which) (does|part does|book does) the path|the path (suggests?|places?|says|include)|does the path|according to the path|(in|on) this path|the task|the exercise|does (it|the \w+) cost|best way to use)\b/i;
function placementSample(s, n = PLACE_Q) {
  // round-robin over the stage's works so the questions cover as many works as possible;
  // each question remembers its work, so "Who presents it?" says what "it" is
  const pools = shuffle(s.works.filter(w => w.quiz.length)).map(w => shuffle(w.quiz.filter(q => !LESSON_ONLY.test(q.q))).map(q => ({ ...q, from: w.title }))), out = [];
  for (let r = 0; out.length < n && pools.some(q => q[r]); r++) pools.forEach(q => q[r] && out.length < n && out.push(q[r]));
  return out;
}
async function placementView(slug) {
  const meta = PATHS.find(p => p.slug === slug); if (!meta) return notFound();
  const p = await getPath(slug);
  return `<div class="stack">
    <div class="crumbs"><a href="#/">Home</a>›<a href="#/path/${slug}">${esc(p.title)}</a>›<span>Placement test</span></div>
    <div data-placement="${slug}"><div class="hero" style="${C(meta.color)}"><h1>Placement test</h1>
      <p>Already know some ${esc(p.title.toLowerCase())}? Answer ${PLACE_Q} questions for each stage, starting with Stage 1. Get ${Math.ceil(PLACE_Q * PASS_MARK)} of ${PLACE_Q} right and that stage counts as passed, so you can skip ahead. The test stops at the first stage you don't pass, and you can take it again any time.</p>
      <button class="btn" type="button" data-placestart>${ico("play")}Start</button></div></div></div>`;
}
async function mountPlacement(slug) {
  const root = $("[data-placement]"); if (!root) return;
  const p = await getPath(slug);
  const startAt = Math.max(0, statuses(slug, p).findIndex(st => st.state !== "passed"));
  const runStage = i => {
    const s = p.stages[i], qs = placementSample(s);
    if (!qs.length) return result(i);
    root.innerHTML = `<p class="label">Placement test · Stage ${s.num} of ${p.stages.length}: ${esc(s.name)}</p><div class="quizrun"></div>`;
    runQuiz(root.querySelector(".quizrun"), { slug, p, w: { id: placementId(s.num), quiz: qs, stage: s },
      onDone: pass => pass && i + 1 < p.stages.length ? runStage(i + 1) : result(pass ? i + 1 : i) });
  };
  const result = n => {
    const s = p.stages[n];
    root.innerHTML = `<div class="qresult${n ? " pass" : ""}" style="${n ? C(stageColor(p.stages[n - 1])) : ""}">
      <span class="medal small">${ico(n ? "check" : "quiz")}</span>
      <h1>${s ? `Start at Stage ${s.num}` : "All stages passed"}</h1>
      <p>${n ? `You placed out of ${n === 1 ? "Stage 1" : `Stages 1 to ${n}`}.` : "Stage 1 is the right place to begin."} ${s ? `Stage ${s.num}, ${esc(s.name)}, is waiting for you.` : "You can still read any work you like."}</p></div>
      <div class="stack" style="gap:10px">${s ? `<a class="btn wide" href="#/path/${slug}/stage/${s.num}">Go to Stage ${s.num}</a>` : ""}<a class="btn wide ghost" href="#/path/${slug}">Back to the path</a></div>`;
  };
  if (startAt >= p.stages.length) return result(p.stages.length);
  root.querySelector("[data-placestart]")?.addEventListener("click", () => runStage(startAt));
}

// --- mastery: the grand quiz (40 questions across every stage, 80%) and the certificate ----
// Saved as a quiz attempt with work id "mastery"; status.js masteryState() decides.
const MASTERY_Q = 40;
const mastery = (slug, p) => masteryState(p, accOf(slug));
function masterySample(p) {
  // spread the questions across the stages, in order, so the quiz climbs like the path
  const per = p.stages.map((s, i) => Math.floor(MASTERY_Q / p.stages.length) + (i < MASTERY_Q % p.stages.length ? 1 : 0));
  return p.stages.flatMap((s, i) => placementSample(s, per[i]));
}
async function masteryView(slug) {
  const meta = PATHS.find(x => x.slug === slug); if (!meta) return notFound();
  const p = await getPath(slug), m = mastery(slug, p), b = m.best;
  return `<div class="stack">
    <div class="crumbs"><a href="#/">Home</a>›<a href="#/path/${slug}">${esc(p.title)}</a>›<span>Mastery check</span></div>
    <div data-mastery="${slug}"><div class="hero" style="${C(meta.color)}"><span class="medal small">${ico("trophy")}</span><h1>Mastery check: ${esc(p.title)}</h1>
      <p>The grand quiz: ${MASTERY_Q} questions from all ${p.stages.length} stages, getting harder as it goes. Score ${pct(MASTERY_MARK)} to earn your certificate. You can retake it as often as you like.</p>
      ${b ? `<p><b>Your best so far: ${b.score} of ${b.total} (${pct(b.score / b.total)}).</b></p>` : ""}
      ${m.passed ? `<a class="btn" href="#/path/${slug}/certificate">${ico("trophy")}See your certificate</a><button class="btn ghost" type="button" data-masterystart>Take it again</button>`
        : m.ready ? `<button class="btn" type="button" data-masterystart>${ico("play")}Start the grand quiz</button>`
        : `<div class="status lock"><b>Pass every stage first.</b> Still to do: ${m.leftStages.map(s => `<a href="#/path/${slug}/stage/${s.num}">Stage ${s.num}, ${esc(s.name)}</a>`).join("; ")}. Already know them? <a href="#/path/${slug}/placement">Take the placement test</a>.</div>`}
    </div></div>
    <section class="section"><h2>Capstone essay</h2><p>Full mastery also needs a capstone essay, marked by a reviewer. Choose one of the questions from the last stage's Scholar challenge and write at least 1,500 words.</p>
      ${(x => x ? `<div class="txt">${md(x.body)}</div>` : "")(p.stages[p.stages.length - 1].extras.find(x => /^Scholar challenge/i.test(x.title)))}
      <div class="stack essaybox" data-essay="capstone"></div></section>
  </div>`;
}
async function mountMastery(slug) {
  const root = $("[data-mastery]"); if (!root) return;
  const p = await getPath(slug), color = PATHS.find(x => x.slug === slug).color;
  root.addEventListener("click", e => {
    if (!e.target.closest("[data-masterystart]") || !mastery(slug, p).ready) return;
    root.innerHTML = `<p class="label">Grand quiz · ${esc(p.title)}</p><div class="quizrun"></div>`;
    const qs = masterySample(p), total = qs.length;
    runQuiz(root.querySelector(".quizrun"), { slug, p, w: { id: masteryId, quiz: qs, stage: p.stages[p.stages.length - 1] }, mark: MASTERY_MARK,
      onDone: (pass, right) => {
        const need = Math.ceil(total * MASTERY_MARK);
        root.innerHTML = `<div class="qresult ${pass ? "pass" : "fail"}" style="${pass ? C(color) : ""}"><span class="medal small">${ico(pass ? "trophy" : "quiz")}</span>
          <h1>${right} of ${total}</h1><p>${pass ? "You passed the grand quiz." : `Not yet: you need ${need}. Look back at the stages where you missed questions, then try again.`}</p></div>
          <div class="stack" style="gap:10px">${pass ? `<a class="btn wide" href="#/path/${slug}/certificate">See your certificate</a>` : `<button class="btn wide" type="button" data-masterystart>Try again</button>`}
          <a class="btn wide ghost" href="#/path/${slug}">Back to the path</a></div>`;
        if (pass) celebrateMastery(slug, p, color);
      } });
  });
}
function celebrateMastery(slug, p, color) {
  $("#layer").innerHTML = `<div class="scrim"></div><div class="full celebrate enter" style="${C(color)}" role="dialog" aria-modal="true" aria-label="Mastery earned"><canvas id="confetti"></canvas>
    <div class="medal">${ico("trophy")}</div><small style="font-weight:700">Mastery badge earned</small><h1>${esc(p.title)}: mastery</h1>
    <p>You've passed every stage and the grand quiz. Your certificate is ready.</p>
    <div style="display:grid;gap:10px;width:100%"><a class="btn" href="#/path/${slug}/certificate" data-close>See your certificate</a><button class="btn ghost" type="button" data-close>Close</button></div></div>`;
  confetti();
}
const certName = () => { try { return localStorage.getItem("ascent-certname") || auth.profile?.display_name || ""; } catch { return auth.profile?.display_name || ""; } };
const certDate = at => (at ? new Date(at) : new Date()).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
async function certView(slug) {
  const meta = PATHS.find(x => x.slug === slug); if (!meta) return notFound();
  const p = await getPath(slug), m = mastery(slug, p);
  if (!m.passed) return `<div class="stack"><div class="crumbs"><a href="#/">Home</a>›<a href="#/path/${slug}">${esc(p.title)}</a>›<span>Certificate</span></div>
    <h1>No certificate yet</h1><p>Pass every stage and the grand quiz to earn it.</p><a class="btn" href="#/path/${slug}/mastery" style="justify-self:start">Go to the mastery check</a></div>`;
  return `<div class="stack">
    <div class="crumbs"><a href="#/">Home</a>›<a href="#/path/${slug}">${esc(p.title)}</a>›<span>Certificate</span></div>
    <div class="cert" style="${C(meta.color)}" data-cert="${slug}" data-score="${m.best.score}" data-total="${m.best.total}" data-date="${esc(certDate(m.best.at))}">${certInner(p.title, certName(), m.best, certDate(m.best.at), meta.icon)}</div>
    <div class="field"><label for="certname">Name on the certificate</label><input id="certname" value="${esc(certName())}" autocomplete="name" maxlength="60"></div>
    <div class="row"><button class="btn" type="button" data-certimg>${ico("trophy")}Download as an image</button>${navigator.share ? `<button class="btn ghost" type="button" data-certshare>Share</button>` : ""}</div>
    ${auth.user && sb ? `<section class="section"><h2>Verified link</h2><p>Get a link anyone can open to check this certificate is real. It shows your name, the path, your score and the date, nothing else.</p>
      <button class="btn ghost" type="button" data-certverify style="justify-self:start">Get a verified link</button><div id="certlink"></div></section>` : `<p class="muted"><a href="#/signin">Sign in</a> to get a verified link anyone can check.</p>`}
  </div>`;
}
function certInner(title, name, b, date, icon) {
  return `<span class="medal small">${ico(icon)}</span><small>Ascent · Certificate of mastery</small><h1>${esc(title)}</h1>
    <p>This certifies that</p><h2 class="certname">${esc(name) || "Your name"}</h2>
    <p>passed every stage of the ${esc(title)} path and its grand quiz, scoring ${b.score} of ${b.total}.</p><small>${esc(date)}</small>`;
}
// the certificate as a PNG, drawn on a canvas with the page's own colours
function certCanvas(card) {
  const cs = getComputedStyle(card), W = 1200, H = 800, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const x = cv.getContext("2d"), ink = cs.color, bg = cs.backgroundColor, font = getComputedStyle(document.body).fontFamily;
  x.fillStyle = bg; x.fillRect(0, 0, W, H); x.strokeStyle = ink; x.lineWidth = 6; x.strokeRect(30, 30, W - 60, H - 60); x.lineWidth = 2; x.strokeRect(48, 48, W - 96, H - 96);
  x.fillStyle = ink; x.textAlign = "center";
  const t = (s, y, size, w = 700) => { x.font = `${w} ${size}px ${font}`; x.fillText(s, W / 2, y, W - 160); };
  const d = card.dataset, name = $("#certname")?.value.trim() || "Your name", title = card.querySelector("h1").textContent;
  t("ASCENT · CERTIFICATE OF MASTERY", 150, 26); t(title, 260, 84); t("This certifies that", 350, 30, 400); t(name, 440, 64);
  t(`passed every stage of the ${title} path and its grand quiz,`, 530, 30, 400); t(`scoring ${d.score} of ${d.total}.`, 575, 30, 400);
  t(d.date, 670, 28); t("wasiulbahar.com/ascent", 715, 22, 400);
  return cv;
}

// --- celebration when a stage is passed ---------------------------------------------
function celebrate(slug, p, s, st) {
  const nx = p.stages[s.index + 1]; addXp(XP.stage);
  $("#layer").innerHTML = `<div class="scrim"></div><div class="full celebrate enter" style="${C(stageColor(s))}" role="dialog" aria-modal="true" aria-label="Stage passed"><canvas id="confetti"></canvas>
    <div class="medal">${ico("check")}</div><small style="font-weight:700">Badge earned${nx ? ` · you're now at ${esc(nx.level || "the next level")}` : ""}</small><h1>${esc(s.name)} passed</h1>
    <p>${st.quizzes ? `You scored ${pct(st.pct)} across the stage's quizzes.` : "You finished every work in this stage."}${nx ? ` Stage ${nx.num}, ${esc(nx.name)}, is now open.` : " That was the last stage."}</p>
    <div style="display:grid;gap:10px;width:100%">${nx ? `<a class="btn" href="#/path/${slug}/stage/${nx.num}" data-close>Go to Stage ${nx.num}</a>` : ""}<a class="btn ghost" href="#/collection" data-close>See my badges</a><button class="btn ghost" type="button" data-close>Keep reading</button></div>
  </div>`;
  confetti();
}
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = $("#confetti"); if (!cv) return;
  const x = cv.getContext("2d"), r = cv.getBoundingClientRect(); cv.width = r.width; cv.height = r.height;
  const cs = getComputedStyle(document.documentElement), cols = ["--mint-ink", "--peach-ink", "--sky-ink", "--rose-ink", "--butter-ink", "--lilac-ink"].map(v => cs.getPropertyValue(v).trim());
  const P = Array.from({ length: 110 }, () => ({ x: Math.random() * r.width, y: -20 - Math.random() * r.height * 0.5, vy: 2 + Math.random() * 3, vx: -1.5 + Math.random() * 3, s: 5 + Math.random() * 6, a: Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)] }));
  let f = 0;
  (function tick() {
    if (!document.body.contains(cv)) return;
    x.clearRect(0, 0, cv.width, cv.height);
    P.forEach(q => { q.x += q.vx; q.y += q.vy; q.a += 0.1; x.save(); x.translate(q.x, q.y); x.rotate(q.a); x.fillStyle = q.c; x.fillRect(-q.s / 2, -q.s / 4, q.s, q.s / 2); x.restore(); });
    if (++f < 170) requestAnimationFrame(tick); else x.clearRect(0, 0, cv.width, cv.height);
  })();
}

// --- collection: badges and collected works across all paths ------------------------
async function collectionView() {
  const T = touched(), all = await Promise.all(PATHS.filter(m => T.has(m.slug)).map(async m => ({ ...m, p: await getPath(m.slug).catch(() => null) })));
  const rows = all.filter(x => x.p).map(x => ({ ...x, sts: statuses(x.slug, x.p) }));
  const passedCount = rows.reduce((a, r) => a + r.sts.filter(s => s.state === "passed").length, 0);
  const worksDone = rows.reduce((a, r) => a + doneCount(r.slug, r.p.works), 0);
  const unfinished = rows.flatMap(r => r.p.stages.filter((s, i) => r.sts[i].state === "notfinished").map(s => ({ r, s })));
  const anyQuiz = rows.some(r => r.p.works.some(w => best(r.slug, w.id)?.score / best(r.slug, w.id)?.total >= PASS_MARK));
  return `<div class="stack">
    <div><h1>Your collection</h1><p class="muted">${passedCount} stage badge${passedCount === 1 ? "" : "s"} · ${worksDone} work${worksDone === 1 ? "" : "s"} collected</p></div>
    ${!auth.user && sb ? `<p class="notice">You're not signed in, so this collection lives in this browser only. <a href="#/signin">Sign in</a> to keep it on every device.</p>` : ""}
    ${unfinished.length ? `<div class="status warn"><b>Not finished.</b> You continued past ${unfinished.length === 1 ? "this stage" : "these stages"}: ${unfinished.map(({ r, s }) => `<a href="#/path/${r.slug}/stage/${s.num}">${esc(r.title)}, Stage ${s.num}</a>`).join(", ")}. Pass ${unfinished.length === 1 ? "it" : "them"} to complete the badge${unfinished.length === 1 ? "" : "s"}.</div>` : ""}
    <section><p class="label">Special badges</p><div class="badges">
      <div class="bdg${prefs() ? "" : " off"}"><div class="m" style="${C("lilac")}">${ico("globe")}</div>Explorer: took the tour</div>
      <div class="bdg${anyQuiz ? "" : " off"}"><div class="m" style="${C("butter")}">${ico("spark")}</div>First quiz passed</div>
      ${rows.map(r => { const all3 = r.sts.every(s => s.state === "passed"); return `<div class="bdg${all3 ? "" : " off"}"><div class="m" style="${C(r.color)}">${ico(r.icon)}</div>${esc(r.title)}: every stage passed</div>`; }).join("")}
      ${rows.map(r => `<div class="bdg${mastery(r.slug, r.p).passed ? "" : " off"}"><div class="m" style="${C(r.color)}">${ico("trophy")}</div>${esc(r.title)}: mastery</div>`).join("")}
    </div></section>
    ${rows.map(r => `<section class="section"><div class="row" style="justify-content:space-between;align-items:baseline"><h2>${esc(r.title)}</h2><a href="#/path/${r.slug}" class="muted" style="font-weight:700">Open the path ›</a></div>
      <p class="label" style="margin:0">Stage badges</p>
      <div class="badges">${r.p.stages.map((s, i) => { const st = r.sts[i].state; return `<a class="bdg ${st === "passed" ? "" : st === "notfinished" ? "warn" : "off"}" href="#/path/${r.slug}/stage/${s.num}"><div class="m" style="${C(stageColor(s))}">${ico(st === "passed" ? "check" : "spark")}</div>${esc(s.name)}${st === "notfinished" ? "<small>Not finished</small>" : ""}</a>`; }).join("")}</div>
      <p class="label" style="margin:0">Works collected · ${doneCount(r.slug, r.p.works)} of ${r.p.works.length}</p>
      <div class="stamps">${r.p.works.map(w => isDone(r.slug, w.id) ? `<a class="stamp" href="#/path/${r.slug}/work/${w.id}" style="${C(stageColor(w.stage))}" title="${esc(w.title)}">${ico(w.type)}</a>` : `<span class="stamp off" title="${esc(w.title)}"></span>`).join("")}</div>
    </section>`).join("")}
  </div>`;
}

// --- story cards: the Introduction layer told one card at a time --------------------
function storyCards(w) {
  const body = scrub(w.layers.find(l => l.name === "Introduction")?.body || "");
  const lines = body.split("\n");
  let image = "", trivia = [], text = [], inTrivia = false;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^!\[/.test(l)) { image = l + (lines[i + 1]?.startsWith("*") ? "\n" + lines[++i] : ""); continue; }
    if (l.trim() === "**Trivia**") { inTrivia = true; continue; }
    if (inTrivia && /^- /.test(l)) { trivia.push(l.slice(2)); continue; }
    if (!inTrivia) text.push(l);
  }
  const cards = [{ kicker: `${VERB[w.type]} · ${w.creator || w.stage.name}`, title: w.title, html: md(image) + md(text.join("\n")) }];
  trivia.forEach(t => cards.push({ kicker: "Did you know?", title: "", html: `<p>${inline(t)}</p>` }));
  cards.push({ kicker: "Your turn", title: w.length ? `${w.length}` : "Over to you", html: `<p>${w.access.note ? inline(w.access.note) : "Enjoy it, then come back."}</p>${openBtn(w)}`, last: true });
  return cards;
}
const story = { w: null, n: 0, cards: [], slug: "" };
async function openStory(slug, id) {
  const p = await getPath(slug); const w = p.works.find(x => x.id === id); if (!w) return;
  Object.assign(story, { w, slug, n: 0, cards: storyCards(w) });
  drawStory(0);
}
const storyCard = () => {
  const { w, n, cards, slug } = story, c = cards[n], done = isDone(slug, w.id);
  return `<div class="story"><div class="tapzones${c.last ? " backonly" : ""}">${n ? `<button type="button" data-step="-1" aria-label="Previous card"></button>` : "<span></span>"}${c.last ? "" : `<button type="button" data-step="1" aria-label="Next card"></button>`}</div>
      <span class="kicker">${esc(c.kicker)}</span>${c.title ? `<h2>${esc(c.title)}</h2>` : ""}<div class="storytxt">${c.html}</div></div>
    ${c.last ? `<div class="row" style="flex-direction:column"><a class="btn${w.link ? " ghost" : ""}" href="#/path/${slug}/work/${w.id}/get">${esc(GET_TITLE[w.type] || "Get it")}: where to find it</a>
        ${w.quiz.length ? `<a class="btn ghost" href="#/path/${slug}/work/${w.id}/quiz">Take the quiz</a>` : ""}
        <button class="btn ghost donebtn" type="button" data-done="${w.id}" aria-pressed="${done}">${done ? ico("check") + DONE_VERB[w.type] : `Mark as ${DONE_VERB[w.type].toLowerCase()}`}</button>
        ${cards.length > 1 ? `<button class="linkbtn" type="button" data-step="-1">← Back to the previous card</button>` : ""}</div>`
      : `<p class="hint">Tap the right side, or press →, to continue. Tap the left side, or press ←, to go back</p>`}`;
};
// dir: 0 opens the cards (one fade), 1 or -1 slides the next or previous card in; the frame stays put.
function drawStory(dir) {
  const { w, n, cards, slug } = story;
  if (n === cards.length - 1 && !visited().has(`${slug}:${w.id}:story`)) { markVisited(`${slug}:${w.id}:story`); if (cards.length > 1) addXp(XP.story); }
  const frame = $("#layer .full");
  if (dir === 0 || !frame) {
    $("#layer").innerHTML = `<div class="scrim" data-close></div><div class="full enter" style="${C(stageColor(w.stage))}" role="dialog" aria-modal="true" aria-label="${esc(w.title)}">
      <div class="segs">${cards.map((_, k) => `<i class="${k <= n ? "on" : ""}"></i>`).join("")}</div>
      <div class="fullhead"><small style="font-weight:700">${esc(w.title)}</small><button class="close" type="button" data-close aria-label="Close">${ico("x")}</button></div>
      <div class="cardslot">${storyCard()}</div></div>`;
    return;
  }
  frame.querySelectorAll(".segs i").forEach((s, k) => s.classList.toggle("on", k <= n));
  swapSlot(frame.querySelector(".cardslot"), storyCard(), dir);
}
// Swap a card: the old one slides out while the new one slides in, in the same place,
// so the frame never blinks or jumps. Used by story cards and the welcome tour.
function swapSlot(slot, html, dir) {
  slot.parentNode.querySelectorAll(".slot-out").forEach(x => x.remove()); // a fast tapper: drop the last ghost
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ghost = slot.cloneNode(true);
    ghost.className = `cardslot slot-out ${dir > 0 ? "out-next" : "out-prev"}`;
    ghost.setAttribute("aria-hidden", "true"); ghost.inert = true;
    Object.assign(ghost.style, { top: `${slot.offsetTop}px`, left: `${slot.offsetLeft}px`, width: `${slot.offsetWidth}px`, height: `${slot.offsetHeight}px` });
    slot.parentNode.appendChild(ghost);
    ghost.addEventListener("animationend", e => e.target === ghost && ghost.remove());
    setTimeout(() => ghost.remove(), 400); // backstop: animations don't run in a hidden tab
  }
  slot.innerHTML = html;
  slot.classList.remove("in-next", "in-prev"); void slot.offsetWidth;
  slot.classList.add(dir > 0 ? "in-next" : "in-prev");
}
const closeLayer = () => { clearInterval(upnext.timer); $("#layer").innerHTML = ""; };

// --- up next: offered after a work is ticked off ----------------------------------
const upnext = { timer: null };
async function offerNext(slug) {
  const p = await getPath(slug), nx = nextWork(slug, p);
  if (!nx) { toast(`You've ticked off every work in ${p.title}.`); return; }
  let sec = 5;
  const draw = () => {
    $("#layer").innerHTML = `<div class="scrim" data-close></div><div class="sheet enter" role="dialog" aria-modal="true" aria-label="Up next"><div class="grab"></div>
      <div class="row" style="align-items:center;flex-wrap:nowrap"><svg class="countdown" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="24" stroke="var(--line)"/><circle cx="28" cy="28" r="24" stroke="var(--lilac-ink)" stroke-dasharray="${150.8 * sec / 5} 150.8" transform="rotate(-90 28 28)"/><text x="28" y="34" text-anchor="middle">${sec}</text></svg>
        <div><small class="muted" style="font-weight:700">Up next</small><h2>${esc(nx.title)}</h2><span class="muted">${esc([nx.creator, nx.length].filter(Boolean).join(" · "))}</span></div></div>
      <a class="btn" href="#/path/${slug}/work/${nx.id}" data-close>${ico("play")}Start now</a><button class="btn ghost" type="button" data-close>Not now</button></div>`;
    $("#layer .sheet").classList.toggle("enter", sec === 5);
  };
  draw();
  // ponytail: autoplay-style countdown the learner can always cancel; tune the 5 s after the pilot
  upnext.timer = setInterval(() => { if (!$("#layer .sheet")) return clearInterval(upnext.timer); if (--sec <= 0) { clearInterval(upnext.timer); closeLayer(); location.hash = `#/path/${slug}/work/${nx.id}`; } else draw(); }, 1000);
}

// --- sign-in and account ------------------------------------------------------------
function signinView() {
  if (!sb) return `<div class="stack signin"><h1>Sign in</h1><p class="notice">Accounts aren't switched on yet. Add the Supabase project URL and anon key to <code>src/config.js</code>.</p></div>`;
  if (auth.user) return accountView();
  return `<div class="stack signin"><h1>Sign in</h1><p class="muted">We'll email you a link. Open it on this device and you're in. No password needed.</p>
    <form id="signin" class="stack" style="gap:14px" novalidate>
      <div class="field"><label for="email">Email address</label><input id="email" type="email" autocomplete="email" placeholder="name@example.com" required></div>
      <p class="err" id="err" hidden></p>
      <button class="btn" type="submit">${ico("mail")}Email me a sign-in link</button>
    </form></div>`;
}
const ROLE_TEXT = {
  learner: "Learner",
  reviewer: "Reviewer: you can review the paths assigned to you under Review.",
  editor: "Editor: you can use the Admin dashboard and review any path.",
  admin: "Admin: you can use the Admin dashboard, manage roles and review any path.",
};
async function accountView() {
  if (!auth.user) return signinView();
  await loadProfile();
  const pr = auth.profile, role = auth.role;
  const roleLine = !pr ? `<p class="notice">Your profile wasn't created. This happens if you signed up before the database was set up: ask the admin to add it.</p>`
    : `<p><b>Role:</b> ${esc(ROLE_TEXT[role] || role)}</p>`;
  let apply = "";
  if (pr && role === "learner") {
    const [{ data: st }, { data: mine }] = await Promise.all([sb.from("settings").select("value").eq("key", "reviewer_applications").maybeSingle(), sb.from("applications").select("status,created_at").eq("user_id", auth.user.id).order("created_at", { ascending: false }).limit(1)]);
    const last = mine?.[0];
    if (last?.status === "pending") apply = `<p class="status">Your application to review is waiting for a decision.</p>`;
    else if (st?.value === "open") apply = `<form id="applyform" class="stack section" style="gap:12px" novalidate><h2>Apply to review paths</h2><p class="muted">Experts check and endorse paths in their field. Tell us about yours.</p>
      <div class="field"><label for="afield">Your field</label><input id="afield" placeholder="For example: Russian literature"></div>
      <div class="field"><label for="aev">Evidence</label><textarea id="aev" rows="3" placeholder="Your role, institution, ORCID or publications"></textarea></div>
      <p class="err" id="aerr" hidden></p><button class="btn" type="submit">Send my application</button></form>`;
  }
  return `<div class="stack signin"><h1>Your account</h1><p>Signed in as <b>${esc(auth.user.email)}</b>.</p>${roleLine}
    ${pr ? `<form id="profileform" class="stack section" style="gap:12px" novalidate><h2>Your name</h2><p class="muted">${isReviewer() ? "Learners see your name and affiliation on the paths you endorse." : "Used if you ever review paths."}</p>
      <div class="field"><label for="pname">Name</label><input id="pname" value="${esc(pr.display_name || "")}" autocomplete="name"></div>
      ${"affiliation" in pr ? `<div class="field"><label for="paff">Affiliation</label><input id="paff" value="${esc(pr.affiliation || "")}" placeholder="For example: Lecturer in musicology, University of Dhaka"></div>` : ""}
      <button class="btn ghost" type="submit">Save</button></form>` : ""}
    ${apply}
    <a class="btn ghost" href="#/classes">Classes: teach or join</a>
    <button class="btn ghost" type="button" data-welcome>How Ascent works</button>
    <button class="btn ghost" id="signout" type="button">Sign out</button>
    <details class="danger"><summary>Delete my account</summary><p>This permanently deletes your email, progress, quiz scores, reports and reviews. It can't be undone.</p>
      <button class="btn small" type="button" data-deleteme>Yes, delete my account</button></details>
    ${footer()}</div>`;
}
const notFound = () => `<div class="stack"><h1>Page not found</h1><p><a href="#/">Go to the home page</a></p></div>`;

// Endorsement badge on a path page, from the public endorsements_for() function (week4.sql).
async function fillTrust(slug) {
  const el = $("#trust"); if (!el || !sb) return;
  const p = await getPath(slug), v = +(p.fm.version || 1);
  const [{ data: ends, error }, { data: st }] = await Promise.all([sb.rpc("endorsements_for", { p: slug }), sb.from("path_status").select("status").eq("path", slug).maybeSingle()]);
  if (error) return; // database update not installed yet: keep the draft label
  const cur = (ends || []).filter(e => e.version === v);
  if (st?.status === "verified" || cur.length) {
    el.className = "pill endorsed";
    el.textContent = `${st?.status === "verified" ? "Verified · " : ""}Endorsed by ${cur.length} expert${cur.length === 1 ? "" : "s"}`;
    if (cur.length) el.insertAdjacentHTML("afterend", `<details class="endorsers"><summary>Who endorsed it</summary><ul>${cur.map(e => `<li><b>${esc(e.name)}</b>${e.affiliation ? `, ${esc(e.affiliation)}` : ""}</li>`).join("")}</ul></details>`);
  } else if (st?.status && st.status !== "draft") el.textContent = { "editor-reviewed": "Editor reviewed · awaiting experts", "in-review": "In expert review" }[st.status] || el.textContent;
}

// --- router --------------------------------------------------------------------
const ROUTES = [
  [/^#?\/?$/, () => homeView(), "home"],
  [/^#\/area\/([\w-]+)$/, m => domainView(m[1]), "atlas"],
  [/^#\/field\/([\w-]+)$/, m => fieldView(m[1]), "atlas"],
  [/^#\/poi\/([\w-]+)$/, m => poiView(m[1]), "atlas"],
  [/^#\/path\/([\w-]+)$/, m => pathView(m[1]), "home"],
  [/^#\/path\/([\w-]+)\/start$/, m => warmView(m[1]), "home"],
  [/^#\/path\/([\w-]+)\/map$/, m => mapView(m[1]), "home"],
  [/^#\/path\/([\w-]+)\/stage\/(\d+)$/, m => stageView(m[1], +m[2]), "home"],
  [/^#\/path\/([\w-]+)\/work\/([\w-]+)$/, m => workView(m[1], m[2]), "home"],
  [/^#\/path\/([\w-]+)\/work\/([\w-]+)\/(get|understand|analyse|quiz|scholar)$/, m => stepView(m[1], m[2], m[3]), "home"],
  [/^#\/path\/([\w-]+)\/placement$/, m => placementView(m[1]), "home"],
  [/^#\/path\/([\w-]+)\/mastery$/, m => masteryView(m[1]), "home"],
  [/^#\/path\/([\w-]+)\/certificate$/, m => certView(m[1]), "home"],
  [/^#\/atlas$/, () => atlasView(), "atlas"],
  [/^#\/collection$/, () => collectionView(), "collection"],
  [/^#\/settings$/, () => settingsView(), "settings"],
  [/^#\/practice$/, () => practiceView(), "home"],
  [/^#\/classes$/, () => classesView(), "settings"],
  [/^#\/survey$/, () => surveyView(), "settings"],
  [/^#\/class\/([0-9a-f-]{36})$/, m => classView(m[1]), "settings"],
  [/^#\/explore(?:\?(.*))?$/, m => exploreView(m[1]), "atlas"],
  [/^#\/verify\/([0-9a-f-]{36})$/, m => verifyView(m[1]), "home"],
  [/^#\/search(?:\?q=(.*))?$/, m => searchView(m[1]), "home"],
  [/^#\/admin(?:\/(\w+))?$/, async m => (await admin()).adminView(m[1]), "admin"],
  [/^#\/review(?:\/([\w-]+))?$/, async m => (await admin()).reviewView(m[1]), "review"],
  [/^#\/privacy$/, () => privacyView(), "home"],
  [/^#\/welcome$/, () => { try { localStorage.setItem("ascent-welcomed", "1"); } catch { /* storage blocked */ } return welcomeView(); }, "home"],
  [/^#\/signin$/, () => signinView(), "account"],
  [/^#\/account$/, () => accountView(), "account"],
];

function renderNav(tab) {
  const items = [["#/", "Home", "home", "home"], ["#/atlas", "Explore", "tree", "atlas"], ["#/collection", "Collection", "trophy", "collection"], ["#/settings", "Settings", "gear", "settings"]];
  if (isReviewer()) items.push(["#/review", "Review", "eye", "review"]);
  if (isStaff()) items.push(["#/admin", "Admin", "layers", "admin"]);
  items.push([auth.user ? "#/account" : "#/signin", auth.user ? "Account" : "Sign in", "user", "account"]);
  $("#tabs").innerHTML = `<a class="brand side-brand" href="#/">${ico("logo")}Ascent</a>` +
    items.map(([h, l, i, t]) => `<a href="${h}" ${t === tab ? 'aria-current="page"' : ""}>${ico(i)}${l}</a>`).join("");
  $("#who").textContent = auth.user?.email || "";
  renderStreak();
}

let lastRoute = null, routeSeq = 0;
// Scroll memory: a stack of visited pages and how far down each was. Going back to the page
// just before this one returns to where you were; going anywhere new starts at the top.
// ponytail: matches on the previous hash only, so back-then-forward starts the forward page at the top.
const navStack = [];
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
async function route({ keepScroll = false } = {}) {
  const hash = location.hash || "#/", mySeq = ++routeSeq;
  let restoreY = null;
  if (hash !== lastRoute) {
    if (navStack.length) navStack[navStack.length - 1].y = scrollY; // the page we're leaving
    if (navStack.length > 1 && navStack[navStack.length - 2].hash === hash) { navStack.pop(); restoreY = navStack[navStack.length - 1].y; }
    else navStack.push({ hash, y: 0 });
    if (navStack.length > 50) navStack.shift();
  }
  const hit = ROUTES.map(([re, fn, tab]) => [hash.match(re), fn, tab]).find(([m]) => m);
  const [m, fn, tab] = hit || [null, notFound, "home"];
  renderNav(tab);
  const view = $("#view"), y = scrollY;
  // a page that takes more than a moment (a path file on a slow connection) shows the loading bar
  const slow = setTimeout(() => mySeq === routeSeq && document.body.classList.add("loading"), 150);
  let html;
  try { html = await fn(m || []); }
  catch (e) { html = `<p class="status">${esc(e.message)} Refresh the page to try again.</p>`; }
  clearTimeout(slow);
  if (mySeq !== routeSeq) return; // a newer page was asked for while this one loaded: don't overwrite it
  document.body.classList.remove("loading");
  view.innerHTML = html;
  if (hash !== lastRoute) { view.classList.remove("enter"); void view.offsetWidth; view.classList.add("enter"); window.scrollTo(0, restoreY || 0); lastRoute = hash;
    if (restoreY) setTimeout(() => { if (lastRoute === hash && Math.abs(scrollY - restoreY) > 4) window.scrollTo(0, restoreY); }, 350); } // again once late content has loaded
  else if (keepScroll) window.scrollTo(0, y);
  if (/\/work\/[\w-]+\/quiz$/.test(hash)) mountQuizRun(m[1]);
  if (/^#\/path\/[\w-]+$/.test(hash)) fillTrust(m[1]);
  document.querySelectorAll("#view [data-research]").forEach(mountResearch);
  if (/\/placement$/.test(hash)) mountPlacement(m[1]);
  if (/\/mastery$/.test(hash)) mountMastery(m[1]);
  if (/^#\/path\/[\w-]+\/(stage\/\d+|mastery)$/.test(hash)) mountEssays(m[1]);
  if (/^#\/field\//.test(hash)) { mountPoiSection(m[1]); mountGuide(m[1]); }
  if (/^#\/poi\//.test(hash)) pageTour("poi");
  if (/^#\/explore/.test(hash)) setTimeout(() => lastRoute === hash && pageTour(ex.view === "map" ? "map" : "timeline"), ex.view === "map" ? 900 : 0);
  if (/^#\/explore/.test(hash) && ex.view === "map") { loadPoi().then(p => { poiRef = p; drawMap(); }); }
}
const refresh = () => route({ keepScroll: true });

document.addEventListener("submit", async e => {
  if (e.target.id === "homesearch") { e.preventDefault(); location.hash = `#/search?q=${encodeURIComponent($("#homeq").value.trim())}`; return; }
  if (e.target.id === "profileform") {
    e.preventDefault();
    const row = { display_name: $("#pname").value.trim() || null };
    if ($("#paff")) row.affiliation = $("#paff").value.trim() || null;
    const { error } = await sb.from("profiles").update(row).eq("id", auth.user.id);
    toast(error ? `Couldn't save: ${error.message}` : "Saved"); if (!error) await loadProfile();
    return;
  }
  if (e.target.id === "applyform") {
    e.preventDefault();
    const field = $("#afield").value.trim(), evidence = $("#aev").value.trim(), err = $("#aerr");
    if (!field || !evidence) { err.textContent = "Fill in both your field and your evidence."; err.hidden = false; return; }
    const { error } = await sb.from("applications").insert({ user_id: auth.user.id, field, evidence });
    if (error) { err.textContent = `Couldn't send: ${error.message}`; err.hidden = false; return; }
    toast("Application sent"); refresh(); return;
  }
  if (e.target.id !== "signin") return;
  e.preventDefault();
  const email = $("#email").value.trim(), err = $("#err"), btn = e.target.querySelector("button");
  if (!/^\S+@\S+\.\S+$/.test(email)) { err.textContent = "Enter a valid email address."; err.hidden = false; return; }
  err.hidden = true; btn.disabled = true; btn.textContent = "Sending…";
  const error = await sendLink(email);
  if (error) {
    err.textContent = /rate limit/i.test(error.message)
      ? "Too many sign-in emails have been sent in the last hour. Please try again later. If you already have a link from earlier, use that one."
      : `Couldn't send the link: ${error.message}. Try again in a few minutes.`;
    err.hidden = false; btn.disabled = false; btn.innerHTML = `${ico("mail")}Email me a sign-in link`; return; }
  $("#view").innerHTML = `<div class="stack signin"><h1>Check your email</h1><p>We sent a sign-in link to <b>${esc(email)}</b>. Open it on this device to finish signing in.</p><p class="muted">No email after a few minutes? Check your spam folder, or <a href="#/signin">try again</a>.</p></div>`;
});

document.addEventListener("click", e => { const dot = e.target.closest?.("#mapsvg .dot"); if (dot) mapCard(dot.dataset.pt); });
document.addEventListener("change", e => { if (e.target.id === "ex-from" || e.target.id === "ex-to") { ex.from = +$("#ex-from").value || -3000; ex.to = +$("#ex-to").value || 2025; drawMap(); } });
// start downloading a path as soon as a finger or pointer lands on a link to it, before the tap ends
const prefetch = e => { const a = e.target.closest?.('a[href^="#/path/"]'), m = a?.getAttribute("href").match(/^#\/path\/([\w-]+)/); if (m && PATHS.some(p => p.slug === m[1])) getPath(m[1]).catch(() => {}); };
document.addEventListener("pointerdown", prefetch, { passive: true });
document.addEventListener("mouseover", prefetch, { passive: true });
document.addEventListener("click", async e => {
  const t = e.target.closest("button, a, [data-close]"); if (!t) return;
  const d = t.dataset, slug = (location.hash.match(/#\/path\/([\w-]+)/) || [])[1];
  if ("warmq" in d) return warmQuestion(slug);
  if (t.classList.contains("ytplay")) {
    const f = document.createElement("iframe");
    f.src = d.yt + (d.yt.includes("?") ? "&" : "?") + "autoplay=1"; f.title = t.getAttribute("aria-label");
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin";
    t.replaceWith(f); return;
  }
  if (d.sit !== undefined && d.sitwork) {
    const all = plans(), key = `${slug}:${d.sitwork}`, got = new Set(all[key] || []), i = +d.sit;
    got.has(i) ? got.delete(i) : got.add(i); lastSit = got.has(i) ? `${key}:${i}` : "";
    all[key] = [...got]; try { localStorage.setItem(PLANS, JSON.stringify(all)); } catch { /* storage blocked */ }
    await refresh(); return;
  }
  if (t.classList.contains("skip")) { e.preventDefault(); $("#view").focus(); return; }
  if (t.id === "signout") { await signOut(); toast("Signed out"); location.hash = "#/"; return; }
  if ("welcomedone" in d) { try { localStorage.setItem("ascent-welcomed", "1"); } catch { /* storage blocked */ } }
  if (d.ptour) { if (d.ptour === "end" || !pt.key) endPageTour(); else { pt.n = Math.max(0, pt.n + +d.ptour); drawPageTour(); } return; }
  if (d.tourstart) { pageTour(d.tourstart, true); return; }
  if ("welcome" in d) { if (d.welcome) openWelcome(+d.welcome); else location.hash = "#/welcome"; return; }
  if (d.tstep) { const n = tour.n + +d.tstep; if (n < 0 || n >= TOUR_N) return; if (n === TOUR_N - 1) savePrefs(); tour.n = n; drawTour(+d.tstep); return; }
  if (d.tarea) { tour.areas.has(d.tarea) ? tour.areas.delete(d.tarea) : tour.areas.add(d.tarea); const on = tour.areas.has(d.tarea);
    t.classList.toggle("on", on); t.setAttribute("aria-pressed", on); $("#layer [data-tstep='1']").textContent = tour.areas.size ? "Next" : "Show me everything"; return; }
  if (d.tlevel) { tour.level = +d.tlevel; document.querySelectorAll("#layer [data-tlevel]").forEach(b => { const on = +b.dataset.tlevel === tour.level; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); }); return; }
  if (d.atlas) { atlas.open.has(d.atlas) ? atlas.open.delete(d.atlas) : atlas.open.add(d.atlas); const body = $("#atlasbody");
    if (body) { body.innerHTML = atlasBody(); } else { await refresh(); } $(`[data-atlas="${d.atlas}"]`)?.focus(); return; }
  if (d.guidequiz) { if (!$("#guidequiz")) { const b = document.createElement("div"); b.className = "quizrun"; b.id = "guidequiz"; t.after(b); } runGuideQuiz(d.guidequiz); return; }
  if (d.tl) { const c = +d.tl; ex.open = ex.open === c ? null : c; const { items } = await exploreData(); $("#exbody").innerHTML = timelineHtml(items); $(`[data-tl="${c}"]`)?.focus(); return; }
  if (d.zoom) { zoomMap(+d.zoom); return; }
  if ("classcreate" in d || "classjoin" in d || d.classleave || d.classremove || d.classdelete) { classAction(d); return; }
  if ("practicestart" in d) { runPractice(); return; }
  if (d.essaysend) { sendEssay(slug, d.essaysend); return; }
  if ("certverify" in d) {
    const name = $("#certname")?.value.trim(); if (!name) return toast("Type the name for the certificate first");
    const { data, error } = await sb.rpc("issue_certificate", { p_path: slug, p_name: name });
    if (error) return toast(/function|schema cache/i.test(error.message) ? "Verified links open soon." : `Couldn't issue it: ${error.message}`);
    const url = `${location.origin}${location.pathname}#/verify/${data}`;
    $("#certlink").innerHTML = `<div class="field"><label for="certurl">Your verified link</label><input id="certurl" readonly value="${esc(url)}"></div><a class="btn small ghost" href="#/verify/${data}">Open it</a>`;
    $("#certurl").select(); return;
  }
  if (d.themeSet) { setTheme(d.themeSet); refresh(); return; }
  if (d.reset) {
    if (d.reset === "ask") resetting.path = $("#resetpath").value;
    else if (d.reset === "yes") { const p = resetting.path; resetting.path = null; await resetProgress(p); }
    else resetting.path = null;
    refresh(); return;
  }
  if ("poitype" in d) { poiv.type = d.poitype; poiv.n = 30; redrawPoi(); $(`[data-poitype="${d.poitype}"]`)?.focus(); return; }
  if ("poimore" in d) { poiv.n += 60; redrawPoi(); return; }
  if (d.tfilt) { if (d.tfilt === "soon") atlas.soon = !atlas.soon; else atlas.ready = d.tfilt === "ready"; await refresh(); $(`[data-tfilt="${d.tfilt}"]`)?.focus(); return; }
  if (d.dfilt) { dom.f = d.dfilt; t.parentElement.querySelectorAll("[data-dfilt]").forEach(b => { const on = b === t; b.classList.toggle("ghost", !on); b.setAttribute("aria-pressed", on); }); filterDom(); return; }
  if (d.atlasview) { atlas.view = d.atlasview; atlas.open.clear(); refresh(); return; }
  if ("certimg" in d || "certshare" in d) {
    const card = $("[data-cert]"), cv = certCanvas(card), file = `ascent-${card.dataset.cert}-certificate.png`;
    if ("certimg" in d) { const a = document.createElement("a"); a.href = cv.toDataURL("image/png"); a.download = file; a.click(); return; }
    cv.toBlob(async b => { const f = new File([b], file, { type: "image/png" });
      try { await navigator.share(navigator.canShare?.({ files: [f] }) ? { files: [f], title: "My Ascent certificate" } : { title: "Ascent", url: "https://wasiulbahar.com/ascent/" }); } catch { /* share cancelled */ } });
    return;
  }
  if ("feedback" in d) { (await admin()).openReport("app", null); return; }
  if ("deleteme" in d) {
    t.disabled = true; t.textContent = "Deleting…";
    const { error } = await sb.rpc("delete_my_account");
    if (error) { toast(`Couldn't delete: ${error.message}`); t.disabled = false; t.textContent = "Yes, delete my account"; return; }
    try { ["ascent-progress", "ascent-attempts", "ascent-skips", "ascent-visited"].forEach(k => localStorage.removeItem(k)); } catch { /* storage blocked */ }
    await signOut(); toast("Your account has been deleted"); location.hash = "#/"; return;
  }
  if (d.done) {
    const was = isDone(slug, d.done);
    try { await setDone(slug, d.done, !was); } catch (err) { toast(`Couldn't save: ${err.message}`); return; }
    if ($("#layer .full")) closeLayer();
    await refresh();
    if (was) { toast("Unticked"); return; }
    addXp(XP.done);
    // a work with a quiz isn't over yet: the lesson continues; otherwise offer the next work
    const w = (await getPath(slug)).works.find(x => x.id === d.done);
    w.quiz.length ? toast(`${DONE_VERB[w.type]}: ticked off. The quiz is next.`) : offerNext(slug);
    return;
  }
  if (d.skip) {
    const k = `${slug}:${d.skip}`;
    if (d.confirm === "1") {
      try { await skipStage(slug, +d.skip); } catch (err) { toast(`Couldn't save: ${err.message}`); return; }
      confirming.delete(k); toast(`Stage ${+d.skip + 1} is open. Stage ${d.skip} stays marked Not finished.`);
    } else if (d.confirm === "0") confirming.delete(k);
    else confirming.add(k);
    refresh(); return;
  }
  if (d.report) { (await admin()).openReport(slug, d.report); return; }
  if (d.story) { openStory(slug, d.story); return; }
  if (d.step) { const n = story.n + +d.step; if (n >= 0 && n < story.cards.length) { story.n = n; drawStory(+d.step); } return; }
  if ("close" in d) { closeLayer(); return; }
  if (d.toggle) { const set = mapOpen.get(slug); set.has(+d.toggle) ? set.delete(+d.toggle) : set.add(+d.toggle); refresh(); return; }
  if (d.expand) { const p = await getPath(slug); mapOpen.set(slug, new Set(d.expand === "all" ? p.stages.map(s => s.num) : [])); refresh(); return; }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && pt.key) { endPageTour(); return; }
  if (!$("#layer").innerHTML) return;
  if (e.key === "Escape") closeLayer();
  if ($("#layer .full") && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { const k = e.key === "ArrowRight" ? 1 : -1; ($(`[data-step="${k}"]`) || $(`[data-tstep="${k}"]`))?.click(); }
});

document.addEventListener("input", e => {
  if (e.target.id === "domq") filterDom();
  if (e.target.id === "atlasq") { atlas.q = e.target.value; $("#atlasbody").innerHTML = atlasBody(); }
  if (e.target.id === "searchq") { srch.q = e.target.value; $("#searchres").innerHTML = searchResults(srch.q); history.replaceState(null, "", `#/search?q=${encodeURIComponent(srch.q)}`); lastRoute = location.hash; }
  if (e.target.matches?.("[data-wordcount]")) { const n = e.target.value.trim() ? e.target.value.trim().split(/\s+/).length : 0; e.target.nextElementSibling.textContent = `${n} word${n === 1 ? "" : "s"}`; }
  if (e.target.id === "poiq") { poiv.q = e.target.value; poiv.n = 30; const pos = e.target.selectionStart; redrawPoi(); const i = $("#poiq"); i.focus(); i.setSelectionRange(pos, pos); }
  if (e.target.id === "certname") { const v = e.target.value.trim(); $(".certname").textContent = v || "Your name"; try { localStorage.setItem("ascent-certname", v); } catch { /* storage blocked */ } }
});
window.addEventListener("hashchange", () => { closeLayer(); if (pt.key) endPageTour(); route(); $("#view").focus({ preventScroll: true }); });
// installable app and offline reading (sw.js), over https or on this computer
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) navigator.serviceWorker.register("sw.js").catch(() => {});
const showOnline = () => ($("#offline").hidden = navigator.onLine);
addEventListener("online", showOnline); addEventListener("offline", showOnline); showOnline();
await initAuth(async () => { await Promise.all([loadProgress(), loadProfile()]); route({ keepScroll: true }); });
await Promise.all([loadProgress(), loadProfile()]);
route();
