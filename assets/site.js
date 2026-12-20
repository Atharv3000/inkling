/* Inkling shared runtime. Every page loads config.js then this file.
   Games use window.Inkling (aliased A). Everything works signed out; accounts sync when Supabase is configured. */
(function(){
"use strict";
const A = window.Inkling = {};
const CFG = window.ALMANAC_CONFIG || {};
const me = document.currentScript && document.currentScript.src || "";
A.root = me ? me.replace(/assets\/site\.js(\?.*)?$/, "") : "/";
A.name = "Inkling";

/* ---------------- game registry ---------------- */
const I = {
  "overlap":"<rect x=\"23\" y=\"8\" width=\"19\" height=\"44\" fill=\"#fff\" opacity=\".6\" stroke=\"none\"/><path d=\"M23 8v44M42 8v44\" class=\"d\"/><rect x=\"6\" y=\"15\" width=\"36\" height=\"11\" rx=\"2\" class=\"w\"/><rect x=\"23\" y=\"33\" width=\"35\" height=\"11\" rx=\"2\" class=\"k\"/><path d=\"M6 57h52M12 54v6M32 54v6M52 54v6\" stroke-width=\"2.5\"/>",
  "whos-who":"<circle cx=\"32\" cy=\"7.5\" r=\"3.5\" class=\"w\"/><ellipse cx=\"32\" cy=\"33\" rx=\"19\" ry=\"23\" class=\"k\"/><ellipse cx=\"32\" cy=\"33\" rx=\"13.5\" ry=\"17.5\" class=\"w\" stroke-width=\"2.5\"/><circle cx=\"32\" cy=\"28\" r=\"6.5\" class=\"k\" stroke=\"none\"/><path d=\"M22.5 46c0-6 4-9 9.5-9s9.5 3 9.5 9z\" class=\"k\" stroke=\"none\"/>",
  "pinpoint":"<path d=\"M6 18l15-6 22 6 15-6v34l-15 6-22-6-15 6z\" class=\"w\"/><path d=\"M21 12v34M43 18v34\" class=\"d\"/><path d=\"M33 40l-7 9\" stroke-width=\"3.5\"/><circle cx=\"37\" cy=\"31\" r=\"8.5\" class=\"k\"/><circle cx=\"34.5\" cy=\"28.5\" r=\"2.5\" fill=\"#fff\" stroke=\"none\"/>",
  "crossing":"<path d=\"M32 8v50\" stroke-width=\"5\"/><path d=\"M22 58h20\" stroke-width=\"3.5\"/><path d=\"M33 12h20l6 6-6 6H33z\" class=\"w\"/><path d=\"M31 28H11l-6 6 6 6h20z\" class=\"k\"/><circle cx=\"32\" cy=\"7\" r=\"3\" class=\"k\"/>",
  "outline":"<path d=\"M14 15c6-6 14-2 19-5s14-1 17 6-3 11 1 17 5 13-3 17-13 1-17 5-12 3-15-4 3-11-2-16-6-14 0-20z\" fill=\"none\" class=\"d\" stroke-width=\"2.5\"/><path d=\"M19 20c5-4 10-1 14-4s10 0 12 5-2 8 1 12 3 9-2 12-9 1-12 4-9 2-11-3 2-8-1-12-5-10-1-14z\" class=\"k\"/>",
  "roll-call":"<rect x=\"11\" y=\"9\" width=\"42\" height=\"49\" rx=\"4\" class=\"w\"/><rect x=\"22\" y=\"5\" width=\"20\" height=\"9\" rx=\"2.5\" class=\"k\"/><rect x=\"17\" y=\"20\" width=\"9\" height=\"9\" rx=\"1.5\" class=\"k\" stroke-width=\"2\"/><rect x=\"17\" y=\"33\" width=\"9\" height=\"9\" rx=\"1.5\" class=\"k\" stroke-width=\"2\"/><rect x=\"17\" y=\"46\" width=\"9\" height=\"9\" rx=\"1.5\" class=\"w\" stroke-width=\"2\"/><path d=\"M19 24.5l2 2 3.5-4M19 37.5l2 2 3.5-4\" stroke=\"#fff\" stroke-width=\"2\"/><path d=\"M31 24.5h16M31 37.5h16M31 50.5h11\" stroke-width=\"3\"/>",
  "placeword":"<rect x=\"5\" y=\"14\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"w\" stroke-width=\"2\"/><rect x=\"16\" y=\"14\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"w\" stroke-width=\"2\"/><rect x=\"27\" y=\"14\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"k\" stroke-width=\"2\"/><rect x=\"38\" y=\"14\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"w\" stroke-width=\"2\"/><rect x=\"49\" y=\"14\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"w\" stroke-width=\"2\"/><rect x=\"5\" y=\"27\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"k\" stroke-width=\"2\"/><rect x=\"16\" y=\"27\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"w\" stroke-width=\"2\"/><rect x=\"27\" y=\"27\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"k\" stroke-width=\"2\"/><rect x=\"38\" y=\"27\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"k\" stroke-width=\"2\"/><rect x=\"49\" y=\"27\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"w\" stroke-width=\"2\"/><rect x=\"5\" y=\"40\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"k\" stroke-width=\"2\"/><rect x=\"16\" y=\"40\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"k\" stroke-width=\"2\"/><rect x=\"27\" y=\"40\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"k\" stroke-width=\"2\"/><rect x=\"38\" y=\"40\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"k\" stroke-width=\"2\"/><rect x=\"49\" y=\"40\" width=\"10\" height=\"11\" rx=\"1.5\" class=\"k\" stroke-width=\"2\"/>",
  "quartet":"<rect x=\"6.0\" y=\"6.0\" width=\"11\" height=\"11\" rx=\"2\" class=\"k\" stroke-width=\"2\"/><rect x=\"19.5\" y=\"6.0\" width=\"11\" height=\"11\" rx=\"2\" class=\"k\" stroke-width=\"2\"/><rect x=\"33.0\" y=\"6.0\" width=\"11\" height=\"11\" rx=\"2\" class=\"k\" stroke-width=\"2\"/><rect x=\"46.5\" y=\"6.0\" width=\"11\" height=\"11\" rx=\"2\" class=\"k\" stroke-width=\"2\"/><rect x=\"6.0\" y=\"19.5\" width=\"11\" height=\"11\" rx=\"2\" class=\"w\" stroke-width=\"2\"/><rect x=\"19.5\" y=\"19.5\" width=\"11\" height=\"11\" rx=\"2\" class=\"w\" stroke-width=\"2\"/><rect x=\"33.0\" y=\"19.5\" width=\"11\" height=\"11\" rx=\"2\" class=\"w\" stroke-width=\"2\"/><rect x=\"46.5\" y=\"19.5\" width=\"11\" height=\"11\" rx=\"2\" class=\"w\" stroke-width=\"2\"/><rect x=\"6.0\" y=\"33.0\" width=\"11\" height=\"11\" rx=\"2\" class=\"w\" stroke-width=\"2\"/><rect x=\"19.5\" y=\"33.0\" width=\"11\" height=\"11\" rx=\"2\" class=\"w\" stroke-width=\"2\"/><rect x=\"33.0\" y=\"33.0\" width=\"11\" height=\"11\" rx=\"2\" class=\"w\" stroke-width=\"2\"/><rect x=\"46.5\" y=\"33.0\" width=\"11\" height=\"11\" rx=\"2\" class=\"w\" stroke-width=\"2\"/><rect x=\"6.0\" y=\"46.5\" width=\"11\" height=\"11\" rx=\"2\" class=\"w\" stroke-width=\"2\"/><rect x=\"19.5\" y=\"46.5\" width=\"11\" height=\"11\" rx=\"2\" class=\"w\" stroke-width=\"2\"/><rect x=\"33.0\" y=\"46.5\" width=\"11\" height=\"11\" rx=\"2\" class=\"w\" stroke-width=\"2\"/><rect x=\"46.5\" y=\"46.5\" width=\"11\" height=\"11\" rx=\"2\" class=\"w\" stroke-width=\"2\"/>",
  "tiny-grid":"<rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" class=\"k\" stroke-width=\"2.5\"/><rect x=\"17\" y=\"7\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"27\" y=\"7\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"37\" y=\"7\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"47\" y=\"7\" width=\"10\" height=\"10\" class=\"k\" stroke-width=\"2.5\"/><rect x=\"7\" y=\"17\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"17\" y=\"17\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"27\" y=\"17\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"37\" y=\"17\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"47\" y=\"17\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"7\" y=\"27\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"17\" y=\"27\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"27\" y=\"27\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"37\" y=\"27\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"47\" y=\"27\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"7\" y=\"37\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"17\" y=\"37\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"27\" y=\"37\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"37\" y=\"37\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"47\" y=\"37\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"7\" y=\"47\" width=\"10\" height=\"10\" class=\"k\" stroke-width=\"2.5\"/><rect x=\"17\" y=\"47\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"27\" y=\"47\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"37\" y=\"47\" width=\"10\" height=\"10\" class=\"w\" stroke-width=\"2.5\"/><rect x=\"47\" y=\"47\" width=\"10\" height=\"10\" class=\"k\" stroke-width=\"2.5\"/><rect x=\"7\" y=\"7\" width=\"50\" height=\"50\" fill=\"none\" stroke-width=\"3.5\"/>",
  "comb":"<polygon points=\"41.5,15.6 36.8,23.8 27.2,23.8 22.5,15.6 27.2,7.3 36.8,7.3\" class=\"w\"/><polygon points=\"55.8,23.8 51.0,32.0 41.5,32.0 36.8,23.8 41.5,15.6 51.0,15.6\" class=\"w\"/><polygon points=\"55.8,40.2 51.0,48.4 41.5,48.4 36.8,40.2 41.5,32.0 51.0,32.0\" class=\"w\"/><polygon points=\"41.5,48.5 36.8,56.7 27.2,56.7 22.5,48.5 27.2,40.2 36.8,40.2\" class=\"w\"/><polygon points=\"27.2,40.2 22.5,48.4 13.0,48.4 8.2,40.2 13.0,32.0 22.5,32.0\" class=\"w\"/><polygon points=\"27.2,23.8 22.5,32.0 13.0,32.0 8.2,23.8 13.0,15.6 22.5,15.6\" class=\"w\"/><polygon points=\"41.5,32.0 36.8,40.2 27.2,40.2 22.5,32.0 27.2,23.8 36.8,23.8\" class=\"k\"/><text x=\"32\" y=\"37.3\" class=\"t inv\" font-size=\"14\">A</text>",
  "timeline":"<path d=\"M4 44h56\" stroke-width=\"3.5\"/><rect x=\"6\" y=\"22\" width=\"13\" height=\"16\" rx=\"2\" class=\"w\"/><rect x=\"45\" y=\"22\" width=\"13\" height=\"16\" rx=\"2\" class=\"w\"/><path d=\"M12.5 36v8M51.5 36v8\" stroke-width=\"2.5\"/><rect x=\"25\" y=\"6\" width=\"14\" height=\"18\" rx=\"2\" class=\"k\"/><path d=\"M32 28v14\" stroke-width=\"2.5\" stroke-dasharray=\"3 3\"/><path d=\"M27 37l5 6 5-6\" stroke-width=\"3\"/>",
  "compass":"<circle cx=\"32\" cy=\"32\" r=\"26\" class=\"w\"/><circle cx=\"32\" cy=\"32\" r=\"20\" fill=\"none\" stroke-width=\"2\"/><path d=\"M32 6v5M32 53v5M6 32h5M53 32h5\" stroke-width=\"3\"/><path d=\"M43.5 15.6L27.9 29.1L36.1 34.9z\" class=\"k\"/><path d=\"M20.5 48.4L27.9 29.1L36.1 34.9z\" class=\"w\"/><circle cx=\"32\" cy=\"32\" r=\"3\" class=\"w\" stroke-width=\"2.5\"/>",
  "element":"<rect x=\"18\" y=\"16\" width=\"40\" height=\"40\" rx=\"3\" class=\"k\"/><rect x=\"8\" y=\"8\" width=\"40\" height=\"40\" rx=\"3\" class=\"w\"/><text x=\"13\" y=\"19\" class=\"t\" font-size=\"9\" style=\"text-anchor:start\">26</text><text x=\"28\" y=\"39\" class=\"t\" font-size=\"22\">Fe</text>",
  "magnitude":"<path d=\"M4 54h56\" stroke-width=\"3\"/><path d=\"M6 54v-5M16 54v-5M26 54v-5M36 54v-5M46 54v-5M56 54v-5\" stroke-width=\"2.5\"/><circle cx=\"11\" cy=\"41\" r=\"3.5\" class=\"k\"/><circle cx=\"23\" cy=\"37\" r=\"7.5\" class=\"w\"/><circle cx=\"44\" cy=\"28\" r=\"16\" class=\"k\"/><circle cx=\"44\" cy=\"28\" r=\"6\" fill=\"#fff\" stroke=\"none\"/>",
  "kin":"<path d=\"M32 58V40M32 40L16 26M32 40l16-14M16 26L8 14M16 26l8-12M48 26l-8-12M48 26l8-12\" stroke-width=\"3.5\"/><circle cx=\"8\" cy=\"11\" r=\"5\" class=\"w\"/><circle cx=\"24\" cy=\"11\" r=\"5\" class=\"w\"/><circle cx=\"40\" cy=\"11\" r=\"5\" class=\"k\"/><circle cx=\"56\" cy=\"11\" r=\"5\" class=\"w\"/><circle cx=\"32\" cy=\"40\" r=\"3.5\" class=\"k\"/>",
  "crowns":"<rect x=\"6.5\" y=\"6.5\" width=\"17\" height=\"17\" class=\"w\" stroke-width=\"2\"/><rect x=\"23.5\" y=\"6.5\" width=\"17\" height=\"17\" class=\"w\" stroke-width=\"2\"/><rect x=\"40.5\" y=\"6.5\" width=\"17\" height=\"17\" class=\"w\" stroke-width=\"2\"/><rect x=\"6.5\" y=\"23.5\" width=\"17\" height=\"17\" class=\"w\" stroke-width=\"2\"/><rect x=\"23.5\" y=\"23.5\" width=\"17\" height=\"17\" class=\"w\" stroke-width=\"2\"/><rect x=\"40.5\" y=\"23.5\" width=\"17\" height=\"17\" class=\"w\" stroke-width=\"2\"/><rect x=\"6.5\" y=\"40.5\" width=\"17\" height=\"17\" class=\"w\" stroke-width=\"2\"/><rect x=\"23.5\" y=\"40.5\" width=\"17\" height=\"17\" class=\"w\" stroke-width=\"2\"/><rect x=\"40.5\" y=\"40.5\" width=\"17\" height=\"17\" class=\"w\" stroke-width=\"2\"/><rect x=\"6.5\" y=\"6.5\" width=\"51\" height=\"51\" fill=\"none\" stroke-width=\"3.5\"/><path d=\"M24.0 39.0L22.5 27.0L28.0 32.0L32.0 24.0L36.0 32.0L41.5 27.0L40.0 39.0z\" class=\"k\" stroke-width=\"1.5\"/><path d=\"M10.5 10.5l9 9M19.5 10.5l-9 9M44.5 44.5l9 9M53.5 44.5l-9 9\" stroke-width=\"2.5\"/>",
  "shadows":"<path d=\"M4 57h56\" stroke-width=\"3\"/><circle cx=\"13\" cy=\"37\" r=\"3.6\" class=\"k\" stroke=\"none\"/><path d=\"M8.5 56V46c0-3 2-4.8 4.5-4.8s4.5 1.8 4.5 4.8v10z\" class=\"k\" stroke=\"none\"/><path d=\"M29 41c0-4 3-6 7-6h8c3 0 5 2 5 5v3H29z\" class=\"k\" stroke=\"none\"/><path d=\"M30 42h3v14h-3zM35 42h3v14h-3zM42 42h3v14h-3zM46 42h3v14h-3z\" class=\"k\" stroke=\"none\"/><path d=\"M43 37l6-26 5 1-5 27z\" class=\"k\" stroke=\"none\"/><path d=\"M48 10c1-3 4-4 7-3l4 2c1 1 1 3-1 3l-5 1-5 1z\" class=\"k\" stroke=\"none\"/><path d=\"M50 8l-1-4M53 7l0-4\" stroke-width=\"2\"/><path d=\"M22 28l6-6M28 22h-5M28 22v5\" stroke-width=\"2.5\"/>",
  "footprint":"<path d=\"M8 22c6-8 18-6 24-12s18 0 20 8-4 10 0 16 2 16-8 18-14-2-20 2-16 2-18-8 4-10 0-14-6-6 2-10z\" class=\"w\" stroke-dasharray=\"4 4\" stroke-width=\"2.5\"/><path d=\"M18 26c4-5 10-3 14-7s10 0 11 5-2 6 0 9 1 9-5 10-8-1-11 1-9 1-10-5 2-6 0-8-3-3 1-5z\" class=\"k\"/><path d=\"M52 52l8 8M60 52v8h-8\" stroke-width=\"3\"/>"
};
A.SUBJECTS = [
  {id:"history", name:"History", blurb:"People, events and the order of things."},
  {id:"geography", name:"Geography", blurb:"Maps, borders, routes and shapes."},
  {id:"science", name:"Science and nature", blurb:"Elements, animals and the size of everything."},
  {id:"words", name:"Words and logic", blurb:"Wordplay and pure reasoning."}
];
A.GAMES = [
  {slug:"timeline",    name:"Timeline",       subject:"history",   color:"#ef9fb5", tag:"Slot each event into your timeline. Three mistakes and you’re out."},
  {slug:"overlap",     name:"Overlap",        subject:"history",   color:"#e9c27f", tag:"Who shared the most years with a famous life?"},
  {slug:"whos-who",    name:"Who’s Who",      subject:"history",   color:"#f5d665", tag:"Name the famous figure as the clues sharpen."},
  {slug:"outline",     name:"Outline",        subject:"geography", color:"#d3c2a3", tag:"Name the country from its shape."},
  {slug:"footprint",   name:"Footprint",      subject:"geography", color:"#e6a3a3", tag:"Resize one country to its true size against another."},
  {slug:"pinpoint",    name:"Pinpoint",       subject:"geography", color:"#93c4e6", tag:"Drop five cities on a blank map."},
  {slug:"crossing",    name:"Crossing",       subject:"geography", color:"#b7db9f", tag:"Travel between two countries by land."},
  {slug:"compass",     name:"Compass",        subject:"geography", color:"#7fc7b8", tag:"Aim across the map from one city to another, then guess how far."},
  {slug:"roll-call",   name:"Roll Call",      subject:"geography", color:"#bcdcdc", tag:"Name every country in a region against the clock."},
  {slug:"element",     name:"Element",        subject:"science",   color:"#f2a98e", tag:"Find the hidden element on the periodic table."},
  {slug:"kin",         name:"Kin",            subject:"science",   color:"#d6e29d", tag:"Guess the animal. Each guess shows how closely you’re related."},
  {slug:"magnitude",   name:"Magnitude",      subject:"science",   color:"#c8b6ea", tag:"How big, how far, how heavy? Guess the order of magnitude."},
  {slug:"shadows",     name:"Shadows",        subject:"science",   color:"#aab7c4", tag:"Size one shadow against another. How big is it really?"},
  {slug:"quartet",     name:"Quartet",        subject:"words",     color:"#bba6e6", tag:"Find four groups of four."},
  {slug:"placeword",   name:"Placeword",      subject:"words",     color:"#8fca8a", tag:"Guess the five-letter place in six tries."},
  {slug:"tiny-grid",   name:"Tiny Grid",      subject:"words",     color:"#a2cff2", tag:"A five-by-five crossword."},
  {slug:"comb",        name:"Comb",           subject:"words",     color:"#f6c84c", tag:"How many words can you make from seven letters?"},
  {slug:"crowns",      name:"Crowns",         subject:"words",     color:"#eaae7c", tag:"One crown in every row, column and region."}
];
A.icon = slug => `<svg class="gi" viewBox="0 0 64 64" aria-hidden="true">${I[slug]||""}</svg>`;
/* a game's icon on its own colour square */
A.badge = (slug, cls = "") => { const g = A.game(slug); return `<span class="badge ${cls}" style="--c:${g ? g.color : "#ddd"}">${A.icon(slug)}</span>`; };
A.game = slug => A.GAMES.find(g => g.slug === slug);
A.url = slug => A.root + "games/" + slug + "/index.html";

/* ---------------- time and randomness ---------------- */
const EPOCH = new Date(2026, 0, 1);
const dayOf = d => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - EPOCH) / 864e5) + 1; // puzzle number, 1 on 1 Jan 2026
A.today = dayOf(new Date());
/* archive: a game page opened with ?day=N (N before today) plays that day's puzzle. Results go to a separate store and never touch stats or streaks. */
const wantDay = parseInt(new URLSearchParams(location.search).get("day"), 10);
A.archive = Number.isFinite(wantDay) && wantDay >= 1 && wantDay < A.today ? wantDay : null;
A.day = d => d ? dayOf(d) : (A.archive || A.today);
A.dateOf = n => new Date(2026, 0, n);
A.dateLabel = (d = A.dateOf(A.day())) => d.toLocaleDateString("en-US", {weekday:"long", month:"long", day:"numeric", year:"numeric"});
A.dayUrl = (slug, n) => A.url(slug) + (n && n < A.today ? "?day=" + n : "");
A.hash = s => { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return (h ^= h >>> 16) >>> 0; };
A.rng = seed => { let a = (typeof seed === "string" ? A.hash(seed) : seed) >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
A.dailyRng = (slug, salt = "") => A.rng(slug + ":" + A.day() + ":" + salt);
A.shuffle = (arr, r = Math.random) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
A.pick = (arr, r = Math.random) => arr[Math.floor(r() * arr.length)];
A.norm = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
A.esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
A.km = (a, b) => { const r = Math.PI / 180, dl = (b.lat - a.lat) * r, dn = (b.lng - a.lng) * r, h = Math.sin(dl/2)**2 + Math.cos(a.lat*r) * Math.cos(b.lat*r) * Math.sin(dn/2)**2; return 12742 * Math.asin(Math.sqrt(h)); };
A.bearing = (a, b) => { const r = Math.PI/180, y = Math.sin((b.lng-a.lng)*r)*Math.cos(b.lat*r), x = Math.cos(a.lat*r)*Math.sin(b.lat*r) - Math.sin(a.lat*r)*Math.cos(b.lat*r)*Math.cos((b.lng-a.lng)*r); return (Math.atan2(y, x) / r + 360) % 360; };
A.arrow = deg => ["↑","↗","→","↘","↓","↙","←","↖"][Math.round(deg / 45) % 8];
A.num = n => Math.round(n).toLocaleString("en-US");
A.year = y => y < 0 ? (-y) + " BCE" : String(y);
A.span = (b, d) => b < 0 && d < 0 ? (-b) + "–" + (-d) + " BCE" : A.year(b) + "–" + A.year(d);

/* ---------------- country names ---------------- */
/* extra spellings people type; keys are normalised country codes from countries.json */
A.ALIASES = {USA:["usa","us","america","united states of america","the us"],GBR:["uk","britain","great britain","england","united kingdom of great britain and northern ireland"],
  ARE:["uae","emirates"],COD:["drc","dr congo","congo kinshasa","democratic republic of the congo","zaire"],COG:["congo","republic of the congo","congo brazzaville"],
  CIV:["ivory coast","cote divoire"],CZE:["czech republic","czechia"],SWZ:["swaziland","eswatini"],MKD:["macedonia","north macedonia"],MMR:["burma","myanmar"],
  TLS:["east timor","timor leste"],KOR:["south korea","korea"],PRK:["north korea"],RUS:["russia","russian federation"],TUR:["turkey","turkiye"],
  NLD:["holland","the netherlands"],VAT:["vatican","holy see","vatican city"],CPV:["cape verde","cabo verde"],FSM:["micronesia"],PSE:["palestine"],
  BIH:["bosnia","bosnia herzegovina"],TTO:["trinidad","trinidad tobago"],KNA:["st kitts and nevis","saint kitts"],LCA:["st lucia"],VCT:["st vincent","saint vincent"],
  STP:["sao tome"],CAF:["car","central african rep"],DOM:["dominican rep"],LAO:["laos"],VNM:["vietnam","viet nam"],SYR:["syria"],IRN:["iran","persia"],BRN:["brunei"],
  GNB:["guinea bissau"],GNQ:["equatorial guinea"],PNG:["png"],NZL:["nz","aotearoa"],XKX:["kosovo"],ESH:["western sahara"],TWN:["taiwan"]};
A.countryIndex = list => { const idx = {}; list.forEach(c => { idx[A.norm(c.n)] = c; idx[A.norm(c.n).replace(/^the /, "")] = c; (A.ALIASES[c.code] || []).forEach(a => idx[A.norm(a)] = c); }); return idx; };
A.findCountry = (idx, text) => idx[A.norm(text)] || idx[A.norm(text).replace(/^the /, "")] || null;

/* ---------------- storage ---------------- */
const NS = "alm:";
A.get = (k, d) => { try { const v = localStorage.getItem(NS + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
A.set = (k, v) => { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) {} };
const stateKey = slug => "state:" + slug + (A.archive ? ":" + A.archive : "");
A.loadState = slug => { const s = A.get(stateKey(slug), null); return s && s.day === A.day() ? s.data : null; };
A.saveState = (slug, data) => A.set(stateKey(slug), {day: A.day(), data});

/* ---------------- data files ---------------- */
const cache = {};
A.data = name => cache[name] || (cache[name] = fetch(A.root + "assets/data/" + name).then(r => { if (!r.ok) throw new Error("Could not load " + name); return r.json(); }));
A.script = src => new Promise((res, rej) => { const s = document.createElement("script"); s.src = A.root + src; s.onload = res; s.onerror = () => rej(new Error("Could not load " + src)); document.head.appendChild(s); });
A.mapLibs = () => window.d3 && window.topojson ? Promise.resolve() : Promise.all([A.script("assets/vendor/d3.min.js"), A.script("assets/vendor/topojson-client.min.js")]);
/* world map helper: returns {features, byNum} where features are GeoJSON countries keyed by ISO numeric id */
A.world = (res = "110m") => A.mapLibs().then(() => A.data("world-" + res + ".json")).then(t => {
  const f = topojson.feature(t, t.objects.countries).features; const byNum = {}; f.forEach(x => byNum[String(x.id).padStart(3, "0")] = x); return {topo: t, features: f, byNum};
});

/* ---------------- results, stats, streaks ---------------- */
/* records: rec:<slug> = { <day>: {won, score, bucket, detail} } ; stats are derived from records */
const recs = slug => A.get("rec:" + slug, {});
const arcs = slug => A.get("arc:" + slug, {});
A.records = recs;
A.result = slug => (A.archive ? arcs(slug) : recs(slug))[A.day()] || null;
/* how a given day went for a game, whether played on the day or later from the archive */
A.played = (slug, n) => recs(slug)[n] || arcs(slug)[n] || null;
A.record = (slug, r) => {
  const d = A.day(), store = A.archive ? "arc:" : "rec:", all = A.archive ? arcs(slug) : recs(slug);
  if (all[d]) return all[d];
  const hints = r.hints != null ? r.hints : A.hintsUsed(slug);
  const row = {won: !!r.won, score: r.score == null ? null : Math.round(r.score), bucket: r.bucket == null ? null : String(r.bucket), detail: Object.assign({}, r.detail || {}, hints ? {hints} : {})};
  if (!Object.keys(row.detail).length) row.detail = null;
  all[d] = row; A.set(store + slug, all); if (!A.archive) push(slug, d, row); emit("record", {slug, day: d, row, archive: !!A.archive});
  return row;
};
A.stats = slug => {
  const all = recs(slug), days = Object.keys(all).map(Number).sort((a, b) => a - b), today = A.today;
  let wins = 0, streak = 0, max = 0, run = 0, prev = null, best = null, total = 0, scored = 0; const dist = {};
  days.forEach(d => { const r = all[d]; if (r.won) wins++; if (r.score != null) { total += r.score; scored++; best = best == null ? r.score : Math.max(best, r.score); }
    if (r.bucket != null) dist[r.bucket] = (dist[r.bucket] || 0) + 1;
    run = r.won ? (prev === d - 1 && run > 0 ? run + 1 : 1) : 0; if (!r.won) run = 0; max = Math.max(max, run); prev = d; });
  const last = days[days.length - 1];
  streak = (last === today || last === today - 1) && all[last] && all[last].won ? run : 0;
  return {played: days.length, wins, winPct: days.length ? Math.round(100 * wins / days.length) : 0, streak, max, best, avg: scored ? Math.round(total / scored) : null, dist, today: all[today] || null};
};

/* ---------------- sound ---------------- */
let ac = null;
A.muted = () => A.get("muted", false);
A.sound = kind => { if (A.muted()) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume();
  const seq = {tap:[[520,.05,"triangle",.05]], good:[[660,.12,"sine",.07],[880,.18,"sine",.06,.08]], bad:[[180,.22,"sawtooth",.04]], win:[[523,.16,"sine",.07],[659,.16,"sine",.07,.1],[784,.3,"sine",.07,.2],[1047,.4,"sine",.05,.32]], flip:[[340,.04,"square",.025]]}[kind] || [];
  seq.forEach(([f, d, type, v, w = 0]) => { const t = ac.currentTime + w, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + .02); });
} catch (e) {} };

/* ---------------- theme ---------------- */
A.applyTheme = () => { const t = A.get("theme", "auto"); if (t === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", t); };
A.applyTheme();

/* ---------------- ui helpers ---------------- */
const ICON = {
  back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  help:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 015 0c0 1.7-2.5 2-2.5 4M12 17h.01"/></svg>',
  stats:'<svg viewBox="0 0 24 24"><path d="M5 20V12M12 20V5M19 20v-6"/></svg>',
  gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  menu:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  hint:'<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0012 3z"/></svg>'
};
A.ICON = ICON;
function el(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }
A.el = el;
A.toast = msg => { let box = document.querySelector(".alm-toasts"); if (!box) { box = el('<div class="alm-toasts" aria-live="polite"></div>'); document.body.appendChild(box); } const t = el(`<div class="alm-toast"></div>`); t.textContent = msg; box.appendChild(t); setTimeout(() => t.remove(), 1900); };
let openModal = null;
A.modal = ({title = "", body = "", wide = false, onClose} = {}) => {
  if (openModal) openModal.close(true);
  const scrim = el(`<div class="alm-scrim" role="presentation"><div class="alm-modal${wide ? " wide" : ""}" role="dialog" aria-modal="true" aria-label="${A.esc(title)}"><button class="ibtn x" aria-label="Close">${ICON.x}</button>${title ? `<h2>${A.esc(title)}</h2>` : ""}<div class="mb"></div></div></div>`);
  const mb = scrim.querySelector(".mb"); if (typeof body === "string") mb.innerHTML = body; else mb.appendChild(body);
  const prev = document.activeElement;
  const m = {el: scrim.querySelector(".alm-modal"), body: mb, close(silent) { scrim.remove(); document.removeEventListener("keydown", key); openModal = null; if (prev && prev.focus) prev.focus({preventScroll: true}); if (!silent && onClose) onClose(); }};
  const key = e => { if (e.key === "Escape") m.close(); };
  scrim.addEventListener("click", e => { if (e.target === scrim) m.close(); });
  scrim.querySelector(".x").onclick = () => m.close();
  document.addEventListener("keydown", key); document.body.appendChild(scrim); openModal = m;
  setTimeout(() => (scrim.querySelector(".mb input, .mb .btn.primary") || scrim.querySelector(".mb button") || scrim.querySelector(".x")).focus({preventScroll: true}), 30);
  return m;
};
A.share = (text, btn) => {
  const done = ok => { if (btn) { const o = btn.dataset.label || btn.textContent; btn.dataset.label = o; btn.textContent = ok ? "Copied" : "Select and copy"; setTimeout(() => btn.textContent = o, 1800); } if (ok) A.toast("Copied to clipboard"); };
  const fallback = () => { const box = document.querySelector(".sharebox"); if (box) { const r = document.createRange(); r.selectNodeContents(box); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } done(false); };
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => done(true), fallback); else fallback(); } catch (e) { fallback(); }
};
const countdown = () => { const n = new Date(), m = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1), s = Math.max(0, Math.floor((m - n) / 1000)); return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(v => String(v).padStart(2, "0")).join(":"); };

