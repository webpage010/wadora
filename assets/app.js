/* Page code. Content is in data.js, interface texts are in i18n.js. */
(function (root) {
const NODE = typeof module !== "undefined" && module.exports;
const W = NODE ? require("./data.js") : root.WADORA, I = NODE ? require("./i18n.js") : root.WADORA_I18N;
const { CONFIG: C, CATS, DEST, TAGS, DAY, REVIEWS } = W, TRIPS = W.TRIPS.filter(t => !t.hide);
const LANGS = { en: ["English", 0], ar: ["العربية", 1], it: ["Italiano", 2], ru: ["Русский", 3] }, CURS = { USD: "$", EUR: "€", GBP: "£", EGP: "E£" };
let L = "en", CUR = "USD";

/* ---------- helpers ---------- */
const i = a => a[LANGS[L][1]] || a[0], u = k => i(I[k]);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const trip = id => TRIPS.find(t => t.id === id), dest = id => DEST.find(d => d.id === id), inDest = id => TRIPS.filter(t => t.d.includes(id));
const usd = n => `<bdi dir="ltr">$${n}</bdi>`;
const money = n => CUR === "USD" ? usd(n) : `<bdi dir="ltr">≈ ${CURS[CUR]}${Math.round(n * C.rates[CUR]).toLocaleString("en-US")}</bdi>`;
const minP = t => { const p = t.o.map(o => o[1]).filter(n => n !== null); return p.length ? Math.min(...p) : null };
const unit = t => t.car ? i(t.o[0][0]).toLowerCase() : u(t.veh ? "pv" : "pp");
const img = (n, cls, alt, eager) => `<img src="assets/img/${n}.jpg" alt="${esc(alt || "")}"${cls ? ` class="${cls}"` : ""} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const wa = t => `https://wa.me/${C.whatsapp}${t ? "?text=" + encodeURIComponent(t) : ""}`;
const ext = 'target="_blank" rel="noopener"';
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', star: '<path d="M12 4l2.2 5.1 5.5.5-4.2 3.6 1.3 5.4L12 15.7l-4.8 2.9 1.3-5.4L4.3 9.6l5.5-.5z"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>', shield: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  car: '<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16"/><circle cx="7.5" cy="16.5" r="1.6"/><circle cx="16.5" cy="16.5" r="1.6"/>', cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/>', phone: '<path d="M6 3h3l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v3a3 3 0 01-3 3A15 15 0 013 6a3 3 0 013-3z"/>', bag: '<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2"/>', trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>', tag: '<path d="M4 12V5a1 1 0 011-1h7l8 8-8 8z"/><circle cx="8.5" cy="8.5" r="1.2"/>', compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'
};
const ic = (n, c) => `<svg class="ic${c ? " " + c : ""}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const WAI = '<svg class="wai" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 18.2c-1.6 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1112 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 01-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.100 0 1.300.9 2.500 1 2.600.1.2 1.800 2.800 4.400 3.900 1.600.7 2.200.7 3 .6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200 0-.1-.200-.200-.500-.300z"/></svg>';

/* ---------- small parts ---------- */
const price = t => { const p = minP(t); return p === null ? `<b class="ask">${u("ask")}</b>` : `<span>${t.o.length > 1 ? u("from") + " " : ""}<b>${money(p)}</b> <small>${unit(t)}</small></span>` };
const card = (t, d) => `<article class="card"><a class="ci" href="tour-${t.id}.html" tabindex="-1" aria-hidden="true">${img(t.img)}</a><div class="cb"><h3><a href="tour-${t.id}.html">${i(t.n)}</a></h3>
<p class="mt">${ic("pin")}${i(dest(d || t.d[0]).n)}</p><p class="mt">${ic("clock")}${t.day ? i(t.day) + " · " : ""}<bdi>${i(t.tm)}</bdi></p><div class="cp">${price(t)}</div><a class="btn or" href="tour-${t.id}.html">${minP(t) === null ? u("askBtn") : u("book")}</a></div></article>`;
const rail = (html, cls) => `<div class="rail"><button class="ar pv" type="button" data-rail="-1" aria-label="‹">${ic("left")}</button><div class="track ${cls || ""}">${html}</div><button class="ar nx" type="button" data-rail="1" aria-label="›">${ic("right")}</button></div>`;
const dcard = d => `<a class="dc" href="${d.id}.html">${img(d.img)}<span class="dt"><b>${i(d.n)}</b><span class="pill">${inDest(d.id).length} ${u("trips")}</span></span></a>`;
const more = (href, t) => `<a class="more" href="${href}">${t} ${ic("arrow", "fl")}</a>`;
const cta = () => `<section class="wrap"><div class="cta">${img("reef", "bgi")}<div><h2>${u("ctaT")}</h2><p>${u("ctaS")}</p><a class="btn wa" href="${wa("Hello Wadora Trips, I would like help planning my trip.")}" ${ext}>${WAI}${u("plan")}</a></div></div></section>`;
const faq = () => `<section class="wrap narrow" id="faq"><h2 class="c">${u("faqT")}</h2>${I.faq.map((f, n) => `<details${n ? "" : " open"}><summary>${i(f[0])}</summary><p>${i(f[1])}</p></details>`).join("")}</section>`;
const reviews = list => list.length ? `<section class="wrap"><h2 class="c">${u("revT")}</h2>${rail(list.map(r => `<div class="rv"><b>${esc(r.name)}</b><div class="stars" aria-label="${+r.stars}/5">${"★".repeat(+r.stars)}</div><p>${esc(r.text)}</p>${trip(r.trip) ? `<a href="tour-${r.trip}.html">${i(trip(r.trip).n)}</a>` : ""}</div>`).join(""))}</section>` : "";
const why = () => `<section class="wrap"><h2 class="c sm">${u("whyT")}</h2><div class="why">${["pin", "car", "cash", "phone"].map((k, n) => `<div>${ic(k)}<span><b>${i(I.why[n][0])}</b><small>${i(I.why[n][1])}</small></span></div>`).join("")}</div></section>`;
const how = () => `<section class="wrap"><h2 class="c">${u("howT")}</h2><div class="steps">${I.how.map((s, n) => `<div class="box"><span class="n">${n + 1}</span><h3>${i(s[0])}</h3><p>${i(s[1])}</p></div>`).join("")}</div></section>`;
const hero = (pic, h, s, extra, cls) => `<section class="hero ${cls || ""}">${img(pic, "bgi", "", 1)}<div class="wrap">${h}${s ? `<p>${s}</p>` : ""}${extra || ""}</div></section>`;
const crumb = (...a) => `<nav class="crumb" aria-label="breadcrumb">${a.map(x => x[1] ? `<a href="${x[1]}">${x[0]}</a>` : `<span>${x[0]}</span>`).join(" › ")}</nav>`;
const searchBox = q => `<form class="search" role="search" action="destinations.html" method="get">${ic("search")}<input name="q" type="search" autocomplete="off" value="${esc(q || "")}" placeholder="${u("searchPh")}" aria-label="${u("search")}"><button class="go" aria-label="${u("search")}">${ic("arrow", "fl")}</button><div class="sug" hidden></div></form>`;

/* ---------- header and footer ---------- */
function season(now) {
  if (!C.season || !now) return null;
  const m = now.getMonth(), d = now.getDate();
  if (m === 11 && d >= 15) { const y = now.getFullYear() + 1, n = Math.round((new Date(y, 0, 1) - new Date(now.getFullYear(), m, d)) / 864e5); return `<div class="xmas"><span>✨ ${u("xmas")}</span> <b>⏳ ${n} ${u("daysTo")} ${y}</b></div>` }
  return m === 0 && d <= 7 ? `<div class="xmas"><span>✨ ${u("ny")} ✨</span></div>` : null;
}
function header(kind, now) {
  const a = (h, k, t) => `<a href="${h}"${kind === k ? ' aria-current="page"' : ""}>${t}</a>`;
  return `<a class="skip" href="#main">${u("skip")}</a>${season(now) || ""}<header><div class="wrap hd"><a class="logo" href="index.html"><img src="assets/img/logo.jpg" alt="" width="52" height="52"><span>Wadora <i>Trips</i></span></a>
<nav id="nav" aria-label="${u("menu")}">${a("index.html", "home", u("home"))}<div class="dd"><a href="destinations.html"${["dests", "dest"].includes(kind) ? ' aria-current="page"' : ""}>${u("dests")} <span aria-hidden="true">▾</span></a><div class="ddm">${DEST.map(d => `<a href="${d.id}.html">${i(d.n)}</a>`).join("")}</div></div>${a("booking.html", "booking", u("booking") + '<span class="cn" hidden></span>')}${a("contact.html", "contact", u("contact"))}${a("about.html", "about", u("about"))}</nav>
<div class="tools"><select id="lang" aria-label="${u("lang")}">${Object.keys(LANGS).map(k => `<option value="${k}"${k === L ? " selected" : ""}>${k.toUpperCase()} · ${LANGS[k][0]}</option>`).join("")}</select><select id="cur" aria-label="${u("cur")}">${Object.keys(CURS).map(k => `<option value="${k}"${k === CUR ? " selected" : ""}>${CURS[k]} ${k}</option>`).join("")}</select>
<a class="bag" href="booking.html" aria-label="${u("booking")}">${ic("bag")}<span class="cn" hidden></span></a><button class="bur" type="button" aria-label="${u("menu")}" aria-expanded="false" aria-controls="nav">${ic("menu")}</button></div></div></header>`;
}
const footer = () => `<footer><div class="wrap fg"><div><img class="flogo" src="assets/img/logo.jpg" alt="Wadora Trips" width="120" height="120" loading="lazy"><p>${u("footS")}</p><p>${ic("pin")} ${u("loc")}</p><a class="fwa" href="${wa()}" ${ext}>${WAI}<bdi dir="ltr">${C.phone}</bdi></a></div>
<div><h2>${u("dests")}</h2>${DEST.map(d => `<a href="${d.id}.html">${i(d.n)}</a>`).join("")}</div>
<div><h2>${u("cats")}</h2>${Object.keys(CATS).map(k => `<a href="sharm-el-sheikh.html#${k}">${i(CATS[k].n)}</a>`).join("")}</div>
<div><h2>${u("company")}</h2><a href="about.html">${u("about")}</a><a href="contact.html">${u("contact")}</a><a href="index.html#faq">${u("faqT")}</a><a href="privacy.html">${u("privacy")}</a><a href="terms.html">${u("terms")}</a><a href="credits.html">${u("credits")}</a></div></div>
<div class="wrap copy">© 2026 Wadora Trips. ${u("rights")}</div></footer><a class="fw" href="${wa()}" ${ext} aria-label="WhatsApp">${WAI}</a>`;

/* ---------- pages ---------- */
let tab = "sharm-el-sheikh", S = null, form = {};
const homeTrips = () => { const l = inDest(tab); return [...l.filter(t => t.top), ...l.filter(t => !t.top)].slice(0, 8) };
const topBlock = () => `<div class="tabs">${DEST.map(d => `<button type="button" class="tab" data-tab="${d.id}" aria-pressed="${d.id === tab}">${i(d.n)}</button>`).join("")}</div><div class="hh sub"><span>${u("destH")} ${i(dest(tab).n)}</span>${more(tab + ".html", u("viewAll"))}</div>${rail(homeTrips().map(t => card(t, tab)).join(""))}`;
const PAGES = {
  home(id, x) {
    const h = x.now ? x.now.getHours() : 9;
    return hero("hero", `<span class="hi">${u(h < 12 ? "gm" : h < 18 ? "ga" : "ge")} 👋</span><h1>${u("h1")}</h1>`, u("h2"), searchBox(), "big") +
      `<section class="wrap"><div class="hh"><h2>${u("dests")}</h2>${more("destinations.html", u("allDests"))}</div>${rail(DEST.map(dcard).join(""), "dts")}</section>
<section class="wrap" id="trips"><h2>${u("top")}</h2><div id="top">${topBlock()}</div></section>${why()}${reviews(REVIEWS)}
<section class="wrap"><h2 class="c">${u("expT")}</h2><div class="split">${img("gem")}<div><h3>${u("expH")}</h3>${I.exp.map(p => `<p>${i(p)}</p>`).join("")}${more("about.html", u("about"))}</div></div></section>${how()}${faq()}${cta()}`;
  },
  dests(id, x) {
    const q = (x.q || "").trim().slice(0, 80);
    if (q) { const r = find(q); return `<section class="wrap pt"><h1>${u("results")}: “${esc(q)}”</h1>${searchBox(q)}${r.d.length ? `<div class="dgrid">${r.d.map(dcard).join("")}</div>` : ""}${r.t.length ? `<div class="grid">${r.t.map(t => card(t)).join("")}</div>` : ""}${r.d.length || r.t.length ? "" : `<p class="none">${u("nores")}</p>`}</section>${cta()}` }
    return hero("hurghada", `<h1>${u("allDests")}</h1>`, u("destsS"), searchBox()) + `<section class="wrap"><div class="dgrid">${DEST.map(dcard).join("")}</div></section>${cta()}`;
  },
  dest(id) {
    const d = dest(id), l = inDest(id), cs = Object.keys(CATS).filter(k => l.some(t => t.c === k)), ps = l.map(minP).filter(n => n !== null);
    return hero(d.img, `<h1>${u("destH")} ${i(d.n)}</h1>`, i(d.s), `<div class="stats"><div>${ic("compass")}<b>${l.length}</b><small>${u("ntrip")}</small></div><div>${ic("grid")}<b>${cs.length}</b><small>${u("ncat")}</small></div>${ps.length ? `<div>${ic("tag")}<b>${money(Math.min(...ps))}</b><small>${u("from")}</small></div>` : ""}</div>`) +
      `<section class="wrap"><h2 class="c">${u("byCat")}</h2><div class="cats">${cs.map(k => `<a href="#${k}">${img(l.find(t => t.c === k).img)}<b>${i(CATS[k].n)}</b></a>`).join("")}</div></section>` +
      cs.map(k => `<section class="wrap" id="${k}"><h2>${i(CATS[k].n)}</h2><div class="grid">${l.filter(t => t.c === k).map(t => card(t, id)).join("")}</div></section>`).join("") +
      `<section class="wrap"><h2 class="c">${u("things")} ${i(d.n)}</h2><div class="split">${img(l[0].img)}<div><h3>${u("whyVisit")}</h3><p>${i(d.a)}</p></div></div></section>${faq()}${cta()}`;
  },
  tour(id) {
    const t = trip(id); if (!t) return PAGES.dests("", {});
    if (!S || S.id !== id) S = { id, o: 0, x: [], q: 1, g: 1, date: "" };
    const d = dest(t.d[0]), pics = [t.img, ...(t.more || [])], sec = (h, b) => `<h2>${h}</h2><div class="box">${b}</div>`;
    const kn = [I.knPick, ...I.kn[t.c], ...(t.wear ? [I.knWear] : []), ...(t.pass ? [I.knPass] : [])];
    const rel = [...inDest(t.d[0]).filter(a => a.id !== id && a.c === t.c), ...inDest(t.d[0]).filter(a => a.id !== id && a.c !== t.c)].slice(0, 6);
    return `<div class="wrap pt">${crumb([u("home"), "index.html"], [i(d.n), d.id + ".html"], [i(t.n)])}<div class="gal g${pics.length}">${pics.map((p, n) => img(p, "", n ? "" : i(t.n), !n)).join("")}</div>
<div class="tour"><div class="tl"><h1>${i(t.n)}</h1><p class="mt big">${ic("clock")}<bdi>${i(t.tm)}</bdi> ${t.day ? ic("cal") + i(t.day) : ""} ${ic("pin")}${t.d.map(k => `<a href="${k}.html">${i(dest(k).n)}</a>`).join(", ")}</p>
${sec(u("desc"), `<p>${i(t.t)}</p>`)}${sec(u("high"), `<ul class="ul two">${t.tg.map(g => `<li>${ic("star", "tq")}${i(TAGS[g])}</li>`).join("")}</ul>`)}
${sec(u("inc"), `${t.inc ? `<ul class="ul">${t.inc.map(g => `<li>${ic("check", "ok")}${i(g)}</li>`).join("")}</ul>` : ""}<p class="nt">${u("incAsk")}</p>`)}
${sec(u("know"), `<ul class="ul">${kn.map(g => `<li>${ic("info", "tq")}${i(g)}</li>`).join("")}</ul>`)}<h2>${u("canc")}</h2><div class="box green">${ic("shield")}<p>${u("cancS")}</p></div></div>
<aside class="bk" id="bk">${bookBox(t)}</aside></div></div>${reviews(REVIEWS.filter(r => r.trip === id))}<section class="wrap"><h2>${u("also")}</h2>${rail(rel.map(a => card(a, d.id)).join(""))}</section>${cta()}<div class="mbar"><span>${price(t)}</span><a class="btn or" href="#bk">${minP(t) === null ? u("askBtn") : u("book")}</a></div>`;
  },
  booking() {
    const l = cart();
    return `<div class="wrap pt"><h1>${u("bkT")}</h1><p class="lead">${u("bkS")}</p>${l.length ? `<div class="tour"><div class="tl">${l.map(line).join("")}<p>${more("index.html#trips", u("addMore"))}</p></div>
<aside class="bk"><form id="bf" novalidate><h2>${u("det")}</h2>${field("name", "name")}${field("hotel", "")}${field("phone", "tel", "tel")}<label>${u("note")}<textarea name="note" rows="2" maxlength="500">${esc(form.note || "")}</textarea></label><div class="tot"><span>${u("total")}</span>${totals(l)}</div><p class="er" role="alert" hidden></p><button class="btn wa w">${WAI}${u("send")}</button><p class="nt">${u("confirmN")}</p></form></aside></div>` : `<div class="box none"><p>${u("empty")}</p><a class="btn" href="index.html#trips">${u("browse")}</a></div>`}</div>${how()}${faq()}`;
  },
  contact() {
    return hero("sharm", `<h1>${u("ctH")}</h1>`, u("ctS"), `<div class="row"><a class="btn wa" href="${wa()}" ${ext}>${WAI}${u("wa")}</a><a class="btn gh" href="tel:+${C.whatsapp}">${ic("phone")}${u("call")} <bdi dir="ltr">${C.phone}</bdi></a></div>`) +
      `<section class="wrap narrow"><form class="box cf" id="cf" novalidate><h2>${u("formT")}</h2><p class="nt">${u("formS")}</p>${field("name", "name")}${field("phone", "tel", "tel")}<label>${u("subj")}<select name="subj">${I.subjs.map((s, n) => `<option value="${n}">${i(s)}</option>`).join("")}</select></label><label>${u("msg")}<textarea name="msg" rows="5" maxlength="1500"></textarea></label><p class="er" role="alert" hidden></p><button class="btn wa w">${WAI}${u("send")}</button></form></section>${faq()}`;
  },
  about() {
    return hero("tiran", `<h1>${u("abH")}</h1>`, u("abS")) + `<section class="wrap"><div class="split">${img("camels")}<div><h2>${u("abW")}</h2>${I.ab.map(p => `<p>${i(p)}</p>`).join("")}</div></div></section>
<section class="wrap"><h2 class="c">${u("num")}</h2><div class="stats st2"><div><b>${DEST.length}</b><small>${u("nDest")}</small></div><div><b>${TRIPS.length}</b><small>${u("ntrip")}</small></div><div><b>${Object.keys(LANGS).length}</b><small>${u("nLang")}</small></div></div></section>${why()}
<section class="wrap"><h2 class="c">${u("valT")}</h2><div class="steps s3">${I.val.map(v => `<div class="box"><h3>${i(v[0])}</h3><p>${i(v[1])}</p></div>`).join("")}</div></section>${how()}${cta()}`;
  },
  privacy: () => text(u("privacy"), I.privB), terms: () => text(u("terms"), I.termB),
  credits: (id, x) => `<div class="wrap pt narrow"><h1>${u("credits")}</h1><p>${u("credS")}</p>${x.credits || (NODE ? "" : root.WADORA_CREDITS || "")}</div>`
};
const text = (h, b) => `<div class="wrap pt narrow"><h1>${h}</h1>${b.map(s => `<h2>${i(s[0])}</h2><p>${i(s[1])}</p>`).join("")}<p><a href="${wa()}" ${ext}>${u("wa")}</a></p></div>`;
const field = (k, ac, type) => `<label>${u(k)}<input name="${k}" type="${type || "text"}" maxlength="120" value="${esc(form[k] || "")}"${ac ? ` autocomplete="${ac}"` : ""}${type === "tel" ? ' dir="ltr"' : ""}></label>`;

/* ---------- booking box and cart ---------- */
const step = (k, v, n) => `<span class="qt"><button type="button" data-q="${k}" data-n="${n === undefined ? "" : n}" data-d="-1" aria-label="−">−</button><output>${v}</output><button type="button" data-q="${k}" data-n="${n === undefined ? "" : n}" data-d="1" aria-label="+">+</button></span>`;
const group = t => t.veh ? "g" : "q";
const total = (t, s) => { const p = t.o[s.o][1]; return p === null ? null : p * s.q + s.x.reduce((a, n) => a + t.x[n][1], 0) * s[group(t)] };
const qLabel = t => u(t.veh ? "veh" : t.car ? "units" : "gst");
const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10) };
function bookBox(t) {
  const tt = total(t, S), one = t.o.length === 1;
  return `<div class="bp">${price(t)}</div><label>${u("date")}<input type="date" id="bd" value="${esc(S.date)}"${NODE ? "" : ` min="${today()}"`}></label><fieldset><legend>${u("pkg")}</legend>${t.o.map((o, n) => `<label class="opt"><input type="${one ? "hidden" : "radio"}" name="op" value="${n}"${n === S.o ? " checked" : ""}><span>${i(o[0])}</span><b>${o[1] === null ? u("ask") : money(o[1])}</b></label>`).join("")}</fieldset>
${t.x ? `<fieldset><legend>${u("ext")}</legend>${t.x.map((e, n) => `<label class="opt"><input type="checkbox" name="ex" value="${n}"${S.x.includes(n) ? " checked" : ""}><span>${i(e[0])}</span><b>+${money(e[1])}</b></label>`).join("")}</fieldset>` : ""}
<div class="qr"><span>${qLabel(t)}</span>${step("q", S.q)}</div>${t.veh && S.x.length ? `<div class="qr"><span>${u("gx")}</span>${step("g", S.g)}</div>` : ""}
<div class="tot"><span>${u("total")}</span><b>${tt === null ? u("ask") : money(tt)}</b></div>${tt === null ? `<p class="nt">${u("askS")}</p>` : CUR !== "USD" ? `<p class="nt">${u("approx")} ${usd(tt)}</p>` : ""}<button class="btn or w" type="button" data-add>${u("book")}</button><a class="btn ghost w" href="${wa(`Hello Wadora Trips, I have a question about: ${t.n[0]}`)}" ${ext}>${WAI}${u("quest")}</a><p class="nt">${u("confirmN")}</p>`;
}
const store = { get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch (e) { } } };
let mem = null;
function cart() {
  if (NODE) return [];
  if (!mem) {
    let l = []; try { l = JSON.parse(store.get("wadora_cart") || "[]") } catch (e) { }
    const num = n => Math.max(1, Math.min(20, parseInt(n, 10) || 1));
    mem = (Array.isArray(l) ? l : []).filter(c => c && trip(c.id) && trip(c.id).o[c.o]).map(c => ({ id: c.id, o: +c.o, x: (Array.isArray(c.x) ? c.x : []).filter(n => (trip(c.id).x || [])[n]), q: num(c.q), g: num(c.g), date: /^\d{4}-\d\d-\d\d$/.test(c.date) ? c.date : "" }));
  }
  return mem;
}
const save = () => { store.set("wadora_cart", JSON.stringify(cart())); badge() };
const sum = l => l.reduce((a, c) => { const n = total(trip(c.id), c); return n === null ? { ...a, ask: 1 } : { ...a, usd: a.usd + n } }, { usd: 0, ask: 0 });
const totals = l => { const s = sum(l); return `<span class="tr">${s.usd || !s.ask ? `<b>${money(s.usd)}</b>` : `<b>${u("ask")}</b>`}${s.ask && s.usd ? `<small>${u("plusAsk")}</small>` : ""}${CUR !== "USD" && s.usd ? `<small>${usd(s.usd)}</small>` : ""}</span>` };
const line = (c, n) => { const t = trip(c.id), tt = total(t, c); return `<div class="box li">${img(t.img)}<div class="lm"><h2><a href="tour-${t.id}.html">${i(t.n)}</a></h2><p class="nt">${i(t.o[c.o][0])}${c.x.length ? " + " + c.x.map(k => i(t.x[k][0])).join(", ") : ""}</p><label>${u("date")}<input type="date" data-date="${n}" min="${today()}" value="${esc(c.date)}"></label><div class="qr"><span>${qLabel(t)}</span>${step("cq", c.q, n)}</div>${t.veh && c.x.length ? `<div class="qr"><span>${u("gx")}</span>${step("cg", c.g, n)}</div>` : ""}</div><div class="lr"><b>${tt === null ? u("ask") : money(tt)}</b><button type="button" class="rm" data-rm="${n}" aria-label="${u("remove")}: ${i(t.n)}">${ic("trash")}</button></div></div>` };
const orderText = (l, f) => { const s = sum(l);
  return "Booking request / طلب حجز\n" + l.map(c => { const t = trip(c.id), n = total(t, c), ex = c.x.length;
    return `• ${t.n[0]}${t.o.length > 1 || t.car ? " – " + t.o[c.o][0][0] : ""}${ex ? " + " + c.x.map(k => t.x[k][0][0]).join(", ") : ""} x${c.q}${ex && t.veh ? ` (extras for ${c.g} guests)` : ""} | ${c.date} | ${n === null ? "price?" : "$" + n}` }).join("\n") +
    `\nTotal: ${s.usd || !s.ask ? "$" + s.usd : "please send the price"}${s.ask && s.usd ? " + trips with price on request" : ""}\nName: ${f.name}\nHotel: ${f.hotel}\nPhone: ${f.phone || "-"}${f.note ? "\nNotes: " + f.note : ""}` };

/* ---------- search ---------- */
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/mohammed|muhammad/g, "mohamed").replace(/[^\p{L}\p{N} ]/gu, " ");
function find(q) {
  const w = norm(q).split(/\s+/).filter(Boolean), ok = s => { s = norm(s); return w.length && w.every(x => s.includes(x)) };
  const d = DEST.filter(d => ok(d.n.join(" "))), sc = t => ok(t.n.join(" ")) ? 0 : 1;
  return { d, t: TRIPS.filter(t => ok([...t.n, ...t.t, ...CATS[t.c].n, ...t.d.flatMap(k => dest(k).n)].join(" "))).sort((a, b) => sc(a) - sc(b)) };
}

const page = (kind, id, x) => `${header(kind, x.now)}<main id="main">${PAGES[kind](id, x)}</main>${footer()}`;
if (NODE) { module.exports = { page, W, I, TRIPS, DEST }; return }

/* ---------- browser ---------- */
const doc = document, B = doc.body, $ = (s, e) => (e || doc).querySelector(s), kind = B.dataset.page, pid = B.dataset.id || "";
const qs = new URLSearchParams(location.search);
function badge() { const n = cart().length; doc.querySelectorAll(".cn").forEach(e => { e.textContent = n; e.hidden = !n }) }
function rails() { doc.querySelectorAll(".rail").forEach(r => { const t = $(".track", r), f = () => { const m = t.scrollWidth - t.clientWidth, p = Math.abs(t.scrollLeft); r.classList.toggle("no", m < 8); $(".pv", r).disabled = p < 8; $(".nx", r).disabled = p > m - 8 }; t.onscroll = f; f() }); const k = $("#bk"); if (k) k.style.top = Math.min(92, innerHeight - k.offsetHeight - 16) + "px" }
function draw() {
  const h = doc.documentElement; h.lang = L; h.dir = L === "ar" ? "rtl" : "ltr";
  $("#app").innerHTML = page(kind, pid, { now: new Date(), q: qs.get("q") });
  const t = kind === "tour" && trip(pid) ? i(trip(pid).n) : kind === "dest" ? u("destH") + " " + i(dest(pid).n) : { home: u("h1"), dests: u("allDests"), booking: u("booking"), contact: u("contact"), about: u("about"), privacy: u("privacy"), terms: u("terms"), credits: u("credits") }[kind];
  doc.title = t + " | Wadora Trips"; badge(); rails();
}
function part(sel, html) { const a = doc.activeElement, k = a && a.dataset && a.dataset.q ? `[data-q="${a.dataset.q}"][data-n="${a.dataset.n}"][data-d="${a.dataset.d}"]` : a && a.name && a.value !== undefined && a.closest(sel) ? `[name="${a.name}"][value="${a.value}"]` : null; $(sel).innerHTML = html; if (k) { const e = $(k); e && e.focus() } }
const box = () => { part("#bk", bookBox(trip(pid))); rails() };
const redraw = () => { part("#main", PAGES.booking()); badge() };
const err = (f, t) => { const e = $(".er", f); e.textContent = t; e.hidden = !t };
const vals = f => Object.fromEntries([...new FormData(f)].map(([k, v]) => [k, String(v).trim()]));

doc.addEventListener("click", e => {
  const b = e.target.closest("button,a"), d = b ? b.dataset : {};
  if (!e.target.closest(".search")) doc.querySelectorAll(".sug").forEach(s => s.hidden = true);
  if (!b) return;
  if (b.classList.contains("bur")) { const o = B.classList.toggle("open"); b.setAttribute("aria-expanded", o) }
  else if (d.rail) { const t = $(".track", b.parentNode); t.scrollBy({ left: +d.rail * t.clientWidth * .9 * (doc.documentElement.dir === "rtl" ? -1 : 1), behavior: "smooth" }) }
  else if (d.tab) { tab = d.tab; const x = $(".tabs").scrollLeft; $("#top").innerHTML = topBlock(); $(".tabs").scrollLeft = x; $(`[data-tab="${tab}"]`).focus({ preventScroll: true }); rails() }
  else if (d.q) { const k = d.q, c = d.n === "" ? S : cart()[+d.n], f = k.slice(-1); c[f] = Math.max(1, Math.min(20, c[f] + +d.d)); if (d.n === "") box(); else { save(); redraw() } }
  else if (d.rm) { cart().splice(+d.rm, 1); save(); redraw() }
  else if ("add" in d) { cart().push({ id: S.id, o: S.o, x: [...S.x], q: S.q, g: S.g, date: S.date }); save(); location.href = "booking.html" }
});
doc.addEventListener("change", e => {
  const t = e.target;
  if (t.id === "lang") { L = t.value; store.set("wadora_lang", L); draw(); $("#lang").focus() }
  else if (t.id === "cur") { CUR = t.value; store.set("wadora_cur", CUR); draw(); $("#cur").focus() }
  else if (t.id === "bd") S.date = t.value;
  else if (t.name === "op") { S.o = +t.value; box() }
  else if (t.name === "ex") { const n = +t.value; S.x = S.x.includes(n) ? S.x.filter(v => v !== n) : [...S.x, n]; box() }
  else if (t.dataset.date) { cart()[+t.dataset.date].date = t.value; save() }
});
doc.addEventListener("input", e => {
  const t = e.target;
  if (t.closest("#bf,#cf") && t.name) form[t.name] = t.value;
  if (t.name === "q") { const s = $(".sug", t.form), r = find(t.value), l = [...r.d.map(d => [d.id + ".html", d.img, d.n]), ...r.t.map(x => ["tour-" + x.id + ".html", x.img, x.n])].slice(0, 6); s.innerHTML = l.map(x => `<a href="${x[0]}">${img(x[1])}<span>${i(x[2])}</span></a>`).join(""); s.hidden = !l.length }
});
doc.addEventListener("keydown", e => { if (e.key === "Escape") { B.classList.remove("open"); doc.querySelectorAll(".sug").forEach(s => s.hidden = true); const b = $(".bur"); b && b.setAttribute("aria-expanded", "false") } });
doc.addEventListener("submit", e => {
  const f = e.target;
  if (f.id === "bf") { e.preventDefault(); const v = vals(f), l = cart(); if (!v.name || !v.hotel || l.some(c => !c.date)) return err(f, u("fill")); err(f, ""); open(wa(orderText(l, v)), "_blank", "noopener") }
  else if (f.id === "cf") { e.preventDefault(); const v = vals(f); if (!v.name || !v.msg) return err(f, u("fillC")); err(f, ""); open(wa(`${I.subjs[+v.subj][0]}\nName: ${v.name}\nPhone: ${v.phone || "-"}\n\n${v.msg}`), "_blank", "noopener") }
  else if (f.classList.contains("search") && !f.q.value.trim()) e.preventDefault();
});
addEventListener("resize", rails); addEventListener("pageshow", e => { if (e.persisted) { mem = null; draw() } });

const nl = (navigator.language || "").slice(0, 2), wl = qs.get("lang") || store.get("wadora_lang") || nl, wc = store.get("wadora_cur");
if (has(LANGS, wl)) L = wl; if (wc && has(CURS, wc)) CUR = wc;
draw();
if (location.hash) { const e = doc.getElementById(location.hash.slice(1)); e && e.scrollIntoView() }
/* light snow, only in the Christmas season and only if the visitor allows motion */
if (season(new Date()) && !matchMedia("(prefers-reduced-motion: reduce)").matches) { const s = doc.createElement("div"); s.className = "snow"; s.setAttribute("aria-hidden", "true"); s.innerHTML = Array.from({ length: 14 }, (_, n) => `<i style="left:${(n * 7.3 + 2) % 100}%;animation-duration:${11 + n * 1.7 % 9}s;animation-delay:-${n * 2.3 % 14}s;font-size:${9 + n * 5 % 10}px">❄</i>`).join(""); B.append(s) }
})(typeof window !== "undefined" ? window : globalThis);
