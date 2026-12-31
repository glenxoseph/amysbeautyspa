// Zero-dependency static site builder. Usage: node build.mjs
// Env: SITE_BASE  — URL prefix, "/" for a custom domain (default), "/repo/" for github.io previews.
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { site, langs, t, categories, treatments, promotions, gallery } from "./src/site.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, "dist");
const STATIC = path.join(ROOT, "static");
let BASE = process.env.SITE_BASE || "/";
if (!BASE.startsWith("/")) BASE = "/" + BASE;
if (!BASE.endsWith("/")) BASE += "/";

// The Gallery page only appears once src/site.mjs has gallery photos.
const PAGES = ["home", "treatments", "about", "promotions", ...(gallery.length ? ["gallery"] : []), "book", "contact"];
const slug = (page) => (page === "home" ? "" : page + "/");
// Static files get a content-hash query (?v=…) so browsers fetch the new copy after a change.
const u = (p = "") => {
  const rel = p.replace(/^\//, "").split(/[?#]/)[0];
  const file = rel && path.join(STATIC, rel);
  if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile() || p.includes("?")) return BASE + p.replace(/^\//, "");
  const v = crypto.createHash("md5").update(fs.readFileSync(file)).digest("hex").slice(0, 8);
  return BASE + rel + "?v=" + v;
};
const pageUrl = (lang, page) => u(`${lang}/${slug(page)}`);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Short display text (intros, CTAs): every sentence starts on its own line.
// Sentences split at . ! ? and 。！？; a "\n" in the text forces an extra break (used to
// mirror the English break in Chinese text that is one long sentence).
const lines = (s) =>
  String(s).split("\n")
    .flatMap((part) => part.split(/(?<=[.!?])\s+(?=[A-Z"“])|(?<=[。！？])(?=\S)/))
    .map((x) => `<span class="ln">${esc(x.trim())}</span>`).join("");
const exists = (rel) => fs.existsSync(path.join(STATIC, rel));
const today = new Date().toISOString().slice(0, 10);
const smsHref = "sms:" + site.phoneTel;
const livePromos = promotions.filter((p) => !p.until || p.until >= today);

// ---------------------------------------------------------------- icons
const ic = {
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17" cy="9" r="2.6"/><path d="M17.5 14c2.4.3 4 2.3 4 5"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  sms: '<rect x="6.5" y="2.5" width="11" height="19" rx="2"/><path d="M9.5 8h5M9.5 11h3M11 18.5h2"/>',
  gift: '<rect x="4" y="11" width="16" height="9" rx="1"/><path d="M3 7.5h18V11H3zM12 7.5V20M12 7.5C9 7.5 7 6.5 7 5a2 2 0 0 1 2-2c2 0 3 2.5 3 4.5zM12 7.5c3 0 5-1 5-2.5a2 2 0 0 0-2-2c-2 0-3 2.5-3 4.5z"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};
const icon = (name, cls = "icon") =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[name]}</svg>`;

// ---------------------------------------------------------------- partials
function header(lang, page) {
  const L = (o) => o[lang];
  const links = PAGES.filter((p) => p !== "home" && p !== "book")
    .map((p) => `<a href="${pageUrl(lang, p)}"${p === page ? ' aria-current="page"' : ""}>${L(t.nav[p])}</a>`)
    .join("");
  const langLinks = langs
    .map((l) => `<a href="${pageUrl(l.code, page)}" hreflang="${l.htmlLang}" lang="${l.htmlLang}"${l.code === lang ? ' aria-current="true"' : ""}>${l.label}</a>`)
    .join("");
  return `
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="${pageUrl(lang, "home")}">
      <img src="${u("img/logo.png")}" alt="" width="40" height="40">
      <span class="brand-name">Amy's Beauty Spa</span>
    </a>
    <nav class="nav" id="nav" aria-label="Main">
      ${links}
      <a class="btn btn-sm nav-book" href="${pageUrl(lang, "book")}">${L(t.nav.book)}</a>
    </nav>
    <div class="header-tools">
      <details class="lang">
        <summary aria-label="${L(t.nav.language)}">${icon("globe")}<span>${langs.find((l) => l.code === lang).label}</span></summary>
        <div class="lang-menu">${langLinks}</div>
      </details>
      <button class="menu-btn" aria-controls="nav" aria-expanded="false" aria-label="${L(t.nav.menu)}"><span></span><span></span></button>
    </div>
  </div>
</header>`;
}

function hoursList(lang) {
  const L = (o) => o[lang];
  return `<dl class="hours">
    <div><dt>${L(t.monWed)}</dt><dd>10:00 – 20:00</dd></div>
    <div><dt>${L(t.thursday)}</dt><dd>${L(t.closed)}</dd></div>
    <div><dt>${L(t.friSun)}</dt><dd>10:00 – 20:00</dd></div>
    <div><dt>${L(t.statHolidays)}</dt><dd>${L(t.closed)}</dd></div>
  </dl>`;
}

// B.C. statutory holidays (Employment Standards Act), as YYYY-MM-DD.
// The shop closes on the day itself; the site rebuilds daily, so we ship this year and the next two.
function bcStatHolidays(year) {
  const iso = (m, d) => new Date(Date.UTC(year, m - 1, d)).toISOString().slice(0, 10);
  const nthMonday = (m, n) => { const first = new Date(Date.UTC(year, m - 1, 1)).getUTCDay(); return iso(m, 1 + ((8 - first) % 7) + 7 * (n - 1)); };
  // Easter (anonymous Gregorian algorithm); Good Friday is two days before.
  const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const em = Math.floor((h + l - 7 * m + 114) / 31), ed = ((h + l - 7 * m + 114) % 31) + 1;
  // Victoria Day: the Monday before May 25.
  const may24 = new Date(Date.UTC(year, 4, 24)).getUTCDay();
  return [
    iso(1, 1),            // New Year's Day
    nthMonday(2, 3),      // Family Day
    iso(em, ed - 2),      // Good Friday
    iso(5, 24 - ((may24 + 6) % 7)), // Victoria Day
    iso(7, 1),            // Canada Day
    nthMonday(8, 1),      // B.C. Day
    nthMonday(9, 1),      // Labour Day
    iso(9, 30),           // National Day for Truth and Reconciliation
    nthMonday(10, 2),     // Thanksgiving
    iso(11, 11),          // Remembrance Day
    iso(12, 25),          // Christmas Day
  ];
}
const thisYear = +today.slice(0, 4);
const holidays = site.closedOnStatHolidays ? [thisYear, thisYear + 1, thisYear + 2].flatMap(bcStatHolidays).filter((d) => d >= today) : [];

function openStatus(lang) {
  const labels = Object.fromEntries(Object.entries(t.status).map(([k, v]) => [k, v[lang]]));
  labels.days = t.days[lang];
  return `<p class="status" data-hours='${JSON.stringify(site.hours)}' data-tz="${site.timeZone}" data-holidays='${JSON.stringify(holidays)}' data-labels='${esc(JSON.stringify(labels))}'><span class="dot"></span><span class="status-text"></span></p>`;
}

function wechatBlock(lang, compact = false) {
  const L = (o) => o[lang];
  const qr = exists(site.wechatQr)
    ? `<button type="button" class="qr-open" data-qr="${u(site.wechatQr)}" data-close="${L(t.contactPage.close)}" aria-label="${L(t.contactPage.qrEnlarge)}"><img class="qr" src="${u(site.wechatQr)}" alt="${L(t.contactPage.wechatScan)}" width="240" height="240" loading="lazy"></button>`
    : `<div class="qr qr-placeholder" aria-hidden="true">${icon("chat")}<span>WeChat QR</span></div>`;
  return `<div class="wechat${compact ? " wechat-compact" : ""}">${qr}<div><p class="wechat-label">${icon("chat")} ${L(t.contactPage.wechatScan)}</p></div></div>`;
}

function footer(lang) {
  const L = (o) => o[lang];
  const a = site.address;
  return `
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <a class="brand brand-footer" href="${pageUrl(lang, "home")}"><img src="${u("img/logo.png")}" alt="" width="44" height="44"><span class="brand-name">Amy's Beauty Spa</span></a>
      <p class="muted">${L(t.brandLine)}</p>
    </div>
    <div>
      <h3>${L(t.contactPage.addressTitle)}</h3>
      <p><a href="${site.mapsLink}" target="_blank" rel="noopener">${a.street}<br>${a.city}, ${a.region} ${a.postal}</a></p>
      <p><a href="${smsHref}">${L(t.contactPage.text)}: ${site.phoneDisplay}</a></p>
    </div>
    <div>
      <h3>${L(t.contactPage.hoursTitle)}</h3>
      ${hoursList(lang)}
    </div>
    <nav aria-label="Footer">
      ${PAGES.map((p) => `<a href="${pageUrl(lang, p)}">${L(t.nav[p])}</a>`).join("")}
    </nav>
  </div>
  <div class="wrap footer-bottom">
    <p>© ${new Date().getFullYear()} Amy's Beauty Spa. ${L(t.footer.rights)}</p>
  </div>
</footer>`;
}

function jsonLd() {
  const a = site.address;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: site.name,
    url: site.domain,
    image: site.domain + "/img/logo.png",
    telephone: site.phoneTel,
    address: { "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.city, addressRegion: a.region, postalCode: a.postal, addressCountry: a.country },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Friday", "Saturday", "Sunday"], opens: "10:00", closes: "20:00" }],
    specialOpeningHoursSpecification: holidays.slice(0, 11).map((d) => ({ "@type": "OpeningHoursSpecification", validFrom: d, validThrough: d, opens: "00:00", closes: "00:00" })),
  });
}

function layout(lang, page, body) {
  const L = (o) => o[lang];
  const l = langs.find((x) => x.code === lang);
  const title = page === "home" ? L(t.meta.home.title) : `${L(t.meta[page].title)} | Amy's Beauty Spa`;
  const desc = L(t.meta.home.desc);
  const canonical = site.domain + `/${lang}/${slug(page)}`;
  const alternates = langs.map((x) => `<link rel="alternate" hreflang="${x.htmlLang}" href="${site.domain}/${x.code}/${slug(page)}">`).join("\n  ");
  return `<!DOCTYPE html>
<html lang="${l.htmlLang}" data-lang="${lang}">
<head>
  <meta charset="utf-8">
  <script>document.documentElement.classList.add("js")</script>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${canonical}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${site.domain}/en/${slug(page)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${site.domain}/img/logo.png">
  <meta name="theme-color" content="#F7F4EE">
  <link rel="icon" href="${u("favicon.ico")}" sizes="any">
  <link rel="icon" type="image/png" href="${u("img/favicon.png")}">
  <link rel="apple-touch-icon" href="${u("img/apple-touch-icon.png")}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Jost:wght@300;400;500&display=swap">
  <link rel="stylesheet" href="${u("css/style.css")}">
  ${page === "home" ? `<script type="application/ld+json">${jsonLd()}</script>` : ""}
</head>
<body class="page-${page}">
<a class="skip" href="#main">Skip to content</a>
${header(lang, page)}
<main id="main">
${body}
</main>
${footer(lang)}
<script src="${u("js/main.js")}" defer></script>
</body>
</html>`;
}

// ---------------------------------------------------------------- page pieces
function treatmentCard(lang, tr, i) {
  const L = (o) => o[lang];
  const art = tr.img && exists(tr.img)
    ? `<img src="${u(tr.img)}" alt="${esc(L(tr.name))}" loading="lazy">`
    : `<div class="art art-${tr.cat}" aria-hidden="true"><span class="art-num">${String(i + 1).padStart(2, "0")}</span><span class="art-word">${esc(tr.name.en)}</span></div>`;
  return `<article class="tcard" id="${tr.id}">
    <div class="tcard-media">${art}</div>
    <div class="tcard-body">
      <p class="tcard-tag">${esc(L(tr.tag))}</p>
      <h3>${esc(L(tr.name))}</h3>
      <p>${esc(L(tr.desc))}</p>
    </div>
  </article>`;
}

// Signature treatments on the home page: large cards that stack while scrolling.
function stackCard(lang, tr, i) {
  const L = (o) => o[lang];
  return `<article class="scard"><div class="scard-in">
    <a class="scard-media" href="${pageUrl(lang, "treatments")}#${tr.id}" tabindex="-1" aria-hidden="true"><img src="${u(tr.img)}" alt="" loading="lazy"></a>
    <div class="scard-body">
      <p class="tcard-tag"><span class="scard-num">0${i + 1}</span> · ${esc(L(tr.tag))}</p>
      <h3><a href="${pageUrl(lang, "treatments")}#${tr.id}">${esc(L(tr.name))}</a></h3>
      <p>${esc(L(tr.desc))}</p>
    </div>
  </div></article>`;
}

// A promotion written as text (no poster image).
function offerCard(lang, p) {
  const L = (o) => o[lang];
  return `<article class="promo offer" data-until="${p.until || ""}">
    <p class="eyebrow">${esc(L(p.title))}</p>
    <p class="offer-price"><span>${esc(L(p.only))}</span> ${esc(p.price)}</p>
    <h2>${esc(L(p.name))}</h2>
    <p class="offer-detail">${icon("clock")} ${esc(L(p.detail))}</p>
    <p class="offer-gift">${icon("gift")} ${esc(L(p.gift))}</p>
    <p class="muted">${esc(L(p.text))}</p>
    ${p.until ? `<p class="muted">${L(t.promotionsPage.until)} ${p.until}</p>` : ""}
    <a class="btn" href="${pageUrl(lang, "book")}?for=${p.id}">${L(t.nav.book)}</a>
  </article>`;
}

function pageHead(lang, title, intro) {
  return `<section class="page-head"><div class="wrap narrow"><h1>${esc(title)}</h1>${intro ? `<p class="lead">${lines(intro)}</p>` : ""}</div></section>`;
}

function ctaBand(lang) {
  const L = (o) => o[lang];
  return `<section class="cta-band">
  <div class="wrap cta-grid">
    <div>
      <h2>${L(t.cta.title)}</h2>
      <p>${lines(L(t.cta.text))}</p>
      <div class="btn-row">
        <a class="btn" href="${pageUrl(lang, "book")}">${L(t.nav.book)}</a>
        <a class="btn btn-ghost" href="${smsHref}">${icon("sms")} ${L(t.contactPage.text)} ${site.phoneDisplay}</a>
      </div>
    </div>
    ${wechatBlock(lang, true)}
  </div>
</section>`;
}

// ---------------------------------------------------------------- pages
const render = {
  home(lang) {
    const L = (o) => o[lang];
    const sig = treatments.filter((x) => x.signature);
    return `
<section class="hero">
  <canvas class="hero-dust" aria-hidden="true"></canvas>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">${L(t.hero.eyebrow)}</p>
      <h1><span>${L(t.hero.title1)}</span><span>${L(t.hero.title2)}</span></h1>
      <p class="lead">${L(t.hero.sub)}</p>
      <div class="btn-row">
        <a class="btn" href="${pageUrl(lang, "book")}">${L(t.hero.cta)}</a>
        <a class="btn btn-ghost" href="${pageUrl(lang, "treatments")}">${L(t.hero.cta2)}</a>
      </div>
      ${openStatus(lang)}
    </div>
    <div class="hero-mark" aria-hidden="true">
      <div class="ring"></div>
      <div class="orbit"><i></i></div>
      <div class="coin-wrap"><div class="coin">
        <span class="coin-front"></span>
        <img class="coin-back" src="${u("img/logo.png")}" alt="" width="320" height="320">
      </div></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <h2>${L(t.signature.title)}</h2>
      <p class="muted">${L(t.signature.sub)}</p>
    </div>
    <div class="stack">
      ${sig.map((x, i) => stackCard(lang, x, i)).join("")}
    </div>
    <p class="center"><a class="link" href="${pageUrl(lang, "treatments")}">${L(t.signature.all)} ${icon("arrow", "icon icon-sm")}</a></p>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head"><h2>${L(t.why.title)}</h2></div>
    <div class="why">
      ${t.why.items.map((w) => `<div class="why-item">${icon(w.icon, "icon icon-lg")}<h3>${L(w.title)}</h3><p>${L(w.text)}</p></div>`).join("")}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap narrow story">
    <p class="eyebrow">${L(t.story.eyebrow)}</p>
    <h2>${L(t.story.title)}</h2>
    <p>${L(t.aboutPage.p1)}</p>
    <a class="link" href="${pageUrl(lang, "about")}">${L(t.story.more)} ${icon("arrow", "icon icon-sm")}</a>
  </div>
</section>

${ctaBand(lang)}`;
  },

  treatments(lang) {
    const L = (o) => o[lang];
    const cats = categories
      .map((c) => {
        const items = treatments.filter((x) => x.cat === c.id);
        return `<section class="section cat" id="${c.id}">
  <div class="wrap">
    <div class="section-head left"><h2>${L(c.name)}</h2><p class="muted">${L(c.text)}</p></div>
    <div class="tgrid">${items.map((x, i) => treatmentCard(lang, x, i)).join("")}</div>
  </div>
</section>`;
      })
      .join("");
    const tabs = categories.map((c) => `<a href="#${c.id}">${L(c.name)}</a>`).join("");
    return `${pageHead(lang, L(t.treatmentsPage.title), L(t.treatmentsPage.intro))}
<nav class="tabs" aria-label="${L(t.treatmentsPage.title)}"><div class="wrap">${tabs}</div></nav>
${cats}
<div class="wrap narrow"><p class="note">${L(t.treatmentsPage.pricing)}</p></div>
${ctaBand(lang)}`;
  },

  about(lang) {
    const L = (o) => o[lang];
    return `${pageHead(lang, L(t.aboutPage.title))}
<section class="section">
  <div class="wrap about-grid">
    <div class="about-text">
      <p class="eyebrow">${L(t.story.eyebrow)}</p>
      <h2>${L(t.story.title)}</h2>
      <p>${L(t.aboutPage.p1)}</p>
      <p>${L(t.aboutPage.p2)}</p>
      <p>${L(t.aboutPage.p3)}</p>
    </div>
    <div class="about-mark" aria-hidden="true"><img src="${u("img/logo.png")}" alt="" width="280" height="280"><span class="years">11<sup>+</sup></span></div>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <div class="section-head"><h2>${L(t.aboutPage.valuesTitle)}</h2></div>
    <div class="why">
      ${t.why.items.map((w) => `<div class="why-item">${icon(w.icon, "icon icon-lg")}<h3>${L(w.title)}</h3><p>${L(w.text)}</p></div>`).join("")}
    </div>
  </div>
</section>
${ctaBand(lang)}`;
  },

  promotions(lang) {
    const L = (o) => o[lang];
    const live = livePromos;
    const list = live.length
      ? `<div class="promo-grid">${live
          .map((p) => !p.image ? offerCard(lang, p) : `<figure class="promo" data-until="${p.until || ""}"><img src="${u(p.image)}" alt="${esc(L(p.title))}" loading="lazy"><figcaption><strong>${esc(L(p.title))}</strong>${p.until ? `<span>${L(t.promotionsPage.until)} ${p.until}</span>` : ""}</figcaption></figure>`)
          .join("")}</div>`
      : "";
    return `${pageHead(lang, L(t.promotionsPage.title), L(t.promotionsPage.intro))}
<section class="section">
  <div class="wrap">
    ${list}
    <div class="empty${live.length ? " empty-after" : ""}">
      <p>${lines(L(t.promotionsPage.empty))}</p>
      ${wechatBlock(lang)}
    </div>
  </div>
</section>`;
  },

  gallery(lang) {
    const L = (o) => o[lang];
    const body = gallery.length
      ? `<div class="gallery-grid">${gallery
          .map((g) => `<figure><img src="${u(g.image)}" alt="${esc(L(g.caption))}" loading="lazy"><figcaption>${esc(L(g.caption))}</figcaption></figure>`)
          .join("")}</div><p class="note">${L(t.galleryPage.note)}</p>`
      : `<div class="empty"><p>${lines(L(t.galleryPage.empty))}</p><a class="btn" href="${pageUrl(lang, "book")}">${L(t.nav.book)}</a></div>`;
    return `${pageHead(lang, L(t.galleryPage.title), L(t.galleryPage.intro))}
<section class="section"><div class="wrap">${body}</div></section>`;
  },

  // Submitting is handled in static/js/main.js. The values sent to the shop are always in
  // Simplified Chinese (chip values / data-label), whatever language the visitor uses.
  book(lang) {
    const L = (o) => o[lang];
    const b = t.bookPage;
    const ui = Object.fromEntries(Object.entries(b.ui).map(([k, v]) => [k, L(v)]));
    const err = (id) => `<p class="err" id="err-${id}" hidden></p>`;
    const field = (id, label, attrs, req) =>
      `<div class="field"><label for="f-${id}">${L(label)}${req ? ' <span class="req" aria-hidden="true">*</span>' : ""}</label><input id="f-${id}" name="${id}" aria-describedby="err-${id}"${req ? ' aria-required="true"' : ""} ${attrs}>${err(id)}</div>`;
    const chip = (name, value, label, small = "") =>
      `<label class="chip"><input type="checkbox" name="${name}" value="${value}"><span>${label}${small ? `<small>${small}</small>` : ""}</span></label>`;
    const promos = livePromos.filter((p) => p.id);
    const openDays = [1, 2, 3, 4, 5, 6, 0].filter((d) => site.hours[d]);
    return `${pageHead(lang, L(b.title), L(b.intro))}
<section class="section">
  <div class="wrap book-wrap">
    <noscript><p class="note">${L(b.noscript)} <a href="${smsHref}">${site.phoneDisplay}</a></p></noscript>
    <form class="card book-form" novalidate data-endpoint="${esc(site.bookingEndpoint)}" data-phone-display="${site.phoneDisplay}" data-ui="${esc(JSON.stringify(ui))}">
      <div class="field-row">
        ${field("first", b.first, 'type="text" autocomplete="given-name" maxlength="50"', true)}
        ${field("last", b.last, 'type="text" autocomplete="family-name" maxlength="50"', true)}
      </div>
      ${field("phone", b.phone, 'type="tel" autocomplete="tel" maxlength="30"', true)}
      <div class="field">
        <label for="f-treatment">${L(b.treatment)} <span class="req" aria-hidden="true">*</span></label>
        <select id="f-treatment" name="treatment" aria-required="true" aria-describedby="err-treatment">
          <option value="">${L(b.choose)}</option>
          ${promos.length ? `<optgroup label="${L(t.nav.promotions)}">${promos.map((p) => `<option value="${p.id}" data-label="${esc(`${p.title.sc} ${p.price || ""}`.trim())}">${esc(L(p.title))}${p.price ? ` ${p.price}` : ""}${p.name ? ` · ${esc(L(p.name))}` : ""}</option>`).join("")}</optgroup>` : ""}
          ${categories.map((c) => `<optgroup label="${esc(L(c.name))}">${treatments.filter((x) => x.cat === c.id).map((x) => `<option value="${x.id}" data-label="${esc(x.name.sc)}">${esc(L(x.name))}</option>`).join("")}</optgroup>`).join("")}
        </select>
        ${err("treatment")}
      </div>
      <fieldset class="field" aria-describedby="err-days">
        <legend>${L(b.days)} <span class="req" aria-hidden="true">*</span></legend>
        <p class="hint">${L(b.daysHint)}</p>
        <div class="chips">${openDays.map((d) => chip("days", t.days.sc[d], t.days[lang][d])).join("")}</div>
        ${err("days")}
      </fieldset>
      <fieldset class="field" aria-describedby="err-times">
        <legend>${L(b.times)} <span class="req" aria-hidden="true">*</span></legend>
        <div class="chips">${b.timeOptions.map((x) => chip("times", x.name.sc, L(x.name), x.hours)).join("")}</div>
        ${err("times")}
      </fieldset>
      <div class="field">
        <label for="f-message">${L(b.message)}</label>
        <textarea id="f-message" name="message" rows="4" maxlength="500"></textarea>
      </div>
      <div class="hp" aria-hidden="true"><input type="text" name="website" tabindex="-1" autocomplete="off"></div>
      <button class="btn" type="submit" disabled>${L(b.submit)}</button>
    </form>
    <div class="card book-done" tabindex="-1" hidden></div>
  </div>
</section>`;
  },

  contact(lang) {
    const L = (o) => o[lang];
    const a = site.address;
    return `${pageHead(lang, L(t.contactPage.title), L(t.contactPage.intro))}
<section class="section" id="book">
  <div class="wrap contact-grid">
    <div class="card">
      <h2>${L(t.contactPage.bookTitle)}</h2>
      <ol class="steps">${t.contactPage.steps.map((s) => `<li>${L(s)}</li>`).join("")}</ol>
      <p class="btn-row book-row"><a class="btn" href="${pageUrl(lang, "book")}">${L(t.nav.book)}</a></p>
      ${wechatBlock(lang)}
      <ul class="contact-list">
        <li>${icon("sms")}<div><span class="label">${L(t.contactPage.text)}</span><a href="${smsHref}">${site.phoneDisplay}</a></div></li>
      </ul>
    </div>
    <div class="card">
      <h2>${L(t.contactPage.hoursTitle)}</h2>
      ${hoursList(lang)}
      ${openStatus(lang)}
      <h2 class="mt">${L(t.contactPage.addressTitle)}</h2>
      <p class="address">${icon("pin")}<span>${a.street}<br>${a.city}, ${a.region} ${a.postal}</span></p>
      <a class="btn btn-ghost" href="${site.mapsLink}" target="_blank" rel="noopener">${L(t.contactPage.directions)}</a>
    </div>
  </div>
  <div class="wrap">
    <div class="map"><iframe title="Map" src="${site.mapsEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
</section>`;
  },
};

// ---------------------------------------------------------------- write
function write(rel, content) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function redirectPage(to) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Amy's Beauty Spa</title><meta name="robots" content="noindex"><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)}+location.hash)</script></head><body><a href="${to}">Amy's Beauty Spa</a></body></html>`;
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(STATIC, OUT, { recursive: true });

for (const { code } of langs) {
  for (const page of PAGES) write(`${code}/${slug(page)}index.html`, layout(code, page, render[page](code)));
  // Old site URL: /xx/people → About
  write(`${code}/people/index.html`, redirectPage(pageUrl(code, "about")));
}

// Root: pick a language from the browser, default English.
write(
  "index.html",
  `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Amy's Beauty Spa | Burnaby, BC</title>
<meta name="description" content="${esc(t.meta.home.desc.en)}">
<link rel="canonical" href="${site.domain}/en/">
${langs.map((x) => `<link rel="alternate" hreflang="${x.htmlLang}" href="${site.domain}/${x.code}/">`).join("")}
<link rel="icon" href="${u("favicon.ico")}">
<script>
(function(){var l=(navigator.languages&&navigator.languages[0]||navigator.language||"en").toLowerCase(),c="en";
if(l.indexOf("zh")===0){c=/hk|mo/.test(l)?"hk":/tw|hant/.test(l)?"tc":"sc";}
location.replace(${JSON.stringify(BASE)}+c+"/");})();
</script>
<noscript><meta http-equiv="refresh" content="0; url=${u("en/")}"></noscript>
</head><body><a href="${u("en/")}">Amy's Beauty Spa</a></body></html>`
);

// 404
write(
  "404.html",
  layout("en", "home", `<section class="page-head"><div class="wrap narrow"><h1>${t.notFound.title.en} · ${t.notFound.title.sc}</h1><p class="btn-row center">${langs.map((l) => `<a class="btn btn-ghost" href="${pageUrl(l.code, "home")}">${l.label}</a>`).join("")}</p></div></section>`)
    .replace(/<link rel="canonical"[^>]*>/, "")
);

// sitemap + robots
const urls = langs.flatMap((l) => PAGES.map((p) => `${site.domain}/${l.code}/${slug(p)}`));
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((x) => `  <url><loc>${x}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap.xml\n`);

const count = langs.length * PAGES.length;
console.log(`Built ${count} pages (+ redirects, 404, sitemap) into dist/ with base "${BASE}"`);
if (!site.bookingEndpoint) console.warn("WARNING: site.bookingEndpoint is empty, so the booking form cannot send. Do not deploy yet (see README).");