function statsHTML(slug, opts = {}) {
  const s = A.stats(slug); const g = A.game(slug);
  const labels = opts.labels || ["Played", "Win %", "Current streak", "Best streak"];
  let h = `<h3>Statistics</h3><div class="stats4"><div><b>${s.played}</b><span>${labels[0]}</span></div><div><b>${s.winPct}</b><span>${labels[1]}</span></div><div><b>${s.streak}</b><span>${labels[2]}</span></div><div><b>${s.max}</b><span>${labels[3]}</span></div></div>`;
  if (s.best != null && opts.showScore !== false) h += `<p class="note" style="margin-top:10px">Best ${s.best}${opts.scoreUnit ? " " + opts.scoreUnit : ""} · average ${s.avg}</p>`;
  const keys = opts.buckets || Object.keys(s.dist).sort((a, b) => (+a) - (+b));
  if (keys.length && Object.keys(s.dist).length) {
    const mx = Math.max(1, ...keys.map(k => s.dist[k] || 0)); const mine = s.today && s.today.bucket;
    h += `<h3>${A.esc(opts.distTitle || "Distribution")}</h3><div class="dist">` + keys.map(k => { const v = s.dist[k] || 0; return `<div class="r"><span>${A.esc(opts.bucketLabel ? opts.bucketLabel(k) : k)}</span><div><div class="bar${k === mine ? " hi" : ""}" style="width:${Math.max(7, 100 * v / mx)}%">${v}</div></div></div>`; }).join("") + `</div>`;
  }
  h += `<div class="lbslot"></div>`;
  return h;
}
A.statsOpts = {};
A.showStats = (slug = A.slug) => { const m = A.modal({title: "Your stats", body: statsHTML(slug, A.statsOpts[slug] || {})}); fillLeaderboard(m.body.querySelector(".lbslot"), slug); };
A.results = ({title, big, sub, shareText, extra = "", slug = A.slug, practice = false} = {}) => {
  if (!practice && !A.archive && shareText && A.result(slug)) A.set("share:" + slug, {day: A.today, text: String(shareText)});
  const others = A.shuffle(A.GAMES.filter(g => g.slug !== slug && !A.stats(g.slug).today), A.rng(slug + A.day())).slice(0, 4);
  const body = `${big != null ? `<div class="res-big">${A.esc(big)}</div>` : ""}${sub ? `<p class="res-sub">${A.esc(sub)}</p>` : ""}${(() => { const rr = A.result(slug), h = rr && rr.detail && rr.detail.hints; return h && !practice ? `<p class="res-hints">${h} hint${h > 1 ? "s" : ""} used</p>` : ""; })()}
    ${extra}${shareText ? `<div class="sharebox">${A.esc(shareText)}</div><div class="row center"><button class="btn primary" data-share>Share your result</button></div>` : ""}
    ${statsHTML(slug, A.statsOpts[slug] || {})}
    ${A.archive ? `<p class="countdown">Past puzzle No. ${A.archive}. Archive results don’t change your stats. <a href="${A.root}archive/index.html?game=${slug}">More past puzzles</a></p>` : `<p class="countdown">Next puzzle in <b data-cd>${countdown()}</b></p>`}
    <p class="res-links"><a href="${A.root}leaderboards/index.html?game=${slug}">Leaderboard</a><a href="${A.root}stats/index.html#${slug}">All your stats</a><a href="${A.root}archive/index.html?game=${slug}">Past puzzles</a></p>
    ${!A.user ? `<div class="nudge"><div><b>Keep your streak safe</b><span>A free account saves your stats on every device and puts you on the daily leaderboard.</span></div><a class="btn small primary" href="${A.root}account/index.html#create">Create account</a></div>` : ""}
    ${others.length ? `<h3>Play next</h3><div class="next-games">${others.map(g => `<a href="${A.url(g.slug)}">${A.badge(g.slug, "xs")}<span>${A.esc(g.name)}</span></a>`).join("")}</div>` : ""}`;
  const m = A.modal({title: title || "", body});
  m.el.querySelector("h2") && m.el.querySelector("h2").classList.add("res-title");
  const b = m.body.querySelector("[data-share]"); if (b) b.onclick = () => A.share(shareText, b);
  const cd = m.body.querySelector("[data-cd]"); if (cd) { const iv = setInterval(() => { if (!document.body.contains(cd)) return clearInterval(iv); cd.textContent = countdown(); }, 1000); }
  fillLeaderboard(m.body.querySelector(".lbslot"), slug);
  return m;
};
A.helpHTML = {};
A.help = (slug, html) => { A.helpHTML[slug] = html; };
A.showHelp = (slug = A.slug) => A.modal({title: "How to play", body: A.helpHTML[slug] || "<p>No instructions yet.</p>"});
A.showSettings = () => {
  const t = A.get("theme", "auto");
  const m = A.modal({title: "Settings", body: `<h3>Appearance</h3><div class="row" role="radiogroup">${["auto","light","dark"].map(v => `<button class="btn small${v === t ? " primary" : ""}" data-t="${v}">${v === "auto" ? "Match device" : v[0].toUpperCase() + v.slice(1)}</button>`).join("")}</div>
    <h3>Sound</h3><button class="btn small" data-mute>${A.muted() ? "Turn sound on" : "Turn sound off"}</button>
    <h3>Account</h3><p>${A.user ? `Signed in as <b>${A.esc(A.profile && A.profile.username || A.user.email)}</b>. Your results sync across devices.` : "Log in to keep your streaks on every device."}</p><a class="btn small" href="${A.root}account/index.html">${A.user ? "Your account" : "Log in"}</a>`});
  m.body.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { A.set("theme", b.dataset.t); A.applyTheme(); A.showSettings(); });
  m.body.querySelector("[data-mute]").onclick = e => { A.set("muted", !A.muted()); e.target.textContent = A.muted() ? "Turn sound on" : "Turn sound off"; };
};

