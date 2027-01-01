/*
  PROJECTS — one entry per project. To add a project:
  1. Put its images in img/<slug>/ : hero + hero-m, as .webp (run website/webp.py after imgs.py),
     gNN + gNN-m (1400) + gNN-t (900) gallery, sNN + sNN-t (drawing sheets).
  2. Copy one entry below, change slug, numbers and text (en + ar).
  The order of this list is the order on the site.

  Optional per project:
    featured: false        -> leave it out of the big stacked cards; it still shows in
                              "All projects" (index + type filter), the 3D strip and its own page.
                              Keep about 4-6 projects featured; everything else goes in the index.
    collage: ["hero-m.webp", "g02-t.webp"]  -> pictures it gives the opening collage (default: hero-m)
    video: { type: "youtube" | "vimeo", id: "VIDEO_ID" }
    beforeAfter: [{ before: "before1.webp", after: "g06-m.webp", en: "...", ar: "..." }]
*/
window.PROJECTS = [
{
  slug: "tharaa", featured: true, collage: ["hero-m.webp", "g10-t.webp"], num: "01", accent: "#9A5F2E", year: "2026", area: "355",
  gallery: 19, sheets: 8, video: null, iso: ["iso.webp", "iso-f.webp"],
  palette: [["#EEE9E3","Marble white","أبيض رخامي"],["#CFC3B5","Stone plaster","لياسة حجرية"],["#E2A15A","Onyx amber","عنبري الأونيكس"],["#B9773E","Cognac","كونياك"],["#A9675A","Terracotta","تيراكوتا"],["#5E4030","Walnut","جوز"],["#3F3934","Graphite carpet","موكيت جرافيت"]],
  en: {
    title: "Tharaa Office", tagline: "Walnut, marble and onyx",
    sector: "Workplace", type: "Corporate office", location: "Saudi Arabia",
    areaText: "About 355 m², 2 floors", client: "Tharaa, through DELI",
    role: "Concept, interior design, 3D visualisation and shop drawings",
    tools: "AutoCAD, 3ds Max, Corona Renderer",
    overview: [
      "The office occupies two floors. The ground floor holds the arrival and the main workspace: a marble reception under a circular coffer, a feature stair with lit treads, and an open studio behind glass. The first floor holds the secretary's area against backlit onyx, the manager's office and the boardroom.",
      "Stone-effect plaster, walnut at reception and meeting points, and dark carpet in the work areas run through both floors."
    ],
    challenge: "Reception is the first space visitors enter, and it had to establish the brand within a working office.",
    solution: "A full-height wall of walnut panels on a curved plan, with the logo centred, sets a warm first impression. The walnut continues through the rest of the office.",
    figures: [["121","recessed downlights across both floors"],["3","lit coffers: one round over reception, two ovals over the meeting tables"],["2.91 m","from floor to the finished ceiling"]],
    journeyIntro: "Visitors follow a single, direct route from the entrance to reception and the stair. The team sits to one side behind glass, keeping the arrival calm.",
    journey: [
      ["The front door","Arched doors open onto white marble and the lit stair."],
      ["Reception","A stone desk under a planted walnut shelf and a crystal light."],
      ["The studio","Eight desks behind glass and blinds, on a dark carpet."],
      ["Up the stair","Every tread lit from below, past a walnut stringer."],
      ["The secretary","One desk in front of backlit onyx and curved walnut."],
      ["The manager","Slatted walnut, leather chairs and a lounge by the window."]
    ],
    materialsIntro: "A neutral grey-beige shell of plaster, marble and carpet lets the warm materials lead. Walnut marks the reception and meeting points, and onyx is reserved for a single feature wall.",
    materials: [["Walnut veneer","Reception wave wall, doors and desks"],["Backlit onyx","The secretary wall"],["Stone-look plaster","The walls on both floors"],["Marble porcelain","Reception, stair and secretary floors"],["Carpet tiles","Studios, offices and meeting rooms"],["Oak floor","The manager's office"],["Walnut slats","Behind the manager's desk"],["Terracotta leather","Manager and guest chairs"]],
    sheetTitles: ["Visitor journey","Zoning and circulation","Ceiling and lighting","Key elevations","Detail: reception feature wall","The ground floor in 3D","The first floor in 3D","Materials and finishes"]
  },
  ar: {
    title: "مكتب ثراء", tagline: "خشب الجوز والرخام والأونيكس",
    sector: "مساحات العمل", type: "مكتب شركة", location: "المملكة العربية السعودية",
    areaText: "نحو 355 م²، على طابقين", client: "ثراء، عبر DELI",
    role: "الفكرة التصميمية، التصميم الداخلي، الإظهار ثلاثي الأبعاد والرسومات التنفيذية",
    tools: "AutoCAD، 3ds Max، Corona Renderer",
    overview: [
      "يشغل المكتب طابقين. يضم الطابق الأرضي منطقة الوصول ومساحة العمل الرئيسية: مكتب استقبال من الرخام تحت سقف دائري غائر، ودرج مميز بدرجات مضاءة، واستوديو مفتوح خلف الزجاج. ويضم الطابق الأول منطقة السكرتارية أمام جدار من الأونيكس المضاء من الخلف، ومكتب المدير، وقاعة الاجتماعات.",
      "تمتد عبر الطابقين لياسة بملمس الحجر، مع خشب الجوز في الاستقبال ونقاط الاجتماع، وموكيت داكن في مناطق العمل."
    ],
    challenge: "الاستقبال هو أول ما يراه الزائر، وكان عليه أن يقدّم هوية الشركة داخل مكتب يعمل يوميًا.",
    solution: "جدار كامل الارتفاع من ألواح الجوز على مسقط منحنٍ، يتوسطه الشعار، يمنح انطباعًا أول دافئًا. ويستمر خشب الجوز في بقية المكتب.",
    figures: [["121","إضاءة سقفية غائرة في الطابقين"],["3","أسقف غائرة مضاءة: دائرية فوق الاستقبال وبيضاويتان فوق طاولتي الاجتماعات"],["2.91 م","من الأرضية إلى السقف النهائي"]],
    journeyIntro: "يسلك الزائر مسارًا واحدًا مباشرًا من المدخل إلى الاستقبال والدرج، بينما يجلس فريق العمل جانبًا خلف الزجاج، فيبقى الوصول هادئًا.",
    journey: [
      ["الباب الأمامي","أبواب مقوّسة تنفتح على الرخام الأبيض والدرج المضاء."],
      ["الاستقبال","مكتب حجري تحت رف من الجوز تعلوه النباتات وثريا كريستال."],
      ["الاستوديو","ثمانية مكاتب خلف الزجاج والستائر على موكيت داكن."],
      ["صعود الدرج","كل درجة مضاءة من أسفلها بجوار جانب من خشب الجوز."],
      ["السكرتارية","مكتب واحد أمام الأونيكس المضاء والجوز المنحني."],
      ["مكتب المدير","شرائح الجوز، وكراسٍ جلدية، وجلسة بجوار النافذة."]
    ],
    materialsIntro: "غلاف محايد رمادي بيجي من اللياسة والرخام والموكيت يترك القيادة للخامات الدافئة. الجوز يحدد الاستقبال ونقاط الاجتماع، والأونيكس مخصص لجدار مميز واحد.",
    materials: [["قشرة خشب الجوز","جدار الاستقبال المموج والأبواب والمكاتب"],["أونيكس مضاء","جدار السكرتارية"],["لياسة بملمس الحجر","جدران الطابقين"],["بورسلان رخامي","أرضيات الاستقبال والدرج والسكرتارية"],["بلاط موكيت","الاستوديوهات والمكاتب وغرف الاجتماعات"],["أرضية بلوط","مكتب المدير"],["شرائح الجوز","خلف مكتب المدير"],["جلد تيراكوتا","كراسي المدير والضيوف"]],
    sheetTitles: ["رحلة الزائر","توزيع المناطق والحركة","السقف والإضاءة","الواجهات الرئيسية","تفصيلة: جدار الاستقبال","الطابق الأرضي ثلاثي الأبعاد","الطابق الأول ثلاثي الأبعاد","الخامات والتشطيبات"]
  }
},
{
  slug: "villa-g", featured: true, collage: ["hero-m.webp", "g02-t.webp"], num: "02", accent: "#8C7350", year: "2022", area: "290",
  gallery: 14, sheets: 7,
  video: { type: "file", src: "video/villa-g-walkthrough.mp4", poster: "video/villa-g-walkthrough.webp" },   /* silent walkthrough, hosted with the site */
  palette: [["#F1EADF","Warm ivory","عاجي دافئ"],["#E6DCCD","Cream marble","رخام كريمي"],["#A69786","Taupe linen","كتان رمادي بني"],["#9C8463","Sand bouclé","بوكليه رملي"],["#C2A477","Brushed brass","نحاس مصقول"],["#7A6656","Warm grey","رمادي دافئ"],["#5F5750","Graphite inlay","تطعيم جرافيت"]],
  en: {
    title: "Villa G", tagline: "Built around a planted court",
    sector: "Residential", type: "Private villa", location: "Riyadh, KSA",
    areaText: "290 m² open space", client: "Ground-floor open space, in a villa designed with another architect",
    clientLabel: "Scope",
    role: "Concept, layout, interior design, 3D visualisation and shop drawings",
    tools: "AutoCAD, 3ds Max, Corona Renderer",
    overview: [
      "Villa G is a family residence in Riyadh, designed with another architect. My scope was the centre of the ground floor: about 290 m² combining the entrance, stair hall, reception, dining room and kitchen.",
      "With no partitions, the floor defines each area: a marble inlay under seating and dining, a cream field for circulation, and a planted court under a skylight at the centre."
    ],
    challenge: "A deep, open-plan ground floor with little daylight reaching its centre.",
    solution: "A planted court under a 2.80 m skylight anchors the centre of the plan. Living, dining and the stair are arranged around it.",
    figures: [["2.8 m","square skylight, set exactly over the planter"],["130 m","of hidden LED cove, tracing every zone"],["3.60 m","clear height, plus a 0.60 m ceiling void"]],
    journeyIntro: "Guests and family share one entrance, so the route through the house needs to be clear. The tree court stays in view throughout.",
    journey: [
      ["The front door","Double doors open onto lit consoles, veined marble and the inlaid floor."],
      ["The stair","Grey marble treads, lit from below, climb past a wall of veined white marble."],
      ["The tree","In the middle, a cloud-pruned tree under the skylight, ringed by glowing globes."],
      ["The reception","Two seating groups in ivory and sand along a wall of tall curtains."],
      ["The fireplace","A marble column with a fire and a TV faces the seats and hides the hall."],
      ["Dining and kitchen","A marble table under copper tubes, with the kitchen island beside it."]
    ],
    materialsIntro: "A restrained base of ivory walls, cream marble and soft fabrics allows two features to lead: the black-and-white marble floor and the veined feature marble. Brass is used sparingly.",
    materials: [["White marble","The stair wall and the big feature panels"],["Grey-veined marble","Columns and the fireplace column"],["Inlaid marble floor","Under every room you stay in"],["Warm grey marble","Stair treads and the kitchen wall"],["Brushed brass","Handrails, skirting and table bases"],["Sand bouclé","Armchairs and the dining chairs"],["Taupe linen","Floor-to-ceiling curtains"],["Fluted panels","The wall that hides the WC and stores"]],
    sheetTitles: ["Visitor journey","Zoning and circulation","Ceiling and lighting","Section A–A","Detail: the central tree court","The ground floor in 3D","Materials and finishes"]
  },
  ar: {
    title: "فيلا G", tagline: "بيت يلتف حول فناء أخضر",
    sector: "سكني", type: "فيلا خاصة", location: "الرياض، السعودية",
    areaText: "290 م² مساحة مفتوحة", client: "المساحة المفتوحة في الطابق الأرضي، ضمن فيلا صممها معماري آخر",
    clientLabel: "نطاق العمل",
    role: "الفكرة التصميمية، التخطيط، التصميم الداخلي، الإظهار ثلاثي الأبعاد والرسومات التنفيذية",
    tools: "AutoCAD، 3ds Max، Corona Renderer",
    overview: [
      "فيلا G مسكن عائلي في الرياض، صُمم بالتعاون مع معماري آخر. كان نطاق عملي هو قلب الطابق الأرضي: نحو 290 م² تجمع المدخل وبهو الدرج والاستقبال وغرفة الطعام والمطبخ.",
      "في غياب الفواصل، تحدد الأرضية كل منطقة: تطعيم رخامي تحت الجلسات والطعام، ومساحة كريمية للحركة، وفناء مزروع تحت منور في المنتصف."
    ],
    challenge: "طابق أرضي مفتوح وعميق لا يصل ضوء النهار إلى وسطه إلا قليلًا.",
    solution: "فناء مزروع تحت منور بعرض 2.80 م يثبّت مركز المسقط، وتتوزع حوله المعيشة والطعام والدرج.",
    figures: [["2.8 م","منور مربع فوق الحوض المزروع تمامًا"],["130 م","من إضاءة LED المخفية ترسم حدود كل منطقة"],["3.60 م","ارتفاع صافٍ، يعلوه فراغ سقف بعمق 0.60 م"]],
    journeyIntro: "يتشارك الضيوف والعائلة مدخلًا واحدًا، لذلك يجب أن يكون المسار داخل البيت واضحًا. ويبقى فناء الشجرة ظاهرًا طوال الوقت.",
    journey: [
      ["الباب الأمامي","باب مزدوج ينفتح على كونسولات مضاءة ورخام معرّق وأرضية مطعّمة."],
      ["الدرج","درجات من الرخام الرمادي مضاءة من أسفلها بجوار جدار من الرخام الأبيض المعرّق."],
      ["الشجرة","في المنتصف شجرة مشذّبة تحت المنور تحيط بها كرات مضيئة."],
      ["الاستقبال","جلستان بألوان العاجي والرملي على امتداد جدار من الستائر العالية."],
      ["المدفأة","عمود رخامي بمدفأة وشاشة يواجه الجلسات ويحجب الممر."],
      ["الطعام والمطبخ","طاولة رخامية تحت أنابيب نحاسية، وبجوارها جزيرة المطبخ."]
    ],
    materialsIntro: "قاعدة هادئة من الجدران العاجية والرخام الكريمي والأقمشة الناعمة تترك المجال لعنصرين: أرضية الرخام الأبيض والأسود، والرخام المعرّق المميز. والنحاس مستخدم بقدر محسوب.",
    materials: [["رخام أبيض","جدار الدرج والألواح الكبيرة المميزة"],["رخام بعروق رمادية","الأعمدة وعمود المدفأة"],["أرضية رخام مطعّمة","تحت كل مساحة جلوس"],["رخام رمادي دافئ","درجات السلم وجدار المطبخ"],["نحاس مصقول","الدرابزين والوزرات وقواعد الطاولات"],["بوكليه رملي","الكراسي المفردة وكراسي الطعام"],["كتان رمادي بني","ستائر من الأرض إلى السقف"],["ألواح مضلّعة","الجدار الذي يخفي دورة المياه والمخازن"]],
    sheetTitles: ["رحلة الزائر","توزيع المناطق والحركة","السقف والإضاءة","القطاع A–A","تفصيلة: فناء الشجرة","الطابق الأرضي ثلاثي الأبعاد","الخامات والتشطيبات"]
  }
},
{
  slug: "shift-ward", featured: true, walk: "walk-shift-ward/", walkMB: 36,
  walkNote: { en: "The whole shop in your browser, on a computer or a phone. Change the chairs, floor, wood and wrapping wall, and switch the lights. It loads about 35 MB, so Wi-Fi is best.",
    ar: "المتجر كاملًا في متصفحك، على الكمبيوتر أو الهاتف. غيّر الكراسي والأرضية والخشب وجدار التغليف، وشغّل الإضاءة. حجم التحميل نحو 35 ميجابايت، لذا يُفضّل استخدام Wi-Fi." },
  collage: ["g02-t.webp"], num: "03", accent: "#8D4E17", year: "2026", area: "95",
  gallery: 12, sheets: 7, video: null,
  palette: [["#F1E1D0","Warm ivory","عاجي دافئ"],["#E6C9AC","Soft sand","رملي ناعم"],["#C79E7B","Natural oak","بلوط طبيعي"],["#B48A64","Honey wood","خشب عسلي"],["#D69651","Champagne gold","ذهبي شامبين"],["#8D4E17","Deep bronze","برونزي داكن"]],
  en: {
    title: "Shift Ward", tagline: "A flower boutique planned around one counter",
    sector: "Retail", type: "Flower & gift boutique", location: "Saudi Arabia",
    areaText: "About 95 m²", client: "Private Saudi client, through DELI",
    role: "Concept design, 3D visualisation, shop drawings",
    tools: "AutoCAD, 3ds Max, Corona Renderer",
    overview: [
      "A Saudi client required a flower and gift shop with a working studio. Flowers are stored, arranged, photographed for social media and wrapped in the same room, so the space works as both a shop and a small studio.",
      "The unit came with awkward columns, the underside of a stair and irregular walls. The main column became the centre of the main counter, the stair soffit was concealed above a dropped gypsum ceiling, and the projections were absorbed into built-in gypsum joinery."
    ],
    challenge: "A structural column in the middle of the sales floor.",
    solution: "The main counter is planned as a 3.27 m U around the column, making it the focal point and combining wrapping and payment at one station.",
    figures: [["59","recessed downlights on an even grid, so every display is lit the same"],["7","panel lights in the cold room, cooler and brighter for the fresh stems"],["3.27 m","main counter, built around the column"]],
    journeyIntro: "The plan is organised around the main counter at the centre of the shop. Displays sit on a single loop that starts at the shopfront and returns to the counter.",
    journey: [
      ["The storefront","A gold-framed sign and a clear glass front put the counter on show from the street."],
      ["The counter in view","Inside the door, the round counter is the first thing you see, and the room turns around it."],
      ["Niches and podium","Lit arched niches line the wall. The oak podium puts the stems of the week at eye level."],
      ["The cold room","A planted screen leads to the glass cold room, where the fresh stems are kept and picked."],
      ["Add a gift","A lit gold shelf of glass vases and a chiller of branded desserts sit on the way back."],
      ["Wrapped and paid","Ribbons and papers on the wall behind the counter. The flowers are wrapped and paid for in one place."]
    ],
    materialsIntro: "Seven materials make up the scheme. Oak and ivory keep the space calm so the flowers provide the colour; gold and a single amber line of light add a sense of occasion.",
    materials: [["Natural oak","Counter front, planted screen and the niche cabinets"],["Ivory terrazzo","Counter top and the column at its centre"],["Champagne gold","Niche frames, column collar, photo-counter hood, vase shelf"],["Amber acrylic","The light line along the counter"],["Marble-look porcelain","Floor throughout"],["Warm ivory paint","Walls and ceiling"],["Taupe fabric","Waiting chairs"]],
    sheetTitles: ["Visitor journey","Zoning and circulation","Ceiling and lighting","Key elevation","Detail: the main counter","The shop in 3D","Materials and finishes"]
  },
  ar: {
    title: "شفت ورد", tagline: "متجر زهور يدور حول كاونتر واحد",
    sector: "تجزئة", type: "متجر زهور وهدايا", location: "المملكة العربية السعودية",
    areaText: "نحو 95 م²", client: "عميل سعودي خاص، عبر DELI",
    role: "الفكرة التصميمية، الإظهار ثلاثي الأبعاد، الرسومات التنفيذية",
    tools: "AutoCAD، 3ds Max، Corona Renderer",
    overview: [
      "طلب عميل سعودي متجرًا للزهور والهدايا يضم استوديو عمل. تُخزَّن الزهور وتُنسَّق وتُصوَّر لوسائل التواصل وتُغلَّف في الغرفة نفسها، فتعمل المساحة متجرًا واستوديو صغيرًا معًا.",
      "جاءت الوحدة بأعمدة في مواضع صعبة، وبطن درج من الطابق العلوي، وجدران غير منتظمة. أصبح العمود الرئيسي مركز الكاونتر، وأُخفي بطن الدرج فوق سقف جبسي منخفض، واستوعبت أعمال الجبس المدمجة البروزات."
    ],
    challenge: "عمود إنشائي في منتصف صالة البيع.",
    solution: "صُمم الكاونتر الرئيسي على شكل U بطول 3.27 م حول العمود، فصار نقطة التركيز وجمع التغليف والدفع في محطة واحدة.",
    figures: [["59","إضاءة سقفية غائرة على شبكة منتظمة، فتُضاء كل المعروضات بالتساوي"],["7","إضاءات بانل في غرفة التبريد، أبرد وأسطع للزهور الطازجة"],["3.27 م","الكاونتر الرئيسي حول العمود"]],
    journeyIntro: "يتمحور المسقط حول الكاونتر الرئيسي في وسط المتجر. تصطف المعروضات على مسار دائري واحد يبدأ من الواجهة ويعود إلى الكاونتر.",
    journey: [
      ["الواجهة","لافتة بإطار ذهبي وواجهة زجاجية شفافة تُظهر الكاونتر من الشارع."],
      ["الكاونتر أمامك","بعد الباب مباشرة، الكاونتر الدائري أول ما تراه، والمساحة كلها تدور حوله."],
      ["الكوات والمنصة","كوات مقوّسة مضاءة على الجدار، ومنصة البلوط تضع زهور الأسبوع في مستوى النظر."],
      ["غرفة التبريد","حاجز مزروع يقود إلى غرفة التبريد الزجاجية حيث تُحفظ الزهور الطازجة وتُختار."],
      ["أضف هدية","رف ذهبي مضاء للمزهريات الزجاجية وثلاجة حلويات تحمل العلامة في طريق العودة."],
      ["التغليف والدفع","الأشرطة وأوراق التغليف على الجدار خلف الكاونتر، فتُغلَّف الزهور ويُدفع ثمنها في مكان واحد."]
    ],
    materialsIntro: "سبع خامات تكوّن التصميم. البلوط والعاجي يُبقيان المساحة هادئة لتمنح الزهور اللون، والذهبي مع خط ضوء عنبري واحد يضيفان إحساسًا بالمناسبة.",
    materials: [["بلوط طبيعي","واجهة الكاونتر والحاجز المزروع وخزائن الكوات"],["تيرازو عاجي","سطح الكاونتر والعمود في وسطه"],["ذهبي شامبين","إطارات الكوات وطوق العمود وغطاء كاونتر التصوير ورف المزهريات"],["أكريليك عنبري","خط الضوء على امتداد الكاونتر"],["بورسلان بمظهر الرخام","الأرضية بالكامل"],["دهان عاجي دافئ","الجدران والسقف"],["قماش رمادي بني","كراسي الانتظار"]],
    sheetTitles: ["رحلة الزائر","توزيع المناطق والحركة","السقف والإضاءة","الواجهة الرئيسية","تفصيلة: الكاونتر الرئيسي","المتجر ثلاثي الأبعاد","الخامات والتشطيبات"]
  }
},
{
  slug: "shay-ajab", featured: true, collage: ["hero-m.webp", "g07-t.webp"], num: "04", accent: "#B05A2C", year: "2026", area: "30",
  gallery: 9, sheets: 9, video: null,
  beforeAfter: [
    { before: "before1.webp", after: "g06-m.webp", en: ["The counter","A wood counter with a mosaic wall became one stone counter with the pastry case first in line."], ar: ["الكاونتر","كاونتر خشبي وجدار موزاييك أصبحا كاونترًا حجريًا واحدًا تتقدمه فاترينة الحلويات."] },
    { before: "before3.webp", after: "g02-m.webp", en: ["The full length","The dark wall cladding came off. The mural now closes the view, with the stone counter along the right."], ar: ["على امتداد الوحدة","أُزيلت الكسوة الداكنة، وأصبحت الجدارية تختم المشهد، والكاونتر الحجري على اليمين."] },
    { before: "before2.webp", after: "g01-m.webp", en: ["The front","The front still matches the compound. The change is what you see through the glass."], ar: ["الواجهة","ما زالت الواجهة متسقة مع المجمع، والتغيير هو ما تراه عبر الزجاج."] }
  ],
  palette: [["#F3E9DC","Warm ivory","عاجي دافئ"],["#E4D3BC","Soft sand","رملي ناعم"],["#BB602E","Caramel leather","جلد كراميل"],["#4A2A1A","Walnut brown","بني الجوز"],["#C9A24B","Brushed gold","ذهبي مصقول"],["#A39E96","Stone grey","رمادي حجري"],["#1E1E1E","Charcoal","فحمي"]],
  en: {
    title: "Shay Ajab", tagline: "A compact tea café with a hand-drawn mural",
    sector: "Hospitality", type: "Tea & sweets café", location: "United Arab Emirates",
    areaText: "30.4 m²", client: "Logo by DELI, studio DELI", clientLabel: "Brand",
    role: "Concept design, 3D visualisation, shop drawings, wall mural",
    tools: "AutoCAD, 3ds Max, Corona Renderer",
    overview: [
      "Shay Ajab serves Emirati tea and sweets from a small unit within a compound of cafés. The shopfront follows the compound's common design; the interior is built around the brand, a gold A designed by DELI, and a wall mural I drew of an Emirati man drinking tea.",
      "Within 30 m², all retail functions are grouped along the counter and the north wall, and a leather banquette occupies the opposite corner, keeping seating to the perimeter."
    ],
    challenge: "A 30 m² unit, 8.0 × 3.8 m, needed seating, display and a service counter, with the entrance at the centre of the frontage.",
    solution: "Seating, display and storage are kept to the perimeter: an L-shaped banquette in one corner, the counter and display opposite, and shelving above. The centre stays clear for circulation.",
    figures: [["10","square downlights, set between the existing AC diffusers"],["6","tube pendants, five over the counter"],["21 m","of LED cove around the dropped ceiling"]],
    journeyIntro: "Visits are short, so the sequence is kept simple. From the entrance the mural is seen first, then the sweets display and the till, with seating in the corner to one side.",
    journey: [
      ["The storefront","A gold A and a warm glow behind the glass, while the front matches its neighbours."],
      ["The mural","Inside, the mural of a man drinking tea faces the door, set in the arched wall."],
      ["Pick a sweet","The pastry case comes first on the counter, so sweets are chosen before you order."],
      ["Order and pay","Tea, coffee and the till on one stone counter, under a line of tube pendants."],
      ["Take a seat","A caramel leather banquette wraps the corner, under the fluted logo wall."],
      ["Take some home","Tins and bottles of tea on lit walnut shelves, right behind the counter."]
    ],
    beforeIntro: "The unit was previously a café, with an existing floor and a basic ceiling. Much of the fit-out was removed and replaced; the coloured terrazzo floor was retained and set the palette for the new scheme.",
    materialsIntro: "Eight materials make up the scheme. The retained terrazzo set the colours: caramel and walnut for warmth, grey stone and steel on the service side, and gold used only for brand elements.",
    materials: [["Caramel leather","The L-shaped banquette"],["Walnut veneer","Shelving wall, tables and chair legs"],["Fluted panels","Logo wall and the corner under the wave"],["Terrazzo","The existing floor, whose chips set the palette"],["Grey stone","Service counter and pastry-case base"],["Steel & brass","Back counter, case frame and the logo letters"],["Metal mesh","Doors under the shelves"],["Bouclé","The chairs"]],
    sheetTitles: ["Before and after","Visitor journey","Zoning and circulation","Ceiling and lighting","Key elevations","Detail: layout and feature wall","The mural","The café in 3D","Materials and finishes"]
  },
  ar: {
    title: "شاي عجب", tagline: "مقهى شاي صغير بجدارية مرسومة باليد",
    sector: "ضيافة", type: "مقهى شاي وحلويات", location: "الإمارات العربية المتحدة",
    areaText: "30.4 م²", client: "الشعار من تصميم DELI، الاستوديو DELI", clientLabel: "الهوية",
    role: "الفكرة التصميمية، الإظهار ثلاثي الأبعاد، الرسومات التنفيذية، الجدارية",
    tools: "AutoCAD، 3ds Max، Corona Renderer",
    overview: [
      "يقدّم شاي عجب الشاي والحلويات الإماراتية من وحدة صغيرة داخل مجمع مقاهٍ. تتبع الواجهة التصميم الموحد للمجمع، بينما بُني الداخل حول الهوية، حرف A ذهبي صممته DELI، وحول جدارية رسمتها لرجل إماراتي يشرب الشاي.",
      "في 30 م² فقط، تجتمع كل وظائف البيع على امتداد الكاونتر والجدار الشمالي، وتشغل جلسة جلدية الركن المقابل، فتبقى الجلسات على الأطراف."
    ],
    challenge: "وحدة مساحتها 30 م² بأبعاد 8.0 × 3.8 م، تحتاج إلى جلسات وعرض وكاونتر خدمة، والمدخل في منتصف الواجهة.",
    solution: "الجلسات والعرض والتخزين على الأطراف: جلسة على شكل L في ركن، والكاونتر والعرض في المقابل، والرفوف أعلاه. ويبقى الوسط حرًا للحركة.",
    figures: [["10","إضاءات سقفية مربعة بين فتحات التكييف القائمة"],["6","إضاءات معلّقة أنبوبية، خمس منها فوق الكاونتر"],["21 م","من إضاءة LED المخفية حول السقف المنخفض"]],
    journeyIntro: "الزيارات قصيرة، لذلك جاء التسلسل بسيطًا. من المدخل تظهر الجدارية أولًا، ثم عرض الحلويات والكاشير، والجلسة في الركن جانبًا.",
    journey: [
      ["الواجهة","حرف A ذهبي ووهج دافئ خلف الزجاج، والواجهة متسقة مع جيرانها."],
      ["الجدارية","في الداخل، جدارية رجل يشرب الشاي تواجه الباب داخل الجدار المقوّس."],
      ["اختر حلوى","فاترينة الحلويات أولًا على الكاونتر، فتختار الحلوى قبل الطلب."],
      ["اطلب وادفع","الشاي والقهوة والكاشير على كاونتر حجري واحد تحت صف من الإضاءات الأنبوبية."],
      ["اجلس","جلسة من الجلد الكراميل تلتف حول الركن تحت جدار الشعار المضلّع."],
      ["خذ معك","علب وزجاجات الشاي على رفوف جوز مضاءة خلف الكاونتر مباشرة."]
    ],
    beforeIntro: "كانت الوحدة مقهى سابقًا بأرضية قائمة وسقف بسيط. أُزيل الكثير من التشطيبات واستُبدل، واحتُفظ بأرضية التيرازو الملونة التي حددت ألوان التصميم الجديد.",
    materialsIntro: "ثماني خامات تكوّن التصميم. حدّد التيرازو المحتفظ به الألوان: الكراميل والجوز للدفء، والحجر الرمادي والستانلس في جانب الخدمة، والذهبي لعناصر الهوية فقط.",
    materials: [["جلد كراميل","الجلسة على شكل L"],["قشرة خشب الجوز","جدار الرفوف والطاولات وأرجل الكراسي"],["ألواح مضلّعة","جدار الشعار والركن تحت الموجة"],["تيرازو","الأرضية القائمة التي حددت الألوان"],["حجر رمادي","كاونتر الخدمة وقاعدة فاترينة الحلويات"],["ستانلس ونحاس","الكاونتر الخلفي وإطار الفاترينة وحروف الشعار"],["شبك معدني","أبواب أسفل الرفوف"],["بوكليه","الكراسي"]],
    sheetTitles: ["قبل وبعد","رحلة الزائر","توزيع المناطق والحركة","السقف والإضاءة","الواجهات الرئيسية","تفصيلة: المسقط والجدار المميز","الجدارية","المقهى ثلاثي الأبعاد","الخامات والتشطيبات"]
  }
},
{
  slug: "calofit", featured: false,   /* kept out of the case studies to keep the strongest 6 (Marwan, Dec 20) */ collage: ["hero-m.webp", "g02-t.webp"], num: "05", accent: "#6E1D3C", year: "2026", area: "43",
  gallery: 10, sheets: 8, video: null,
  palette: [["#F2E8DA","Warm ivory","عاجي دافئ"],["#E4C199","Sand gold","ذهبي رملي"],["#C99A64","Oak","بلوط"],["#C9A24B","Brass","نحاس"],["#571032","Berry","توتي"],["#B9B2A8","Terrazzo grey","رمادي التيرازو"],["#1E1E1E","Black steel","حديد أسود"]],
  en: {
    title: "CaloFit", tagline: "A healthy food takeaway with an open salad counter",
    sector: "Food & beverage", type: "Healthy food takeaway", location: "Saudi Arabia",
    areaText: "43 m²", client: "Logo by DELI, studio DELI", clientLabel: "Brand",
    role: "Concept design, 3D visualisation, shop drawings, mural concepts",
    tools: "AutoCAD, 3ds Max, Corona Renderer",
    overview: [
      "CaloFit sells healthy meals for takeaway from a long, narrow unit, 3.7 m wide and over 11 m deep. The brand identity, a deep berry red with a sand-gold leaf, was developed by DELI; my role was to translate it into the interior.",
      "The double-height front holds two large food murals and a small seating area. Behind it, a single oak counter with a terrazzo top runs the length of the unit, so the food display is visible from the street."
    ],
    challenge: "A narrow unit, 3.74 m wide and nearly 12 m deep.",
    solution: "A single 7.18 m counter runs along the length, with food displayed under glass on the customer side, a staff zone behind and suspended shelving on the back wall.",
    figures: [["30","downlights: 8 in the front room and 22 in three rows along the counter"],["6.7 m","double-height front room, dropping to 3.1 m over the counter"],["7.18 m","single counter along the length of the unit"]],
    journeyIntro: "Takeaway visits are brief, so the plan reads as one line. Customers see the food from outside, order at the curved end of the counter, follow the salad display to the drinks fridge and leave the way they came in.",
    journey: [
      ["From the street","A berry-red sign, and the curved counter glowing behind the glass."],
      ["A tall front room","The ceiling rises to 6.7 m over a few tables and a salad mural."],
      ["A seat at the bar","Three stools at a high bar under the chef mural."],
      ["Order at the curve","The till and the coffee machine sit on the rounded end of the counter."],
      ["Walk the salad bar","Fresh bowls under the glass on one side, framed food prints on the other."],
      ["Take it away","Drinks from the fridge at the end, then back out past the counter."]
    ],
    materialsIntro: "Eight materials make up the scheme. Oak and ivory keep the space light, terrazzo and glass keep the food line clean, and the berry red of the brand returns in small gloss accents.",
    materials: [["Oak veneer","Counter front and tabletops"],["Terrazzo","Counter top"],["Brushed brass","Counter base, logo, picture lights"],["Berry lacquer","Sign, stool frames, coffee machine"],["Textured plaster","Walls and the mural ground"],["Porcelain","The floor"],["Black mesh","Planter rack and shelf frames"],["Clear glass","Sneeze guards and the storefront"]],
    sheetTitles: ["Visitor journey","Zoning and circulation","Ceiling and lighting","Key elevations","Detail: the service counter","Brand and murals","The shop in 3D","Materials and finishes"]
  },
  ar: {
    title: "كالوفيت", tagline: "مطعم أكل صحي للطلبات الخارجية بكاونتر سلطات مفتوح",
    sector: "الأغذية والمشروبات", type: "مطعم أكل صحي (تيك أواي)", location: "المملكة العربية السعودية",
    areaText: "43 م²", client: "الشعار من تصميم DELI، الاستوديو DELI", clientLabel: "الهوية",
    role: "الفكرة التصميمية، الإظهار ثلاثي الأبعاد، الرسومات التنفيذية، أفكار الجداريات",
    tools: "AutoCAD، 3ds Max، Corona Renderer",
    overview: [
      "يبيع كالوفيت وجبات صحية للطلبات الخارجية من وحدة طويلة وضيقة، عرضها 3.7 م وعمقها أكثر من 11 م. طوّرت DELI الهوية، أحمر توتي داكن مع ورقة بلون ذهبي رملي، وكان دوري ترجمتها إلى التصميم الداخلي.",
      "تضم الواجهة مزدوجة الارتفاع جداريتين كبيرتين للطعام وجلسة صغيرة. وخلفها يمتد كاونتر واحد من البلوط بسطح تيرازو بطول الوحدة، فيظهر عرض الطعام من الشارع."
    ],
    challenge: "وحدة ضيقة، عرضها 3.74 م وعمقها نحو 12 م.",
    solution: "كاونتر واحد بطول 7.18 م يمتد على طول الوحدة: الطعام معروض تحت الزجاج في جانب العميل، ومنطقة العاملين خلفه، ورفوف معلّقة على الجدار الخلفي.",
    figures: [["30","إضاءة سقفية: 8 في الغرفة الأمامية و22 في ثلاثة صفوف فوق الكاونتر"],["6.7 م","ارتفاع الغرفة الأمامية المزدوج، وينخفض إلى 3.1 م فوق الكاونتر"],["7.18 م","كاونتر واحد على طول الوحدة"]],
    journeyIntro: "زيارات الطلب الخارجي قصيرة، فجاء المسقط خطًا واحدًا. يرى العميل الطعام من الخارج، ويطلب عند الطرف المنحني للكاونتر، ويتبع عرض السلطات حتى ثلاجة المشروبات، ثم يخرج من حيث دخل.",
    journey: [
      ["من الشارع","لافتة باللون التوتي، والكاونتر المنحني يتوهج خلف الزجاج."],
      ["غرفة أمامية عالية","يرتفع السقف إلى 6.7 م فوق طاولات قليلة وجدارية سلطة."],
      ["مقعد عند البار","ثلاثة كراسٍ عالية عند بار مرتفع تحت جدارية الشيف."],
      ["اطلب عند المنحنى","الكاشير وماكينة القهوة على الطرف المستدير للكاونتر."],
      ["على امتداد السلطات","أطباق طازجة تحت الزجاج في جانب، وصور طعام مؤطرة في الجانب الآخر."],
      ["خذ طلبك","المشروبات من الثلاجة في النهاية، ثم الخروج بمحاذاة الكاونتر."]
    ],
    materialsIntro: "ثماني خامات تكوّن التصميم. البلوط والعاجي يُبقيان المساحة خفيفة، والتيرازو والزجاج يحافظان على نظافة خط الطعام، ويعود الأحمر التوتي للهوية في لمسات لامعة صغيرة.",
    materials: [["قشرة بلوط","واجهة الكاونتر وأسطح الطاولات"],["تيرازو","سطح الكاونتر"],["نحاس مصقول","قاعدة الكاونتر والشعار وإضاءات اللوحات"],["دهان توتي لامع","اللافتة وإطارات الكراسي وماكينة القهوة"],["لياسة بملمس","الجدران وخلفية الجداريات"],["بورسلان","الأرضية"],["شبك أسود","حامل النباتات وإطارات الرفوف"],["زجاج شفاف","حواجز الطعام والواجهة"]],
    sheetTitles: ["رحلة الزائر","توزيع المناطق والحركة","السقف والإضاءة","الواجهات الرئيسية","تفصيلة: كاونتر الخدمة","الهوية والجداريات","المتجر ثلاثي الأبعاد","الخامات والتشطيبات"]
  }
},
{
  slug: "villa-2", featured: false, walk: "walk-villa-2/", walkMB: 38,
  walkNote: { en: "The whole ground floor in your browser, on a computer or a phone. Change the sofa, floor, carpets, chairs and dining table, and switch the lamps. It loads about 35 MB, so Wi-Fi is best.",
    ar: "الدور الأرضي كاملًا في متصفحك، على الكمبيوتر أو الهاتف. غيّر الكنب والأرضية والسجاد والكراسي وطاولة الطعام، وشغّل الإضاءة. حجم التحميل نحو 35 ميجابايت، لذا يُفضّل استخدام Wi-Fi." },
    /* case studies = strongest 5 (Marwan, Dec 20) */ collage: ["hero-m.webp", "g13-t.webp"], num: "06", accent: "#8A5A3C", year: "2025", area: "74",
  gallery: 18, sheets: 5,
  video: { type: "file", src: "video/villa-2-film.mp4", poster: "video/villa-2-film.webp" },   /* from Villa2-shortVId3, silent, hosted with the site */
  iso: ["iso.webp", "top.webp"],
  baRatio: "3/4",                      /* before shots are upright phone frames */
  beforeAfter: [
    { before: "before1.webp", after: "after1.webp", en: ["The stair","Raw concrete flights became lit treads on a white marble plinth, with a small garden below."], ar: ["الدرج","تحولت درجات الخرسانة الخام إلى درجات مضاءة فوق قاعدة من الرخام الأبيض، وتحتها حديقة صغيرة."] },
    { before: "before2.webp", after: "after2.webp", en: ["Lift and hall","A bare lift opening became a walnut door in taupe panels, with the lit stair beyond."], ar: ["المصعد والبهو","تحولت فتحة المصعد العارية إلى باب من خشب الجوز بين ألواح رمادية بنية، ويظهر الدرج المضاء خلفه."] },
    { before: "before3.webp", after: "after3.webp", en: ["The dining room","A plain end wall became a grid of mirrored openings over a marble sideboard."], ar: ["غرفة الطعام","تحول الجدار الخلفي المصمت إلى شبكة من الفتحات المرآتية فوق بوفيه رخامي."] },
    { before: "before4.webp", after: "after4.webp", en: ["The living room","A blank wall with sockets became walnut and taupe panels around a backlit marble slab."], ar: ["غرفة المعيشة","تحول جدار فارغ إلى ألواح من الجوز والرمادي البني حول لوح رخامي مضاء من الخلف."] }
  ],
  palette: [["#F1EEE8","Marble white","أبيض رخامي"],["#D3C9BD","Greige","رمادي بيج"],["#A79C90","Porcelain grey","رمادي البورسلان"],["#76685F","Taupe","رمادي بني"],["#5B4332","Walnut","جوز"],["#8B4A2B","Cognac","كونياك"],["#8E9A4A","Olive green","أخضر زيتوني"]],
  en: {
    title: "Villa 2", tagline: "A balance of white and brown",
    sector: "Residential", type: "Private villa", location: "Riyadh, KSA",
    areaText: "74 m², ground floor", client: "Living, dining, stair hall, lift lobby and powder room", clientLabel: "Scope",
    role: "Concept, layout, interior design and 3D visualisation",
    tools: "AutoCAD, 3ds Max, Corona Renderer, Unreal Engine",
    overview: [
      "The ground floor of a family villa in Riyadh: an L-shaped space of about 74 m² that holds the living room, a dining room for ten, the stair hall, the lift and a powder room. All of them open onto one hall.",
      "The palette is a balance of white and brown: grey veined floor tiles, taupe and walnut walls, white marble with dark veins and cognac leather. Light is built into the joinery, the stair and the ceiling edges."
    ],
    challenge: "Living, dining, the stair and the lift all open onto one L-shaped hall, handed over as a bare white shell.",
    solution: "Each room is defined by one feature instead of walls: backlit marble in the living room, mirrored openings in the dining room and a lit stair on a marble plinth. Open walnut shelving separates living from dining and keeps the view through.",
    figures: [["74 m²","ground floor: living, dining, stair hall and powder room"],["10","seats at one oval table under a single line of light"],["3.60 m","finished ceiling, under a 4.00 m slab"]],
    beforeIntro: "The villa was handed over as a white shell: plastered walls, a bare screed floor and the stair in raw concrete. Everything inside was designed new.",
    journeyIntro: "Guests enter into the hall, with the stair straight ahead. The dining room opens to one side and the living room sits at the far end of the L, past a screen of shelving, so each room is reached without crossing another.",
    journey: [
      ["The hall","A white sculptural console and the lit stair face the door."],
      ["The stair","Lit treads rise from a white marble plinth, with a small garden beneath."],
      ["Lift and hall","A walnut lift door and a slim bronze call panel, opposite the dining room."],
      ["Dining for ten","One line of light over the table, facing a wall of mirrored openings."],
      ["The divider","Open walnut shelving and a marble column screen the living room."],
      ["The living room","An L sofa under stacked light rings, in front of backlit marble."]
    ],
    materialsIntro: "The mood board set one idea: a balance of white and brown. White marble and ivory fabrics sit against taupe and walnut, on a grey floor. Cognac leather and plants add the warm and green accents.",
    materials: [["White marble","Living panel, column, plinth and basin"],["Porcelain tiles","Grey, large format, throughout"],["Walnut veneer","Wall panels, doors and shelving"],["Taupe panels","Walls, with lit joints"],["Lit treads","Warm beige stone on the stair"],["Cognac leather","Sling chair and cushions"],["Ivory fabric","The L sofa"],["Grey rug","Under living and dining"]],
    drawingsNote: "Drawn from the plan and the 3D model. Tap a sheet to view it full size.",
    sheetTitles: ["Visitor journey","Zoning and circulation","Section A–A","The ground floor from above","Materials and finishes"]
  },
  ar: {
    title: "فيلا 2", tagline: "توازن بين الأبيض والبني",
    sector: "سكني", type: "فيلا خاصة", location: "الرياض، السعودية",
    areaText: "74 م²، الطابق الأرضي", client: "المعيشة والطعام وبهو الدرج وردهة المصعد ودورة مياه الضيوف", clientLabel: "نطاق العمل",
    role: "الفكرة التصميمية، التخطيط، التصميم الداخلي والإظهار ثلاثي الأبعاد",
    tools: "AutoCAD، 3ds Max، Corona Renderer، Unreal Engine",
    overview: [
      "الطابق الأرضي لفيلا عائلية في الرياض: مساحة على شكل حرف L بنحو 74 م² تضم غرفة المعيشة، وغرفة طعام لعشرة أشخاص، وبهو الدرج، والمصعد، ودورة مياه للضيوف، وكلها تنفتح على بهو واحد.",
      "تقوم الألوان على توازن بين الأبيض والبني: بلاط أرضيات رمادي معرّق، وجدران رمادية بنية ومن خشب الجوز، ورخام أبيض بعروق داكنة، وجلد بلون الكونياك. والإضاءة مدمجة في النجارة والدرج وحواف السقف."
    ],
    challenge: "المعيشة والطعام والدرج والمصعد تنفتح كلها على بهو واحد على شكل حرف L، سُلّم على هيكل أبيض خام.",
    solution: "تتحدد كل غرفة بعنصر واحد بدل الجدران: رخام مضاء من الخلف في المعيشة، وفتحات مرآتية في غرفة الطعام، ودرج مضاء فوق قاعدة رخامية. وتفصل أرفف مفتوحة من الجوز بين المعيشة والطعام مع الإبقاء على امتداد النظر.",
    figures: [["74","مترًا مربعًا في الطابق الأرضي: المعيشة والطعام وبهو الدرج ودورة مياه الضيوف"],["10","مقاعد حول طاولة بيضاوية واحدة تحت خط ضوء واحد"],["3.60 م","السقف النهائي، أسفل سقف خرساني على 4.00 م"]],
    beforeIntro: "سُلّمت الفيلا هيكلًا أبيض: جدران ملساء، وأرضية خرسانية عارية، ودرج من الخرسانة الخام. وصُمم كل ما في الداخل من جديد.",
    journeyIntro: "يدخل الضيوف إلى البهو والدرج أمامهم مباشرة. تنفتح غرفة الطعام على جانب، وتقع غرفة المعيشة في نهاية الحرف L خلف حاجز من الأرفف، فيُصل إلى كل غرفة دون المرور بأخرى.",
    journey: [
      ["البهو","كونسول أبيض منحوت والدرج المضاء في مواجهة الباب."],
      ["الدرج","درجات مضاءة ترتفع من قاعدة من الرخام الأبيض، وتحتها حديقة صغيرة."],
      ["المصعد والبهو","باب مصعد من خشب الجوز ولوحة استدعاء نحاسية رفيعة، مقابل غرفة الطعام."],
      ["طعام لعشرة","خط ضوء واحد فوق الطاولة، أمام جدار من الفتحات المرآتية."],
      ["الفاصل","أرفف مفتوحة من الجوز وعمود رخامي تحجب غرفة المعيشة."],
      ["غرفة المعيشة","كنبة على شكل L تحت حلقات ضوء متراكبة، أمام رخام مضاء من الخلف."]
    ],
    materialsIntro: "حددت لوحة الإلهام فكرة واحدة: التوازن بين الأبيض والبني. الرخام الأبيض والأقمشة العاجية أمام الرمادي البني والجوز، فوق أرضية رمادية. ويضيف الجلد بلون الكونياك والنباتات لمسات الدفء والخضرة.",
    materials: [["رخام أبيض","لوح المعيشة والعمود والقاعدة والمغسلة"],["بلاط بورسلان","رمادي بمقاس كبير في كل المساحة"],["قشرة خشب الجوز","ألواح الجدران والأبواب والأرفف"],["ألواح رمادية بنية","الجدران بفواصل مضاءة"],["درجات مضاءة","حجر بيج دافئ على الدرج"],["جلد كونياك","الكرسي المعلق والوسائد"],["قماش عاجي","الكنبة على شكل L"],["سجاد رمادي","تحت المعيشة والطعام"]],
    drawings: "من الرسومات", drawingsNote: "مبنية على المسقط والنموذج ثلاثي الأبعاد. اضغط على أي لوحة لعرضها كاملة.",
    sheetTitles: ["رحلة الزائر","توزيع المناطق والحركة","القطاع A–A","الطابق الأرضي من أعلى","الخامات والتشطيبات"]
  }
},
{
  slug: "steelet-way", featured: false,   /* moved to All projects when Star Robusta joined the 5 case studies (pending his choice) */
  collage: ["hero-m.webp", "g04-t.webp"], num: "07", accent: "#5E6B57", year: "2024", area: "115",
  gallery: 10, sheets: 5,
  video: { type: "file", src: "video/steelet-way-film.mp4", poster: "video/steelet-way-film.webp" },   /* from "Steelet 001-L", silent, hosted with the site */
  iso: ["iso.webp"],
  palette: [["#F2EFEA","Marble white","أبيض رخامي"],["#D9D3CB","Greige","رمادي بيج"],["#A39C93","Porcelain grey","رمادي البورسلان"],["#4A3A2E","Walnut","جوز"],["#2B2B2B","Black frame","إطار أسود"],["#4E5A41","Olive","زيتوني"],["#8FA39C","Sage","أخضر مريمي"]],
  en: {
    title: "Steelet Way", tagline: "An office that receives like a home",
    sector: "Workplace", type: "Office client reception", location: "Riyadh, KSA",
    areaText: "About 115 m²", client: "Living room, lounge, dining room, private office and washrooms", clientLabel: "Scope",
    role: "Concept, layout, interior design, 3D visualisation and shop drawings, as the sole designer at KAF",
    tools: "AutoCAD, 3ds Max, Corona Renderer, Adobe Suite",
    overview: [
      "A real estate company turned an apartment into its client reception. Instead of a counter and a waiting area, visitors are received in a living room, a dining room and a private office, furnished as a home would be, so the space itself shows what the company can deliver.",
      "Walnut panelling, white marble and greige walls set the tone. Arched screens of fluted glass divide the open hall into living, lounge and dining without closing it off."
    ],
    challenge: "An ordinary apartment had to work as an office reception and, at the same time, show clients the kind of home the company can deliver.",
    solution: "The washrooms and the private office stay behind the existing walls. The rest is opened into one hall and divided again with furniture: walnut shelving, two rows of arched glass screens and a separate ceiling over each room.",
    figures: [["115 m²","living room, lounge, dining room, private office and washrooms"],["8","seats at one white marble dining table"],["3.10 m","ceiling at the dropped edges, with a 0.80 m tray above each room"]],
    journeyIntro: "Clients are welcomed into one long hall. The lounge, the dining room and the living room follow each other along it, separated by glass screens and shelving, and the private office sits apart for meetings that need a closed door.",
    journey: [
      ["The lounge","Sculpted lounge chairs along a walnut wall, with a view down the whole hall."],
      ["The screens","Arched panels of fluted glass in black frames divide the hall but keep it open."],
      ["The dining room","A white marble table for eight under a pleated pendant, framed by open shelving."],
      ["The living room","Deep ivory sofas around low round tables, facing the shelving wall."],
      ["The private office","A marble desk and a sculpted green chair for one-to-one meetings."],
      ["Office seating","A curved sofa by the window for a less formal conversation."]
    ],
    materialsIntro: "A residential palette for an office: dark walnut against pale greige walls and a warm grey floor, white marble on the tables, and soft fabrics in ivory, olive and sage. The black frames of the glass screens tie the hall together.",
    materials: [["Walnut veneer","Wall panelling and shelving"],["Fluted glass","The arched screens"],["White marble","Dining table and office desk"],["Porcelain tiles","Warm grey, large format, throughout"],["Ivory fabric","Living room sofas"],["Green velvet","Office lounge chair"],["Sage velvet","Dining chairs"],["Tan leather","Lounge chairs"]],
    sheetTitles: ["Visitor journey","Zoning and layout","Ceiling and lighting","Section A–A","Materials and finishes"]
  },
  ar: {
    title: "ستيليت واي", tagline: "مكتب يستقبل عملاءه كأنه بيت",
    sector: "مساحات العمل", type: "استقبال عملاء لمكتب", location: "الرياض، السعودية",
    areaText: "نحو 115 م²", client: "غرفة المعيشة والجلسة وغرفة الطعام والمكتب الخاص ودورات المياه", clientLabel: "نطاق العمل",
    role: "الفكرة التصميمية، التخطيط، التصميم الداخلي، الإظهار ثلاثي الأبعاد والرسومات التنفيذية، كمصمم وحيد في KAF",
    tools: "AutoCAD، 3ds Max، Corona Renderer، Adobe Suite",
    overview: [
      "حوّلت شركة عقارية شقة إلى مساحة لاستقبال عملائها. فبدل الكاونتر وصالة الانتظار، يُستقبل الزوار في غرفة معيشة وغرفة طعام ومكتب خاص، مفروشة كما يُفرش البيت، لتعرض المساحة نفسها ما تستطيع الشركة تقديمه.",
      "تحدد الطابعَ ألواحُ خشب الجوز والرخامُ الأبيض والجدرانُ الرمادية البيج. وتقسم حواجز مقوسة من الزجاج المضلع البهو المفتوح إلى معيشة وجلسة وطعام دون أن تغلقه."
    ],
    challenge: "كان على شقة عادية أن تعمل استقبالًا لمكتب، وأن تُري العملاء في الوقت نفسه نوع البيت الذي تستطيع الشركة تقديمه.",
    solution: "بقيت دورات المياه والمكتب الخاص خلف الجدران القائمة، وفُتح الباقي بهوًا واحدًا قُسّم من جديد بالأثاث: أرفف من الجوز، وصفّان من الحواجز الزجاجية المقوسة، وسقف مستقل فوق كل غرفة.",
    figures: [["115","مترًا مربعًا: غرفة المعيشة والجلسة وغرفة الطعام والمكتب الخاص ودورات المياه"],["8","مقاعد حول طاولة طعام واحدة من الرخام الأبيض"],["3.10 م","ارتفاع السقف عند الحواف، مع تجويف بعمق 0.80 م فوق كل غرفة"]],
    journeyIntro: "يُستقبل العملاء في بهو طويل واحد، تتتابع فيه الجلسة وغرفة الطعام وغرفة المعيشة تفصل بينها حواجز زجاجية وأرفف، ويقع المكتب الخاص جانبًا للاجتماعات التي تحتاج بابًا مغلقًا.",
    journey: [
      ["الجلسة","كراسي استرخاء منحوتة بمحاذاة جدار من الجوز، مع امتداد للنظر على طول البهو."],
      ["الحواجز","ألواح مقوسة من الزجاج المضلع بإطارات سوداء تقسم البهو وتبقيه مفتوحًا."],
      ["غرفة الطعام","طاولة من الرخام الأبيض لثمانية أشخاص تحت ثريا مطوية، تحيط بها أرفف مفتوحة."],
      ["غرفة المعيشة","كنب عاجي عميق حول طاولات دائرية منخفضة، في مواجهة جدار الأرفف."],
      ["المكتب الخاص","مكتب رخامي وكرسي أخضر منحوت للاجتماعات الفردية."],
      ["جلسة المكتب","كنبة منحنية قرب النافذة لحديث أقل رسمية."]
    ],
    materialsIntro: "ألوان سكنية لمكتب: خشب جوز داكن أمام جدران رمادية بيج فاتحة وأرضية رمادية دافئة، ورخام أبيض على الطاولات، وأقمشة ناعمة بالعاجي والزيتوني والأخضر المريمي. وتربط الإطاراتُ السوداء للحواجز الزجاجية البهوَ كله.",
    materials: [["قشرة خشب الجوز","ألواح الجدران والأرفف"],["زجاج مضلع","الحواجز المقوسة"],["رخام أبيض","طاولة الطعام ومكتب الإدارة"],["بلاط بورسلان","رمادي دافئ بمقاس كبير في كل المساحة"],["قماش عاجي","كنب غرفة المعيشة"],["مخمل أخضر","كرسي المكتب"],["مخمل أخضر مريمي","كراسي الطعام"],["جلد بني فاتح","كراسي الاسترخاء"]],
    sheetTitles: ["رحلة الزائر","توزيع المناطق والتخطيط","السقف والإضاءة","القطاع A–A","الخامات والتشطيبات"]
  }
},
{
  slug: "star-robusta", featured: false, collage: ["hero-m.webp", "g07-t.webp"], num: "08", accent: "#2E4D6B", year: "2024", area: "305",
  gallery: 10, sheets: 5,
  video: { type: "file", src: "video/star-robusta-film.mp4", poster: "video/star-robusta-film.webp" },   /* from "Star robusta vid 1", silent, hosted with the site */
  iso: ["iso.webp"],
  baRatio: "3/4",                      /* before shots are upright phone frames */
  beforeAfter: [
    { before: "before1.webp", after: "after1.webp", en: ["The terrace","The blank end wall now carries the logo, under a new pergola."], ar: ["التراس","أصبح الجدار المصمت في نهاية التراس يحمل الشعار، تحت برغولا جديدة."] },
    { before: "before2.webp", after: "after2.webp", en: ["The window side","Round tables along the glazing, under oak beams."], ar: ["جهة النوافذ","طاولات دائرية بمحاذاة الزجاج، تحت كمرات من خشب البلوط."] },
    { before: "model.webp", after: "render.webp", labels: { en: ["Model","Render"], ar: ["النموذج","الإظهار"] }, en: ["From model to render","The same view as a white 3D model and as the final render."], ar: ["من النموذج إلى الإظهار","المشهد نفسه نموذجًا أبيض ثلاثي الأبعاد ثم إظهارًا نهائيًا."] }
  ],
  palette: [["#EFE9E1","Ivory plaster","لياسة عاجية"],["#B9B4AE","Terrazzo grey","رمادي التيرازو"],["#B58A5E","Oak","بلوط"],["#5C4233","Timber","خشب داكن"],["#1F3E57","Navy","كحلي"],["#6F7E8A","Slate blue","أزرق إردوازي"],["#9A6A3E","Rattan","روطان"]],
  en: {
    title: "Star Robusta", tagline: "A café of arches, oak and terrazzo",
    sector: "Hospitality", type: "Café", location: "Saudi Arabia",
    areaText: "About 305 m², with terraces", client: "Brand identity by KAF's graphic design team", clientLabel: "Brand",
    role: "Concept, layout, interior design, 3D visualisation and shop drawings, as the designer at KAF",
    tools: "AutoCAD, 3ds Max, D5 Render, Adobe Suite",
    overview: [
      "A specialty café on an upper floor, handed over as an empty concrete shell with terraces. The hall is organised around its columns: the centre column becomes a lit shelving tower, the side columns are wrapped in rounded casings, and the long wall is shaped into a run of arches above a navy banquette.",
      "Terrazzo and oak indoors, a pergola, rattan and planting outside, with the brand's navy carried on the coffee bar."
    ],
    challenge: "A bare concrete floor with exposed services and a grid of columns in the middle of the seating had to become a café with one clear identity, indoors and out.",
    solution: "The columns were made part of the design rather than hidden: one carries the retail shelving, the others are cased in plaster. Oak coffers and beams hide the services, the arched wall gives the room its character, and the terrace repeats the same materials under a pergola.",
    beforeIntro: "The floor was handed over as a concrete shell: exposed slab and services, bare columns, temporary tiles and an empty terrace.",
    figures: [["305 m²","hall, coffee bar, kitchen, washrooms and terraces"],["12 m","arched wall, with standing and hanging arches in turn"],["3.20 m","ceiling height, with oak coffers over the tables"]],
    journeyIntro: "Guests enter beside the coffee bar, order, and move into the hall towards the light. The arched wall gives the quieter seats, and the terrace door leads out to the pergola.",
    journey: [
      ["The coffee bar","A navy counter in stainless trim faces the entrance, with the logo on the wall behind."],
      ["The shelving column","The centre column, cased in plaster, carries lit oak shelves for retail."],
      ["The hall","Round tables under oak coffers, with the city view through the glazing."],
      ["The arched wall","Arched niches above a navy banquette; one holds a lit glass display."],
      ["The terrace","Rattan armchairs under a pergola, with planting and stepping stones."],
      ["The washrooms","Marble walls and twin arched mirrors with backlight."]
    ],
    materialsIntro: "A light base of ivory plaster and grey terrazzo, warmed with oak, and one strong colour: the brand's navy, used on the coffee bar and the banquettes. Outside, rattan and dark timber decking suit the open air.",
    materials: [["Terrazzo","Floor at the bar and walkways"],["Timber-look floor","Under the tables"],["Navy tiles","Coffee bar front"],["Textured plaster","Bar wall behind the logo"],["Oak slats","Wall panels and ceiling grids"],["Rattan","Terrace armchairs"],["Ivory fabric","Indoor chairs"],["White marble","Washrooms"]],
    sheetTitles: ["Visitor journey","Zoning and layout","Ceiling and lighting","The arched wall","Materials and finishes"]
  },
  ar: {
    title: "ستار روبوستا", tagline: "مقهى من الأقواس والبلوط والتيرازو",
    sector: "ضيافة", type: "مقهى", location: "المملكة العربية السعودية",
    areaText: "نحو 305 م² مع التراسات", client: "الهوية البصرية من فريق التصميم الجرافيكي في KAF", clientLabel: "العلامة",
    role: "الفكرة التصميمية، التخطيط، التصميم الداخلي، الإظهار ثلاثي الأبعاد والرسومات التنفيذية، كمصمم في KAF",
    tools: "AutoCAD، 3ds Max، D5 Render، Adobe Suite",
    overview: [
      "مقهى قهوة مختصة في طابق علوي، سُلّم هيكلًا خرسانيًا فارغًا مع تراسات. نُظّم البهو حول أعمدته: أصبح العمود الأوسط برجًا مضاءً من الأرفف، وكُسيت الأعمدة الجانبية بكسوات مستديرة، وتشكّل الجدار الطويل صفًّا من الأقواس فوق مقعد ممتد باللون الكحلي.",
      "تيرازو وخشب بلوط في الداخل، وبرغولا وروطان ونباتات في الخارج، ويحمل كاونتر القهوة اللون الكحلي للعلامة."
    ],
    challenge: "كان على طابق خرساني عارٍ بتمديدات مكشوفة وشبكة أعمدة وسط الجلسات أن يصبح مقهى بهوية واحدة واضحة، في الداخل والخارج.",
    solution: "صارت الأعمدة جزءًا من التصميم بدل إخفائها: أحدها يحمل أرفف البيع، والبقية مكسوة بالجبس. تخفي صناديق البلوط وكمراته التمديدات، ويمنح الجدار المقوس المكان طابعه، ويكرر التراس الخامات نفسها تحت البرغولا.",
    beforeIntro: "سُلّم الطابق هيكلًا خرسانيًا: سقف وتمديدات مكشوفة، وأعمدة عارية، وبلاط مؤقت، وتراس فارغ.",
    figures: [["305","مترًا مربعًا: البهو وكاونتر القهوة والمطبخ ودورات المياه والتراسات"],["12 م","طول الجدار المقوس، بأقواس قائمة ومعلقة بالتناوب"],["3.20 م","ارتفاع السقف، مع صناديق من البلوط فوق الطاولات"]],
    journeyIntro: "يدخل الضيوف بجانب كاونتر القهوة، يطلبون، ثم يتجهون في البهو نحو الضوء. يمنح الجدار المقوس المقاعد الأهدأ، ويقود باب التراس إلى البرغولا.",
    journey: [
      ["كاونتر القهوة","كاونتر كحلي بحواف من الستانلس يواجه المدخل، والشعار على الجدار خلفه."],
      ["عمود الأرفف","العمود الأوسط مكسو بالجبس، ويحمل أرفف بلوط مضاءة للبيع."],
      ["البهو","طاولات دائرية تحت صناديق البلوط، مع إطلالة على المدينة عبر الزجاج."],
      ["الجدار المقوس","تجاويف مقوسة فوق مقعد كحلي، يضم أحدها عرضًا زجاجيًا مضاءً."],
      ["التراس","كراسٍ من الروطان تحت برغولا، مع نباتات وممر من البلاطات."],
      ["دورات المياه","جدران من الرخام ومرآتان مقوستان بإضاءة خلفية."]
    ],
    materialsIntro: "قاعدة فاتحة من اللياسة العاجية والتيرازو الرمادي، يدفئها خشب البلوط، ولون قوي واحد: كحلي العلامة على كاونتر القهوة والمقاعد. وفي الخارج، يناسب الروطانُ وأرضيةُ الخشب الداكن الهواءَ الطلق.",
    materials: [["تيرازو","أرضية الكاونتر والممرات"],["أرضية بمظهر الخشب","تحت الطاولات"],["بلاط كحلي","واجهة كاونتر القهوة"],["لياسة محببة","جدار الشعار خلف الكاونتر"],["شرائح بلوط","ألواح الجدران وشبكات السقف"],["روطان","كراسي التراس"],["قماش عاجي","الكراسي الداخلية"],["رخام أبيض","دورات المياه"]],
    sheetTitles: ["رحلة الزائر","توزيع المناطق والتخطيط","السقف والإضاءة","الجدار المقوس","الخامات والتشطيبات"]
  }
},
{
  slug: "residential-apartment", featured: false, walk: "walk/", walkMB: 55,   /* in All projects; case studies stay at 5 until Marwan picks */
  collage: ["hero-m.webp", "g06-t.webp"], num: "09", accent: "#9C4F32", year: "2026", area: "105",
  gallery: 10, sheets: 5,
  iso: ["iso.webp"],
  baRatio: "3/4",                      /* the before shot is an upright phone frame */
  beforeAfter: [
    { before: "before1.webp", after: "after1.webp", en: ["The guest room","The same window wall, now with curtains, a drum light and a brass and marble screen at the door."], ar: ["غرفة الضيوف","جدار النافذة نفسه، ومعه الآن ستائر وثريا أسطوانية وحاجز من النحاس والرخام عند الباب."] },
    { before: "before2.webp", after: "after2.webp", en: ["The family living room","The same tray ceiling and balcony door, with the TV wall where the wiring was."], ar: ["غرفة المعيشة العائلية","السقف ذو التجويف وباب الشرفة نفسهما، وجدار التلفاز حيث كانت الأسلاك."] },
    { before: "before3.webp", after: "after3.webp", en: ["The open kitchen","The bare wall with its service points becomes oak and white units, with an island in front."], ar: ["المطبخ المفتوح","يتحول الجدار العاري بنقاط التمديدات إلى خزائن من البلوط والأبيض، أمامها جزيرة."] }
  ],
  palette: [["#F1ECE4","Ivory plaster","لياسة عاجية"],["#D9C7B0","Linen","كتان"],["#A8774F","Oak","بلوط"],["#6E4B33","Dark oak","بلوط داكن"],["#7A5444","Cocoa velvet","مخمل بني"],["#9C4F32","Rust","صدئي"],["#7E8A3E","Olive accent","لمسة زيتونية"]],
  en: {
    title: "Residential Apartment", tagline: "Oak, linen and a warm light",
    sector: "Residential", type: "Family apartment", location: "Saudi Arabia",
    areaText: "About 105 m² of living spaces", client: "Foyer, guest room, dining, family living, kitchens and guest washroom", clientLabel: "Scope",
    role: "Concept, layout, interior design, 3D visualisation and shop drawings, as the designer at KAF",
    tools: "AutoCAD, 3ds Max, Corona Renderer, Photoshop",
    overview: [
      "A family apartment handed over as a bare shell. The brief covered the shared rooms: an entrance foyer, a formal guest room, a dining room behind sliding glass doors, and an open family living room with its kitchen.",
      "Oak floors and wood-panelled walls warm a light base of ivory plaster, with velvet in cocoa tones, rust linen at the windows and pale marble on the tables."
    ],
    challenge: "One apartment had to host formal guests and everyday family life, without the two crossing and without losing the warmth of a home.",
    solution: "The guest room and the dining room sit together on one side, joined by a 4 m wall of sliding fluted glass and screened from the front door by a brass and marble partition. The family room and the open kitchen share the other side, reached along the corridor to the bedrooms.",
    beforeIntro: "The apartment was handed over empty: tiled floors, bare plaster, loose wiring at the ceiling points and aluminium balcony doors.",
    figures: [["105 m²","foyer, guest room, dining, family living, kitchens and guest washroom"],["4.00 m","wall of sliding fluted-glass doors between guest room and dining"],["2.80 m","ceiling height, with trays and track lighting"]],
    journeyIntro: "Guests step into the foyer and turn into the guest room, with the dining room beside it. The family uses the corridor to the living room and kitchen, so the two never cross.",
    journey: [
      ["The foyer","Oak wall panels, a floating console and a view straight through to the living room."],
      ["The screen","A brass and marble screen shields the guest room from the door."],
      ["The guest room","Facing sofas around a round marble table, under a drum chandelier."],
      ["The dining room","Ten seats behind sliding doors of fluted glass."],
      ["The family room","A deep sofa facing the TV wall, with the balcony beyond."],
      ["The kitchen","An oak island with two stools, open to the family room."]
    ],
    materialsIntro: "A calm, warm palette for a family home: ivory walls and oak, cocoa velvet and rust linen, with marble and brass kept for the pieces that guests see first. A few olive cushions and plants lift it.",
    materials: [["Oak floor","Guest, dining and family rooms"],["Marble-look floor","Foyer, corridors and kitchens"],["Textured oak","Feature walls"],["Velvet","Sofas, in cocoa brown"],["Travertine-look marble","Tables and the island top"],["Fluted glass","The sliding wall"],["Linen curtains","Rust, at the windows"],["Brass and marble","The screen"]],
    sheetTitles: ["Guest journey","Zoning and layout","Ceiling and lighting","Screen and glass","Materials and finishes"]
  },
  ar: {
    title: "شقة سكنية", tagline: "بلوط وكتان وضوء دافئ",
    sector: "سكني", type: "شقة عائلية", location: "المملكة العربية السعودية",
    areaText: "نحو 105 م² من مساحات المعيشة", client: "المدخل وغرفة الضيوف والطعام والمعيشة العائلية والمطبخان ودورة مياه الضيوف", clientLabel: "نطاق العمل",
    role: "الفكرة التصميمية، التخطيط، التصميم الداخلي، الإظهار ثلاثي الأبعاد والرسومات التنفيذية، كمصمم في KAF",
    tools: "AutoCAD، 3ds Max، Corona Renderer، Photoshop",
    overview: [
      "شقة عائلية سُلّمت فارغة. شمل التصميم المساحات المشتركة: مدخلًا، وغرفة ضيوف رسمية، وغرفة طعام خلف أبواب زجاجية منزلقة، وغرفة معيشة عائلية مفتوحة على مطبخها.",
      "تدفئ أرضيات البلوط والجدران المكسوة بالخشب قاعدةً فاتحة من اللياسة العاجية، مع مخمل بدرجات البني، وستائر كتان بلون صدئي، ورخام فاتح على الطاولات."
    ],
    challenge: "كان على شقة واحدة أن تستقبل الضيوف رسميًا وأن تحتضن حياة العائلة اليومية، دون أن يتقاطع الاثنان ودون أن تفقد دفء البيت.",
    solution: "تجتمع غرفة الضيوف وغرفة الطعام في جهة واحدة، يصل بينهما جدار من الأبواب الزجاجية المضلعة المنزلقة بطول 4 م، ويحجبهما عن الباب الرئيسي حاجز من النحاس والرخام. وتتشارك غرفة المعيشة العائلية والمطبخ المفتوح الجهة الأخرى، عبر الممر المؤدي إلى غرف النوم.",
    beforeIntro: "سُلّمت الشقة فارغة: أرضيات بلاط، ولياسة عارية، وأسلاك مكشوفة عند نقاط الإنارة، وأبواب شرفات من الألمنيوم.",
    figures: [["105","مترًا مربعًا: المدخل وغرفة الضيوف والطعام والمعيشة والمطبخان ودورة مياه الضيوف"],["4.00 م","طول جدار الأبواب الزجاجية المنزلقة بين غرفة الضيوف والطعام"],["2.80 م","ارتفاع السقف، مع تجاويف وإنارة على مسارات"]],
    journeyIntro: "يدخل الضيوف إلى المدخل ثم ينعطفون إلى غرفة الضيوف وبجانبها غرفة الطعام. وتستخدم العائلة الممر إلى غرفة المعيشة والمطبخ، فلا يتقاطع الاثنان.",
    journey: [
      ["المدخل","ألواح بلوط على الجدار، وطاولة معلقة، وامتداد للنظر حتى غرفة المعيشة."],
      ["الحاجز","حاجز من النحاس والرخام يحجب غرفة الضيوف عن الباب."],
      ["غرفة الضيوف","كنب متقابل حول طاولة رخامية دائرية، تحت ثريا أسطوانية."],
      ["غرفة الطعام","عشرة مقاعد خلف أبواب منزلقة من الزجاج المضلع."],
      ["غرفة المعيشة","كنبة عميقة تواجه جدار التلفاز، والشرفة خلفها."],
      ["المطبخ","جزيرة من البلوط مع كرسيين، مفتوحة على غرفة المعيشة."]
    ],
    materialsIntro: "ألوان هادئة دافئة لبيت عائلي: جدران عاجية وبلوط، ومخمل بني وستائر كتان بلون صدئي، مع الرخام والنحاس للقطع التي يراها الضيوف أولًا. وتضيف بعض الوسائد الزيتونية والنباتات لمسة حياة.",
    materials: [["أرضية بلوط","غرف الضيوف والطعام والمعيشة"],["أرضية بمظهر الرخام","المدخل والممرات والمطبخان"],["بلوط محبب","الجدران المميزة"],["مخمل","الكنب، بلون بني"],["رخام بمظهر الترافرتين","الطاولات وسطح الجزيرة"],["زجاج مضلع","الجدار المنزلق"],["ستائر كتان","بلون صدئي على النوافذ"],["نحاس ورخام","الحاجز"]],
    sheetTitles: ["رحلة الضيف","توزيع المناطق والتخطيط","السقف والإضاءة","الحاجز والزجاج","الخامات والتشطيبات"]
  }
}
,{
  slug: "la-casa-cafe",
  featured: true,
  collage: ["hero-m.webp","g03-t.webp"],
  num: "10",
  accent: "#A3673C",
  year: "2026",
  area: "175",
  gallery: 10,
  sheets: 5,
  iso: ["iso.webp"],
  baRatio: "3/4",
  beforeAfter: [
    {before:"before1.webp", after:"after1.webp",
     en:["The shopfront","A bare concrete opening with a sales sign becomes travertine, black-framed glass and tables under two awnings."],
     ar:["الواجهة","فتحة خرسانية عارية عليها لافتة بيع تتحول إلى ترافرتين وزجاج بإطارات سوداء وطاولات تحت مظلتين."]},
    {before:"before2.webp", after:"after2.webp",
     en:["The hall","From the door: the stair kept on the right, lit arches on the left and the coffee bar at the end."],
     ar:["الصالة","من الباب: الدرج باقٍ على اليمين، وأقواس مضاءة على اليسار، والبار في نهاية الصالة."]},
    {before:"before3.webp", after:"after3.webp",
     en:["The first floor","Towards the back, where the stone water wall and the planting now stand."],
     ar:["الدور الأول","باتجاه الخلف، حيث يقف الآن جدار الماء الحجري والنباتات."]}
  ],
  palette: [["#F2ECE2","Ivory plaster","لياسة عاجية"],["#D8C3A5","Travertine","ترافرتين"],["#B98A5E","Oak","بلوط"],["#A3673C","Caramel","كراميل"],["#6B3F26","Coffee","قهوة"],["#3E1F12","Dark roast","تحميص داكن"],["#2A2A2A","Black steel","حديد أسود"]],
  video: null,
  en: {
    title: "La Casa Cafe",
    tagline: "Caramel, stone and warm light",
    sector: "Hospitality",
    type: "Café",
    location: "Saudi Arabia",
    areaText: "About 175 m² over two floors, plus terraces",
    client: "Brand identity by KAF's design team",
    clientLabel: "Brand",
    role: "Concept, layout, interior design, 3D visualisation and shop drawings, as the designer at KAF",
    tools: "AutoCAD, 3ds Max, Corona Renderer",
    overview: [
      "A neighbourhood café on two floors behind a narrow shopfront. The ground floor holds the coffee bar, the kitchen and a long seating hall; a lit staircase leads up to a quieter lounge with a stone water wall and a terrace over the street.",
      "The palette comes from the brand and the client's references: caramel and coffee browns over travertine and ivory plaster, with oak, soft bouclé seats and the open ceiling left raw."
    ],
    challenge: "A unit only 5.5 m wide and almost 20 m deep, handed over as a bare shell with a raw stair, had to feel open from the street and give the brand a clear face.",
    solution: "The bar sits two thirds of the way in, so the street end stays open for seating and the kitchen stays out of sight. Lit arches run along one wall and circle mirrors along the other to widen the hall, the stair becomes a lit feature, and the first floor turns into a calmer lounge with a water wall and a terrace.",
    beforeIntro: "The unit was handed over as a bare concrete shell in a new row of shops: two floors, a raw stair and blockwork walls.",
    figures: [["175 m²","over two floors, plus a terrace and street seating"],["5.5 m","wide and almost 20 m deep on the ground floor"],["2.60 m","arches in rock texture along the hall"]],
    journeyIntro: "Guests come in off the street straight to the bar, then sit in the long hall or climb to the lounge upstairs. The quieter tables, the water wall and the terrace are kept for the first floor.",
    journey: [["The shopfront","Travertine strips, black frames and street tables under two awnings."],["The coffee bar","Order at the stone counter, under a neon sign."],["The arched wall","Rock-textured arches with the logo, lit from behind."],["The staircase","Steps lit from below lead to the first floor."],["The lounge","Bouclé chairs around a black grid wall and screen."],["The water wall","Stone, water and planting by the washrooms."]],
    materialsIntro: "The colours start from the logo, caramel and dark coffee, and the client's references. They sit on warm stone and ivory plaster, with oak and bouclé to soften the raw ceiling.",
    materials: [["Travertine","Shopfront and counter"],["Rock texture","Arches and columns"],["Oak","Bar wall and TV walls"],["Bouclé","Chairs, in warm grey"],["Stone-look tiles","Floors"],["Circle mirrors","Feature walls"],["Stacked stone","The water wall"],["Galvanised ducts","The open ceiling"]],
    sheetTitles: ["Guest journey","Zoning and layout","Section D–D, the arched wall","Bar and water","Materials and finishes"]
  },
  ar: {
    title: "لا كاسا كافيه",
    tagline: "كراميل وحجر وضوء دافئ",
    sector: "ضيافة",
    type: "مقهى",
    location: "المملكة العربية السعودية",
    areaText: "نحو 175 م² على دورين، إضافة إلى التراسات",
    client: "الهوية البصرية من فريق التصميم في KAF",
    clientLabel: "العلامة",
    role: "الفكرة والتخطيط والتصميم الداخلي والإظهار ثلاثي الأبعاد والمخططات التنفيذية، بصفتي المصمم في KAF",
    tools: "AutoCAD و3ds Max وCorona Renderer",
    overview: [
      "مقهى حيّ على دورين خلف واجهة ضيقة. يضم الدور الأرضي البار والمطبخ وصالة جلوس طويلة، ويصعد درج مضاء إلى صالة أهدأ فيها جدار ماء حجري وتراس يطل على الشارع.",
      "جاءت الألوان من العلامة ومن مراجع العميل: درجات الكراميل والقهوة فوق الترافرتين واللياسة العاجية، مع البلوط ومقاعد البوكليه الناعمة، وسقف مكشوف كما هو."
    ],
    challenge: "وحدة بعرض 5.5 م وعمق يقارب 20 م، سُلّمت هيكلًا خرسانيًا بدرج خام، وكان عليها أن تبدو مفتوحة من الشارع وأن تمنح العلامة واجهة واضحة.",
    solution: "وُضع البار على بعد ثلثي العمق، فبقيت المنطقة المطلة على الشارع مفتوحة للجلوس وبقي المطبخ بعيدًا عن الأنظار. تمتد أقواس مضاءة على جدار ومرايا دائرية على الجدار المقابل لتوسيع الصالة، ويصبح الدرج عنصرًا مضاءً، ويتحول الدور الأول إلى صالة أهدأ بجدار ماء وتراس.",
    beforeIntro: "سُلّمت الوحدة هيكلًا خرسانيًا عاريًا ضمن صف جديد من المحلات: دوران ودرج خام وجدران من البلوك.",
    figures: [["175 م²","على دورين، مع تراس وجلسات على الرصيف"],["5.5 م","عرض الدور الأرضي، بعمق يقارب 20 م"],["2.60 م","ارتفاع الأقواس ذات الملمس الصخري في الصالة"]],
    journeyIntro: "يدخل الضيوف من الشارع إلى البار مباشرة، ثم يجلسون في الصالة الطويلة أو يصعدون إلى الصالة العلوية. الطاولات الأهدأ وجدار الماء والتراس في الدور الأول.",
    journey: [["الواجهة","شرائح ترافرتين وإطارات سوداء وطاولات على الرصيف تحت مظلتين."],["البار","الطلب عند الكاونتر الحجري تحت لافتة نيون."],["جدار الأقواس","أقواس بملمس صخري تحمل الشعار، مضاءة من الخلف."],["الدرج","درجات مضاءة من الأسفل تصعد إلى الدور الأول."],["الصالة العلوية","كراسي بوكليه حول جدار شبكي أسود وشاشة."],["جدار الماء","حجر وماء ونباتات قرب دورات المياه."]],
    materialsIntro: "تبدأ الألوان من الشعار، الكراميل والقهوة الداكنة، ومن مراجع العميل، فوق حجر دافئ ولياسة عاجية، مع البلوط والبوكليه لتلطيف السقف المكشوف.",
    materials: [["ترافرتين","الواجهة والكاونتر"],["ملمس صخري","الأقواس والأعمدة"],["بلوط","جدار البار وجدران الشاشات"],["بوكليه","الكراسي، بلون رمادي دافئ"],["بلاط بمظهر الحجر","الأرضيات"],["مرايا دائرية","الجدران المميزة"],["حجر مرصوص","جدار الماء"],["مجاري هواء مجلفنة","السقف المكشوف"]],
    sheetTitles: ["رحلة الضيف","توزيع المناطق والتخطيط","مقطع D–D، جدار الأقواس","البار والماء","الخامات والتشطيبات"]
  }
}
];
