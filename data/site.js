/* Site-wide text and contact details. Edit here; the page reads everything from this file. */
window.SITE = {
  phone: "+20 127 672 9479",
  whatsapp: "201276729479",
  email: "marwanfathy39@gmail.com",
  behance: "https://www.behance.net/marwanfathy",
  /* PDF downloads. ar: set when the Arabic book is ready, e.g. "files/Marwan-Fathy-Portfolio-AR.pdf" */
  /* the opening collage opens into this project's picture */
  collageMain: "villa-g",
  // the picture that opens in the opening section: full-resolution landscape, and a 4:5 crop for phones held upright
  collageOpen: { land: "img/villa-g/open.webp", port: "img/villa-g/open-p.webp" },
  // "From line to light": one space shown as its plan, its 3D model and its final image
  // the plan is drawn as one sketch, rises into the 3D model (frames rendered from the project's model), then the final image
  lineToLight: { slug: "villa-g", seq: "img/villa-g/seq/", lines: 12, frames: 18, photo: { land: "img/villa-g/fin.webp", port: "img/villa-g/fin-p.webp" },
    // the light over the tree changing: a silent loop over the final image (Vimeo id)
    film: { land: "video/villa-g-light.mp4", port: "video/villa-g-light-p.mp4" } },   // silent, loops forward then back
  /* the growing photo section ends on this picture (project folder / gallery number) */
  mqEnd: "villa-g/g06",
  pdf: { en: "files/Marwan-Fathy-Portfolio.pdf", ar: "files/Marwan-Fathy-Portfolio-AR.pdf" },
  en: {
    dir: "ltr",
    heroRow: ["Senior interior designer","Saudi Arabia · UAE · Egypt","2022 – 2026","Explore"],
    collageTitle: ["Interiors,","2022 – 2026"], approach: "Approach", reelLabel: "Selected work", reelHint: "Scroll to browse", reelAll: "All projects",
    l2l: { label: "How a space is made", title: ["From line", "to light."], steps: ["The plan", "The 3D model", "The final image"], cap: "Villa G, Riyadh. The tree court, from the first drawing to the finished image." },
    say: "I take projects from concept and space planning through 3D visualisation to shop drawings, so the design intent carries through to site.",
    isoLabel: "In 3D", isoTitle: ["Every project,","drawn in 3D."], isoNote: "Isometric views drawn from each project's shop drawings.",
    mqLine: "Designed on screen, drawn for site.", mqHint: "Keep scrolling", archLabel: "Beyond the case studies", archOpen: "Open the archive", more: { lead: "{a} case studies · {b} projects in all", see: "See all projects", pill: "Case study {i} / {n}", after: "+{k} more projects below" }, style: { mode: "Mode", light: "Light", dark: "Dark", fun: "Fun", type: "Typeface", open: "Style" }, badge: "Marwan Fathy · Interior design · 3D visualisation · ", allTitle: "All projects", allFilter: "All", openP: "Open",
    seeWork: "See the work", getInTouch: "Get in touch",
    stmtNote: "Concept, space planning, 3D visualisation and shop drawings, handled by one designer, so nothing is lost between the render and the site.",
    nav: { work: "Work", about: "About", contact: "Contact", pdf: "Portfolio PDF", pdfShort: "PDF", walk: "Walk inside", walkShort: "3D", dark: "Dark", light: "Light", lang: "عربي" },
    role: "Senior interior designer & 3D visualiser",
    first: "Marwan", last: "Fathy",
    line: "Spaces, drawn to be built.",
    yrs: { l1: "Years in interior design", l2: "Concept to shop drawings" },
    sub: "From first concept to the last shop drawing, I design interiors that work on site as well as they do on screen.",
    meta: [["Selected work","2022 – 2026"],["Markets","Saudi Arabia · UAE · Egypt"],["Based in","Alexandria, Egypt"]],
    scroll: "Scroll",
    walks: { label: "Live 3D walkthroughs", title: ["Step", "inside."], lead: "Finished interiors you can walk through in your browser, at eye level, room by room.", can: ["Walk freely, on a computer or a phone","Switch the lamps and the TV","Change the floors and fabrics"], go: "Start walking", all: "About the walkthroughs", offerAsk: "Opening a café, a shop or a clinic?", offer: "Walk yours before you build it", size: "About {mb} MB · Wi-Fi is best" },
    workTitle: ["Case", "studies"],
    workIntro: "Each project sets out the brief and key facts, followed by planning, lighting, elevations, a construction detail and the final visuals.",
    view: "View project",
    aboutTitle: ["Senior interior designer", "and 3D visualiser"],
    profile: "Over ten years in interior design and visualisation across hospitality, retail, workplace and residential projects. I take projects from concept and space planning through 3D visualisation to shop drawings, so the design intent carries through to site. I have worked on site in Jeddah and Riyadh, and deliver projects across Saudi Arabia, the UAE and Egypt. I work internationally, adapting each design to local codes and standards.",
    stats: [["10+","years in practice"],["4–5","years based in Saudi Arabia"],["3","markets: KSA, UAE and Egypt"]],
    expTitle: "Experience",
    exp: [
      ["2021 – now","DELI","Alexandria, Egypt","Senior interior designer & 3D visualiser. Concept design, 3D visualisation and shop drawings for retail, F&B and office projects in Saudi Arabia and the UAE."],
      ["2020 – 2021","Freelance","Alexandria, Egypt","Senior interior designer & 3D visualiser on independent projects."],
      ["2019 – 2020","Arena Architecture","Riyadh, Saudi Arabia","Senior interior designer & 3D visualiser."],
      ["2016 – 2019","Hayasaab Est.","Jeddah, Saudi Arabia","Senior interior designer & 3D visualiser."],
      ["2015","Zain Design Est.","Alexandria, Egypt","Interior designer."]
    ],
    eduTitle: "Education", edu: ["Bachelor of Fine Arts, Interior Architecture","Alexandria University, 2008 – 2013"],
    toolsTitle: "Tools", tools: ["AutoCAD","3ds Max · Corona · V-Ray","D5 Render · Unreal Engine","Adobe Suite · DaVinci Resolve"],
    langTitle: "Languages", langs: ["Arabic, native","English, professional to fluent"],
    sectorsTitle: "Sectors", sectors: ["Hospitality","Retail","Workplace","Residential"],
    contactTitle: ["Thank you", "for your time."],
    contactIntro: "For new projects, roles or collaborations, the quickest way to reach me is WhatsApp or email.",
    form: { title: "Send a message", name: "Your name", email: "Your email", topic: "Subject (optional)", msg: "Your message", send: "Send message", note: "This opens your email app with the message ready to send.", err: "Please add your name, a valid email and a message.", sent: "Your email app should now be open. Press send there to reach me.", subj: "Portfolio enquiry from" },
    whatsappLabel: "WhatsApp", emailLabel: "Email", behanceLabel: "Behance", pdfLabel: "Download the portfolio (PDF)", pdfEn: "Portfolio PDF · English", pdfAr: "Portfolio PDF · Arabic",
    copy: "Copy", copied: "Copied",
    footer: "Marwan Fathy · Portfolio 2026",
    p: {
      overview: "Project overview", type: "Type", location: "Location", year: "Year", area: "Area",
      client: "Client", role: "My role", tools: "Tools", challenge: "Challenge", solution: "Solution",
      journey: "Visitor journey", drawings: "From the drawings", drawingsNote: "Drawn from the shop drawings. Tap a sheet to view it full size.",
      materials: "Materials and finishes", palette: "Palette", gallery: "Final visuals", video: "Walkthrough", walk: "Walk inside", walkGo: "Start walking", walkNote: "The whole apartment in your browser, on a computer or a phone. Change the floors and fabrics, switch the lamps and the TV. It loads about 40 MB, so Wi-Fi is best.",
      before: "Before and after", beforeL: "Before", afterL: "After", drag: "Drag to compare",
      next: "Next project", close: "Close", back: "All work", prev: "Previous", nextS: "Next"
    }
  },
  ar: {
    dir: "rtl",
    heroRow: ["مصمم داخلي أول","السعودية · الإمارات · مصر","⁦2022 – 2026⁩","استكشف"],
    collageTitle: ["تصاميم داخلية،","⁦2022 – 2026⁩"], approach: "منهجي في العمل", reelLabel: "أعمال مختارة", reelHint: "مرّر للتصفّح", reelAll: "جميع المشاريع",
    l2l: { label: "كيف تُصنع المساحة", title: ["من الخط", "إلى الضوء."], steps: ["المسقط", "النموذج ثلاثي الأبعاد", "الصورة النهائية"], cap: "فيلا G، الرياض. الفناء المشجّر، من الرسم الأول إلى الصورة النهائية." },
    say: "أتابع كل مشروع من الفكرة وتخطيط المساحات، مرورًا بالإظهار ثلاثي الأبعاد، وصولًا إلى الرسومات التنفيذية، فتصل روح التصميم إلى الموقع كما رُسمت.",
    isoLabel: "ثلاثي الأبعاد", isoTitle: ["كل مشروع","مرسوم بأبعاده الثلاثة."], isoNote: "مناظر أيزومترية مبنية على الرسومات التنفيذية لكل مشروع.",
    mqLine: "يُصمَّم على الشاشة، ويُرسَم للتنفيذ.", mqHint: "تابع التمرير", archLabel: "ما بعد المشاريع المختارة", archOpen: "افتح الأرشيف", more: { lead: "{a} مشاريع مختارة · {b} مشاريع في المجموع", see: "شاهد جميع المشاريع", pill: "المشروع {i} من {n}", after: "و{k} بعدها" }, style: { mode: "الوضع", light: "فاتح", dark: "داكن", fun: "مرِح", type: "الخط", open: "المظهر" }, badge: "مروان فتحي · تصميم داخلي · ", allTitle: "جميع المشاريع", allFilter: "الكل", openP: "عرض",
    seeWork: "تصفّح الأعمال", getInTouch: "تواصل معي",
    stmtNote: "الفكرة والتخطيط والإظهار والرسومات التنفيذية بيد مصمم واحد، فلا يضيع شيء بين الصورة والتنفيذ.",
    nav: { work: "الأعمال", about: "نبذة", contact: "تواصل", pdf: "ملف الأعمال", pdfShort: "PDF", walk: "تجوّل داخل المشاريع", walkShort: "3D", dark: "داكن", light: "فاتح", lang: "English" },
    role: "مصمم داخلي أول ومتخصص في الإظهار ثلاثي الأبعاد",
    first: "مروان", last: "فتحي",
    line: "مساحاتٌ تُرسَم لتُبنى.",
    yrs: { l1: "سنوات في التصميم الداخلي", l2: "من الفكرة إلى الرسومات التنفيذية" },
    sub: "من الفكرة الأولى إلى آخر رسم تنفيذي، أصمّم مساحات داخلية تُنفَّذ في الموقع بالدقة التي تظهر بها على الشاشة.",
    meta: [["أعمال مختارة","⁦2022 – 2026⁩"],["الأسواق","السعودية · الإمارات · مصر"],["مقيم في","الإسكندرية، مصر"]],
    scroll: "مرّر",
    walks: { label: "جولات ثلاثية الأبعاد حيّة", title: ["ادخل", "المكان."], lead: "مساحات داخلية منفّذة تتجوّل فيها من متصفحك، على مستوى النظر، غرفةً بعد غرفة.", can: ["تجوّل بحرية على الكمبيوتر أو الهاتف","شغّل الإضاءة والتلفاز","غيّر الأرضيات والأقمشة"], go: "ابدأ الجولة", all: "عن الجولات", offerAsk: "ستفتتح مقهى أو متجرًا أو عيادة؟", offer: "تجوّل فيه قبل أن تبنيه", size: "نحو {mb} ميغابايت · يُفضّل Wi-Fi" },
    workTitle: ["مشاريع", "مختارة"],
    workIntro: "يبدأ كل مشروع بالمتطلبات والمعلومات الأساسية، ثم التخطيط والإضاءة والواجهات وتفصيلة تنفيذية، وصولًا إلى الصور النهائية.",
    view: "عرض المشروع",
    aboutTitle: ["مصمم داخلي أول", "ومتخصص في الإظهار ثلاثي الأبعاد"],
    profile: "أكثر من عشر سنوات في التصميم الداخلي والإظهار المعماري، في مشاريع الضيافة والتجزئة والمكاتب والسكن. أتابع المشروع من الفكرة وتخطيط المساحات، مرورًا بالإظهار ثلاثي الأبعاد، وصولًا إلى الرسومات التنفيذية، فتصل روح التصميم إلى الموقع كما رُسمت. عملتُ ميدانيًا في جدة والرياض، وأنفّذ مشاريع في السعودية والإمارات ومصر، وأعمل مع عملاء من دول أخرى مع مواءمة كل تصميم مع الأكواد والاشتراطات المحلية.",
    stats: [["+10","سنوات من الخبرة"],["⁦4–5⁩","سنوات مقيمًا في السعودية"],["3","أسواق: السعودية والإمارات ومصر"]],
    expTitle: "الخبرات",
    exp: [
      ["2021 – الآن","DELI","الإسكندرية، مصر","مصمم داخلي أول ومتخصص في الإظهار ثلاثي الأبعاد. التصميم المبدئي والإظهار والرسومات التنفيذية لمتاجر ومطاعم ومقاهٍ ومكاتب في السعودية والإمارات."],
      ["⁦2020 – 2021⁩","عمل مستقل","الإسكندرية، مصر","مصمم داخلي أول ومتخصص في الإظهار لمشاريع خاصة."],
      ["⁦2019 – 2020⁩","Arena Architecture","الرياض، السعودية","مصمم داخلي أول ومتخصص في الإظهار ثلاثي الأبعاد."],
      ["⁦2016 – 2019⁩","Hayasaab Est.","جدة، السعودية","مصمم داخلي أول ومتخصص في الإظهار ثلاثي الأبعاد."],
      ["2015","Zain Design Est.","الإسكندرية، مصر","مصمم داخلي."]
    ],
    eduTitle: "التعليم", edu: ["بكالوريوس الفنون الجميلة، قسم العمارة الداخلية","جامعة الإسكندرية، ⁦2008 – 2013⁩"],
    toolsTitle: "البرامج", tools: ["AutoCAD","3ds Max · Corona · V-Ray","D5 Render · Unreal Engine","Adobe Suite · DaVinci Resolve"],
    langTitle: "اللغات", langs: ["العربية: اللغة الأم","الإنجليزية: مستوى مهني متقدم"],
    sectorsTitle: "القطاعات", sectors: ["الضيافة","التجزئة","المكاتب","السكني"],
    contactTitle: ["شكرًا", "لوقتك."],
    contactIntro: "للمشاريع الجديدة أو فرص العمل أو التعاون، يسعدني تواصلك مباشرة عبر واتساب أو البريد الإلكتروني.",
    form: { title: "أرسل رسالة", name: "الاسم", email: "بريدك الإلكتروني", topic: "الموضوع (اختياري)", msg: "رسالتك", send: "إرسال الرسالة", note: "يفتح تطبيق البريد لديك والرسالة جاهزة للإرسال.", err: "يرجى كتابة الاسم وبريد إلكتروني صحيح والرسالة.", sent: "تم فتح تطبيق البريد، اضغط إرسال هناك لتصلني رسالتك.", subj: "استفسار من الموقع من" },
    whatsappLabel: "واتساب", emailLabel: "البريد الإلكتروني", behanceLabel: "بيهانس", pdfLabel: "تحميل ملف الأعمال (PDF)", pdfEn: "ملف الأعمال · بالإنجليزية", pdfAr: "ملف الأعمال · بالعربية",
    copy: "نسخ", copied: "تم النسخ",
    footer: "مروان فتحي · ملف الأعمال 2026",
    p: {
      overview: "عن المشروع", type: "النوع", location: "الموقع", year: "السنة", area: "المساحة",
      client: "العميل", role: "دوري في المشروع", tools: "البرامج المستخدمة", challenge: "التحدي", solution: "الحل",
      journey: "رحلة الزائر", drawings: "من الرسومات التنفيذية", drawingsNote: "مبنية على الرسومات التنفيذية. اضغط على أي لوحة لعرضها كاملة.",
      materials: "الخامات والتشطيبات", palette: "لوحة الألوان", gallery: "الصور النهائية", video: "جولة مصوّرة", walk: "تجوّل في الداخل", walkGo: "ابدأ الجولة", walkNote: "الشقة كاملة في متصفحك، على الكمبيوتر أو الهاتف. غيّر الأرضيات والأقمشة، وشغّل الإضاءة والتلفاز. حجم التحميل نحو 40 ميغابايت، لذا يُفضّل استخدام Wi-Fi.",
      before: "قبل وبعد", beforeL: "قبل", afterL: "بعد", drag: "اسحب للمقارنة",
      next: "المشروع التالي", close: "إغلاق", back: "جميع الأعمال", prev: "السابق", nextS: "التالي"
    }
  }
};