/* ---------------- hints ----------------
   A game offers a hint with A.hint({label, cost, left, use, counts}); A.hint(null) takes it away.
   label: what the hint does ("Reveal one letter"); cost: what it costs ("Costs 20 points"), optional;
   left: hints remaining, optional; use(): applies the hint and may return text to show the player;
   counts: false for practice rounds, so the daily hint count isn't touched. */
let hintCfg = null;
const hintKey = slug => "hints:" + slug + ":" + (A.archive ? "a" : "") + A.day();
A.hintsUsed = (slug = A.slug) => A.get(hintKey(slug), 0);
A.hint = cfg => { hintCfg = cfg || null; const b = document.querySelector(".alm-top [data-hint]"); if (!b) return;
  const on = !!(hintCfg && hintCfg.left !== 0); b.disabled = !on; b.classList.toggle("has", on);
  b.setAttribute("aria-label", on ? "Hint: " + hintCfg.label + (hintCfg.left != null ? ` (${hintCfg.left} left)` : "") : "No hint available right now");
  const n = b.querySelector(".n"); if (n) n.dataset.n = on && hintCfg.left != null ? hintCfg.left : ""; };
A.showHint = () => {
  if (!hintCfg || hintCfg.left === 0) { A.toast("No hint available right now"); return; }
  const c = hintCfg, used = A.hintsUsed();
  const m = A.modal({title: "Need a hint?", body: `<p class="hint-what">${A.esc(c.label)}</p>${c.cost ? `<p class="note" style="text-align:left">${A.esc(c.cost)}</p>` : ""}${c.left != null ? `<p class="note" style="text-align:left">${c.left} left${A.archive || c.counts === false ? "" : " today"}.</p>` : ""}${used && c.counts !== false ? `<p class="note" style="text-align:left">You’ve used ${used} on this puzzle.</p>` : ""}<div class="row" style="margin-top:16px"><button class="btn primary" data-use>Show hint</button><button class="btn" data-no>Not now</button></div>`});
  m.body.querySelector("[data-no]").onclick = () => m.close();
  m.body.querySelector("[data-use]").onclick = () => {
    if (c.counts !== false) A.set(hintKey(A.slug), A.hintsUsed() + 1);
    let out; try { out = c.use(); } catch (e) { console.error(e); }
    if (typeof out === "string" && out) m.body.innerHTML = `<p class="hint-out">${A.esc(out)}</p><div class="row" style="margin-top:16px"><button class="btn primary" data-ok>Back to the game</button></div>`, m.body.querySelector("[data-ok]").onclick = () => { m.close(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); }, m.body.querySelector("[data-ok]").focus();
    else { m.close(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); }
    A.sound("tap");
  };
};

