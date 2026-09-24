/**
 * Ahmad's portfolio — theme, language, and motion
 * Native ES6+ only. No third-party libraries.
 */

const STORAGE_KEYS = {
  theme: "ahmad-theme",
  lang: "ahmad-lang",
};

const I18N = {
  en: {
    "meta.title": "Ahmad | Front-End Developer",
    "brand": "Ahmad",
    "nav.articles": "Articles",
    "nav.gallery": "Gallery",
    "nav.features": "Features",
    "nav.more": "More",
    "nav.testimonials": "Testimonials",
    "nav.team": "Collaborators",
    "nav.services": "Services",
    "nav.skills": "Skills",
    "nav.work": "How I Work",
    "nav.events": "Workshops",
    "nav.pricing": "Freelance Plans",
    "nav.videos": "Videos",
    "nav.stats": "Stats",
    "nav.contact": "Start a Project",
    "hero.title": "Welcome to Ahmad's World",
    "hero.subtitle":
      "I'm Ahmad, a front-end developer who builds clean, accessible interfaces. Here I share what I learn, what I ship, and how I think about the web.",
    "articles.title": "Articles",
    "articles.more": "Read More",
    "articles.1.title": "Accessible UI from Day One",
    "articles.1.body": "How Ahmad designs keyboard-friendly layouts, contrast, and semantics before the first visual polish.",
    "articles.2.title": "CSS That Grows With You",
    "articles.2.body": "A practical architecture Ahmad uses: custom properties, logical properties, and components that stay maintainable.",
    "articles.3.title": "JavaScript Without the Noise",
    "articles.3.body": "Small modules, clear state, and native APIs — the patterns Ahmad reaches for on real client work.",
    "articles.4.title": "Dark Mode Without a Flash",
    "articles.4.body": "Persisting theme choice, respecting prefers-color-scheme, and painting the right colors before first paint.",
    "articles.5.title": "RTL as a First-Class Layout",
    "articles.5.body": "Building bilingual pages with dir, lang, and logical CSS so Arabic and English feel equally native.",
    "articles.6.title": "Performance on a Budget",
    "articles.6.body": "Keeping 60fps with transform and opacity, lazy work via Intersection Observer, and no extra libraries.",
    "articles.7.title": "Design Systems in Practice",
    "articles.7.body": "Tokens, spacing, and reusable cards — how Ahmad turns a template into a consistent product language.",
    "articles.8.title": "Shipping Side Projects",
    "articles.8.body": "From idea to live URL: the checklist Ahmad follows to finish work instead of leaving it in drafts.",
    "gallery.title": "Gallery",
    "features.title": "What I Value",
    "features.quality.title": "Quality",
    "features.quality.body": "Ahmad ships interfaces that look sharp and hold up in production — tested, accessible, and easy to extend.",
    "features.time.title": "Delivery",
    "features.time.body": "Clear scope, honest timelines, and focused iterations so your product moves without wasted cycles.",
    "features.passion.title": "Craft",
    "features.passion.body": "Details matter: motion, spacing, copy, and the last 10% that make a site feel considered.",
    "features.more": "Learn More",
    "testimonials.title": "Client Notes",
    "t.1.role": "Product Manager",
    "t.1.body": "Ahmad turned a messy brief into a calm, fast website. Communication was clear and the UI felt premium.",
    "t.2.role": "Startup Founder",
    "t.2.body": "We hired Ahmad for a landing rebuild. Conversion improved, and the dark mode work was done properly.",
    "t.3.role": "Design Lead",
    "t.3.body": "Working with Ahmad is easy. He respects the design system and still finds smarter front-end solutions.",
    "t.4.role": "Agency Partner",
    "t.4.body": "Reliable, bilingual, and detail-oriented. Ahmad is the developer we recommend when the UI has to be right.",
    "t.5.role": "Marketing Director",
    "t.5.body": "The new pages Ahmad built load quickly and read well in both English and Arabic. Our team is happier shipping.",
    "t.6.role": "CTO",
    "t.6.body": "Clean markup, no library bloat, and animations that never fight the layout. Ahmad knows modern front-end.",
    "team.title": "People I Work With",
    "team.1.name": "Ahmad",
    "team.1.role": "Front-End Developer & site author",
    "team.2.name": "Layla Hassan",
    "team.2.role": "Product designer",
    "team.3.name": "Omar Saleh",
    "team.3.role": "Full-stack collaborator",
    "team.4.name": "Nour Ali",
    "team.4.role": "UX researcher",
    "team.5.name": "Karim Fadel",
    "team.5.role": "Motion & interaction",
    "team.6.name": "Hana Mostafa",
    "team.6.role": "Content & localization",
    "team.7.name": "Youssef Nabil",
    "team.7.role": "Backend partner",
    "team.8.name": "Sara Ibrahim",
    "team.8.role": "QA & accessibility",
    "services.title": "Services",
    "services.1": "Web Security",
    "services.2": "Debugging",
    "services.3": "Remote Delivery",
    "services.4": "Front-End Build",
    "services.5": "UI Design",
    "services.6": "Launch Support",
    "services.details": "Details",
    "skills.title": "Ahmad's Skills",
    "work.title": "How I Work",
    "work.1.title": "Discovery",
    "work.1.body": "Ahmad starts with goals, users, and constraints. We agree on scope, language needs, and what success looks like.",
    "work.2.title": "Architecture",
    "work.2.body": "Structure first: semantic HTML, CSS tokens, and a layout that already thinks in LTR and RTL.",
    "work.3.title": "Development",
    "work.3.body": "Build, refine, and ship. Performant motion, dark mode, and copy that sounds like you — in English and Arabic.",
    "events.title": "Next Workshop",
    "events.days": "Days",
    "events.hours": "Hours",
    "events.minutes": "Minutes",
    "events.seconds": "Seconds",
    "events.eventTitle": "Front-End Lab with Ahmad",
    "events.eventBody":
      "A live session where Ahmad walks through modern CSS, bilingual layouts, and how to ship a personal site that feels production-ready.",
    "events.email": "Enter your email",
    "events.subscribe": "Subscribe",
    "pricing.title": "Freelance Plans",
    "pricing.popular": "Most Requested",
    "pricing.perMonth": "Per Project",
    "pricing.choose": "Choose Plan",
    "pricing.basic.title": "Starter",
    "pricing.basic.1": "One-page landing",
    "pricing.basic.2": "Responsive layout",
    "pricing.basic.3": "Light / dark theme",
    "pricing.basic.4": "Basic SEO setup",
    "pricing.basic.5": "Email support",
    "pricing.pro.title": "Growth",
    "pricing.pro.1": "Multi-section site",
    "pricing.pro.2": "EN / AR language toggle",
    "pricing.pro.3": "Motion & micro-interactions",
    "pricing.pro.4": "Contact form wiring",
    "pricing.pro.5": "Priority revisions",
    "pricing.plus.title": "Partner",
    "pricing.plus.1": "Custom UI system",
    "pricing.plus.2": "Performance pass",
    "pricing.plus.3": "Accessibility review",
    "pricing.plus.4": "Ongoing iteration",
    "pricing.plus.5": "Direct Slack / WhatsApp",
    "videos.title": "Ahmad's Videos",
    "videos.list": "Latest Lessons",
    "videos.1": "Building a bilingual header",
    "videos.2": "CSS variables for theming",
    "videos.3": "Intersection Observer, explained",
    "videos.4": "Logical properties for RTL",
    "videos.5": "Forms that feel fast",
    "videos.6": "Card layouts that don't break",
    "videos.7": "Shipping your first portfolio",
    "videos.preview": "Intersection Observer, explained",
    "stats.title": "Ahmad in Numbers",
    "stats.clients": "Clients",
    "stats.projects": "Projects",
    "stats.countries": "Countries",
    "stats.hours": "Hours Coded",
    "contact.offerTitle": "Let's Build Together",
    "contact.offerBody":
      "Have a product, brand, or personal site in mind? Ahmad designs and develops modern front-end experiences — bilingual, fast, and ready for real users.",
    "contact.formTitle": "Start a Project",
    "contact.name": "Your name",
    "contact.email": "Your email",
    "contact.phone": "Your phone",
    "contact.message": "Tell Ahmad about your project",
    "contact.send": "Send",
    "footer.bio":
      "Ahmad is a front-end developer focused on clean HTML & CSS, thoughtful motion, and websites that work just as well in Arabic as in English.",
    "footer.l1": "Articles",
    "footer.l2": "Selected work",
    "footer.l3": "Workshops",
    "footer.l4": "Freelance plans",
    "footer.l5": "Get in touch",
    "footer.address": "Remote · Available worldwide",
    "footer.hours": "Working hours: 10:00 – 18:00",
    "footer.copy": "Made with <3 by Ahmad",
    "lang.switch": "عربي",
    "theme.toDark": "Switch to dark mode",
    "theme.toLight": "Switch to light mode",
    "lang.toAr": "Switch to Arabic",
    "lang.toEn": "Switch to English",
  },
  ar: {
    "meta.title": "أحمد | مطوّر واجهات أمامية",
    "brand": "أحمد",
    "nav.articles": "المقالات",
    "nav.gallery": "المعرض",
    "nav.features": "القيم",
    "nav.more": "المزيد",
    "nav.testimonials": "آراء العملاء",
    "nav.team": "شركاء العمل",
    "nav.services": "الخدمات",
    "nav.skills": "المهارات",
    "nav.work": "أسلوب العمل",
    "nav.events": "ورش العمل",
    "nav.pricing": "خطط العمل الحر",
    "nav.videos": "الفيديوهات",
    "nav.stats": "الأرقام",
    "nav.contact": "ابدأ مشروعاً",
    "hero.title": "أهلاً بك في عالم أحمد",
    "hero.subtitle":
      "أنا أحمد، مطوّر واجهات أمامية أبني تجارب واضحة وسهلة الاستخدام. هنا أشارك ما أتعلمه، وما أنجزه، وكيف أفكر في الويب.",
    "articles.title": "المقالات",
    "articles.more": "اقرأ المزيد",
    "articles.1.title": "واجهة متاحة من اليوم الأول",
    "articles.1.body": "كيف يصمم أحمد تخطيطات تدعم لوحة المفاتيح والتباين والدلالات قبل أي لمسة بصرية أخيرة.",
    "articles.2.title": "CSS ينمو مع مشروعك",
    "articles.2.body": "بنية عملية يعتمدها أحمد: متغيرات، خصائص منطقية، ومكوّنات تبقى سهلة الصيانة.",
    "articles.3.title": "جافاسكربت بلا ضوضاء",
    "articles.3.body": "وحدات صغيرة، حالة واضحة، وواجهات أصلية — الأنماط التي يستخدمها أحمد في أعمال العملاء.",
    "articles.4.title": "وضع داكن بلا وميض",
    "articles.4.body": "حفظ اختيار السمة، احترام تفضيل النظام، ورسم الألوان الصحيحة قبل أول عرض للصفحة.",
    "articles.5.title": "العربية ليست إضافة لاحقة",
    "articles.5.body": "بناء صفحات ثنائية اللغة عبر dir و lang والخصائص المنطقية حتى تبدو العربية والإنجليزية طبيعيتين.",
    "articles.6.title": "أداء دون مكتبات ثقيلة",
    "articles.6.body": "الحفاظ على 60 إطاراً بالثانية عبر transform و opacity، والعمل الكسول عبر Intersection Observer.",
    "articles.7.title": "نظام تصميم على أرض الواقع",
    "articles.7.body": "رموز، مسافات، وبطاقات قابلة لإعادة الاستخدام — كيف يحوّل أحمد قالباً إلى لغة منتج متسقة.",
    "articles.8.title": "إنهاء المشاريع الجانبية",
    "articles.8.body": "من الفكرة إلى رابط حي: قائمة أحمد لإنهاء العمل بدلاً من تركه في المسودات.",
    "gallery.title": "المعرض",
    "features.title": "ما أؤمن به",
    "features.quality.title": "الجودة",
    "features.quality.body": "أحمد يسلّم واجهات أنيقة وتصمد في الإنتاج: مختبرة، متاحة، وسهلة التوسّع.",
    "features.time.title": "الالتزام",
    "features.time.body": "نطاق واضح، مواعيد صادقة، وتكرارات مركّزة حتى يتحرك منتجك دون دورات ضائعة.",
    "features.passion.title": "الحِرفة",
    "features.passion.body": "التفاصيل تصنع الفرق: الحركة، المسافات، النصوص، واللمسة الأخيرة التي تجعل الموقع مدروساً.",
    "features.more": "المزيد",
    "testimonials.title": "كلمات العملاء",
    "t.1.role": "مدير منتج",
    "t.1.body": "حوّل أحمد موجزاً غير منظم إلى موقع هادئ وسريع. التواصل كان واضحاً والواجهة شعرت بالاحتراف.",
    "t.2.role": "مؤسس شركة ناشئة",
    "t.2.body": "تعاقدنا مع أحمد لإعادة بناء الصفحة الرئيسية. تحسّن التحويل، ونُفّذ الوضع الداكن بالطريقة الصحيحة.",
    "t.3.role": "قائدة تصميم",
    "t.3.body": "العمل مع أحمد سهل. يحترم نظام التصميم ويجد حلولاً أذكى في الواجهة الأمامية.",
    "t.4.role": "شريك في وكالة",
    "t.4.body": "موثوق، ثنائي اللغة، ودقيق. أحمد هو المطوّر الذي نرشّحه عندما يجب أن تكون الواجهة صحيحة.",
    "t.5.role": "مديرة تسويق",
    "t.5.body": "الصفحات التي بناها أحمد سريعة وتُقرأ جيداً بالإنجليزية والعربية. فريقنا أصبح أسعد عند الإطلاق.",
    "t.6.role": "مدير تقني",
    "t.6.body": "وسوم نظيفة، بلا مكتبات زائدة، وحركات لا تُفسد التخطيط. أحمد يفهم الواجهات الحديثة.",
    "team.title": "من أعمل معهم",
    "team.1.name": "أحمد",
    "team.1.role": "مطوّر واجهات ومؤلف هذا الموقع",
    "team.2.name": "ليلى حسن",
    "team.2.role": "مصممة منتجات",
    "team.3.name": "عمر صالح",
    "team.3.role": "شريك تطوير شامل",
    "team.4.name": "نور علي",
    "team.4.role": "باحثة تجربة مستخدم",
    "team.5.name": "كريم فاضل",
    "team.5.role": "حركة وتفاعل",
    "team.6.name": "هنا مصطفى",
    "team.6.role": "محتوى وتعريب",
    "team.7.name": "يوسف نبيل",
    "team.7.role": "شريك خلفية",
    "team.8.name": "سارة إبراهيم",
    "team.8.role": "جودة وإتاحة",
    "services.title": "الخدمات",
    "services.1": "أمان الويب",
    "services.2": "إصلاح الأعطال",
    "services.3": "عمل عن بُعد",
    "services.4": "بناء الواجهة",
    "services.5": "تصميم الواجهة",
    "services.6": "دعم الإطلاق",
    "services.details": "التفاصيل",
    "skills.title": "مهارات أحمد",
    "work.title": "كيف أعمل",
    "work.1.title": "الاستكشاف",
    "work.1.body": "يبدأ أحمد بالأهداف والمستخدمين والقيود. نتفق على النطاق واحتياج اللغة ومعنى النجاح.",
    "work.2.title": "البنية",
    "work.2.body": "الهيكل أولاً: HTML دلالي، رموز CSS، وتخطيط يفكّر بالاتجاهين من البداية.",
    "work.3.title": "التطوير",
    "work.3.body": "نبني ونحسّن ونطلق. حركة عالية الأداء، وضع داكن، ونصوص تشبه صوتك بالإنجليزية والعربية.",
    "events.title": "ورشة قادمة",
    "events.days": "أيام",
    "events.hours": "ساعات",
    "events.minutes": "دقائق",
    "events.seconds": "ثوانٍ",
    "events.eventTitle": "مختبر الواجهات مع أحمد",
    "events.eventBody":
      "جلسة مباشرة يشرح فيها أحمد CSS الحديث، التخطيط ثنائي اللغة، وكيف تطلق موقعاً شخصياً بمستوى إنتاج حقيقي.",
    "events.email": "أدخل بريدك الإلكتروني",
    "events.subscribe": "اشترك",
    "pricing.title": "خطط العمل الحر",
    "pricing.popular": "الأكثر طلباً",
    "pricing.perMonth": "لكل مشروع",
    "pricing.choose": "اختر الخطة",
    "pricing.basic.title": "انطلاقة",
    "pricing.basic.1": "صفحة هبوط واحدة",
    "pricing.basic.2": "تخطيط متجاوب",
    "pricing.basic.3": "وضع فاتح / داكن",
    "pricing.basic.4": "تهيئة أساسية لمحركات البحث",
    "pricing.basic.5": "دعم عبر البريد",
    "pricing.pro.title": "نمو",
    "pricing.pro.1": "موقع متعدد الأقسام",
    "pricing.pro.2": "تبديل إنجليزي / عربي",
    "pricing.pro.3": "حركة وتفاعلات دقيقة",
    "pricing.pro.4": "ربط نموذج تواصل",
    "pricing.pro.5": "تعديلات ذات أولوية",
    "pricing.plus.title": "شراكة",
    "pricing.plus.1": "نظام واجهة مخصص",
    "pricing.plus.2": "مراجعة أداء",
    "pricing.plus.3": "مراجعة إتاحة",
    "pricing.plus.4": "تطوير مستمر",
    "pricing.plus.5": "تواصل مباشر",
    "videos.title": "فيديوهات أحمد",
    "videos.list": "أحدث الدروس",
    "videos.1": "بناء ترويسة ثنائية اللغة",
    "videos.2": "متغيرات CSS للسمات",
    "videos.3": "شرح Intersection Observer",
    "videos.4": "خصائص منطقية لدعم RTL",
    "videos.5": "نماذج سريعة الاستجابة",
    "videos.6": "بطاقات لا تنكسر",
    "videos.7": "إطلاق أول معرض أعمال",
    "videos.preview": "شرح Intersection Observer",
    "stats.title": "أحمد بالأرقام",
    "stats.clients": "عملاء",
    "stats.projects": "مشاريع",
    "stats.countries": "دول",
    "stats.hours": "ساعات برمجة",
    "contact.offerTitle": "لنبنِ معاً",
    "contact.offerBody":
      "لديك منتج أو علامة أو موقع شخصي؟ أحمد يصمم ويطوّر تجارب واجهة حديثة — ثنائية اللغة، سريعة، وجاهزة للمستخدمين الحقيقيين.",
    "contact.formTitle": "ابدأ مشروعاً",
    "contact.name": "اسمك",
    "contact.email": "بريدك الإلكتروني",
    "contact.phone": "رقم هاتفك",
    "contact.message": "حدّث أحمد عن مشروعك",
    "contact.send": "إرسال",
    "footer.bio":
      "أحمد مطوّر واجهات يركّز على HTML و CSS النظيفين، وحركة مدروسة، ومواقع تعمل بالعربية كما تعمل بالإنجليزية.",
    "footer.l1": "المقالات",
    "footer.l2": "أعمال مختارة",
    "footer.l3": "ورش العمل",
    "footer.l4": "خطط العمل الحر",
    "footer.l5": "تواصل",
    "footer.address": "عن بُعد · متاح حول العالم",
    "footer.hours": "ساعات العمل: من 10:00 إلى 18:00",
    "footer.copy": "صُنع بـ <3 بواسطة أحمد",
    "lang.switch": "EN",
    "theme.toDark": "التبديل إلى الوضع الداكن",
    "theme.toLight": "التبديل إلى الوضع الفاتح",
    "lang.toAr": "التبديل إلى العربية",
    "lang.toEn": "التبديل إلى الإنجليزية",
  },
};

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getStored = (key, fallback) => {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
};

