/* The offer page: text in English and Arabic, the finishes picker and the WhatsApp messages. The phone number comes from data/site.js. */
const T = {
  en: {
    doc: "Walk your shop before you build it · Marwan Fathy", back: "Portfolio", other: "العربية", title: "Walk your shop before you build it.",
    lead: "For cafés, shops and clinics. You walk through your space on your phone and choose its finishes before I start the shop drawings.",
    ask: "Ask me on WhatsApp", walk: "Try a real one",
    tryTitle: "Change something.", walkLook: "Walk inside with these finishes", cap: "Shift Ward, a flower and gift boutique I designed in Saudi Arabia. The walkthrough is about 36 MB, so Wi-Fi is best.",
    alt: "The counter of Shift Ward with {w} wood and a {r} wrapping wall",
    howTitle: "How it works",
    steps: [["You get a private link", "Open it on your phone or computer and walk through your space at eye level. There is nothing to install."], ["You choose the finishes", "Switch floors, wood and fabrics yourself, and share the link with your partners."], ["You send me your choices", "One button sends me your list on WhatsApp. The shop drawings start from that list."]],
    getTitle: "What you get", get: ["Concept design and space planning", "A walkthrough of your own space, with finishes to choose from", "Final 3D images", "Shop drawings for your contractor"],
    needTitle: "What I need from you", need: ["A floor plan, or the measurements", "Photos or a video of the place as it is now", "Pictures of places you like", "Your opening date, if you have one"],
    talkTitle: "What are you opening?", kinds: ["A café", "A shop", "A clinic", "Something else"], talkNote: "Saudi Arabia, the UAE and Egypt. WhatsApp:",
    msg: "Hello Marwan, I saw \"Walk your shop before you build it\" on your website.", kind: ["I'm opening a café.", "I'm opening a shop.", "I'm opening a clinic.", "I have a project in mind."], tail: "City:\nArea in m²:"
  },
  ar: {
    doc: "تجوّل في متجرك قبل أن تبنيه · مروان فتحي", back: "الأعمال", other: "English", title: "تجوّل في متجرك قبل أن تبنيه.",
    lead: "للمقاهي والمتاجر والعيادات. تتجوّل في مساحتك من هاتفك وتختار خاماتها قبل أن أبدأ الرسومات التنفيذية.",
    ask: "راسلني على واتساب", walk: "جرّب جولة حقيقية",
    tryTitle: "غيّر شيئًا.", walkLook: "تجوّل في الداخل بهذه الخامات", cap: "شفت ورد، متجر زهور وهدايا صمّمته في السعودية. حجم الجولة نحو 36 ميجابايت، لذا يُفضّل استخدام Wi-Fi.",
    alt: "كاونتر شفت ورد، الخشب: {w}، وجدار التغليف: {r}",
    howTitle: "كيف يتم العمل",
    steps: [["يصلك رابط خاص", "افتحه من هاتفك أو جهازك وتجوّل في مساحتك على مستوى النظر، دون تثبيت أي برنامج."], ["تختار الخامات", "بدّل الأرضيات والأخشاب والأقمشة بنفسك، وشارك الرابط مع شركائك."], ["ترسل لي اختياراتك", "زر واحد يرسل لي قائمتك على واتساب، ومنها تبدأ الرسومات التنفيذية."]],
    getTitle: "ما الذي تحصل عليه", get: ["الفكرة التصميمية وتخطيط المساحة", "جولة داخل مساحتك أنت، مع خامات تختار منها", "الصور النهائية ثلاثية الأبعاد", "رسومات تنفيذية للمقاول"],
    needTitle: "ما أحتاجه منك", need: ["مخطط المكان أو مقاساته", "صور أو فيديو للمكان بوضعه الحالي", "صور لأماكن تعجبك", "موعد الافتتاح إن وُجد"],
    talkTitle: "ماذا ستفتتح؟", kinds: ["مقهى", "متجر", "عيادة", "مشروع آخر"], talkNote: "السعودية والإمارات ومصر. واتساب:",
    msg: "مرحبًا مروان، شاهدت صفحة «تجوّل في متجرك قبل أن تبنيه» على موقعك.", kind: ["سأفتتح مقهى.", "سأفتتح متجرًا.", "سأفتتح عيادة.", "لديّ مشروع أفكر فيه."], tail: "المدينة:\nالمساحة بالمتر المربع:"
  }
};
// the same finishes, in the same order, as the Shift Ward walkthrough; pictures are img/<wood><wall>.webp
const OPTS = [
  { en: "Wood", ar: "الخشب", o: [["Oak", "بلوط", "#cf9f62"], ["Walnut", "جوز", "#6b4128"], ["White ash", "دردار أبيض", "#d9cdba"]] },
  { en: "Wrapping wall", ar: "جدار التغليف", o: [["Off-white", "أوف وايت", "#e6ddcb"], ["Dark green", "أخضر داكن", "#2c4a3a"], ["Burgundy", "عنابي", "#5c1f2a"]] }
];
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
let lang = new URLSearchParams(location.search).get("lang"), kind = -1; const pick = [1, 1];
try { lang = lang || localStorage.getItem("mf-lang"); } catch { /* private mode */ }
lang = (lang || navigator.language || "").slice(0, 2) === "ar" ? "ar" : "en";
const el = (tag, text, props = {}) => Object.assign(document.createElement(tag), { textContent: text }, props);