/* ---------------- your day across every game ---------------- */
/* days in a row with at least one daily puzzle played (today, or up to yesterday if today is still open) */
A.dayStreak = () => {
  const days = new Set(); A.GAMES.forEach(g => Object.keys(recs(g.slug)).forEach(d => days.add(+d)));
  let d = days.has(A.today) ? A.today : A.today - 1, n = 0;
  while (days.has(d)) { n++; d--; }
  return n;
};
/* one share text for everything played today, built from each game's own share line */
A.dayShare = () => {
  const lines = A.GAMES.filter(g => recs(g.slug)[A.today]).map(g => {
    const sv = A.get("share:" + g.slug, null);
    const first = sv && sv.day === A.today ? sv.text.split("\n")[0].replace(/\s+No\.\s*\d+/, "").replace(/\s+/g, " ").trim() : "";
    const r = recs(g.slug)[A.today];
    return first || `${g.name} ${r.won ? "solved" : "played"}`;
  });
  if (!lines.length) return "";
  const n = A.dayStreak();
  return `Inkling, ${A.dateOf(A.today).toLocaleDateString("en-US", {month: "long", day: "numeric"})}\n${lines.join("\n")}${n > 1 ? `\n${n}-day streak` : ""}`;
};

/* ---------------- menu ---------------- */
A.menu = () => {
  const cur = A.slug;
  const links = [["", "Today’s games", "index.html"], ["", "Your stats", "stats/index.html"], ["", "Leaderboards", "leaderboards/index.html"], ["", "Past puzzles", "archive/index.html"], ["", A.user ? "Your account" : "Log in or create account", "account/index.html"], ["", "About", "about/index.html"]];
  const body = `<nav class="menu"><div class="menu-links">${links.map(l => `<a href="${A.root}${l[2]}">${A.esc(l[1])}</a>`).join("")}</div>
    ${A.SUBJECTS.map(s => `<h3>${s.name}</h3><div class="menu-games">${A.GAMES.filter(g => g.subject === s.id).map(g => `<a href="${A.url(g.slug)}"${g.slug === cur ? ' aria-current="page"' : ""}>${A.badge(g.slug, "xs")}<span>${A.esc(g.name)}</span>${A.stats(g.slug).today ? '<i class="tick" aria-label="played today"></i>' : ""}</a>`).join("")}</div>`).join("")}
    <div class="menu-foot"><button class="btn small" data-settings>Settings</button></div></nav>`;
  const m = A.modal({title: A.name, body});
  m.el.classList.add("drawer"); m.el.parentElement.classList.add("drawer-scrim");
  m.body.querySelector("[data-settings]").onclick = () => A.showSettings();
};