const setStored = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage may be blocked */
  }
};

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  setStored(STORAGE_KEYS.theme, theme);

  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;
  const lang = document.documentElement.lang === "ar" ? "ar" : "en";
  const labelKey = theme === "dark" ? "theme.toLight" : "theme.toDark";
  toggle.setAttribute("aria-label", I18N[lang][labelKey]);
  toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
};

const applyTranslations = (lang) => {
  const dict = I18N[lang] || I18N.en;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (value != null) el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const value = dict[el.dataset.i18nPlaceholder];
    if (value != null) el.setAttribute("placeholder", value);
  });

  document.querySelectorAll("[data-i18n-value]").forEach((el) => {
    const value = dict[el.dataset.i18nValue];
    if (value != null) el.setAttribute("value", value);
  });

  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.setAttribute("aria-label", lang === "ar" ? dict["lang.toEn"] : dict["lang.toAr"]);
  }

  const theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  applyTheme(theme);
};

const applyLanguage = (lang) => {
  const next = lang === "ar" ? "ar" : "en";
  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  setStored(STORAGE_KEYS.lang, next);
  applyTranslations(next);
};

const initThemeToggle = () => {
  const button = document.getElementById("theme-toggle");
  if (!button) return;

  button.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
  });
};

const initLanguageToggle = () => {
  const button = document.getElementById("lang-toggle");
  if (!button) return;

  button.addEventListener("click", () => {
    const next = document.documentElement.lang === "ar" ? "en" : "ar";
    applyLanguage(next);
  });
};