function links() {
  const t = T[lang], text = [t.msg, kind < 0 ? "" : t.kind[kind], "\n" + t.tail].filter(Boolean).join("\n");
  $$(".wa").forEach(a => { a.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`; });
  $$(".walk").forEach(a => { a.href = `../walk-shift-ward/?look=0.0.${pick.join(".")}-111&lang=${lang}`; });
}
function picture() {
  const n = pick.join(""), i = $("#pic"), k = lang === "ar" ? 1 : 0;
  i.sizes = "(max-width:860px) 160vw, 75vw"; i.srcset = `img/${n}-s.webp 900w, img/${n}.webp 1600w`; i.src = `img/${n}.webp`;
  i.alt = T[lang].alt.replace("{w}", OPTS[0].o[pick[0]][k].toLowerCase()).replace("{r}", OPTS[1].o[pick[1]][k].toLowerCase());
}
function options() {
  const k = lang === "ar" ? 1 : 0;
  $("#opts").replaceChildren(...OPTS.map((g, gi) => {
    const box = el("div", "", { className: "opt" }), p = el("p", ""), name = el("span", g.o[pick[gi]][k]), row = el("div", "", { className: "dots" });
    p.append(el("b", g[lang]), name); row.setAttribute("role", "group"); row.setAttribute("aria-label", g[lang]);
    g.o.forEach((o, i) => {
      const b = el("button", "", { type: "button", title: o[k] }); b.style.background = o[2]; b.setAttribute("aria-label", o[k]); b.setAttribute("aria-pressed", i === pick[gi]);
      b.onclick = () => { pick[gi] = i; name.textContent = o[k]; [...row.children].forEach((x, j) => x.setAttribute("aria-pressed", j === i)); picture(); links(); };
      row.append(b);
    });
    box.append(p, row); return box;
  }));
}
function kinds() {
  $("#kinds").setAttribute("aria-label", T[lang].talkTitle);
  $("#kinds").replaceChildren(...T[lang].kinds.map((x, i) => {
    const b = el("button", x, { type: "button" }); b.setAttribute("aria-pressed", i === kind);
    b.onclick = () => { kind = kind === i ? -1 : i; [...$("#kinds").children].forEach((c, j) => c.setAttribute("aria-pressed", j === kind)); links(); };
    return b;
  }));
}
function render() {
  const t = T[lang]; document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; document.title = t.doc;
  $$("[data-t]").forEach(e => { e.textContent = t[e.dataset.t]; });
  $("#lang").textContent = t.other; $("#lang").lang = lang === "ar" ? "en" : "ar"; $("#num").textContent = SITE.phone;
  $("#steps").replaceChildren(...t.steps.map(([a, b]) => { const li = el("li", ""); li.append(el("b", a), el("p", b)); return li; }));
  for (const id of ["get", "need"]) $("#" + id).replaceChildren(...t[id].map(x => el("li", x)));
  options(); kinds(); picture(); links();
}
$("#lang").onclick = () => { lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("mf-lang", lang); } catch { /* private mode */ } render(); };
render();