/* ---------------- header + splash for game pages ---------------- */
function authSlot() { return A.user ? `<a class="ibtn" href="${A.root}account/index.html" aria-label="Your account"><span class="avatar">${A.esc((A.profile && A.profile.username || A.user.email || "?")[0])}</span></a>` : `<a class="signin" href="${A.root}account/index.html" aria-label="Log in"><span class="t">Log in</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20c.9-3.9 3.7-6 7.2-6s6.3 2.1 7.2 6"/></svg></a>`; }
A.header = (slug, opts = {}) => {
  const g = slug && A.game(slug);
  const h = el(`<header class="alm-top${g ? " g" : ""}">
    <button class="ibtn" data-menu aria-label="Menu">${ICON.menu}</button>
    ${g ? `<a class="gtitle" href="${A.root}index.html" aria-label="${A.esc(g.name)}: all games">${A.badge(g.slug, "sm")}<span class="gname">${A.esc(g.name)}</span></a>${A.archive ? `<span class="arch" title="${A.esc(A.dateLabel())}">No. ${A.archive}</span>` : ""}` : `<a class="mark" href="${A.root}index.html"><img src="${A.root}assets/brand/icon.svg" alt="" width="30" height="30">${A.name}</a>`}
    <span class="grow"></span>
    <span class="icons">${g ? `<button class="ibtn hintb" data-hint disabled aria-label="No hint available right now">${ICON.hint}<span class="n" aria-hidden="true"></span></button><button class="ibtn" data-h aria-label="How to play">${ICON.help}</button><button class="ibtn" data-s aria-label="Statistics">${ICON.stats}</button>` : ""}<button class="ibtn gear" data-g aria-label="Settings">${ICON.gear}</button><span data-auth>${authSlot()}</span></span></header>`);
  if (g) { h.querySelector("[data-h]").onclick = () => A.showHelp(slug); h.querySelector("[data-s]").onclick = () => A.showStats(slug); h.querySelector("[data-hint]").onclick = A.showHint; }
  h.querySelector("[data-g]").onclick = A.showSettings;
  h.querySelector("[data-menu]").onclick = A.menu;
  document.body.prepend(h);
  on("auth", () => { h.querySelector("[data-auth]").innerHTML = authSlot(); });
  if (hintCfg) A.hint(hintCfg);
  return h;
};
/* splash: call A.splash({onPlay, onPractice?, playLabel?}) once your game is ready to start */
A.splash = ({onPlay, onPractice, onResults, playLabel = "Play", subtitle} = {}) => {
  const g = A.game(A.slug), done = A.result(A.slug), inProgress = !!A.loadState(A.slug);
  const s = el(`<div class="splash" style="--game:${g.color}"><div class="in"><div class="gico">${A.icon(g.slug)}</div><h1>${A.esc(g.name)}</h1><p class="tag">${A.esc(subtitle || g.tag)}</p>
    <div class="row center">${done ? `<button class="btn primary" data-r>See results</button>` : `<button class="btn primary" data-p>${inProgress ? "Continue" : A.esc(playLabel)}</button>`}${onPractice ? `<button class="btn" data-x>Practice</button>` : ""}${!done && !A.get("seen:" + g.slug, false) ? `<button class="btn" data-hh>How to play</button>` : ""}</div>
    <div class="when">${A.archive ? `<span>From the archive</span>` : ""}<b>${A.esc(A.dateLabel())}</b><span>No. ${A.day()}</span>${A.user ? `<span>Playing as ${A.esc(A.profile && A.profile.username || A.user.email)}</span>` : `<a href="${A.root}account/index.html">Log in to keep your streak</a>`}</div></div></div>`);
  const go = fn => { A.set("seen:" + g.slug, true); s.classList.add("out"); setTimeout(() => s.remove(), 260); fn && fn(); };
  const p = s.querySelector("[data-p]"); if (p) p.onclick = () => go(onPlay);
  const r = s.querySelector("[data-r]"); if (r) r.onclick = () => go(onResults || onPlay);
  const x = s.querySelector("[data-x]"); if (x) x.onclick = () => go(onPractice);
  const hh = s.querySelector("[data-hh]"); if (hh) hh.onclick = () => A.showHelp(g.slug);
  document.body.appendChild(s); (p || r).focus({preventScroll: true});
};

