{
/* ================= helpers ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = n => String(n).padStart(2, "0");
let wkAfter = "", wkIdx = -1;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const P = window.PROJECTS, S = window.SITE;

let lang = "en";
try { lang = localStorage.getItem("mf-lang") || (navigator.language || "").startsWith("ar") && "ar" || "en"; } catch (e) {}
const L = () => S[lang];
const get = (o, path) => path.split(".").reduce((a, k) => a?.[k], o);
const pr = p => p[lang];

/* two lines: first word upright, rest italic accent (like the book's titles) */
function split(el, parts) {
  if (typeof parts === "string") { const i = parts.indexOf(" "); parts = i < 0 ? [parts, ""] : [parts.slice(0, i), parts.slice(i + 1)]; }
  let n = 0;
  const words = (s, cls) => s.split(" ").filter(Boolean).map(w => `<span class="w ${cls}"><span style="--i:${n++}">${esc(w)}</span></span>`).join(" ");
  el.innerHTML = words(parts[0], "") + (parts[1] ? `<span class="br"></span>` + words(parts[1], "w2") : "");
  el.classList.add("split");
}

/* ================= main page ================= */
const featured = () => P.filter(p => p.featured !== false);
const isoList = () => featured().filter(p => p.iso !== false && p.isoHome !== false).map(p => ({ p, src: `img/${p.slug}/iso.webp` }));
// opening collage, built from the data: the main project's picture first, then each
// project's "collage" pictures in turn (first picture of every project, then the second...)
const collageImgs = () => {
  const main = P.find(p => p.slug === S.collageMain) || featured()[0];
  const port = innerWidth < innerHeight, o = S.collageOpen;
  const out = [{ slug: main.slug, src: o ? (port ? o.port : o.land) : `img/${main.slug}/hero.webp` }];
  const small = f => f.replace(/hero-m\.webp$/, "hero-s.webp").replace(/-(t|m)\.webp$/, "-s.webp");
  const lists = P.map(p => ({ p, l: (p.collage || ["hero-m.webp"]).filter(f => !(p === main && f === "hero-m.webp")) }));
  for (let r = 0; out.length < 9 && lists.some(x => x.l[r]); r++)
    lists.forEach(x => { if (out.length < 9 && x.l[r]) out.push({ slug: x.p.slug, src: `img/${x.p.slug}/${small(x.l[r])}` }); });
  return out;
};
const sectorKey = p => p.en.sector;
let filter = "all";
// scattered layout: [x%, y%, width vw, rotation]
const SCATTER = [[0, 5, 40, 0], [-34, -18, 17, -4], [33, -20, 15, 3], [-37, 25, 19, 2], [36, 24, 20, -3], [-15, 39, 11, 2], [15, 40, 12, -2], [-42, -36, 10, -3], [42, -38, 10, 4]];

/* fit the badge text once around the circle, in either language */
function fitBadge() {
  // Arabic: each word set straight and turned to face the circle, so letters stay joined in every browser
  const parts = (S.ar.badge || "").split(" · ").filter(Boolean), R = 45, gap = 50;
  const place = (words, top) => words.map((w, i) => {
    const off = (i - (words.length - 1) / 2) * gap;                 // first word on the right (reading order)
    const deg = top ? -off : 180 + off, a = deg * Math.PI / 180;
    const x = 60 + R * Math.sin(a), y = 60 - R * Math.cos(a), rot = top ? deg : deg - 180;
    return `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" text-anchor="middle" dominant-baseline="central" transform="rotate(${rot.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)})">${esc(w)}</text>`;
  }).join("");
  $("#badgeAr").innerHTML = place((parts[0] || "").split(" "), true) + place((parts[1] || "").split(" "), false) + '<circle cx="15" cy="60" r="1.8"/><circle cx="105" cy="60" r="1.8"/>';
  const tp = $("#badgeText"), tx = tp?.parentNode;
  tp.textContent = S.en.badge;
  if (!tx || tx.getClientRects().length === 0) return;
  tx.style.fontSize = "10px";
  const len = tx.getComputedTextLength(), C = 2 * Math.PI * 45 * .985;
  if (len > 0) tx.style.fontSize = (10 * C / len).toFixed(2) + "px";
}
function renderMain() {
  const t = L();
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  $$("[data-t]").forEach(el => { el.textContent = get(t, el.dataset.t) ?? ""; });
  split($("#hname"), [t.first, t.last]);
  fitBadge(); document.fonts?.ready.then(fitBadge);
  $("#heroRow").innerHTML = t.heroRow.map((x, i) => i === 3 ? `<li><a href="#collage">${esc(x)} ↓</a></li>` : `<li>${esc(x)}</li>`).join("");
  split($("#workTitle"), t.workTitle);
  split($("#aboutTitle"), t.aboutTitle);
  split($("#contactTitle"), t.contactTitle);
  split($("#isoTitle"), t.isoTitle);
  renderWalks();
  $("#sayText").innerHTML = `<span class="pic"><img src="img/tharaa/g10-t.webp" alt="" loading="lazy"></span>` + t.say.split(" ").map(w => `<span class="sw">${esc(w)}</span>`).join(" ");
  // photo sequence: a few gallery pictures from every project, mixed, small files
  mqSeq = [];
  // 12 sharp pictures, a few from each project, mixed (larger files on large screens)
  const big = Math.max(innerWidth, innerHeight) * Math.min(devicePixelRatio || 1, 2) > 1300, sz = big ? "-m" : "-t";
  const per = featured().map(p => { const n = p.gallery || 0, k = Math.min(3, n); return Array.from({ length: k }, (_, i) => ({ p, src: `img/${p.slug}/g${pad(1 + Math.floor(i * n / k))}${sz}.webp` })); });
  for (let r = 0; per.some(l => l[r]) && mqSeq.length < 12; r++) per.forEach(l => l[r] && mqSeq.length < 12 && mqSeq.push(l[r]));
  mqLoaded = false;
  $("#mqImg").src = mqSeq[0].src;
  const fin = $("#mqFinal"), end = S.mqEnd || "villa-g/g06"; fin.sizes = "100vw"; fin.srcset = `img/${end}-m.webp 1400w, img/${end}.webp 2400w`; fin.src = `img/${end}-m.webp`;
  $("#mqLabel").textContent = `${t.first} ${t.last}`;
  if (!$("#mqTicks").childElementCount) $("#mqTicks").innerHTML = Array.from({ length: 120 }, (_, i) => { const a = i * 3 * Math.PI / 180, r1 = 430, r2 = i % 10 ? 442 : 456; return `<line x1="${(Math.cos(a) * r1).toFixed(1)}" y1="${(Math.sin(a) * r1).toFixed(1)}" x2="${(Math.cos(a) * r2).toFixed(1)}" y2="${(Math.sin(a) * r2).toFixed(1)}"/>`; }).join("");
  mqIdx = -1;
  $$(".pdfopt").forEach(a => a.href = S.pdf[a.dataset.pdf] || S.pdf.en);
  if (typeof styleUI === "function" && window.__styleReady) styleUI();

  // "From line to light": plan -> 3D model -> final image of one space
  {
    const L = S.lineToLight, lp = P.find(p => p.slug === L.slug) || featured()[0];
    split($("#collageTitle"), t.l2l.title);
    $("#l2lSteps").innerHTML = t.l2l.steps.map((x, i) => `<li data-i="${i}"><span>${pad(i + 1)}</span>${esc(x)}</li>`).join("");
    $("#l2lCap").textContent = t.l2l.cap;
    const go = $("#cGo"); go.href = "#" + lp.slug; go.dataset.slug = lp.slug; go.innerHTML = `${esc(t.view)} <span class="arrow"></span>`;
    l2lFor = "";
  }

  $("#isoStage").innerHTML = isoList().map((x, i) => `<img src="${esc(x.src)}" alt="${esc(pr(x.p).title)}" loading="lazy" data-i="${i}">`).join("");
  isoIdx = -1;

  $("#cards").innerHTML = featured().map((p, k) => {
    const c = pr(p);
    return `<a class="card" href="#${esc(p.slug)}" data-slug="${esc(p.slug)}" style="--pa:${esc(p.accent)};--k:${k}">
      <div class="pic"><div class="frame"><img src="img/${esc(p.slug)}/hero-m.webp" srcset="img/${esc(p.slug)}/hero-m.webp 1100w, img/${esc(p.slug)}/hero.webp 2400w" sizes="60vw" alt="${esc(c.title)}" loading="lazy"></div><i class="shade"></i></div>
      <div class="txt"><i class="shade"></i>
        <span class="num">${pad(k + 1)}</span>
        <span class="label sector">${esc(c.sector)}</span>
        <h3>${esc(c.title)}</h3>
        <p class="tag">${esc(c.tagline)}</p>
        <p class="info">${esc(c.type)} · ${esc(c.location)} · ${esc(p.year)} · ${esc(p.area)} ${lang === "ar" ? "م²" : "m²"}</p>
        <div class="go"><span class="pill">${esc(t.view)} <span class="arrow"></span></span></div>
      </div></a>`;
  }).join("");
  sizedFor = "";
  renderIndex();

  $("#stats").innerHTML = t.stats.map(([b, s]) => `<div data-r><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join("");
  $("#exp").innerHTML = t.exp.map(([y, co, place, d], i) => `<li data-r style="--d:${i * 60}"><time>${esc(y)}</time><div><h4>${esc(co)}<small>${esc(place)}</small></h4><p>${esc(d)}</p></div></li>`).join("");
  const list = (h, arr) => `<div data-r><h3 class="label">${esc(h)}</h3><ul>${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  $("#aboutFacts").innerHTML = list(t.eduTitle, t.edu) + list(t.toolsTitle, t.tools) + list(t.langTitle, t.langs) +
    `<div data-r><h3 class="label">${esc(t.sectorsTitle)}</h3><div class="chips">${t.sectors.map(s => `<span>${esc(s)}</span>`).join("")}</div></div>`;

  const wa = `https://wa.me/${S.whatsapp}`, mail = `mailto:${S.email}?subject=${encodeURIComponent(`${MAIL_TAG} Enquiry`)}`;
  renderForm(t);
  $("#contactLinks").innerHTML = [
    [t.whatsappLabel, S.phone, wa, S.phone],
    [t.emailLabel, S.email, mail, S.email],
    [t.behanceLabel, "behance.net/marwanfathy", S.behance, null]
  ].map(([k, v, href, copy], i) => `<div class="clink" data-r style="--d:${i * 90}">
      <div class="row"><span class="k">${esc(k)}</span>${copy ? `<button class="copy" type="button" data-copy="${esc(copy)}">${esc(t.copy)}</button>` : ""}</div>
      <a class="v" href="${esc(href)}" target="_blank" rel="noopener">${esc(v)}</a>
      <a href="${esc(href)}" target="_blank" rel="noopener" aria-label="${esc(k)}"><span class="arrow"></span></a></div>`).join("");
  let pbox = $(".pdfbtns");
  if (!pbox) { pbox = document.createElement("div"); pbox.className = "pdfbtns"; $("#contact").append(pbox); }
  pbox.innerHTML = ["en", "ar"].filter(k => S.pdf[k]).map(k => `<a class="pill pdfbtn" href="${esc(S.pdf[k])}" target="_blank" rel="noopener"><span>${esc(k === "en" ? t.pdfEn : t.pdfAr)}</span><i class="dl" aria-hidden="true"></i></a>`).join("");
  watch(document);
  kick();
}

/* ================= contact form: writes an email to Marwan in the visitor's own mail app ================= */
// fixed start of every email subject from the site, the same in both languages, so one inbox filter catches them all
const MAIL_TAG = "[Portfolio website]";
function renderForm(t) {
  const f = $("#cform"); if (!f) return; const F = t.form;
  const keep = {}; f.querySelectorAll("input,textarea").forEach(el => keep[el.name] = el.value);
  const fld = (name, label, type, full, req, extra = "") => `<label class="cf ${full ? "full" : ""}"><span>${esc(label)}</span>${type === "area"
    ? `<textarea name="${name}" rows="5" ${req ? "required" : ""}></textarea>`
    : `<input name="${name}" type="${type}" ${req ? "required" : ""} ${extra}>`}</label>`;
  f.innerHTML = `<h3 class="cf-title">${esc(F.title)}</h3>
    <div class="cf-grid">${fld("name", F.name, "text", 0, 1, 'autocomplete="name"')}${fld("email", F.email, "email", 0, 1, 'autocomplete="email" dir="ltr" inputmode="email"')}
    ${fld("topic", F.topic, "text", 1, 0)}${fld("msg", F.msg, "area", 1, 1)}</div>
    <div class="cf-foot"><p class="cf-note" aria-live="polite">${esc(F.note)}</p><button class="pill pdfbtn cf-send" type="submit"><span>${esc(F.send)}</span><span class="arrow"></span></button></div>`;
  f.querySelectorAll("input,textarea").forEach(el => { if (keep[el.name]) el.value = keep[el.name]; });
  f.onsubmit = e => {
    e.preventDefault();
    const v = n => f.elements[n].value.trim(), note = f.querySelector(".cf-note");
    const ok = v("name") && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")) && v("msg");
    f.classList.toggle("bad", !ok);
    if (!ok) { note.textContent = F.err; return; }
    const subject = `${MAIL_TAG} ${v("topic") ? `${v("name")}: ${v("topic")}` : `${F.subj} ${v("name")}`}`;
    const body = `${v("msg")}\n\n${v("name")}\n${v("email")}\n\nSent from the contact form on ${location.host}`;
    location.href = `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = F.sent;
  };
}

/* ================= all projects: type filter + index ================= */
/* ---------- all projects: a slim "archive" strip that pulls down a full-screen drawer ----------
   strip on the page: title, count, a stack of small round pictures and one clear button
   drawer: categories (big words on desktop, chips on phones) + a picture grid of every project */
const arch = $("#arch"), archGrid = $("#archGrid"), archOpenBtn = $("#archOpen");
const plural = n => lang !== "ar" ? (n === 1 ? "project" : "projects") : n === 1 ? "مشروع واحد" : n === 2 ? "مشروعان" : n <= 10 ? "مشاريع" : "مشروعًا";
const pluralS = n => lang !== "ar" ? (n === 1 ? "sector" : "sectors") : n === 1 ? "قطاع واحد" : n === 2 ? "قطاعان" : n <= 10 ? "قطاعات" : "قطاعًا";
const cnt = (n, f) => (lang === "ar" && n <= 2) ? f(n) : `${n} ${f(n)}`;
function renderIndex(anim) {
  const t = L(), secs = [...new Set(P.map(sectorKey))];
  if (filter !== "all" && !secs.includes(filter)) filter = "all";
  const label = k => pr(P.find(p => sectorKey(p) === k)).sector;
  // strip
  const F = featured(), rest = P.filter(p => !F.includes(p)), k = rest.length;
  const moreAr = n => n === 1 ? "مشروع آخر" : n === 2 ? "مشروعان آخران" : n <= 10 ? `${n} مشاريع أخرى` : `${n} مشروعًا آخر`;
  $("#aoTitle").textContent = !k ? t.allTitle : lang === "ar" ? moreAr(k) : `+${k} more ${k === 1 ? "project" : "projects"}`;
  $("#archMeta").textContent = `${cnt(P.length, plural)} · ${cnt(secs.length, pluralS)}`;
  const fill = (str, o) => str.replace(/\{(\w)\}/g, (_, c) => o[c]);
  $("#wkCount").innerHTML = `<span>${esc(fill(t.more.lead, { a: F.length, b: P.length }))}</span><b>${esc(t.more.see)}</b><i class="wk-down" aria-hidden="true"></i>`;
  wkAfter = k ? (lang === "ar" ? `و${moreAr(k)} بعدها` : fill(t.more.after, { k })) : "";
  wkIdx = -1;
  $("#archStack").innerHTML = [...rest, ...F].slice(0, 6).map((p, i) => `<i style="--i:${i}"><img src="img/${esc(p.slug)}/hero-m.webp" alt="" loading="lazy" decoding="async"></i>`).join("") + (P.length > 6 ? `<i class="more" style="--i:6">+${P.length - 6}</i>` : "");
  // drawer
  $("#filters").innerHTML = [["all", t.allFilter, P.length], ...secs.map(k => [k, label(k), P.filter(p => sectorKey(p) === k).length])]
    .map(([k, l, n]) => `<button type="button" role="tab" data-f="${esc(k)}" aria-selected="${k === filter}"><span>${esc(l)}</span><sup>${n}</sup></button>`).join("");
  const list = P.filter(p => filter === "all" || sectorKey(p) === filter);
  const build = () => {
    archGrid.innerHTML = list.map((p, i) => {
      const c = pr(p);
      return `<a class="ac" href="#${esc(p.slug)}" data-slug="${esc(p.slug)}" style="--pa:${esc(p.accent)};--i:${i}">
        <span class="frame"><img src="img/${esc(p.slug)}/hero-m.webp" alt="${esc(c.title)}" loading="lazy" decoding="async"></span>
        <span class="ac-t"><span class="ac-n">${esc(p.num)}</span><b>${esc(c.title)}</b><span class="arrow"></span></span>
        <small>${esc(c.type)} · ${esc(c.location)} · ${esc(p.year)}</small></a>`;
    }).join("");
    archGrid.classList.remove("out"); archGrid.classList.add("in");
  };
  if (anim) { archGrid.classList.add("out"); archGrid.classList.remove("in"); setTimeout(build, 260); } else build();
}
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("[data-f]"); if (!b || b.dataset.f === filter) return;
  filter = b.dataset.f; renderIndex(true);
});
let archFrom = null;
function openArch() {
  archFrom = document.activeElement;
  arch.hidden = false; document.body.classList.add("lock");
  $("#archScroll").scrollTop = 0;
  archGrid.classList.remove("in");
  requestAnimationFrame(() => requestAnimationFrame(() => { arch.classList.add("open"); archGrid.classList.add("in"); }));
  setTimeout(() => $("#archClose").focus({ preventScroll: true }), 300);
}
function closeArch(instant) {
  if (arch.hidden) return;
  arch.classList.remove("open");
  const done = () => { arch.hidden = true; if (!projOpen) document.body.classList.remove("lock"); };
  if (instant) { arch.classList.add("snap"); done(); requestAnimationFrame(() => arch.classList.remove("snap")); }
  else { setTimeout(done, 650); archFrom?.focus?.({ preventScroll: true }); }
}
archOpenBtn.addEventListener("click", openArch);
$("#wkCount").addEventListener("click", openArch);
$("#wkPill").addEventListener("click", () => $("#all").scrollIntoView({ behavior: "smooth", block: "center" }));
$("#archClose").addEventListener("click", () => closeArch());
arch.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); closeArch(); } });
// a picture in the drawer opens its project; the drawer steps aside right after the card has been measured
archGrid.addEventListener("click", e => { if (e.target.closest("a[data-slug]")) setTimeout(() => closeArch(true), 60); });

/* photo section: load its small pictures only when it gets close */
new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting || mqLoaded) return;
  mqLoaded = true;
  mqSeq.forEach(x => { const im = new Image(); im.decoding = "async"; im.src = x.src; im.decode?.().catch(() => {}); });
}), { rootMargin: "150% 0px" }).observe($("#mq"));

/* ================= light / dark ================= */
const root = document.documentElement;
let theme = root.dataset.theme || "light", font = root.dataset.font || "classic";
const THEME_COLOR = { light: "#F3EDE3", dark: "#15181D", fun: "#F6E7DA" };
function styleUI() {
  $$("[data-theme-set]").forEach(b => b.setAttribute("aria-pressed", b.dataset.themeSet === theme));
  $$("[data-font-set]").forEach(b => b.setAttribute("aria-pressed", b.dataset.fontSet === font));
  $("#themeBtn").setAttribute("aria-label", L().style.open);
  $('meta[name="theme-color"]').content = THEME_COLOR[theme];
}
function setTheme(v) {
  theme = v;
  if (v === "light") delete root.dataset.theme; else root.dataset.theme = v;
  try { localStorage.setItem("mf-theme", v); } catch (e) {}
  styleUI(); kick(); doodles(innerHeight); fitBadge(); gColor = ""; gridKick();
}
function setFont(v) {
  font = v;
  if (v === "classic") delete root.dataset.font; else root.dataset.font = v;
  try { localStorage.setItem("mf-font", v); } catch (e) {}
  styleUI(); kick();
}
const panel = $("#stylePanel"), tbtn = $("#themeBtn");
tbtn.addEventListener("click", e => { e.stopPropagation(); const o = !panel.classList.contains("open"); panel.classList.toggle("open", o); tbtn.setAttribute("aria-expanded", o); });
panel.addEventListener("click", e => {
  e.stopPropagation();
  const t = e.target.closest("[data-theme-set]"), f = e.target.closest("[data-font-set]");
  if (t) setTheme(t.dataset.themeSet);
  if (f) setFont(f.dataset.fontSet);
});
const ppanel = $("#pdfPanel"), pbtn = $("#pdfBtn");
pbtn.addEventListener("click", e => { e.stopPropagation(); panel.classList.remove("open"); tbtn.setAttribute("aria-expanded", "false"); const o = !ppanel.classList.contains("open"); ppanel.classList.toggle("open", o); pbtn.setAttribute("aria-expanded", o); });
ppanel.addEventListener("click", e => { e.stopPropagation(); if (e.target.closest(".pdfopt")) setTimeout(() => { ppanel.classList.remove("open"); pbtn.setAttribute("aria-expanded", "false"); }, 150); });
tbtn.addEventListener("click", () => { ppanel.classList.remove("open"); pbtn.setAttribute("aria-expanded", "false"); });
document.addEventListener("click", () => { panel.classList.remove("open"); tbtn.setAttribute("aria-expanded", "false"); ppanel.classList.remove("open"); pbtn.setAttribute("aria-expanded", "false"); });


/* ================= live 3D walkthroughs: header button + home section, built from projects with "walk" ================= */
const walkList = () => P.filter(p => p.walk);
function renderWalks() {
  const t = L(), w = walkList(), m2 = lang === "ar" ? "م²" : "m²";
  $("#walkWrap").hidden = $("#walks").hidden = !w.length;
  if (!w.length) return;
  split($("#walksTitle"), t.walks.title);
  $("#walksCan").innerHTML = t.walks.can.map(x => `<li>${esc(x)}</li>`).join("");
  const size = p => p.walkMB ? t.walks.size.replace("{mb}", p.walkMB) : "";
  $("#walkList").innerHTML = w.map(p => { const c = pr(p); return `<a class="wp-row" href="${esc(p.walk)}"><span class="wp-pic"><img src="${esc(p.walkPoster || p.walk + "poster.webp")}" alt="" loading="lazy"></span><span class="wp-t"><b>${esc(c.title)}</b><span>${esc(c.type)} · ${esc(c.location)}</span></span><span class="arrow" aria-hidden="true"></span></a>`; }).join("");
  $("#walksList").innerHTML = w.map((p, i) => { const c = pr(p); return `<a class="wk-card" href="${esc(p.walk)}" data-r>
      <span class="wk-pic"><img src="${esc(p.walkPoster || p.walk + "poster.webp")}" alt="" loading="lazy"></span>
      <span class="wk-veil" aria-hidden="true"></span><span class="wk-shade" aria-hidden="true"></span>
      <span class="wk-spine" aria-hidden="true"><b>${pad(i + 1)}</b><i></i><span>${esc(c.title)}</span></span>
      <span class="wk-top"><b>${pad(i + 1)}</b><span>${esc(c.sector)}</span></span>
      <span class="wk-bot"><span class="wk-name">${esc(c.title)}</span><span class="wk-meta">${esc(c.location)} · ${esc(p.year)} · ${esc(p.area)} ${m2}</span>
        <span class="wk-row"><span class="wk-go"><i class="wl-orb" aria-hidden="true"><b></b></i>${esc(t.walks.go)}<span class="arrow"></span></span><span class="wk-size">${esc(size(p))}</span></span></span>
    </a>`; }).join("");
  $("#walks").classList.toggle("one", w.length === 1);
  const cards = $$("#walksList .wk-card"), hover = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const open = c => cards.forEach(x => x.classList.toggle("on", x === c));
  if (cards.length) open(cards[0]);
  cards.forEach(c => {
    if (hover) c.addEventListener("mouseenter", () => open(c));
    let was = false;
    c.addEventListener("pointerdown", () => { was = c.classList.contains("on"); });
    c.addEventListener("focus", () => { if (!c.matches(":active")) open(c); });
    c.addEventListener("click", e => { if (e.detail && !was) { e.preventDefault(); open(c); } else if (!e.detail && !c.classList.contains("on")) { e.preventDefault(); open(c); } });
  });
}
const wpanel = $("#walkPanel"), wbtn = $("#walkBtn");
const closeWalk = () => { wpanel.classList.remove("open"); wbtn.setAttribute("aria-expanded", "false"); };
wbtn.addEventListener("click", e => { e.stopPropagation(); $$(".stylepanel.open").forEach(x => { if (x !== wpanel) x.classList.remove("open"); }); const o = !wpanel.classList.contains("open"); wpanel.classList.toggle("open", o); wbtn.setAttribute("aria-expanded", o); });
wpanel.addEventListener("click", e => { e.stopPropagation(); if (e.target.closest("a")) setTimeout(closeWalk, 150); });
document.addEventListener("click", closeWalk);
pbtn.addEventListener("click", closeWalk); tbtn.addEventListener("click", closeWalk);

/* ================= reveal on scroll ================= */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
function watch(root) { $$(".split:not(.in),[data-r]:not(.in),.reveal-clip:not(.in)", root).forEach(el => io.observe(el)); }

/* ================= scroll-driven scenes ================= */
const top = $("#top");
let lastY = 0, ticking = false, isoIdx = -1, mqIdx = -1, mqSeq = [], mqLoaded = false;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const prog = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };

let l2lFor = "", l2lStep = -1;
// sharp picture for the shape of the screen: full-resolution landscape, or the 4:5 crop on an upright phone
function sizeL2l(sec, vw, vh) {
  l2lFor = vw + "x" + vh;
  const port = vw < vh || vw <= 820, o = S.lineToLight.photo, im = $("#l2lPhoto");
  sec.classList.toggle("port", port);
  const want = vw < vh ? o.port : o.land;
  if (!im.getAttribute("src") || !im.getAttribute("src").endsWith(want)) im.src = want;
  // on phones the picture area starts below the title and steps, whatever the screen height, so they never overlap
  const stg = $("#l2lStage");
  if (port) {
    const tb = $(".l2l-text", sec).getBoundingClientRect().bottom - sec.querySelector(".pin").getBoundingClientRect().top;
    stg.style.top = Math.round(tb + 14) + "px"; const pr2 = sec.querySelector(".pin").getBoundingClientRect(), gd = $(".c-guide", sec).getBoundingClientRect();
    stg.style.bottom = Math.round(Math.max(86, pr2.bottom - gd.top + 10)) + "px"; stg.style.height = "auto";
  } else stg.style.top = stg.style.bottom = stg.style.height = "";
  fitCanvas();
  const box = $(".l2l-photo", sec);   // size the film to cover its box, like object-fit: cover
  box.style.setProperty("--fw", Math.ceil(Math.max(box.offsetWidth, box.offsetHeight * 16 / 9)) + "px");
  box.style.setProperty("--fh", Math.ceil(Math.max(box.offsetHeight, box.offsetWidth * 9 / 16)) + "px");
}
// the film is only fetched once the final image starts to show, and fades in once it is playing
function startFilm() {
  const film = S.lineToLight.film, box = $(".l2l-photo");
  if (!film || box.querySelector("video")) return;
  const v = document.createElement("video");
  v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.autoplay = true; v.preload = "auto";
  v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
  v.src = innerWidth < innerHeight ? film.port : film.land;
  v.addEventListener("playing", () => v.classList.add("on"), { once: true });
  box.appendChild(v);
  v.play?.().catch(() => {});
}
// the canvas buffer always follows the canvas's own layout size (not its scaled size), so drawings are never squashed
function fitCanvas() {
  const cv = $("#l2lCv"), dpr = Math.min(devicePixelRatio || 1, 2), w = cv.offsetWidth, h = cv.offsetHeight;
  if (!w || !h) return;
  const W = Math.round(w * dpr), H = Math.round(h * dpr);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; seqKey = ""; }
}
if (window.ResizeObserver) addEventListener("DOMContentLoaded", () => { const cv = $("#l2lCv"); cv && new ResizeObserver(() => { fitCanvas(); kick && kick(); }).observe(cv); });
// frames are fetched once, the first time the section comes near; lines first, so the sketch can start straight away
const SEQ = { L: [], F: [], asked: false };
function loadSeq(vw) {
  if (SEQ.asked) return; SEQ.asked = true;
  const L = S.lineToLight, suf = vw <= 820 ? "-t" : "", get = (n, arr, i) => { const im = new Image(); im.decoding = "async"; im.onload = () => { arr[i] = im; seqKey = ""; }; im.src = `${L.seq}${n}${suf}.webp`; };
  for (let i = 0; i < L.lines; i++) get("l" + pad(i), SEQ.L, i);
  for (let i = 0; i < L.frames; i++) get("f" + pad(i), SEQ.F, i);
}
let seqKey = "", inkCv = null;
function drawSeq(kind, i, mix) {
  const cv = $("#l2lCv"), key = kind + i + ":" + mix.toFixed(2) + ":" + cv.width + document.documentElement.dataset.theme;
  if (key === seqKey) return; seqKey = key;
  const c = cv.getContext("2d"); c.clearRect(0, 0, cv.width, cv.height);
  const fit = im => { const s = Math.min(cv.width / im.naturalWidth, cv.height / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; return [(cv.width - w) / 2, (cv.height - h) / 2, w, h]; };
  const lines = (im, a) => {           // the sketch frames are plain shapes: paint them in the ink colour of the current mode
    if (!im) return;
    inkCv = inkCv || document.createElement("canvas"); inkCv.width = cv.width; inkCv.height = cv.height;
    const k = inkCv.getContext("2d"); k.globalCompositeOperation = "source-over"; k.clearRect(0, 0, cv.width, cv.height);
    k.drawImage(im, ...fit(im)); k.globalCompositeOperation = "source-in";
    k.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#1F2A3A"; k.fillRect(0, 0, cv.width, cv.height);
    c.globalAlpha = a; c.drawImage(inkCv, 0, 0); c.globalAlpha = 1;
  };
  if (kind === "L") lines(SEQ.L[i] || SEQ.L.filter(Boolean).pop(), 1);
  else {
    const f = SEQ.F[i] || SEQ.F.slice(0, i).filter(Boolean).pop();
    if (f) { c.globalAlpha = 1 - mix; c.drawImage(f, ...fit(f)); c.globalAlpha = 1; }
    if (mix > 0) lines(SEQ.L[SEQ.L.length - 1], mix);
  }
}
const seg = (p, a, b) => clamp((p - a) / (b - a));
function scenes(y, vw, vh) {
  // hero
  const hh = $(".hero").offsetHeight;
  if (y < hh) $(".hero-bg img").style.transform = `translate3d(0,${(y * 0.3).toFixed(1)}px,0) scale(1.02)`;

  // from line to light: the plan is sketched as you scroll, rises into the 3D model, then gives way to the final image
  const ll = $("#collage"), lr = ll.getBoundingClientRect();
  if (lr.top < vh * 2.5 && lr.bottom > 0) loadSeq(vw);
  if (lr.bottom > 0 && lr.top < vh) {
    if (l2lFor !== vw + "x" + vh) sizeL2l(ll, vw, vh);
    fitCanvas();
    const p = prog(ll), NL = S.lineToLight.lines, NF = S.lineToLight.frames;
    const d = seg(p, 0, .30), x = seg(p, .30, .38), m = seg(p, .38, .62), b = ease(seg(p, .66, .82));
    if (p < .30) drawSeq("L", Math.min(NL - 1, Math.floor(d * NL)), 0);
    else if (p < .38) drawSeq("F", 0, 1 - x);
    else drawSeq("F", Math.min(NF - 1, Math.round(m * (NF - 1))), 0);
    const cv = $("#l2lCv"), ph = $(".l2l-photo", ll);
    cv.style.opacity = (1 - b).toFixed(3);
    cv.style.transform = `scale(${(1 + b * .35).toFixed(4)})`;
    ph.style.opacity = b.toFixed(3);
    ph.firstElementChild.style.transform = `scale(${(1.2 - b * .2).toFixed(4)})`;
    const st = b > .5 ? 2 : p > .34 ? 1 : 0;
    if (st !== l2lStep) { l2lStep = st; $$("#l2lSteps li").forEach((li, i) => li.classList.toggle("on", i === st)); }
    ll.classList.toggle("lit", b > .5);
    if (b > .2) startFilm();
    ll.classList.toggle("done", p > .82);
    $("#cRing").style.strokeDashoffset = (100 - clamp(p / .82) * 100).toFixed(2);
  }

  // statement words light up
  const say = $("#sayText"), sr = say.getBoundingClientRect();
  if (sr.bottom > 0 && sr.top < vh) {
    const p = clamp((vh * .85 - sr.top) / (sr.height + vh * .35));
    const ws = $$(".sw", say), n = Math.round(p * ws.length);
    ws.forEach((w, i) => w.classList.toggle("on", i < n));
  }

  // stacked project cards shrink a little as the next covers them
  const cards = $$(".card"), wr = $(".work").getBoundingClientRect();
  if (wr.bottom > 0 && wr.top < vh) {
    const tops = cards.map(c => c.getBoundingClientRect().top);   // read all first, then write
    cards.forEach((c, i) => {
      const d = i + 1 < cards.length ? clamp(1 - (tops[i + 1] - tops[i]) / vh) : 0;
      c.style.transform = d ? `scale(${(1 - d * .06).toFixed(4)})` : "";
      c.querySelectorAll(".shade").forEach(x => x.style.opacity = (d * .25).toFixed(3));
    });
  }
  // "case study 3 / 5 · 2 more below" pill while the cards pass, so nobody misses the archive
  const sk = $("#cards").getBoundingClientRect(), pill = $("#wkPill");
  const show = wkAfter && sk.top < vh * .45 && sk.bottom > vh * .75;
  pill.classList.toggle("on", !!show);
  if (show) {
    let i = 0; cards.forEach((c, j) => { if (c.getBoundingClientRect().top < vh * .5) i = j; });
    if (i !== wkIdx) { wkIdx = i; $("#wkPillTxt").innerHTML = `<b>${esc(L().more.pill.replace("{i}", pad(i + 1)).replace("{n}", pad(cards.length)))}</b><span>${esc(wkAfter)}</span>`; }
  }

  // 3D sequence
  const iso = $("#iso"), ir = iso.getBoundingClientRect();
  if (ir.bottom > 0 && ir.top < vh) {
    const IL = isoList(), p = prog(iso), n = IL.length, i = Math.min(n - 1, Math.floor(p * n));
    $("#isoBar").style.width = (p * 100).toFixed(2) + "%";
    if (i !== isoIdx) {
      isoIdx = i;
      $$("#isoStage img").forEach((im, k) => im.classList.toggle("on", k === i));
      const c = pr(IL[i].p);
      $("#isoName").textContent = c.title;
      $("#isoSub").textContent = `${c.type} · ${c.location} · ${IL[i].p.year}`;
      $("#isoNum").textContent = pad(i + 1);
      $("#isoOf").textContent = (lang === "ar" ? "من " : "of ") + pad(n);
    }
  }

  // photo section: a dot that grows to full screen while project photos flash by
  const mq = $("#mq"), mr = mq.getBoundingClientRect();
  if (mr.bottom > 0 && mr.top < vh) {
    const p = prog(mq), n = mqSeq.length;
    const ps = clamp(p / .74);                       // flashing part
    const k = ps >= 1 ? n : Math.min(n - 1, Math.floor(ps * n));
    if (k !== mqIdx) {
      mqIdx = k;
      if (k < n) { $("#mqImg").src = mqSeq[k].src; $("#mqName").textContent = pr(mqSeq[k].p).title; $("#mqCount").textContent = `${pad(k + 1)} / ${pad(n)}`; }
      mq.classList.toggle("final", k >= n);
    }
    // size: starts as a circle just inside the smallest drafting ring of the background, then grows to the full screen
    const g = clamp(p / .86), e = g * g * (1.6 - .6 * g);
    const d0 = .88 * 180 * Math.max(vw, vh) * 1.2 / 1000, W = d0 + (vw - d0) * Math.pow(e, vw > vh ? 1.6 : 1.1), Hh = d0 + (vh - d0) * Math.pow(e, vh > vw ? 1.6 : 1.1);   // the longer side waits, so it stays round longer
    const sc = Math.max(W / vw, Hh / vh), cut = Math.max(0, (vh - Hh / sc) / 2), cutX = Math.max(0, (vw - W / sc) / 2);
    const rad = (Math.min(W, Hh) / 2) * Math.pow(1 - e, 1.6) / sc;
    const pic = $("#mqPic");
    pic.style.transform = `scale(${sc.toFixed(5)})`;
    pic.style.clipPath = `inset(${cut.toFixed(1)}px ${cutX.toFixed(1)}px round ${rad.toFixed(1)}px)`;
    $("#mqBg").style.transform = `scale(${(1 + p * .9).toFixed(4)}) rotate(${(p * 40).toFixed(2)}deg)`;
    mq.classList.toggle("open", p > .9);
    mq.classList.toggle("moved", p > .02);
    $("#mqRing").style.strokeDashoffset = (100 - clamp(p / .9) * 100).toFixed(2);
  }
}

function frame() {
  ticking = false;
  const y = scrollY, vh = innerHeight, vw = innerWidth;
  const hh = $(".hero").offsetHeight;
  top.classList.toggle("dark", y < hh - 80 && !projOpen);
  top.classList.toggle("solid", y >= hh - 80);
  top.classList.toggle("hide", y > hh && y > lastY + 4);
  if (y < lastY - 4) top.classList.remove("hide");
  lastY = y;
  if (!projOpen) scenes(y, vw, vh);
  if (reduce) return;
  const roots = projOpen ? [$("#projectScroll")] : [document];
  const imgs = roots.flatMap(r => $$("[data-speed]", r));
  const boxes = imgs.map(img => img.parentElement.getBoundingClientRect());
  imgs.forEach((img, k) => {
    const box = boxes[k];
    if (box.bottom < -100 || box.top > vh + 100) return;
    const max = box.height * 0.085;
    const off = Math.max(-max, Math.min(max, (box.top + box.height / 2 - vh / 2) * +img.dataset.speed));
    img.style.transform = `translate3d(0,${off.toFixed(1)}px,0)`;
  });
  if (projOpen) {
    const sc = $("#projectScroll"), h = $(".p-hero img", sc);
    if (h && sc.scrollTop < vh * 1.2) h.style.transform = `translate3d(0,${(sc.scrollTop * 0.35).toFixed(1)}px,0) scale(${1 + sc.scrollTop / vh * 0.06})`;
    $(".pbar").classList.toggle("solid", sc.scrollTop > vh * 0.82);
  }
}
const kick = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
addEventListener("scroll", kick, { passive: true });
addEventListener("resize", kick);
$("#projectScroll").addEventListener("scroll", kick, { passive: true });

/* ================= project view ================= */
let projOpen = null, busy = false, lastFrom = null;
document.addEventListener("click", e => { const a = e.target.closest("a[data-slug]"); if (a) lastFrom = a; }, true);
const proj = $("#project"), pscroll = $("#projectScroll"), flyer = $("#flyer");

function projectHTML(p) {
  const t = L(), c = pr(p), lp = t.p, base = `img/${p.slug}/`;
  const m2 = lang === "ar" ? "م²" : "m²";
  const fact = (k, v, full) => `<div class="${full ? "full" : ""}"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`;
  const idx = P.indexOf(p), nx = P[(idx + 1) % P.length], nc = pr(nx);
  const h2 = (label, title) => `<span class="label">${esc(label)}</span><h2 class="ttl">${esc(title)}</h2>`;
  let html = `
  <header class="p-hero"><img src="${base}hero.webp" srcset="${base}hero-m.webp 1100w, ${base}hero.webp 2400w" sizes="100vw" alt="${esc(c.title)}">
    <div class="cap"><span class="n">${esc(p.num)}</span><span class="k">${esc(c.sector)} · ${esc(c.location)} · ${esc(p.year)}</span><h1>${esc(c.title)}</h1><p class="t">${esc(c.tagline)}</p></div>
  </header>
  <section class="p-sec ov">
    <div class="body" data-r>${h2(c.type, lp.overview)}${c.overview.map(x => `<p>${esc(x)}</p>`).join("")}</div>
    <dl class="facts" data-r style="--d:120">
      ${fact(lp.type, c.type)}${fact(lp.location, c.location)}${fact(lp.year, p.year)}${fact(lp.area, c.areaText)}
      ${fact(c.clientLabel || lp.client, c.client, 1)}${fact(lp.role, c.role, 1)}${fact(lp.tools, c.tools, 1)}
    </dl>
  </section>
  <section class="cs"><div class="cs-in">
    <div data-r><span class="label">${esc(lp.challenge)}</span><p>${esc(c.challenge)}</p></div>
    <i class="to" data-r></i>
    <div data-r style="--d:150"><span class="label">${esc(lp.solution)}</span><p>${esc(c.solution)}</p></div>
  </div>
  <div class="figs">${(c.figures || []).map(([b, s], i) => `<div data-r style="--d:${i * 100}"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join("")}</div></section>`;

  if (p.beforeAfter) html += `
  <section class="p-sec">
    <div class="jr-head"><div data-r>${h2("", lp.before)}</div><p class="lead" data-r>${esc(c.beforeIntro || "")}</p></div>
    <div class="ba-wrap" style="--n:${Math.min(4, p.beforeAfter.length)}">${p.beforeAfter.map((b, i) => `<div data-r style="--d:${i * 100}">
      <div class="ba" style="--x:50%${p.baRatio ? `;aspect-ratio:${esc(p.baRatio)}` : ""}"><img src="${base}${esc(b.after)}" alt="" loading="lazy"><img class="bef" src="${base}${esc(b.before)}" alt="" loading="lazy">
      <i class="hd"></i><span class="tg b">${esc(b.labels?.[lang]?.[0] ?? lp.beforeL)}</span><span class="tg a">${esc(b.labels?.[lang]?.[1] ?? lp.afterL)}</span>
      <input type="range" min="0" max="100" value="50" aria-label="${esc(lp.drag)}"></div>
      <div class="ba-cap"><h3>${pad(i + 1)} ${esc(b[lang][0])}</h3><p>${esc(b[lang][1])}</p></div></div>`).join("")}</div>
  </section>`;

  if (c.journey?.length) html += `
  <section class="p-sec">
    <div class="jr-head"><div data-r>${h2("", lp.journey)}</div><p class="lead" data-r>${esc(c.journeyIntro)}</p></div>
    <ol class="journey">${c.journey.map(([h, d], i) => `<li data-r style="--d:${(i % 3) * 110}"><b>${pad(i + 1)}</b><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join("")}</ol>
  </section>`;
  if (c.sheetTitles?.length) html += `
  <section class="p-sec sheets-sec grid-bg">
    <div class="sh-head"><div data-r>${h2("", c.drawings || lp.drawings)}<p>${esc(c.drawingsNote || lp.drawingsNote)}</p></div>
      <div class="sh-nav"><button class="prev" type="button" aria-label="${esc(lp.prev)}"><span class="arrow"></span></button><button class="next" type="button" aria-label="${esc(lp.nextS)}"><span class="arrow"></span></button></div></div>
    <div class="sheets">${c.sheetTitles.map((s, i) => `<figure data-lb="sheets" data-i="${i}"><div class="sp"><img src="${base}s${pad(i + 1)}-t.webp" alt="${esc(s)}" loading="lazy"></div><figcaption><b>${pad(i + 1)}</b><span>${esc(s)}</span></figcaption></figure>`).join("")}</div>
  </section>`;
  if (p.walk) html += `
  <section class="p-sec">
    <div data-r>${h2("", lp.walk)}</div>
    <a class="video walk-in" href="${esc(p.walk)}" data-r><img src="${esc(p.walkPoster || p.walk + "poster.webp")}" alt="" loading="lazy"><span class="wi-b">${esc(lp.walkGo)} <span class="arrow"></span></span></a>
    <p class="wi-n" data-r>${esc(p.walkNote ? p.walkNote[lang] : lp.walkNote)}</p>
  </section>`;
  if (p.iso !== false) html += `
  <section class="p-sec p-iso">
    <div data-r>${h2("", t.isoLabel)}</div>
    <div class="p-iso-imgs">${(p.iso || ["iso.webp"]).map((f, i) => `<figure data-r style="--d:${i * 120}"><img src="${base}${esc(f)}" alt="${esc(c.title)} 3D" loading="lazy"></figure>`).join("")}</div>
  </section>`;
  if (c.materials?.length) html += `
  <section class="p-sec mat-grid">
    <div data-r>${h2("", lp.materials)}<p class="lead">${esc(c.materialsIntro)}</p>
      <div class="palette">${(p.palette || []).map(([hex, en, ar]) => { const dark = lum(hex) < .5; return `<div style="background:${esc(hex)};color:${dark ? "#fff" : "#1F2A3A"}"><span>${esc(lang === "ar" ? ar : en)}</span><code>${esc(hex)}</code></div>`; }).join("")}</div></div>
    <ol class="mlist" data-r style="--d:120">${c.materials.map(([n, u]) => `<li><div><h3>${esc(n)}</h3><p>${esc(u)}</p></div></li>`).join("")}</ol>
  </section>`;
  html += `
  <section class="p-sec">
    <div data-r>${h2("", lp.gallery)}</div>
    <div class="gallery">${Array.from({ length: p.gallery }, (_, i) => `<figure data-lb="gallery" data-i="${i}" data-r><img src="${base}g${pad(i + 1)}-t.webp" srcset="${base}g${pad(i + 1)}-t.webp 900w, ${base}g${pad(i + 1)}-m.webp 1400w" sizes="(max-width:700px) 100vw, 34vw" alt="${esc(c.title)} ${i + 1}" loading="lazy"></figure>`).join("")}</div>
  </section>`;

  if (p.video && (p.video.id || p.video.src)) {
    const src = p.video.type === "vimeo" ? `https://player.vimeo.com/video/${encodeURIComponent(p.video.id)}?muted=1&title=0&byline=0&portrait=0&dnt=1` : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(p.video.id)}?rel=0`;
    const media = p.video.type === "file"
      ? `<video src="${esc(p.video.src)}"${p.video.poster ? ` poster="${esc(p.video.poster)}"` : ""} controls playsinline muted preload="none" title="${esc(c.title)}"></video>`
      : `<iframe src="${src}" title="${esc(c.title)}" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    html += `<section class="p-sec"><div data-r>${h2("", lp.video)}</div><div class="video${p.video.tall ? " tall" : ""}" data-r>${media}</div></section>`;
  }
  html += `<a class="nextp" href="#${esc(nx.slug)}" data-next="1"><img src="img/${esc(nx.slug)}/hero-m.webp" alt="" loading="lazy"><div class="in"><span class="k">${esc(lp.next)} · ${esc(nx.num)}</span><h2>${esc(nc.title)} <span class="arrow"></span></h2></div></a>`;
  return html;
}
function lum(hex) { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; }

function fillProject(p) {
  proj.style.setProperty("--pa", p.accent);
  pscroll.innerHTML = projectHTML(p);
  $$(".ttl", pscroll).forEach(h => split(h, h.textContent));
  $("#pTitle").textContent = pr(p).title;
  $("#pBack").innerHTML = `<span class="arrow" style="transform:scaleX(-1)"></span><span>${esc(L().p.back)}</span>`;
  if (lang === "ar") $("#pBack .arrow").style.transform = "none";
  $("#pClose").setAttribute("aria-label", L().p.close);
  pscroll.scrollTop = 0;
  watch(pscroll); $$(".grid-bg", pscroll).forEach(addGrid);
  bindProject(p);
}

function fly(from, to, src, ms) {
  return new Promise(res => {
    flyer.querySelector("img").src = src;
    Object.assign(flyer.style, { visibility: "visible", left: from.left + "px", top: from.top + "px", width: from.width + "px", height: from.height + "px" });
    if (reduce || !flyer.animate) { res(); return; }
    const k = r => ({ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    const a = flyer.animate([k(from), k(to)], { duration: ms, easing: "cubic-bezier(.65,0,.15,1)", fill: "forwards" });
    a.onfinish = () => { Object.assign(flyer.style, k(to)); a.cancel(); res(); };
  });
}
const full = () => ({ left: 0, top: 0, width: innerWidth, height: innerHeight });

async function openProject(slug, instant) {
  const p = P.find(x => x.slug === slug); if (!p || busy) return;
  if (projOpen) { return switchProject(p); }
  busy = true;
  fillProject(p);
  document.body.classList.add("lock");
  const card = (lastFrom && document.contains(lastFrom) && lastFrom.dataset.slug === slug ? (lastFrom.querySelector(".frame") || lastFrom) : null) || $(`.card[data-slug="${slug}"] .frame`);
  lastFrom = null;
  const r = card && card.getBoundingClientRect();
  if (!instant && r && r.bottom > 0 && r.top < innerHeight) {
    await fly(r, full(), `img/${slug}/hero-m.webp`, 900);
  }
  projOpen = p;
  proj.classList.add("open"); proj.setAttribute("aria-hidden", "false");
  setTimeout(() => { flyer.style.visibility = "hidden"; proj.classList.add("shown"); }, 420);
  setTimeout(() => { busy = false; }, 500);
  kick();
}

async function closeProject() {
  if (!projOpen || busy) return;
  busy = true;
  const slug = projOpen.slug, atTop = pscroll.scrollTop < innerHeight * 0.5;
  const card = $(`.card[data-slug="${slug}"]`);
  if (card) card.scrollIntoView({ block: "center", behavior: "instant" });
  const fr = card && $(".frame", card).getBoundingClientRect();
  proj.classList.add("closing"); proj.classList.remove("shown");
  if (atTop && fr && !reduce) {
    flyer.querySelector("img").src = `img/${slug}/hero-m.webp`;
    Object.assign(flyer.style, { visibility: "visible", left: 0, top: 0, width: innerWidth + "px", height: innerHeight + "px" });
    await fly(full(), fr, `img/${slug}/hero-m.webp`, 850);
  } else await new Promise(r => setTimeout(r, 450));
  proj.classList.remove("open", "closing"); proj.setAttribute("aria-hidden", "true");
  flyer.style.visibility = "hidden";
  document.body.classList.remove("lock");
  projOpen = null; busy = false; kick();
}

function switchProject(p) {
  busy = true;
  pscroll.style.transition = "opacity .4s"; pscroll.style.opacity = 0;
  proj.classList.remove("shown");
  setTimeout(() => {
    fillProject(p); projOpen = p;
    pscroll.style.opacity = 1;
    setTimeout(() => { proj.classList.add("shown"); busy = false; pscroll.style.transition = ""; }, 120);
  }, 420);
}

function bindProject(p) {
  $$(".ba", pscroll).forEach(b => { const inp = $("input", b); inp.addEventListener("input", () => b.style.setProperty("--x", inp.value + "%")); });
  const sh = $(".sheets", pscroll);
  const step = d => { const w = $("figure", sh).getBoundingClientRect().width + 20; sh.scrollBy({ left: d * w * (lang === "ar" ? -1 : 1), behavior: "smooth" }); };
  $(".sh-nav .prev", pscroll)?.addEventListener("click", () => step(-1));
  $(".sh-nav .next", pscroll)?.addEventListener("click", () => step(1));
  const c = pr(p), base = `img/${p.slug}/`;
  const sets = {
    sheets: (c.sheetTitles || []).map((s, i) => ({ src: `${base}s${pad(i + 1)}.webp`, cap: s })),
    gallery: Array.from({ length: p.gallery }, (_, i) => ({ src: `${base}g${pad(i + 1)}.webp`, cap: c.title }))
  };
  $$("[data-lb]", pscroll).forEach(f => f.addEventListener("click", () => openLB(sets[f.dataset.lb], +f.dataset.i)));
}

/* ================= lightbox ================= */
const lb = $("#lightbox"), track = $("#lbTrack");
let lbItems = [], lbI = 0;
function openLB(items, i) {
  lbItems = items;
  track.innerHTML = items.map(x => `<figure><img src="${esc(x.src)}" alt="${esc(x.cap)}" loading="lazy" decoding="async"></figure>`).join("");
  lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => { goLB(i, true); });
}
function goLB(i, instant) {
  lbI = Math.max(0, Math.min(lbItems.length - 1, i));
  track.children[lbI]?.scrollIntoView({ inline: "center", block: "nearest", behavior: instant ? "instant" : "smooth" });
  lbUI();
}
function lbUI() { $("#lbCount").textContent = `${pad(lbI + 1)} / ${pad(lbItems.length)}`; $("#lbCap").textContent = lbItems[lbI]?.cap || ""; }
track.addEventListener("scroll", () => { const i = Math.round(Math.abs(track.scrollLeft) / track.clientWidth); if (i !== lbI) { lbI = i; lbUI(); } }, { passive: true });
function closeLB() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); setTimeout(() => { if (!lb.classList.contains("open")) track.innerHTML = ""; }, 500); }
$("#lbClose").addEventListener("click", closeLB);
$("#lbPrev").addEventListener("click", () => goLB(lbI - 1));
$("#lbNext").addEventListener("click", () => goLB(lbI + 1));

/* ================= routing (plain #name) ================= */
const sections = ["home", "work", "walks", "about", "contact"];
function route(first) {
  const h = decodeURIComponent(location.hash.slice(1));
  if (P.some(p => p.slug === h)) { openProject(h, first); return; }
  if (projOpen) {
    closeProject().then(() => { if (sections.includes(h) && h !== "work") $("#" + h)?.scrollIntoView(); });
  }
}
addEventListener("hashchange", () => route(false));

/* ================= events ================= */
$("#pClose").addEventListener("click", () => { location.hash = "work"; });
$("#pBack").addEventListener("click", () => { location.hash = "work"; });
$("#langBtn").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  try { localStorage.setItem("mf-lang", lang); } catch (e) {}
  document.body.style.opacity = 0;
  setTimeout(() => {
    renderMain();
    if (projOpen) { fillProject(projOpen); proj.classList.add("shown"); }
    document.body.style.opacity = 1;
    kick();
  }, 250);
});
document.body.style.transition = "opacity .25s";
document.addEventListener("click", e => {
  const b = e.target.closest("[data-copy]");
  if (b) {
    e.preventDefault();
    const done = () => { b.textContent = L().copied; setTimeout(() => b.textContent = L().copy, 1600); };
    navigator.clipboard?.writeText(b.dataset.copy).then(done, done);
  }
});
addEventListener("keydown", e => {
  if (lb.classList.contains("open")) {
    if (e.key === "Escape") closeLB();
    const fwd = lang === "ar" ? "ArrowLeft" : "ArrowRight", bwd = lang === "ar" ? "ArrowRight" : "ArrowLeft";
    if (e.key === fwd) goLB(lbI + 1);
    if (e.key === bwd) goLB(lbI - 1);
    return;
  }
  if (e.key === "Escape" && projOpen) location.hash = "work";
});

/* ================= boot ================= */
/* ================= grid: each line ripples like a wave while you scroll, then settles straight ================= */
function addGrid(sec) {
  if (!sec || sec.querySelector(":scope>.gridfx")) return;
  const g = document.createElement("div"); g.className = "gridfx"; g.setAttribute("aria-hidden", "true");
  g.innerHTML = "<canvas></canvas>"; sec.prepend(g); gridKick();
}
let gAcc = 0, gSpd = 0, gA = 0, gRun = false, gColor = "";
const gLast = new WeakMap();
const gridColor = () => (gColor = getComputedStyle(document.documentElement).getPropertyValue("--gridc").trim() || "rgba(141,78,23,.12)");
function gridKick() { if (!gRun) { gRun = true; requestAnimationFrame(gridTick); } }
document.addEventListener("scroll", e => {
  const el = e.target === document ? document.scrollingElement : e.target, s = el.scrollTop, l = gLast.get(el);
  gLast.set(el, s);
  if (l != null) gAcc += s - l;
  gridKick();
}, { passive: true, capture: true });
addEventListener("resize", gridKick);
function drawGrid(g, t, A) {
  const cv = g.firstChild, gr = g.getBoundingClientRect(), vh = innerHeight;
  if (gr.bottom < 0 || gr.top > vh) return;
  let cr = cv.getBoundingClientRect();
  // if the browser does not keep the canvas pinned (sticky), pin it by hand from then on
  if (!g.dataset.manual && gr.top < -4 && gr.bottom > cr.height + 4 && Math.abs(cr.top) > 2) { g.dataset.manual = 1; cv.style.position = "absolute"; cv.style.top = "0"; }
  if (g.dataset.manual) { const y = Math.max(0, Math.min(-gr.top, gr.height - cr.height)); cv.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`; cr = cv.getBoundingClientRect(); }
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const W = Math.round(cr.width), H = Math.round(cr.height);
  if (cv.width !== W * dpr || cv.height !== H * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
  const c = cv.getContext("2d"), off = cr.top - gr.top, S = 40;
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  c.strokeStyle = gColor || gridColor(); c.lineWidth = 1; c.beginPath();
  const k = 2 * Math.PI / 260, w = t * .0042, step = A > .05 ? 16 : 0;
  // horizontal lines (they belong to the section, so they move with the page)
  for (let y = Math.ceil(off / S) * S - off, i = Math.ceil(off / S); y <= H; y += S, i++) {
    const yy = Math.round(y) + .5;
    if (!step) { c.moveTo(0, yy); c.lineTo(W, yy); continue; }
    const ph = i * 1.3;
    for (let x = 0; x <= W + step; x += step) { const v = yy + A * Math.sin(x * k + w + ph); x ? c.lineTo(x, v) : c.moveTo(x, v); }
  }
  // vertical lines
  for (let x = 0, j = 0; x <= W; x += S, j++) {
    const xx = x + .5;
    if (!step) { c.moveTo(xx, 0); c.lineTo(xx, H); continue; }
    const ph = j * 1.1;
    for (let y = 0; y <= H + step; y += step) { const v = xx + A * Math.sin((y + off) * k - w + ph); y ? c.lineTo(v, y) : c.moveTo(v, y); }
  }
  c.stroke();
}
function gridTick(t) {
  gSpd = gSpd * .8 + gAcc * .2; gAcc = 0;
  const target = Math.min(Math.abs(gSpd) * .2 * (theme === "fun" ? 1.5 : 1), theme === "fun" ? 7 : 5) * (reduce ? .7 : 1);
  gA += (target - gA) * (target > gA ? .12 : .05);
  const scope = projOpen ? $("#projectScroll") : document;
  $$(".gridfx", scope).forEach(g => drawGrid(g, t, gA));
  if (gA > .05 || Math.abs(gSpd) > .05) requestAnimationFrame(gridTick); else gRun = false;
}
addGrid($(".work"));

/* ================= fun mode: floating shapes and a trailing dot ================= */
const SPARK = "M50 0C54 38 62 46 100 50 62 54 54 62 50 100 46 62 38 54 0 50 38 46 46 38 50 0z";
const SH = {
  arch: '<svg viewBox="0 0 100 120"><path class="f2" d="M8 120V52a42 42 0 0 1 84 0v68z"/></svg>',
  dot: '<svg viewBox="0 0 100 100"><circle class="f1" cx="50" cy="50" r="50"/></svg>',
  half: '<svg viewBox="0 0 100 50"><path class="f3" d="M0 50a50 50 0 0 1 100 0z"/></svg>',
  stair: '<svg viewBox="0 0 100 100"><path class="s5" d="M4 96h23V73h23V50h23V27h23V4"/></svg>',
  spark: `<svg viewBox="0 0 100 100"><path class="f4" d="${SPARK}"/></svg>`,
  squig: '<svg viewBox="0 0 120 40"><path class="s1" d="M6 20q9-16 18 0t18 0 18 0 18 0 18 0 18 0"/></svg>',
  ring: '<svg viewBox="0 0 100 100"><circle class="s2" cx="50" cy="50" r="44"/></svg>',
  sparkY: `<svg viewBox="0 0 100 100"><path class="f2" d="${SPARK}"/></svg>`
};
[["#approach", "arch", "a", .10, 10], ["#approach", "spark", "b", -.08, 40], ["#about", "dot", "c", .07, 0], ["#about", "stair", "d", -.06, -8],
 ["#all", "squig", "e", .05, -6], ["#contact", "ring", "f", .06, 60], ["#contact", "sparkY", "g", -.09, 30], ["#iso .pin", "half", "i", 0, 0]
].forEach(([sel, k, cls, sp, rot]) => {
  const host = $(sel); if (!host) return;
  const d = document.createElement("div"); d.className = `dd ${cls}`; d.setAttribute("aria-hidden", "true");
  d.dataset.dsp = sp; d.dataset.drot = rot; d.innerHTML = SH[k]; host.appendChild(d);
});
function doodles(vh) {
  if (theme !== "fun" || projOpen) return;
  const ds = $$(".dd"), rs = ds.map(d => d.parentElement.getBoundingClientRect());
  ds.forEach((d, i) => {
    const r = rs[i]; if (r.bottom < -200 || r.top > vh + 200) return;
    const o = r.top + r.height / 2 - vh / 2, sp = +d.dataset.dsp;
    d.style.transform = `translate3d(0,${(o * sp).toFixed(1)}px,0) rotate(${(+d.dataset.drot + o * sp * .35).toFixed(1)}deg)`;
  });
}
addEventListener("scroll", () => requestAnimationFrame(() => doodles(innerHeight)), { passive: true });
if (matchMedia("(hover:hover) and (pointer:fine)").matches && !reduce) {
  const cur = document.createElement("div"); cur.className = "cur"; cur.setAttribute("aria-hidden", "true"); document.body.appendChild(cur);
  let mx = -99, my = -99, cx = -99, cy = -99, run = false;
  const step = () => {
    cx += (mx - cx) * .2; cy += (my - cy) * .2;
    cur.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
    if (Math.abs(mx - cx) + Math.abs(my - cy) > .3) requestAnimationFrame(step); else run = false;
  };
  addEventListener("pointermove", e => {
    if (theme !== "fun") return;
    mx = e.clientX; my = e.clientY; cur.classList.add("on");
    cur.classList.toggle("big", !!e.target.closest("a,button,.card,.gallery img,.sheets img"));
    if (!run) { run = true; requestAnimationFrame(step); }
  }, { passive: true });
  document.addEventListener("pointerleave", () => cur.classList.remove("on"));
}

renderMain();
window.__styleReady = true; styleUI(); doodles(innerHeight);
// years of experience on the first screen count up once the page is ready
function countYrs() {
  $$(".hero-yrs .ynum").forEach(el => {
    const to = +el.dataset.to, t0 = performance.now(), d = 1600;
    const step = now => { const k = Math.min(1, (now - t0) / d), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = v; if (k < 1) requestAnimationFrame(step); };
    el.textContent = 0; setTimeout(() => requestAnimationFrame(step), 700);
  });
}
const ready = () => { document.body.classList.add("ready"); kick(); countYrs(); };
if (document.readyState === "complete") ready(); else addEventListener("load", ready);
setTimeout(ready, 1800);
route(true);
kick();
}