const initCountdown = () => {
  const daysEl = document.querySelector(".days");
  const hoursEl = document.querySelector(".hours");
  const minutesEl = document.querySelector(".minutes");
  const secondsEl = document.querySelector(".seconds");
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const pad = (n) => (n < 10 ? `0${n}` : `${n}`);
  const target = new Date("Dec 31, 2026 23:59:59").getTime();

  const tick = () => {
    const diff = target - Date.now();
    if (diff < 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      return;
    }
    daysEl.textContent = pad(Math.floor(diff / (1000 * 60 * 60 * 24)));
    hoursEl.textContent = pad(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
    minutesEl.textContent = pad(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)));
    secondsEl.textContent = pad(Math.floor((diff % (1000 * 60)) / 1000));
  };

  tick();
  setInterval(tick, 1000);
};

const startCount = (el) => {
  const goal = Number(el.dataset.goal);
  if (!goal) return;
  let current = 0;
  const step = Math.max(1, Math.ceil(goal / 60));
  const timer = setInterval(() => {
    current += step;
    if (current >= goal) {
      el.textContent = String(goal);
      clearInterval(timer);
      return;
    }
    el.textContent = String(current);
  }, 32);
};

const initScrollEffects = () => {
  const progressSpans = document.querySelectorAll(".the-progress span");
  const skillsSection = document.querySelector(".our-skills");
  const nums = document.querySelectorAll(".stats .number");
  const statsSection = document.querySelector(".stats");
  let statsStarted = false;

  const revealTargets = document.querySelectorAll(
    [
      ".articles .box",
      ".gallery .box",
      ".features .box",
      ".testimonials .box",
      ".team .box",
      ".services .box",
      ".work-steps .info .box",
      ".pricing .box",
      ".videos .holder",
      ".stats .box",
      ".events .info",
      ".discount .image",
      ".discount .form",
    ].join(", ")
  );

  revealTargets.forEach((el, index) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(index % 4) * 70}ms`;
  });

  const landingText = document.querySelector(".landing .text");
  const landingImage = document.querySelector(".landing .image");
  if (landingText) landingText.classList.add("reveal", "reveal-left");
  if (landingImage) landingImage.classList.add("reveal", "reveal-right");

  if (prefersReducedMotion()) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    progressSpans.forEach((span) => {
      span.style.width = span.dataset.width;
    });
    nums.forEach((num) => {
      num.textContent = num.dataset.goal;
    });
    return;
  }

  const onIntersect = (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = entry.target;

      if (target.classList.contains("reveal")) {
        target.classList.add("is-visible");
        observer.unobserve(target);
      }

      if (skillsSection && target === skillsSection) {
        progressSpans.forEach((span) => {
          span.style.width = span.dataset.width;
        });
        observer.unobserve(target);
      }

      if (statsSection && target === statsSection && !statsStarted) {
        statsStarted = true;
        nums.forEach((num) => startCount(num));
        observer.unobserve(target);
      }
    });
  };

  const observer = new IntersectionObserver(onIntersect, {
    threshold: 0.18,
    rootMargin: "0px 0px -8% 0px",
  });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  if (skillsSection) observer.observe(skillsSection);
  if (statsSection) observer.observe(statsSection);
};

document.addEventListener("DOMContentLoaded", () => {
  const storedTheme =
    getStored(STORAGE_KEYS.theme) ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const storedLang = getStored(STORAGE_KEYS.lang) || "en";

  applyTheme(storedTheme);
  applyLanguage(storedLang);
  initThemeToggle();
  initLanguageToggle();
  initCountdown();
  initScrollEffects();
});