/* ---------------- events ---------------- */
const handlers = {};
function on(ev, fn) { (handlers[ev] = handlers[ev] || []).push(fn); }
function emit(ev, data) { (handlers[ev] || []).forEach(fn => { try { fn(data); } catch (e) { console.error(e); } }); }
A.on = on;

/* ---------------- accounts (Supabase) ---------------- */
A.cloud = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
A.user = null; A.profile = null; A.sb = null;
let ready;
A.ready = ready = (async () => {
  if (!A.cloud) return;
  try {
    if (!window.supabase) await A.script("assets/vendor/supabase.js");
    A.sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, {auth: {persistSession: true, autoRefreshToken: true, detectSessionInUrl: true}});
    const {data} = await A.sb.auth.getSession(); await setUser(data.session && data.session.user);
    A.sb.auth.onAuthStateChange((_e, session) => { setUser(session && session.user); });
  } catch (e) { console.warn("Accounts unavailable:", e.message); A.cloud = false; }
})();
async function setUser(u) {
  const changed = (u && u.id) !== (A.user && A.user.id); A.user = u || null;
  if (!changed) return;
  if (A.user) { try { const {data} = await A.sb.from("profiles").select("username").eq("id", A.user.id).maybeSingle(); A.profile = data || null; } catch (e) {} await syncAll(); }
  else A.profile = null;
  emit("auth", A.user);
}
async function push(slug, day, row) {
  if (!A.sb || !A.user) return;
  try { await A.sb.from("results").upsert({user_id: A.user.id, game: slug, day, won: row.won, score: row.score, bucket: row.bucket, detail: row.detail}, {onConflict: "user_id,game,day", ignoreDuplicates: true}); } catch (e) {}
}
async function syncAll() {
  if (!A.sb || !A.user) return;
  try {
    const rows = []; A.GAMES.forEach(g => { const r = recs(g.slug); Object.keys(r).forEach(d => rows.push({user_id: A.user.id, game: g.slug, day: +d, won: r[d].won, score: r[d].score, bucket: r[d].bucket, detail: r[d].detail})); });
    for (let i = 0; i < rows.length; i += 500) await A.sb.from("results").upsert(rows.slice(i, i + 500), {onConflict: "user_id,game,day", ignoreDuplicates: true});
    const {data} = await A.sb.from("results").select("game,day,won,score,bucket,detail").eq("user_id", A.user.id).limit(10000);
    (data || []).forEach(x => { if (!A.game(x.game)) return; const r = recs(x.game); if (!r[x.day]) { r[x.day] = {won: x.won, score: x.score, bucket: x.bucket, detail: x.detail}; A.set("rec:" + x.game, r); } });
    emit("sync");
  } catch (e) { console.warn("Sync failed:", e.message); }
}
A.sync = syncAll;
/* leaderboards: every call resolves to null when accounts are off or the server can't be reached */
const rpc = async (fn, args) => { if (!A.cloud) return null; await ready; if (!A.sb) return null; try { const {data, error} = await A.sb.rpc(fn, args); return error ? null : data; } catch (e) { return null; } };
A.lb = {
  board: (game, day = A.today, limit = 20) => rpc("leaderboard", {p_game: game, p_day: day, p_limit: limit}),
  myRank: async (game, day = A.today) => { if (!A.user) return null; const d = await rpc("my_rank", {p_game: game, p_day: day}); return d && d[0] || null; },
  solvers: (day = A.today) => rpc("daily_solvers", {p_day: day}),
  streaks: (day = A.today) => rpc("streak_board", {p_day: day})
};
A.ordinal = n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th","st","nd","rd"][n % 10] || "th");
async function fillLeaderboard(slot, slug) {
  if (!slot) return;
  if (!A.cloud) { slot.innerHTML = ""; return; }
  const day = A.day();
  const [rows, mine] = await Promise.all([A.lb.board(slug, day, 10), A.archive ? null : A.lb.myRank(slug)]);
  if (!rows || !rows.length) return;
  const me = A.profile && A.profile.username;
  slot.innerHTML = `<h3>${A.archive ? "Leaderboard for No. " + day : "Today’s leaderboard"}</h3>${mine ? `<p class="note" style="text-align:left;margin:-4px 0 8px">You’re ${A.ordinal(mine.rank)} of ${A.num(mine.total)}.</p>` : ""}<table class="lb">${rows.map((r, i) => `<tr class="${r.username === me ? "me" : ""}"><td class="rk">${i + 1}</td><td>${A.esc(r.username)}</td><td>${r.score == null ? (r.won ? "Solved" : "–") : A.num(r.score)}</td></tr>`).join("")}</table><p style="margin-top:8px"><a href="${A.root}leaderboards/index.html?game=${slug}">Full leaderboard</a></p>`;
}

/* offline support: only on a real site (http/https, not inside another page's frame) */
try {
  const cfgLocal = !!(window.ALMANAC_CONFIG && window.ALMANAC_CONFIG.offlineOnLocalhost);
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol) && window.top === window && (cfgLocal || !/^(localhost|127\.)/.test(location.hostname)))
    window.addEventListener("load", () => navigator.serviceWorker.register(A.root + "sw.js").catch(() => {}));
} catch (e) {}

/* ---------------- page boot ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  const slug = document.body.dataset.game;
  if (slug) { A.slug = slug; const g = A.game(slug); document.documentElement.style.setProperty("--game", g ? g.color : "#ddd"); A.header(slug); if (!A.get("seen:" + slug, false)) A.set("firstVisit:" + slug, true); }
  document.querySelectorAll("form").forEach(f => f.addEventListener("submit", e => e.preventDefault()));
});
})();
