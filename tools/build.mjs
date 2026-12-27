// Makes one HTML page per trip and destination (Google and WhatsApp previews need real pages).
// Run:  node tools/build.mjs     Only needed after you ADD or RENAME a trip or destination.
import fs from "fs"; import path from "path"; import { createRequire } from "module"; import { fileURLToPath } from "url"; import crypto from "crypto";
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), req = createRequire(import.meta.url);
const A = req("../assets/app.js"), { W, TRIPS, DEST, page } = A, site = W.CONFIG.site;
const e = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const v = crypto.createHash("md5").update(["app.js", "data.js", "i18n.js", "style.css"].map(f => fs.readFileSync(path.join(dir, "assets", f))).join("")).digest("hex").slice(0, 8);
const cf = path.join(dir, "assets/credits.json"), C = fs.existsSync(cf) ? JSON.parse(fs.readFileSync(cf)) : [];
const credits = C.length ? `<ul class="cr">${C.map(c => `<li><img src="assets/img/${c.file}.jpg" alt="" loading="lazy"><span><a href="${e(c.page)}" target="_blank" rel="noopener">${e(c.title)}</a><br>${e(c.by || "Unknown")} · ${c.licurl ? `<a href="${e(c.licurl)}" target="_blank" rel="noopener">${e(c.lic)}</a>` : e(c.lic)}</span></li>`).join("")}</ul>` : "";
fs.writeFileSync(path.join(dir, "assets/credits.js"), "window.WADORA_CREDITS=" + JSON.stringify(credits) + ";\n");
const out = [];
function put(file, kind, id, title, desc, img, ld) {
  const url = site + "/" + (file === "index.html" ? "" : file);
  fs.writeFileSync(path.join(dir, file), `<!DOCTYPE html>
<html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${e(title)} | Wadora Trips</title><meta name="description" content="${e(desc)}"><link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Wadora Trips"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${site}/assets/img/${img}.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/jpeg" href="assets/img/logo.jpg"><meta name="theme-color" content="#062247">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/style.css?v=${v}">${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>` : ""}</head>
<body data-page="${kind}" data-id="${id}"${kind === "tour" ? ' class="has-bar"' : ""}><div id="app">${page(kind, id, { credits })}</div>
<script src="assets/data.js?v=${v}"></script><script src="assets/i18n.js?v=${v}"></script>${kind === "credits" ? `<script src="assets/credits.js?v=${v}"></script>` : ""}<script src="assets/app.js?v=${v}"></script></body></html>
`); out.push(file);
}
const org = { "@context": "https://schema.org", "@type": "TravelAgency", name: "Wadora Trips", url: site, telephone: "+" + W.CONFIG.whatsapp, image: site + "/assets/img/logo.jpg", address: { "@type": "PostalAddress", addressLocality: "Sharm El Sheikh", addressCountry: "EG" } };
put("index.html", "home", "", "Trips & Excursions in Sharm El Sheikh and Egypt", "Yacht trips, desert safaris, Mount Moses, Dahab and Cairo. Choose your trip and book it on WhatsApp with a local team in Sharm El Sheikh.", "hero", org);
put("destinations.html", "dests", "", "All destinations in Egypt", "Sharm El Sheikh, Cairo, Hurghada, El Gouna, El Alamein and more. See what you can do from each place.", "hurghada");
put("booking.html", "booking", "", "Your booking", "Check your trips and send your request to Wadora Trips on WhatsApp.", "hero");
put("contact.html", "contact", "", "Contact us", "Message or call Wadora Trips in Sharm El Sheikh.", "sharm");
put("about.html", "about", "", "About us", "Wadora Trips is a local team in Sharm El Sheikh.", "tiran");
put("privacy.html", "privacy", "", "Privacy Policy", "How Wadora Trips handles your details.", "hero");
put("terms.html", "terms", "", "Terms & Conditions", "Booking, prices and changes at Wadora Trips.", "hero");
put("credits.html", "credits", "", "Photo credits", "Photographers and licences of the pictures on this website.", "hero");
for (const d of DEST) put(d.id + ".html", "dest", d.id, `Best trips in ${d.n[0]}`, `${d.s[0]} Book your ${d.n[0]} trips on WhatsApp.`, d.img);
for (const t of TRIPS) {
  const p = t.o.map(o => o[1]).filter(n => n !== null), u = `${site}/tour-${t.id}.html`;
  put(`tour-${t.id}.html`, "tour", t.id, t.n[0], t.t[0], t.img, { "@context": "https://schema.org", "@type": "TouristTrip", name: t.n[0], description: t.t[0], image: `${site}/assets/img/${t.img}.jpg`, url: u, provider: { "@type": "TravelAgency", name: "Wadora Trips", url: site }, ...(p.length ? { offers: { "@type": "Offer", price: Math.min(...p), priceCurrency: "USD", url: u } } : {}) });
}
// Pages of trips that were deleted or hidden
for (const f of fs.readdirSync(dir)) if (/^tour-.*\.html$/.test(f) && !out.includes(f)) fs.unlinkSync(path.join(dir, f));
fs.writeFileSync(path.join(dir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${out.filter(f => !["booking.html", "credits.html"].includes(f)).map(f => `<url><loc>${site}/${f === "index.html" ? "" : f}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(dir, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
const need = new Set(["hero", "logo", ...DEST.map(d => d.img), ...Object.values(W.CATS).map(c => c.img), ...TRIPS.flatMap(t => [t.img, ...(t.more || [])])]);
const miss = [...need].filter(n => !fs.existsSync(path.join(dir, "assets/img", n + ".jpg")));
console.log(out.length + " pages made." + (miss.length ? " MISSING PHOTOS: " + miss.join(", ") : " All photos found."));
