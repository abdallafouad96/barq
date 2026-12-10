/* Live copies of Barq's screens: the Android app on a phone and Barq for Windows on a PC, drawn in HTML.
   They follow the page's theme (html[data-theme]) and language (html[lang]), move by themselves (scenes), and answer
   taps and clicks like the apps. Texts are the apps' own English and Arabic strings. Used by the site's pages:
     var p = BarqLive.phone(hostElement), w = BarqLive.pc(hostElement);
     BarqLive.play(p, "share")  // a scene; BarqLive.stop(p)                                                        */
(function () {
  "use strict";
  var SRC = (document.currentScript && document.currentScript.src) || "";
  var ROOT = SRC.replace(/assets\/v3\/live\.js.*$/, "");
  var IMG = ROOT + "assets/v3/img/", LOGO = ROOT + "assets/img/logo.png";
  var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var STOP = { stop: true };

  function lang() { return document.documentElement.lang === "ar" ? "ar" : "en"; }

  /* ---------- texts (the apps' own strings) ---------- */
  var STR = {
    en: {
      downloads: "Downloads", browser: "Browser", devices: "Devices", settings: "Settings", search: "Search or paste a link",
      all: "All", videos: "Videos", archives: "Archives", torrents: "Torrents", other: "Other",
      t_prog: "In progress", t_wait: "Waiting", t_done: "Completed", today: "Today",
      s_dl: "Downloading", s_p: "Paused", s_ok: "Completed", s_w: "Waiting", sub: "Downloading {0} · ↓ {1}", idle: "{0} downloads",
      ago_now: "just now", ago: "{0} min. ago", peers: "{0} peers",
      v_views: "5.8M views · 16 years ago", v_sub: "Subscribe", v_like: "77K", v_share: "Share", v_save: "Save",
      sh_title: "Share", sh_copy: "Copy", sh_near: "Nearby", sh_msg: "Messages", sh_mail: "Email", sh_bt: "Bluetooth", sh_notes: "Notes", drop: "Barq Drop", gal: "Photos", gal_sel: "1 selected", gal_vid: "1 video · 84.6 MB",
      add: "Add to Barq", video: "Video", audio: "Audio only", quality: "Quality", best: "Best", start: "Start download", later: "Later",
      files_of: "{0} of {1} files · {2}", sel_all: "Select all", sel_none: "Select none", seq: "Sequential download", download: "Download", add_paused: "Add paused",
      my_pc: "My PC", relay: "Connected over the internet", st_dl: "Downloading", st_w: "Waiting", st_done: "Done", st_speed: "Speed",
      pause_all: "Pause all", resume_all: "Resume all", send_pc: "Send to the PC", send_hint: "Links to download on the PC", send_file: "Send a file",
      open_pc: "Open on PC", pc_dls: "PC downloads", copy: "Copy to phone", copying: "Copying {0}%", sent_pc: "The PC is downloading it",
      from_pc: "Received from the PC", open: "Open", in_app: "Try this in the app",
      w_tasks: "Tasks", w_file: "File", w_dls: "Downloads", w_view: "View", w_help: "Help",
      w_add: "Add URL", w_res: "Resume", w_stop: "Stop", w_stopall: "Stop All", w_del: "Delete", w_delc: "Delete Completed",
      w_opt: "Options", w_sch: "Scheduler", w_sq: "Start Queue", w_stq: "Stop Queue", w_grab: "Grabber", w_phone: "Phone",
      w_search: "Search downloads, or paste a link", w_all: "All", w_act: "Active", w_unf: "Unfinished", w_fin: "Finished", w_fail: "Failed",
      w_cats: "Categories", w_zip: "Compressed", w_doc: "Documents", w_mus: "Music", w_prg: "Programs", w_vid: "Video", w_gen: "General",
      w_name: "File Name", w_size: "Size", w_prog: "Progress", w_stat: "Status", w_left: "Time left", w_rate: "Transfer rate", w_cat: "Category", w_date: "Date added",
      w_dl: "Downloading", w_ok: "Complete", w_p: "Paused", w_sbar: "{0} download(s)   |   {1} active   |   {2}", w_idle: "idle",
      w_saveto: "Save to", w_newcat: "+ New category", w_other: "Another folder...", w_conns: "Connections", w_remember: "Remember this path for \"{0}\" category",
      w_desc: "Description (optional)", w_startd: "Start Download", w_onphone: "Download on phone", w_laterd: "Download Later", w_resume: "Resume supported",
      w_recv: "Receiving data...", w_avg: "Average", w_limit: "Speed limit", w_none: "None", w_when: "When done", w_nothing: "Nothing", w_pause: "Pause",
      w_bg: "In the background", w_showc: "Show connections", w_cancel: "Cancel", w_speedmin: "Speed - last minute",
      w_open: "Open", w_openf: "Open folder", w_send: "Send to phone (Barq Drop)", w_sending: "Sending to the phone", w_sent: "Sent to your phone",
      w_sec: "{0} sec", w_min: "{0} min {1} sec", w_index: "Index of /demo/movies", w_idx2: "Open movies by the Blender Foundation",
      // Android: browser, floating window, settings
      b_hint: "Search or enter address", b_start: "Search the web or open a link", b_latest: "Latest downloads", b_dlvid: "Download video",
      b_blocked: "{0} ads blocked", b_ad: "Ad", ov_left: "{0} left", ov_open: "Open Barq", ov_pause_all: "Pause all", ov_resume: "Resume paused", ov_more: "+{0} more",
      set_search: "Search settings", sec_dl: "Downloading", set_dls: "Downloads", sum_dls: "{0} at once · {1} connections per file", set_tor: "Torrents",
      tor_sum: "Speed, sharing, DHT and ports", sec_br: "Browsing and protection", set_brv: "Browser and video", ab_on: "Ad blocker on", ab_t: "Ad blocker and privacy",
      ab_sum: "Filter lists, site exceptions, statistics", sec_look: "Look and floating windows", appear: "Appearance", th_sys: "System", th_light: "Light", th_dark: "Dark",
      floating: "Floating windows", on: "On", cz: "Customize", cz_sum: "Motion, shapes, gestures, home",
      wifi: "Download on Wi-Fi only", wifi_d: "Pause downloads when only mobile data is available.", sched: "Schedule", sched_on: "Download only at set times",
      sched_d: "Downloads run only within this time", from: "From", until: "Until", conc: "Simultaneous downloads", conc_d: "How many files download at the same time.",
      conns: "Connections per file", theme: "Theme", amoled: "Pure black background", amoled_d: "Saves battery on OLED screens in dark mode.", accent: "Accent colour",
      // Windows: video, torrent, Barq Shield, the Classic look
      w_vtitle: "Download Video - Barq", w_va: "Video + Audio", w_ao: "Audio only", w_vo: "Video only (no sound)", w_fmt: "Format", w_bestav: "Best available",
      w_est: "Estimated size: about {0}", w_fname: "File name", w_browse: "Browse", w_subs: "Subtitles", w_langs: "Languages", w_download: "Download",
      w_ttitle: "Add Torrent - Barq", w_files: "{0} file(s) - {1}", w_hash: "Hash: ", w_free: "Free space: {0}", w_selall: "Select all", w_selnone: "Select none",
      w_selcount: "{0} of {1} files selected  -  {2}", w_prio: "Priority", w_normal: "Normal", w_high: "High", w_recvd: "Received from the phone",
      w_alldl: "All Downloads", w_grabp: "Grabber projects", w_queues: "Queues", w_mainq: "Main download queue", w_last: "Last Try...", w_rights: "Barq - All rights reserved",
      w_copyr: "© 2026 Abdullah Fouad",
      x_dl: "Download", x_shield: "Shield", x_dls: "Downloads", x_prot: "Protected", x_off: "Shield is off", x_bpage: "blocked on this page", x_btotal: "blocked in total",
      x_ads: "Ads", x_trk: "Trackers and privacy", x_hide: "Hide ad boxes in the page", x_pop: "Pop-up windows", x_yt: "YouTube ads", x_exp: "experimental",
      x_block: "Block an element", x_pause: "Pause on this site", x_dash: "Dashboard",
      n_site: "Daily Tech News", n_h: "New phones and laptops this week", n_p1: "A short look at what came out this week: prices, first impressions and what we liked.",
      n_p2: "The new models are faster and lighter, and the battery lasts a full day.", n_ad: "Advertisement",
      m_h: "Sintel (2010)", m_p: "An open movie by the Blender Foundation, free to share.", m_mag: "Magnet link", m_tor: "Torrent file",
      v_site: "Sintel - Open Movie by Blender Foundation", v_meta: "Blender · 14:48"
    },
    ar: {
      downloads: "التحميلات", browser: "المتصفح", devices: "أجهزتي", settings: "الإعدادات", search: "ابحث أو الصق رابطًا",
      all: "الكل", videos: "فيديوهات", archives: "ملفات مضغوطة", torrents: "تورنت", other: "أخرى",
      t_prog: "قيد التنفيذ", t_wait: "في الانتظار", t_done: "مكتملة", today: "اليوم",
      s_dl: "جارٍ التحميل", s_p: "متوقف", s_ok: "مكتمل", s_w: "في الانتظار", sub: "جارٍ تنزيل {0} · ↓ {1}", idle: "{0} تحميلات",
      ago_now: "الآن", ago: "منذ {0} د", peers: "{0} نظير",
      v_views: "5.8 مليون مشاهدة · منذ 16 سنة", v_sub: "اشتراك", v_like: "77 ألف", v_share: "مشاركة", v_save: "حفظ",
      sh_title: "مشاركة", sh_copy: "نسخ", sh_near: "مشاركة قريبة", sh_msg: "الرسائل", sh_mail: "البريد", sh_bt: "بلوتوث", sh_notes: "ملاحظات", drop: "برق دروب", gal: "الصور", gal_sel: "تم تحديد 1", gal_vid: "فيديو واحد · 84.6 MB",
      add: "إضافة إلى Barq", video: "فيديو", audio: "صوت فقط", quality: "الجودة", best: "الأفضل", start: "بدء التحميل", later: "لاحقاً",
      files_of: "{0} من {1} ملفات · {2}", sel_all: "تحديد الكل", sel_none: "إلغاء التحديد", seq: "التنزيل بالترتيب", download: "تحميل", add_paused: "إضافة متوقفة",
      my_pc: "حاسوبي", relay: "متصل عبر الإنترنت", st_dl: "يُحمَّل", st_w: "بالانتظار", st_done: "مكتملة", st_speed: "السرعة",
      pause_all: "إيقاف الكل مؤقتًا", resume_all: "استئناف الكل", send_pc: "إرسال إلى الحاسوب", send_hint: "روابط للتحميل على الحاسوب", send_file: "إرسال ملف",
      open_pc: "افتح على الحاسوب", pc_dls: "تحميلات الحاسوب", copy: "نقل إلى الهاتف", copying: "جارٍ النقل {0}%", sent_pc: "الحاسوب بيحمّله دلوقتي",
      from_pc: "وصل من الحاسوب", open: "فتح", in_app: "جرّبها في التطبيق",
      w_tasks: "المهام", w_file: "ملف", w_dls: "التحميلات", w_view: "عرض", w_help: "مساعدة",
      w_add: "إضافة رابط", w_res: "استئناف", w_stop: "إيقاف", w_stopall: "إيقاف الكل", w_del: "حذف", w_delc: "حذف المكتمل",
      w_opt: "خيارات", w_sch: "المجدول", w_sq: "تشغيل القائمة", w_stq: "إيقاف القائمة", w_grab: "الجامع", w_phone: "الهاتف",
      w_search: "ابحث في التحميلات، أو الصق رابطاً لتحميله", w_all: "الكل", w_act: "نشط", w_unf: "غير مكتملة", w_fin: "مكتملة", w_fail: "فشل",
      w_cats: "التصنيفات", w_zip: "مضغوطات", w_doc: "مستندات", w_mus: "موسيقى", w_prg: "برامج", w_vid: "فيديو", w_gen: "عام",
      w_name: "اسم الملف", w_size: "الحجم", w_prog: "التقدم", w_stat: "الحالة", w_left: "الوقت المتبقي", w_rate: "سرعة النقل", w_cat: "التصنيف", w_date: "تاريخ الإضافة",
      w_dl: "جارٍ التحميل", w_ok: "مكتمل", w_p: "متوقف مؤقتاً", w_sbar: "{0} تحميل   |   {1} نشط   |   {2}", w_idle: "خامل",
      w_saveto: "حفظ في", w_newcat: "+ تصنيف جديد", w_other: "مجلد آخر...", w_conns: "الاتصالات", w_remember: "تذكّر هذا المسار للتصنيف \"{0}\"",
      w_desc: "وصف (اختياري)", w_startd: "بدء التحميل", w_onphone: "تحميل على الهاتف", w_laterd: "تحميل لاحقاً", w_resume: "يدعم الاستئناف",
      w_recv: "جارٍ استلام البيانات...", w_avg: "المتوسط", w_limit: "حد السرعة", w_none: "بدون", w_when: "عند الانتهاء", w_nothing: "لا شيء", w_pause: "إيقاف مؤقت",
      w_bg: "في الخلفية", w_showc: "عرض الاتصالات", w_cancel: "إلغاء", w_speedmin: "السرعة - آخر دقيقة",
      w_open: "فتح", w_openf: "فتح المجلد", w_send: "إرسال إلى الهاتف (برق دروب)", w_sending: "جارٍ الإرسال إلى الهاتف", w_sent: "اتبعت للموبايل",
      w_sec: "{0} ث", w_min: "{0} د {1} ث", w_index: "Index of /demo/movies", w_idx2: "Open movies by the Blender Foundation",
      b_hint: "ابحث أو اكتب عنواناً", b_start: "ابحث في الويب أو افتح رابطاً", b_latest: "آخر التنزيلات", b_dlvid: "تحميل الفيديو",
      b_blocked: "{0} إعلان محظور", b_ad: "إعلان", ov_left: "متبقي {0}", ov_open: "افتح Barq", ov_pause_all: "إيقاف الكل مؤقتًا", ov_resume: "استئناف المتوقفة", ov_more: "+{0} أخرى",
      set_search: "ابحث في الإعدادات", sec_dl: "التنزيل", set_dls: "التحميلات", sum_dls: "{0} في وقت واحد · {1} اتصالات لكل ملف", set_tor: "التورنت",
      tor_sum: "السرعة والمشاركة وDHT والمنافذ", sec_br: "التصفح والحماية", set_brv: "المتصفح والفيديو", ab_on: "مانع الإعلانات يعمل", ab_t: "مانع الإعلانات والخصوصية",
      ab_sum: "قوائم الفلاتر، استثناءات المواقع، الإحصائيات", sec_look: "الشكل والنوافذ العائمة", appear: "المظهر", th_sys: "حسب النظام", th_light: "فاتح", th_dark: "داكن",
      floating: "النوافذ العائمة", on: "يعمل", cz: "التخصيص", cz_sum: "الحركة والأشكال والإيماءات والرئيسية",
      wifi: "التحميل عبر Wi-Fi فقط", wifi_d: "إيقاف التنزيل مؤقتًا عندما لا يتوفر إلا بيانات الجوال.", sched: "الجدولة", sched_on: "التحميل في أوقات محددة فقط",
      sched_d: "تعمل التنزيلات ضمن هذا الوقت فقط", from: "من", until: "إلى", conc: "عدد التحميلات المتزامنة", conc_d: "عدد الملفات التي تُنزَّل في وقت واحد.",
      conns: "عدد الاتصالات لكل ملف", theme: "السمة", amoled: "خلفية سوداء بالكامل", amoled_d: "يوفّر البطارية على شاشات OLED.", accent: "لون التمييز",
      w_vtitle: "تحميل فيديو - Barq", w_va: "فيديو + صوت", w_ao: "صوت فقط", w_vo: "فيديو فقط (بدون صوت)", w_fmt: "الصيغة", w_bestav: "أفضل جودة متاحة",
      w_est: "الحجم التقديري: حوالي {0}", w_fname: "اسم الملف", w_browse: "استعراض", w_subs: "الترجمة", w_langs: "اللغات", w_download: "تحميل",
      w_ttitle: "إضافة تورنت - Barq", w_files: "{0} ملف - {1}", w_hash: "البصمة: ", w_free: "المساحة المتاحة: {0}", w_selall: "تحديد الكل", w_selnone: "إلغاء التحديد",
      w_selcount: "{0} من {1} ملف محدد  -  {2}", w_prio: "الأولوية", w_normal: "عادية", w_high: "عالية", w_recvd: "وصل من الهاتف",
      w_alldl: "كل التحميلات", w_grabp: "مشاريع الجامع", w_queues: "القوائم", w_mainq: "قائمة التحميل الرئيسية", w_last: "آخر محاولة", w_rights: "Barq",
      w_copyr: "© 2026 عبدالله فؤاد",
      x_dl: "تحميل", x_shield: "الحماية", x_dls: "التحميلات", x_prot: "محمي", x_off: "الحماية متوقفة", x_bpage: "محجوب في هذه الصفحة", x_btotal: "محجوب إجمالاً",
      x_ads: "الإعلانات", x_trk: "المتتبعات والخصوصية", x_hide: "إخفاء مربعات الإعلانات في الصفحة", x_pop: "النوافذ المنبثقة", x_yt: "إعلانات يوتيوب", x_exp: "تجريبي",
      x_block: "حجب عنصر", x_pause: "إيقاف الحماية على هذا الموقع", x_dash: "لوحة التحكم",
      n_site: "أخبار التقنية اليوم", n_h: "موبايلات ولابتوبات جديدة الأسبوع ده", n_p1: "نظرة سريعة على اللي نزل الأسبوع ده: الأسعار، وأول انطباع، وعجبنا إيه.",
      n_p2: "الموديلات الجديدة أسرع وأخف، والبطارية بتكمّل يوم كامل.", n_ad: "إعلان",
      m_h: "Sintel (2010)", m_p: "فيلم مفتوح من مؤسسة Blender، مسموح بمشاركته.", m_mag: "رابط ماجنت", m_tor: "ملف تورنت",
      v_site: "Sintel - Open Movie by Blender Foundation", v_meta: "Blender · 14:48"
    }
  };
  function t(k, a) {
    var s = STR[lang()][k]; if (s == null) s = STR.en[k]; if (s == null) s = k;
    if (a) s = s.replace(/\{(\d)\}/g, function (_, i) { return a[i]; });
    return s;
  }

  /* ---------- small helpers ---------- */
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function wait(tok, ms) {
    return new Promise(function (res, rej) {
      setTimeout(function () { if (tok && tok.dead) rej(STOP); else res(); }, RM ? Math.min(ms, 250) : ms);
    });
  }
  function mb(v) { return v >= 1000 ? (v / 1024).toFixed(2) + " GB" : v >= 100 ? v.toFixed(1) + " MB" : v >= 1 ? v.toFixed(1) + " MB" : Math.round(v * 1024) + " KB"; }
  function bd(s) { return "<bdi>" + s + "</bdi>"; }
  function mb2(v) { return v >= 1000 ? (v / 1024).toFixed(2) + " GB" : v.toFixed(2) + " MB"; }
  function clock(s) { s = Math.max(0, Math.round(s)); var m = Math.floor(s / 60); return m + ":" + ("0" + (s % 60)).slice(-2); }
  function fit(box, inner, w) {
    function f() { var k = box.clientWidth / w; if (k > 0) inner.style.setProperty("--k", k.toFixed(5)); }
    f();
    if (window.ResizeObserver) new ResizeObserver(f).observe(box); else window.addEventListener("resize", f);
  }
  function clone(a) { return JSON.parse(JSON.stringify(a)); }
  function stamp(minAgo) {
    var d = new Date(Date.now() - minAgo * 60000), p = function (n) { return ("0" + n).slice(-2); };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  /* ---------- icons ---------- */
  var L = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  var ICONS = {
    dl: '<svg viewBox="0 0 24 24" ' + L + '><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    open: '<svg viewBox="0 0 24 24" ' + L + '><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5.5" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="12" cy="18.5" r="1.9"/></svg>',
    list: '<svg viewBox="0 0 24 24" ' + L + '><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    grid: '<svg viewBox="0 0 24 24" ' + L + '><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
    sort: '<svg viewBox="0 0 24 24" ' + L + '><path d="M4 7h16M7 12h10M10 17h4"/></svg>',
    search: '<svg viewBox="0 0 24 24" ' + L + '><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
    globe: '<svg viewBox="0 0 24 24" ' + L + '><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17"/></svg>',
    devices: '<svg viewBox="0 0 24 24" ' + L + '><rect x="3" y="5" width="13" height="10" rx="1.5"/><path d="M1.5 18h11"/><rect x="16.5" y="9" width="6" height="11" rx="1.5"/></svg>',
    gear: '<svg viewBox="0 0 24 24" ' + L + '><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" ' + L + ' stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.2 2.5 4.6 13.4a.6.6 0 0 0 .5 1h5.6l-1.2 7.1 8.6-10.9a.6.6 0 0 0-.5-1h-5.6z"/></svg>',
    share: '<svg viewBox="0 0 24 24" ' + L + '><path d="M14 5l6 6-6 6M20 11H10a6 6 0 0 0-6 6v1"/></svg>',
    like: '<svg viewBox="0 0 24 24" ' + L + '><path d="M7 10v10H4V10zM7 10l4-7a2 2 0 0 1 2.6 2.3L13 9h5.5a2 2 0 0 1 2 2.4l-1.4 7A2 2 0 0 1 17.1 20H7"/></svg>',
    save: '<svg viewBox="0 0 24 24" ' + L + '><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
    check: '<svg viewBox="0 0 24 24" ' + L + ' stroke-width="3"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    pc: '<svg viewBox="0 0 24 24" ' + L + '><rect x="3" y="4" width="18" height="12" rx="1.6"/><path d="M8 20h8M12 16v4"/></svg>',
    send: '<svg viewBox="0 0 24 24" ' + L + '><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/></svg>',
    clip: '<svg viewBox="0 0 24 24" ' + L + '><path d="M21 11.5 12.5 20a5 5 0 0 1-7-7L14 4.5a3.3 3.3 0 0 1 4.7 4.7L10.2 17.7a1.7 1.7 0 0 1-2.4-2.4L15.5 7.6"/></svg>',
    copy: '<svg viewBox="0 0 24 24" ' + L + '><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    link: '<svg viewBox="0 0 24 24" ' + L + '><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>',
    near: '<svg viewBox="0 0 24 24" ' + L + '><path d="M5 12a7 7 0 0 1 14 0M8.5 12a3.5 3.5 0 0 1 7 0"/><circle cx="12" cy="12" r="1"/></svg>',
    msg: '<svg viewBox="0 0 24 24" ' + L + '><path d="M4 5h16v11H9l-5 4z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" ' + L + '><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/></svg>',
    bt: '<svg viewBox="0 0 24 24" ' + L + '><path d="m7 7 10 10-5 4V3l5 4L7 17"/></svg>',
    note: '<svg viewBox="0 0 24 24" ' + L + '><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5 1.6 8.3a15.5 15.5 0 0 1 20.8 0z"/></svg>',
    signal: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 21h3v-4H2zM7 21h3v-8H7zM12 21h3V9h-3zM17 21h3V4h-3z"/></svg>',
    batt: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="3" width="10" height="19" rx="2"/><rect x="10" y="1" width="4" height="2.5" rx="1"/></svg>',
    torrent: '<svg viewBox="0 0 24 24" ' + L + '><circle cx="6" cy="6" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="12" cy="18" r="2.6"/><path d="M8.3 7.4 10.7 16M15.7 7.4 13.3 16M8.6 6h6.8"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm4.5 5.2v7.6a.6.6 0 0 0 .9.5l6-3.8a.6.6 0 0 0 0-1l-6-3.8a.6.6 0 0 0-.9.5z"/></svg>',
    min: '<svg viewBox="0 0 24 24" ' + L + ' stroke-width="1.4"><path d="M6 12h12"/></svg>',
    max: '<svg viewBox="0 0 24 24" ' + L + ' stroke-width="1.4"><rect x="6.5" y="6.5" width="11" height="11"/></svg>',
    x: '<svg viewBox="0 0 24 24" ' + L + ' stroke-width="1.4"><path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/></svg>',
    xb: '<svg viewBox="0 0 24 24" ' + L + '><path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/></svg>',
    down: '<svg viewBox="0 0 24 24" ' + L + '><path d="m6 9 6 6 6-6"/></svg>',
    updown: '<svg viewBox="0 0 24 24" ' + L + ' stroke-width="1.6"><path d="M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4"/></svg>',
    calc: '<svg viewBox="0 0 24 24" ' + L + ' stroke-width="1.6"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h1M12 11h1M16 11h0M8 15h1M12 15h1M8 18h1M12 18h1M16 15v3"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V9h5.5z"/></svg>',
    folder: '<svg viewBox="0 0 24 24" ' + L + '><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" ' + L + '><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    trashx: '<svg viewBox="0 0 24 24" ' + L + '><path d="M4 7h16M6 7l1 13h10l1-13M9 7V4h6v3M10 12l4 4M14 12l-4 4"/></svg>',
    stop: '<svg viewBox="0 0 24 24" ' + L + '><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" ' + L + '><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',
    phone: '<svg viewBox="0 0 24 24" ' + L + '><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5 4.5 5.4v5.8c0 4.7 3.2 8.9 7.5 10.3 4.3-1.4 7.5-5.6 7.5-10.3V5.4z"/><path d="m8.6 12.2 2.4 2.4 4.6-4.8" fill="none" stroke="var(--on-sh, #0b1633)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 24 24" ' + L + '><path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>',
    back: '<svg viewBox="0 0 24 24" ' + L + '><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" ' + L + '><path d="m9 6 6 6-6 6"/></svg>',
    up: '<svg viewBox="0 0 24 24" ' + L + '><path d="m6 15 6-6 6 6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" ' + L + '><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',
    auto: '<svg viewBox="0 0 24 24" ' + L + '><rect x="3" y="4.5" width="18" height="13" rx="2"/><path d="M12 7.5a3.5 3.5 0 0 0 0 7z" fill="currentColor"/><path d="M8 21h8"/></svg>',
    brush: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.7 3.3a1 1 0 0 0-1.4 0l-9.2 9.2 1.4 1.4 9.2-9.2a1 1 0 0 0 0-1.4zM7.5 14c-1.9 0-3.5 1.6-3.5 3.5 0 1.3-1 2-2 2.5 1 .6 2.4 1 3.5 1 2.5 0 5-1.6 5-4.5 0-1.4-1.2-2.5-3-2.5z"/></svg>',
    pip: '<svg viewBox="0 0 24 24" ' + L + '><rect x="3" y="5" width="18" height="14" rx="2"/><rect x="11.5" y="11" width="6.5" height="5" rx="1" fill="currentColor"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" ' + L + '><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
    node: '<svg viewBox="0 0 24 24" ' + L + '><circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="m8.2 10.9 7.6-3.8M8.2 13.1l7.6 3.8"/></svg>',
    power: '<svg viewBox="0 0 24 24" ' + L + ' stroke-width="2.4"><path d="M12 3v8"/><path d="M17.7 6.8a8 8 0 1 1-11.4 0"/></svg>',
    dlf: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 4h2v9.2l3.3-3.3 1.4 1.4L12 17 6.3 11.3l1.4-1.4 3.3 3.3zM5 19h14v2H5z"/></svg>',
    help: '<svg viewBox="0 0 24 24" ' + L + '><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h0"/></svg>',
    queue: '<svg viewBox="0 0 24 24" ' + L + '><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    tick: '<svg viewBox="0 0 24 24" ' + L + '><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    magnet: '<svg viewBox="0 0 24 24" ' + L + '><path d="M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4z"/><path d="M6 8h4M14 8h4"/></svg>'
  };
  function ic(n, s) { return ICONS[n].replace("<svg", '<svg width="' + (s || 20) + '" height="' + (s || 20) + '"'); }

  /* ---------- data shown in the copies ---------- */
  var PHONE_ITEMS = [
    { id: "sintel", name: "Sintel - Open Movie by Blender Foundation.mp4", kind: "video", size: 227.9, done: 0, speed: 0, state: "p" },
    { id: "bbb", name: "Big Buck Bunny", kind: "torrent", size: 263.6, done: 143.1, speed: 2.4, state: "dl", peers: 18 },
    { id: "tears", name: "tears_of_steel_720p.mov", kind: "video", size: 354.9, done: 354.9, state: "ok", thumb: "t_tears.webp", ago: 3 },
    { id: "py", name: "python-3.13.1-amd64.exe", kind: "exe", size: 27.4, done: 27.4, state: "ok", ago: 5 },
    { id: "trailer", name: "sintel_trailer-480p.mp4", kind: "video", size: 4.2, done: 4.2, state: "ok", thumb: "t_sintel.webp", ago: 8 },
    { id: "docs", name: "python-3.13-docs-pdf-a4.zip", kind: "zip", size: 19.8, done: 19.8, state: "ok", ago: 9 },
    { id: "7z", name: "7z2408-x64.exe", kind: "exe", size: 1.5, done: 1.5, state: "ok", ago: 12 }
  ];
  var QUALITIES = [["1080p", 412.6], ["720p", 227.9], ["480p", 98.4], ["360p", 48.2], ["240p", 24.5]];
  var PC_ITEMS = [
    { id: "tears", name: "tears_of_steel_720p.mov", kind: "video", size: 354.94, done: 202.3, speed: 11.11, state: "dl", cat: "w_vid", ago: 2 },
    { id: "py", name: "python-3.13.1-amd64.exe", kind: "exe", size: 27.36, done: 24.1, speed: 0.22, state: "dl", cat: "w_prg", ago: 3 },
    { id: "docs", name: "python-3.13-docs-pdf-a4.zip", kind: "zip", size: 19.83, done: 19.83, state: "ok", cat: "w_zip", ago: 4 },
    { id: "trailer", name: "sintel_trailer-480p.mp4", kind: "video", size: 4.17, done: 4.17, state: "ok", cat: "w_vid", ago: 5 },
    { id: "7z", name: "7z2408-x64.exe", kind: "exe", size: 1.55, done: 1.55, state: "ok", cat: "w_prg", ago: 6 }
  ];

  var ALL = [];         // every copy on the page
  function each(f) { ALL.forEach(f); }

  /* pieces of the settings screens */
  function setRow(icon, tint, title, sum, go) {
    return '<div class="srow"' + (go ? ' data-go="' + go + '"' : ' data-act="tile"') + '><span class="si ' + tint + '">' + ic(icon, 19) + '</span><div class="tx"><b data-t="' + title + '"></b>' +
      "<small" + (sum ? ' data-t="' + sum + '"' : ' class="sum-' + title + '"') + "></small></div>" + ic("chev", 18) + "</div>";
  }
  function setSw(k, title, desc) {
    return '<div class="ssw" data-act="sw" data-k="' + k + '"><div class="tx"><b data-t="' + title + '"></b><small data-t="' + desc + '"></small></div><i></i></div>';
  }
  function setStep(k, title, desc) {
    return '<div class="sst"><div class="tx"><b data-t="' + title + '"></b>' + (desc ? '<small data-t="' + desc + '"></small>' : "") + '</div><span class="stp"><em data-act="st" data-k="' + k + '" data-d="-1">−</em>' +
      '<b class="v-' + k + '"></b><em data-act="st" data-k="' + k + '" data-d="1">+</em></span></div>';
  }
  // a progress ring like the app's (the percentage, or the bolt, in the middle)
  function ring(p, size, pct, warn) {
    var r = 15, c = 2 * Math.PI * r, f = Math.max(0, Math.min(100, p || 0));
    return '<span class="ring' + (warn ? " warn" : "") + '" style="width:' + size + "px;height:" + size + 'px"><svg viewBox="0 0 36 36" width="' + size + '" height="' + size + '"><circle cx="18" cy="18" r="' + r + '" class="tr"/>' +
      '<circle cx="18" cy="18" r="' + r + '" class="fg" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + (c * (1 - f / 100)).toFixed(2) + '" transform="rotate(-90 18 18)"/></svg>' +
      (pct ? "<b>" + Math.floor(f) + "%</b>" : ic("bolt", Math.round(size * .5))) + "</span>";
  }
  // the app's colours for an accent (Theme.kt: every surface takes the accent's hue)
  var ACCENTS = [["#6EA8FF", "#2563EB"], ["#8B80FF", "#5B4BFF"], ["#34D399", "#0A7452"], ["#FB923C", "#C2410C"], ["#F472B6", "#BE185D"]];
  function hexRgb(x) { var n = parseInt(x.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function hueOf(x) {
    var c = hexRgb(x), r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    if (!d) return 0; var hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh *= 60; return hh < 0 ? hh + 360 : hh;
  }
  function hsv(hh, s, v, a) {
    var f = function (n) { var k = (n + hh / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); };
    var c = [f(5), f(3), f(1)].map(function (x) { return Math.round(x * 255); });
    return a == null ? "rgb(" + c.join(",") + ")" : "rgba(" + c.join(",") + "," + a + ")";
  }
  function palette(i, dark, amoled) {
    var A = ACCENTS[i] || ACCENTS[0], hh = hueOf(A[1]), T = function (s, v, a) { return hsv(hh, s, v, a); }, br = hexRgb(A[0]), dp = hexRgb(A[1]);
    if (dark) return { "--bg": amoled ? "#000" : T(.72, .094), "--surf": amoled ? T(.75, .11) : T(.70, .19), "--high": amoled ? T(.73, .19) : T(.66, .27),
      "--highest": amoled ? T(.71, .30) : T(.62, .36), "--outline": T(.69, 1, .25), "--tx": T(.08, 1), "--tx2": T(.19, .85), "--tx3": T(.23, .78), "--pri": A[0], "--acc": A[1],
      "--soft": "rgba(" + br.join(",") + ",.14)", "--glass": amoled ? "rgba(0,0,0,.78)" : T(.70, .19, .78), "--sheet": amoled ? T(.75, .11, .96) : T(.70, .21, .94) };
    return { "--bg": T(.055, .99), "--surf": "#fff", "--high": T(.09, .97), "--highest": T(.125, .94), "--outline": T(.70, .28, .08), "--tx": T(.70, .28), "--tx2": T(.37, .49),
      "--tx3": T(.34, .55), "--pri": A[1], "--acc": A[1], "--soft": "rgba(" + dp.join(",") + ",.12)", "--glass": "rgba(255,255,255,.8)", "--sheet": "rgba(255,255,255,.96)" };
  }

  /* =====================================================================================
     The phone (Android app)
     ===================================================================================== */
  function Phone(host, opt) {
    opt = opt || {};
    var self = this;
    this.kind = "phone";
    this.frame = h("div", "phone"); var scr = h("div", "phone-scr"); this.el = h("div", "and");
    scr.appendChild(this.el); this.frame.appendChild(scr); host.appendChild(this.frame);
    fit(scr, this.el, 360);
    this.start = opt.screen || "dl";
    this.build();
    this.reset();
    this.el.addEventListener("click", function (e) { self.onClick(e); });
    this.el.addEventListener("pointerdown", function (e) { if (e.isTrusted && self.onUser) self.onUser(); });
    ALL.push(this);
  }
  Phone.prototype.q = function (s) { return this.el.querySelector(s); };
  Phone.prototype.build = function () {
    var a = this.el;
    a.innerHTML =
      '<div class="a-sb"><span class="tm">9:41</span><span class="g"></span><span class="ic">' + ic("signal", 13) + ic("wifi", 13) + ic("batt", 13) + "</span></div>" +
      // the video app
      '<div class="a-scr a-vapp" data-s="vapp"><div class="a-player" style="background-image:url(' + IMG + 'f_sintel.webp)"><div class="ken"></div><div class="pl"><i></i></div></div>' +
      '<div class="a-vt"><b>Sintel - Open Movie by Blender Foundation</b><small data-t="v_views"></small></div>' +
      '<div class="a-chan"><span class="av"></span><span>Blender</span><span class="sub" data-t="v_sub"></span></div>' +
      '<div class="a-vacts"><span>' + ic("like", 15) + '<em data-t="v_like" style="font-style:normal"></em></span><span data-act="share">' + ic("share", 15) + '<em data-t="v_share" style="font-style:normal"></em></span><span>' + ic("save", 15) + '<em data-t="v_save" style="font-style:normal"></em></span></div>' +
      '<div class="a-ph" style="background:linear-gradient(135deg,#2a2a2e,#1a1a1c)"></div><div class="a-ph s"></div><div class="a-ph" style="height:90px"></div></div>' +
      // the phone's gallery (Barq Drop sends a file from here)
      '<div class="a-scr a-gal" data-s="gal"><div class="gh"><b data-t="gal"></b><span class="gs"><em data-t="gal_sel"></em><span class="gsh" data-act="galshare">' + ic("share", 20) + '</span></span></div><div class="gg">' +
      ["f_sintel", "t_tears", "f_town", "t_sintel", "", "f_town", "t_tears", "", "f_sintel", "", "t_sintel", "f_town"].map(function (x, i) {
        return '<span' + (i === 0 ? ' class="v" data-act="galpick"' : '') + ' style="' + (x ? 'background-image:url(' + IMG + x + '.webp)' : 'background:linear-gradient(' + (40 + i * 30) + 'deg,#3a4256,#1d2230)') + '">' + (i === 0 ? '<i>1:24</i>' : '') + '</span>';
      }).join("") + '</div></div>' +
      // downloads
      '<div class="a-scr a-dl" data-s="dl"><div class="a-head"><div class="g"><h5 data-t="downloads"></h5><small class="sub"></small></div>' +
      '<button class="a-icb" data-act="view" aria-label="view"></button><button class="a-icb" aria-label="sort">' + ic("sort", 20) + "</button></div>" +
      '<div class="a-search">' + ic("search", 18) + '<span data-t="search"></span></div><div class="a-chips"></div><div class="a-tabs"></div>' +
      '<div class="a-group" data-t="today"></div><div class="a-list"></div></div>' +
      // devices
      '<div class="a-scr a-dev" data-s="dev"><h5 data-t="devices"></h5>' +
      '<div class="a-card"><div class="a-pc"><span class="ic">' + ic("pc", 20) + '</span><div><b data-t="my_pc"></b><small data-t="relay"></small></div></div>' +
      '<div class="a-stats"><div><b class="n-dl">1</b><span data-t="st_dl"></span></div><div><b class="n-w">0</b><span data-t="st_w"></span></div><div><b class="n-ok">5</b><span data-t="st_done"></span></div><div><b class="n-sp">11.1</b><span data-t="st_speed"></span></div></div>' +
      '<div class="a-pills"><span>' + ic("pause", 12) + '<em data-t="pause_all" style="font-style:normal"></em></span><span>' + ic("play", 12) + '<em data-t="resume_all" style="font-style:normal"></em></span></div></div>' +
      '<div class="a-sub" data-t="send_pc"></div><div class="a-card" style="padding:10px"><div class="a-in"><span class="ph" data-t="send_hint"></span></div>' +
      '<div class="a-pills" style="margin-top:9px"><span>' + ic("clip", 12) + '<em data-t="send_file" style="font-style:normal"></em></span><span data-act="openpc" style="background:var(--acc);color:#fff">' + ic("pc", 12) + '<em data-t="open_pc" style="font-style:normal"></em></span></div></div>' +
      '<div class="a-sub" data-t="pc_dls"></div><div class="a-card a-pclist" style="padding:4px 10px"></div></div>' +
      // the browser: start page, then a video page whose ads the blocker removes
      '<div class="a-scr a-br" data-s="browser"><div class="br-top"><div class="br-addr" data-act="addr">' + ic("globe", 17) + '<span class="u"></span>' + ic("star", 17) + "</div>" +
      '<span class="br-tabs" data-act="tabs">1</span><span class="br-sh">' + ic("shield", 22) + '</span><span class="br-mo">' + ic("more", 18) + "</span></div>" +
      '<div class="br-start"><span class="logo">' + ic("bolt", 26) + '</span><b>Barq</b><small data-t="b_start"></small><div class="tiles">' +
      [["Y", "YouTube", "yt"], ["F", "Facebook", "fb"], ["I", "Instagram", "ig"], ["T", "TikTok", "tt"], ["X", "X", "x"], ["V", "Vimeo", "vm"]].map(function (x) {
        return '<span class="tile ' + x[2] + '" data-act="tile"><b>' + x[0] + "</b>" + x[1] + "</span>";
      }).join("") + '</div><div class="lt" data-t="b_latest"></div><div class="a-card br-last"></div></div>' +
      '<div class="br-page"><div class="pl" style="background-image:url(' + IMG + 'f_sintel.webp)"><div class="ken"></div><span class="bdl" data-act="bdl">' + ic("dl", 15) + '<em data-t="b_dlvid"></em></span></div>' +
      '<b class="vt" data-t="v_site"></b><small class="vm" data-t="v_meta"></small><div class="ad"><span data-t="b_ad"></span></div><div class="ln"></div><div class="ln s"></div>' +
      '<div class="ad"><span data-t="b_ad"></span></div><div class="ln"></div><div class="ad"><span data-t="b_ad"></span></div>' +
      '<div class="rel"><i style="background-image:url(' + IMG + 'f_town.webp)"></i><span></span></div><div class="rel"><i style="background-image:url(' + IMG + 't_tears.webp)"></i><span></span></div></div>' +
      '<div class="br-chip">' + ic("shield", 16) + "<span></span></div></div>" +
      // settings, and two of its pages
      '<div class="a-scr a-set" data-s="settings"><h5 data-t="settings"></h5><div class="a-search">' + ic("search", 18) + '<span data-t="set_search"></span></div>' +
      '<div class="lb" data-t="sec_dl"></div><div class="a-card grp">' + setRow("dlf", "f", "set_dls", "", "set_dl") + setRow("node", "v", "set_tor", "tor_sum") + "</div>" +
      '<div class="lb" data-t="sec_br"></div><div class="a-card grp">' + setRow("globe", "f", "set_brv", "ab_on") + setRow("shield", "p", "ab_t", "ab_sum") + "</div>" +
      '<div class="lb" data-t="sec_look"></div><div class="a-card grp">' + setRow("brush", "v", "appear", "", "set_look") + setRow("pip", "a", "floating", "on") + setRow("sliders", "f", "cz", "cz_sum") + "</div></div>" +
      '<div class="a-scr a-set sub" data-s="set_dl"><div class="hd"><button class="bk" data-go="settings">' + ic("back", 20) + '</button><h6 data-t="set_dls"></h6></div>' +
      '<div class="a-card grp">' + setSw("wifi", "wifi", "wifi_d") + "</div>" +
      '<div class="lb" data-t="sched"></div><div class="a-card grp">' + setSw("sched", "sched_on", "sched_d") +
      '<div class="tw"><span><small data-t="from"></small><b>01:00</b></span><span><small data-t="until"></small><b>07:00</b></span></div></div>' +
      '<div class="lb" data-t="sec_dl"></div><div class="a-card grp">' + setStep("conc", "conc", "conc_d") + setStep("conns", "conns", "") + "</div></div>" +
      '<div class="a-scr a-set sub" data-s="set_look"><div class="hd"><button class="bk" data-go="settings">' + ic("back", 20) + '</button><h6 data-t="appear"></h6></div>' +
      '<div class="lb" data-t="theme"></div><div class="a-card grp"><div class="ths">' +
      '<span data-act="th" data-v="">' + ic("auto", 22) + '<em data-t="th_sys"></em></span><span data-act="th" data-v="light">' + ic("sun", 22) + '<em data-t="th_light"></em></span>' +
      '<span data-act="th" data-v="dark">' + ic("moon", 22) + '<em data-t="th_dark"></em></span></div>' + setSw("amoled", "amoled", "amoled_d") + "</div>" +
      '<div class="lb" data-t="accent"></div><div class="a-card grp"><div class="sws">' +
      ["#6EA8FF", "#8B80FF", "#34D399", "#FB923C", "#F472B6"].map(function (c, i) { return '<span data-act="acc" data-i="' + i + '" style="background:' + c + '"></span>'; }).join("") +
      '<span data-act="acc" data-i="5" class="rb"></span></div></div></div>' +
      // dock and button
      '<div class="a-dock"><div class="bar"><button class="it" data-go="dl">' + ic("dl", 18) + '<span data-t="downloads"></span></button><button class="it" data-go="browser">' + ic("globe", 18) + '<span data-t="browser"></span></button>' +
      '<button class="it" data-go="dev">' + ic("devices", 18) + '<span data-t="devices"></span></button><button class="it" data-go="settings">' + ic("gear", 18) + '<span data-t="settings"></span></button></div>' +
      '<button class="a-fab" data-act="fab" aria-label="add">' + ic("plus", 22) + "</button></div>" +
      // the floating window over other apps: a capsule that shrinks to a bubble; a tap on the capsule opens the list
      '<div class="a-ov"><div class="ov-bub" data-act="ovbub"></div>' +
      '<div class="ov-cap" data-act="ovcap"><i class="fill"></i><span class="dl">' + ic("dlf", 20) + '</span><div class="tx"><b></b><span></span></div><span class="tg" data-act="ovtog"></span></div>' +
      '<div class="ov-list"><div class="hd" data-act="ovhd"><span class="rg"></span><b>Barq</b><span class="sp"></span>' + ic("up", 18) + "</div>" +
      '<div class="acts"><span data-act="ovtog" class="all"></span><span data-act="ovopen">' + ic("open", 15) + '<em data-t="ov_open"></em></span></div><div class="its"></div></div></div>' +
      '<div class="a-scrim" data-act="scrim"></div>' +
      '<div class="a-share"><div class="grab"></div><div class="lnk"><span class="th" style="background-image:url(' + IMG + 'f_sintel.webp)"></span><div><b>Sintel - Open Movie by Blender Foundation</b><small>video.example/watch?v=eRsGyueVLvQ</small></div></div>' +
      '<div class="apps"><div class="app barq" data-act="tobarq"><img src="' + LOGO + '" alt=""><span>Barq</span></div><div class="app" data-act="todrop"><img src="' + LOGO + '" alt="" style="filter:hue-rotate(150deg)"><span data-t="drop"></span></div>' +
      '<div class="app"><i>' + ic("copy", 22) + '</i><span data-t="sh_copy"></span></div><div class="app"><i>' + ic("near", 22) + '</i><span data-t="sh_near"></span></div>' +
      '<div class="app"><i>' + ic("msg", 22) + '</i><span data-t="sh_msg"></span></div><div class="app"><i>' + ic("mail", 22) + '</i><span data-t="sh_mail"></span></div>' +
      '<div class="app"><i>' + ic("bt", 22) + '</i><span data-t="sh_bt"></span></div><div class="app"><i>' + ic("note", 22) + '</i><span data-t="sh_notes"></span></div></div></div>' +
      '<div class="a-sheet vid"><div class="hd"><span class="bolt">' + ic("bolt", 14) + '</span><span data-t="add"></span></div>' +
      '<div class="a-media"><span class="th" style="background-image:url(' + IMG + 'f_sintel.webp)"></span><div><b>Sintel - Open Movie by Blender Foundation</b><small>Blender · 14:48</small></div></div>' +
      '<div class="a-seg"><span class="sg1"><em class="on" data-act="seg" data-t="video"></em><em data-act="seg" data-t="audio"></em></span><span class="sg2"><em class="on" data-act="seg">MP4</em><em data-act="seg">MKV</em></span></div>' +
      '<div class="a-q" data-t="quality"></div><div class="a-qs"></div>' +
      '<div class="a-btns"><button class="a-btn pri" data-act="startvid">' + ic("dl", 16) + '<span data-t="start"></span></button><button class="a-btn" data-act="later" data-t="later"></button></div></div>' +
      '<div class="a-sheet tor"><div class="hd"><span class="bolt">' + ic("bolt", 14) + '</span><span data-t="add"></span></div>' +
      '<div class="a-tor"><div class="lb" data-t="torrents"></div><b>Big Buck Bunny</b><small class="mono tf" style="color:var(--tx3)"></small>' +
      '<div class="sel"><span data-act="selall" data-t="sel_all"></span><span data-act="selnone" data-t="sel_none"></span></div>' +
      '<div class="tfiles"></div></div><div class="a-sw" data-act="seq"><span data-t="seq"></span><i></i></div>' +
      '<div class="a-btns"><button class="a-btn pri" data-act="starttor">' + ic("dl", 16) + '<span data-t="download"></span></button><button class="a-btn" data-act="torpaused" data-t="add_paused"></button></div></div>' +
      '<div class="a-notif"><img src="' + LOGO + '" alt=""><div class="tx"><b></b><span></span></div><span class="op" data-t="open"></span></div>' +
      '<div class="a-toast"></div><div class="m-touch"></div>';
    this.touch = this.q(".m-touch");
  };
  Phone.prototype.relabel = function () {
    var a = this.el;
    a.dir = lang() === "ar" ? "rtl" : "ltr";
    a.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = t(e.getAttribute("data-t")); });
    this.render();
  };
  Phone.prototype.reset = function (o) {
    o = o || {};
    this.items = clone(o.items || PHONE_ITEMS);
    this.view = "list"; this.cat = "all"; this.q_ = 0; this.tor = [true, true, true]; this.seq = false;
    this.pcItems = clone(PC_ITEMS).map(function (x) { x.copy = -1; return x; });
    this.typed = "";
    this.set = { wifi: false, sched: false, amoled: false, conc: 3, conns: 16, theme: "", acc: 0 };
    this.hideOverlays();
    this.ovShow(false);
    this.q(".a-notif").classList.remove("on");
    this.q(".a-gal").classList.remove("sel"); this.q(".a-gal .v").classList.remove("on"); this.shareHead(false);
    this.browse("start");
    this.retheme();
    this.show(o.screen || this.start);
    this.relabel();
  };
  Phone.prototype.hideOverlays = function () {
    ["a-scrim", "a-share", "a-sheet.vid", "a-sheet.tor"].forEach(function (c) { var e = this.q("." + c); if (e) e.classList.remove("on"); }, this);
  };
  Phone.prototype.show = function (s) {
    this.screen = s;
    this.el.querySelectorAll(".a-scr").forEach(function (e) { e.classList.toggle("on", e.getAttribute("data-s") === s); });
    this.q(".a-dock").style.display = s === "vapp" || s === "gal" ? "none" : "";
    this.q(".a-sb").classList.toggle("light", s === "vapp");
    var tab = /^set/.test(s) ? "settings" : s;
    this.el.querySelectorAll(".a-dock .it").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-go") === tab); });
    // the floating window shows over other apps and over Barq's browser
    if (s !== "vapp" && s !== "browser") this.ovShow(false);
  };
  /* the theme and accent the visitor picked inside the copy (Settings > Appearance), else the page's */
  Phone.prototype.retheme = function () {
    var s = this.set || {}, el = this.el;
    if (s.theme) el.setAttribute("data-theme", s.theme); else el.removeAttribute("data-theme");
    var dark = s.theme ? s.theme === "dark" : document.documentElement.getAttribute("data-theme") !== "light";
    var P = palette(s.acc, dark, s.amoled && dark), custom = s.acc || (s.amoled && dark);
    Object.keys(P).forEach(function (k) { if (custom) el.style.setProperty(k, P[k]); else el.style.removeProperty(k); });
  };
  /* the browser: "start" or "page" */
  Phone.prototype.browse = function (pg) {
    var b = this.q(".a-br"); if (!b) return;
    this.brPage = pg;
    b.classList.toggle("page", pg === "page");
    b.querySelectorAll(".ad").forEach(function (a) { a.classList.remove("gone"); });
    b.querySelector(".bdl").classList.remove("on");
    b.querySelector(".br-chip").classList.remove("on");
    this.q(".br-addr .u").textContent = pg === "page" ? "video.example/sintel" : t("b_hint");
    this.q(".br-addr").classList.toggle("typed", pg === "page");
  };
  Phone.prototype.loadPage = function (tok) {
    var self = this, u = this.q(".br-addr .u"), s = "video.example/sintel", i = 0;
    this.q(".br-addr").classList.add("typed");
    return new Promise(function (res, rej) {
      (function step() {
        if (tok && tok.dead) return rej(STOP);
        u.textContent = s.slice(0, i);
        if (i++ < s.length) setTimeout(step, RM ? 0 : 34); else res();
      })();
    }).then(function () {
      self.browse("page");
      var ads = self.el.querySelectorAll(".a-br .ad"), n = 0;
      ads.forEach(function (a, k) { setTimeout(function () { a.classList.add("gone"); n++; self.blocked(n); }, (RM ? 0 : 700) + k * (RM ? 0 : 260)); });
      setTimeout(function () { var d = self.q(".a-br .bdl"); if (self.brPage === "page") d.classList.add("on"); }, RM ? 0 : 1900);
    });
  };
  Phone.prototype.blocked = function (n) {
    var c = this.q(".br-chip"); c.querySelector("span").textContent = t("b_blocked", [n]); c.classList.add("on");
    var sh = this.q(".br-sh"); sh.classList.remove("hit"); void sh.offsetWidth; sh.classList.add("hit");
    clearTimeout(this._bc); this._bc = setTimeout(function () { c.classList.remove("on"); }, 3200);
  };
  /* the floating window */
  Phone.prototype.ovShow = function (on) {
    var o = this.q(".a-ov"); if (!o) return;
    this.ovOn = on; o.classList.toggle("on", !!on);
    clearTimeout(this._ovT);
    if (on) this.ovMode("cap");
  };
  Phone.prototype.ovMode = function (m) {
    var self = this, o = this.q(".a-ov");
    this.ovM = m; o.setAttribute("data-m", m);
    clearTimeout(this._ovT);
    // left alone for 5 seconds, the capsule shrinks to the bubble (OverlayContent.kt)
    if (m === "cap") this._ovT = setTimeout(function () { if (self.ovOn && self.ovM === "cap") self.ovMode("bub"); }, RM ? 5000 : 5000);
    this.paintOv();
  };
  Phone.prototype.paintOv = function () {
    if (!this.ovOn) return;
    var its = this.items.filter(function (x) { return x.ov; }), run = its.filter(function (x) { return x.state === "dl"; });
    if (!its.length) return;
    var size = its.reduce(function (s, x) { return s + x.size; }, 0), done = its.reduce(function (s, x) { return s + x.done; }, 0), pct = size ? done / size * 100 : 0;
    var sp = run.reduce(function (s, x) { return s + x.speed * (x.boost || 1); }, 0), eta = sp ? (size - done) / sp : 0, paused = !run.length, fin = its.every(function (x) { return x.state === "ok"; });
    var first = run[0] || its[0], o = this.q(".a-ov");
    o.classList.toggle("paused", paused && !fin); o.classList.toggle("fin", fin);
    o.querySelector(".ov-bub").innerHTML = ring(pct, 46, true, paused && !fin);
    var parts = [Math.floor(pct) + "%", fin ? t("s_ok") : paused ? t("s_p") : sp.toFixed(1) + " MB/s"];
    if (!paused && eta > 0) parts.push(t("ov_left", [clock(eta)]));
    if (its.length > 1) parts.push(t("ov_more", [its.length - 1]));
    o.querySelector(".ov-cap .fill").style.width = pct.toFixed(1) + "%";
    o.querySelector(".ov-cap b").textContent = first.name;
    o.querySelector(".ov-cap .tx span").innerHTML = bd(parts.join(" · "));
    o.querySelector(".ov-cap .tg").innerHTML = ic(paused ? "play" : "pause", 18);
    o.querySelector(".ov-list .rg").innerHTML = ring(pct, 26, false, paused && !fin);
    o.querySelector(".ov-list .sp").innerHTML = bd(paused ? t("s_p") : sp.toFixed(1) + " MB/s");
    o.querySelector(".ov-list .all").innerHTML = ic(paused ? "play" : "pause", 15) + "<em>" + t(paused ? "ov_resume" : "ov_pause_all") + "</em>";
    o.querySelector(".ov-list .its").innerHTML = its.slice(0, 3).map(function (x) {
      var p = x.done / x.size * 100, bits = [mb(x.done) + "/" + mb(x.size)];
      if (x.state === "p") bits.push(t("s_p")); else if (x.state === "dl") { bits.push((x.speed * (x.boost || 1)).toFixed(1) + " MB/s"); bits.push(t("ov_left", [clock((x.size - x.done) / Math.max(x.speed * (x.boost || 1), .1))])); }
      else bits = [mb(x.size), t("s_ok")];
      return '<div class="it">' + ring(p, 38, true, x.state === "p") + '<div class="tx"><b>' + esc(x.name) + "</b><span>" + bd(bits.join(" · ")) + '</span></div><span class="bt' + (x.state === "p" ? " go" : "") +
        '" data-act="ovit" data-id="' + x.id + '">' + ic(x.state === "p" ? "play" : x.state === "ok" ? "check" : "pause", 17) + "</span></div>";
    }).join("");
  };
  /* the settings values shown on the screens */
  Phone.prototype.paintSet = function () {
    var s = this.set;
    this.el.querySelectorAll(".ssw").forEach(function (e) { e.classList.toggle("on", !!s[e.getAttribute("data-k")]); });
    this.q(".a-set .tw").classList.toggle("on", s.sched);
    this.q(".v-conc").textContent = s.conc; this.q(".v-conns").textContent = s.conns;
    var a = this.q(".sum-set_dls"); if (a) a.textContent = t("sum_dls", [s.conc, s.conns]);
    var b = this.q(".sum-appear"); if (b) b.textContent = t(s.theme === "light" ? "th_light" : s.theme === "dark" ? "th_dark" : "th_sys");
    this.el.querySelectorAll('[data-act="th"]').forEach(function (e) { e.classList.toggle("on", e.getAttribute("data-v") === s.theme); });
    this.el.querySelectorAll('[data-act="acc"]').forEach(function (e) { e.classList.toggle("on", +e.getAttribute("data-i") === s.acc); });
    var last = this.q(".br-last");
    if (last) last.innerHTML = this.items.slice(0, 3).map(function (x) {
      var p = Math.floor(x.done / x.size * 100);
      return '<div class="lr"><span class="li ' + (x.kind === "torrent" ? "t" : "v") + '">' + ic(x.kind === "torrent" ? "dlf" : "film", 18) + '</span><div><b>' + esc(x.name) + "</b><small>" +
        (x.state === "dl" ? t("s_dl") + " " + p + "%" : x.state === "ok" ? t("s_ok") : t("s_p") + " " + p + "%") + "</small></div></div>";
    }).join("");
  };
  function catOf(x) { return x.kind === "video" ? "videos" : x.kind === "zip" ? "archives" : x.kind === "torrent" ? "torrents" : "other"; }
  Phone.prototype.render = function () {
    var self = this, it = this.items;
    var n = function (f) { return it.filter(f).length; };
    var dl = it.filter(function (x) { return x.state === "dl"; });
    var sp = dl.reduce(function (s, x) { return s + x.speed; }, 0);
    this.q(".a-dl .sub").textContent = dl.length ? t("sub", [dl.length, sp.toFixed(1) + " MB/s"]) : t("idle", [it.length]);
    this.q('[data-act="view"]').innerHTML = ic(this.view === "list" ? "grid" : "list", 20);
    var cats = [["all", it.length]].concat(["videos", "archives", "torrents", "other"].map(function (c) { return [c, n(function (x) { return catOf(x) === c; })]; }));
    this.q(".a-chips").innerHTML = cats.map(function (c) { return '<button class="a-chip' + (self.cat === c[0] ? " on" : "") + '" data-cat="' + c[0] + '">' + t(c[0]) + " <i>" + c[1] + "</i></button>"; }).join("");
    this.q(".a-tabs").innerHTML = '<span class="on">' + t("all") + '</span><span>' + t("t_prog") + " <b>" + n(function (x) { return x.state === "dl"; }) + "</b></span><span>" +
      t("t_wait") + " <b>" + n(function (x) { return x.state === "p" || x.state === "w"; }) + "</b></span><span>" + t("t_done") + " <b>" + n(function (x) { return x.state === "ok"; }) + "</b></span>";
    var list = this.q(".a-list"); list.classList.toggle("grid", this.view === "grid");
    var shown = it.filter(function (x) { return self.cat === "all" || catOf(x) === self.cat; });
    list.innerHTML = "";
    this.rows = {};
    shown.forEach(function (x) {
      var r = h("div", "a-row" + (x.thumb ? " has-img" : "")); r.setAttribute("data-id", x.id);
      var fi = x.thumb ? '<span class="a-fi v"><img src="' + IMG + x.thumb + '" alt=""></span>' :
        x.kind === "torrent" ? '<span class="a-fi p">' + ic("torrent", 20) + "</span>" :
        '<span class="a-fi ' + (x.kind === "exe" ? "f" : x.kind === "audio" ? "a" : "v") + '">' + (x.kind === "video" ? "MP4" : x.kind === "zip" ? "ZIP" : x.kind === "exe" ? "EXE" : "MP3") + "</span>";
      r.innerHTML = fi + '<span class="pct"></span><div class="tx"><div class="nm">' + esc(x.name) + '</div><div class="mt mono"></div></div>' +
        '<button class="a-act" data-act="row"></button><span class="a-more">' + ic("more", 18) + '</span><div class="bar"><i></i></div>';
      list.appendChild(r);
      self.rows[x.id] = r;
      self.paintRow(x);
    });
    this.renderDev();
    this.paintSet();
    this.paintOv();
    if (this.brPage !== "page" && !this.q(".br-addr").classList.contains("typed")) this.q(".br-addr .u").textContent = t("b_hint");
  };
  Phone.prototype.paintRow = function (x) {
    var r = this.rows && this.rows[x.id]; if (!r) return;
    var pct = x.size ? x.done / x.size * 100 : 0, m;
    if (x.state === "dl") m = '<span class="st-dl">' + t("s_dl") + "</span> · " + bd("↓ " + x.speed.toFixed(1) + " MB/s") + " · " + bd(clock((x.size - x.done) / Math.max(x.speed, .1))) + (x.peers ? " · " + t("peers", [x.peers]) : "");
    else if (x.state === "p") m = '<span class="st-p">' + t("s_p") + "</span> " + bd((x.done ? mb(x.done) : "0 B") + " / " + mb(x.size));
    else if (x.state === "w") m = '<span class="st-w">' + t("s_w") + "</span> " + bd("0 B / " + mb(x.size));
    else m = '<span class="st-ok">' + t("s_ok") + "</span> " + bd(mb(x.size)) + " · " + (x.ago ? t("ago", [x.ago]) : t("ago_now"));
    r.querySelector(".mt").innerHTML = m;
    r.querySelector(".pct").textContent = Math.floor(pct) + "%";
    var bar = r.querySelector(".bar"); bar.style.display = x.state === "ok" ? "none" : "";
    bar.firstChild.style.width = pct.toFixed(1) + "%";
    r.classList.toggle("paused", x.state === "p");
    var act = x.state === "dl" ? "pause" : x.state === "ok" ? (x.kind === "video" ? "play" : "open") : "play";
    var b = r.querySelector(".a-act"); if (b.getAttribute("data-i") !== act) { b.setAttribute("data-i", act); b.innerHTML = ic(act, 18); }
  };
  Phone.prototype.renderDev = function () {
    var self = this, box = this.q(".a-pclist"); if (!box) return;
    box.innerHTML = this.pcItems.slice(0, 4).map(function (x) {
      return '<div class="a-pcrow" data-pc="' + x.id + '"><span class="a-fi ' + (x.kind === "exe" ? "f" : "v") + '">' + (x.kind === "video" ? "MP4" : x.kind === "zip" ? "ZIP" : "EXE") + '</span>' +
        '<div class="tx"><div class="nm">' + esc(x.name) + '</div><div class="mt mono"></div></div><span class="cp" data-act="copy"></span></div>';
    }).join("");
    this.pcItems.slice(0, 4).forEach(function (x) { self.paintPc(x); });
    var a = this.pcItems, dl = a.filter(function (x) { return x.state === "dl"; });
    this.q(".n-dl").textContent = dl.length; this.q(".n-ok").textContent = a.filter(function (x) { return x.state === "ok"; }).length;
    this.q(".n-sp").textContent = dl.reduce(function (s, x) { return s + x.speed; }, 0).toFixed(1);
    var inp = this.q(".a-in");
    inp.classList.toggle("typed", !!this.typed);
    inp.innerHTML = this.typed ? esc(this.typed) + '<span class="car"></span>' : '<span class="ph">' + t("send_hint") + "</span>";
  };
  Phone.prototype.paintPc = function (x) {
    var r = this.q('[data-pc="' + x.id + '"]'); if (!r) return;
    var pct = Math.floor(x.done / x.size * 100);
    r.querySelector(".mt").innerHTML = x.state === "ok" ? "● " + t("s_ok") + " · " + bd(mb(x.size)) : '<span style="color:var(--pri)">● ' + t("s_dl") + " " + pct + "%</span>";
    var cp = r.querySelector(".cp");
    cp.classList.toggle("busy", x.copy >= 0 && x.copy < 100);
    cp.textContent = x.copy >= 100 ? "✓" : x.copy >= 0 ? t("copying", [Math.floor(x.copy)]) : x.state === "ok" ? t("copy") : "";
  };
  Phone.prototype.tick = function (dt) {
    var self = this;
    this.items.forEach(function (x) {
      if (x.state !== "dl") return;
      if (!x.base) x.base = x.speed || 2.4;
      x.speed = x.base * (0.85 + Math.random() * 0.3);
      x.done = Math.min(x.size, x.done + x.speed * dt * (x.boost || 1));
      if (x.done >= x.size) { x.state = "ok"; x.ago = 0; self.render(); if (self.onDone) self.onDone(x); }
      else self.paintRow(x);
    });
    this.paintOv();
    this.pcItems.forEach(function (x) {
      if (x.state === "dl") { x.done = Math.min(x.size, x.done + x.speed * dt); if (x.done >= x.size) x.state = "ok"; self.paintPc(x); }
      if (x.copy >= 0 && x.copy < 100) {
        x.copy = Math.min(100, x.copy + dt * 22); self.paintPc(x);
        if (x.copy >= 100) self.notify(t("from_pc"), x.name);
      }
    });
    var dl = this.items.filter(function (x) { return x.state === "dl"; }), sp = dl.reduce(function (s, x) { return s + x.speed; }, 0);
    var sub = this.q(".a-dl .sub"); if (sub) sub.textContent = dl.length ? t("sub", [dl.length, sp.toFixed(1) + " MB/s"]) : t("idle", [this.items.length]);
  };
  Phone.prototype.notify = function (title, text) {
    var n = this.q(".a-notif"), self = this;
    n.querySelector("b").textContent = title; n.querySelector(".tx span").textContent = text;
    n.classList.add("on"); clearTimeout(this._nt);
    this._nt = setTimeout(function () { n.classList.remove("on"); }, 3800);
  };
  Phone.prototype.toast = function (s) {
    var e = this.q(".a-toast"); e.textContent = s; e.classList.add("on"); clearTimeout(this._tt);
    this._tt = setTimeout(function () { e.classList.remove("on"); }, 2200);
  };
  Phone.prototype.renderQualities = function () {
    var self = this;
    this.q(".a-qs").innerHTML = QUALITIES.map(function (q, i) {
      return '<div class="a-qr' + (i === self.q_ ? " on" : "") + '" data-act="q" data-q="' + i + '"><span class="rd"></span><span>' + (i === 0 ? t("best") + " (" + q[0] + ")" : q[0]) + '</span><span class="sz mono">' + bd("~" + mb(q[1])) + "</span></div>";
    }).join("");
  };
  Phone.prototype.renderTorrent = function () {
    var f = [["Big Buck Bunny/Big Buck Bunny.en.srt", 0.0001], ["Big Buck Bunny/Big Buck Bunny.mp4", 263.3], ["Big Buck Bunny/poster.jpg", 0.3]], self = this;
    var on = f.filter(function (_, i) { return self.tor[i]; });
    this.q(".a-sheet.tor .tf").textContent = t("files_of", [on.length, f.length, mb(on.reduce(function (s, x) { return s + x[1]; }, 0))]);
    this.q(".tfiles").innerHTML = f.map(function (x, i) {
      return '<div class="a-check' + (self.tor[i] ? " on" : "") + '" data-act="tf" data-i="' + i + '"><span class="cb">' + ic("check", 12) + '</span><div>' + esc(x[0]) + '<small class="mono">' + (x[1] < .01 ? "140 B" : mb(x[1])) + "</small></div></div>";
    }).join("");
    this.q(".a-sw").classList.toggle("on", this.seq);
  };
  // what the share sheet is sharing: the video's page (from the video app) or a file (from the gallery)
  Phone.prototype.shareHead = function (file) {
    this.shareFile = file;
    this.q(".a-share .lnk").innerHTML = '<span class="th" style="background-image:url(' + IMG + 'f_sintel.webp)"></span><div>' +
      (file ? '<b>VID_20261205_1932.mp4</b><small data-t="gal_vid">' + t("gal_vid") + "</small>" : "<b>Sintel - Open Movie by Blender Foundation</b><small>video.example/watch?v=eRsGyueVLvQ</small>") + "</div>";
  };
  Phone.prototype.openSheet = function (which) {
    this.q(".a-scrim").classList.add("on");
    if (which === "share") this.q(".a-share").classList.add("on");
    if (which === "vid") { this.q_ = 0; this.renderQualities(); this.q(".a-sheet.vid").classList.add("on"); }
    if (which === "tor") { this.tor = [true, true, true]; this.seq = false; this.renderTorrent(); this.q(".a-sheet.tor").classList.add("on"); }
  };
  Phone.prototype.addItem = function (x, top) {
    this.items = this.items.filter(function (y) { return y.id !== x.id; });
    if (top === false) this.items.push(x); else this.items.unshift(x);
    if (this.cat !== "all" && catOf(x) !== this.cat) this.cat = "all";
    this.render();
  };
  Phone.prototype.onClick = function (e) {
    var b = e.target.closest("[data-act],[data-cat],[data-go]"); if (!b || !this.el.contains(b)) return;
    var act = b.getAttribute("data-act"), self = this;
    if (b.hasAttribute("data-cat")) { this.cat = b.getAttribute("data-cat"); this.render(); return; }
    if (b.hasAttribute("data-go")) { this.show(b.getAttribute("data-go")); this.paintSet(); return; }
    switch (act) {
      case "share": this.shareHead(false); this.openSheet("share"); break;
      case "galpick": b.classList.toggle("on"); this.q(".a-gal").classList.toggle("sel", b.classList.contains("on")); break;
      case "galshare": if (this.q(".a-gal.sel")) { this.shareHead(true); this.openSheet("share"); } break;
      case "scrim": this.hideOverlays(); break;
      case "tobarq": this.q(".a-share").classList.remove("on"); setTimeout(function () { self.openSheet("vid"); }, RM ? 0 : 250); break;
      case "todrop": this.hideOverlays(); this.toast(t("drop") + " → " + t("my_pc")); if (this.onDrop) this.onDrop(this.shareFile ? "VID_20261205_1932.mp4" : ""); break;
      case "q": this.q_ = +b.getAttribute("data-q"); this.renderQualities(); break;
      case "seg": b.parentNode.querySelectorAll("em").forEach(function (x) { x.classList.toggle("on", x === b); }); break;
      case "startvid": case "later":
        var q = QUALITIES[this.q_], audio = this.q(".sg1 em.on") !== this.q(".sg1 em");
        var ext = audio ? "m4a" : (this.q(".sg2 em.on").textContent === "MKV" ? "mkv" : "mp4");
        var it = { id: "share" + Date.now(), name: "Sintel - Open Movie by Blender Foundation" + (audio ? "" : " (" + q[0] + ")") + "." + ext, kind: audio ? "audio" : "video",
          size: audio ? 13.6 : q[1], done: 0, speed: 0, base: act === "later" ? 0 : 6.5, boost: this.fast ? 2.2 : 1, state: act === "later" ? "w" : "dl", thumb: audio ? null : "t_sintel.webp" };
        it.speed = it.base;
        this.items.forEach(function (y) { y.ov = false; });
        it.ov = act === "startvid";
        this.addItem(it);
        this.hideOverlays();
        if (act === "startvid" && (this.screen === "vapp" || this.screen === "browser")) this.ovShow(true);
        break;
      // the floating window: bubble > capsule > list, and back
      case "ovbub": this.ovMode("cap"); break;
      case "ovcap": this.ovMode("list"); break;
      case "ovhd": this.ovMode("cap"); break;
      case "ovtog":
        var its = this.items.filter(function (y) { return y.ov && y.state !== "ok"; }), run = its.some(function (y) { return y.state === "dl"; });
        its.forEach(function (y) { if (run) { y.state = "p"; y.speed = 0; } else { y.state = "dl"; y.speed = y.base || 3.2; } });
        if (this.ovM === "cap") this.ovMode("cap"); this.render(); break;
      case "ovit":
        var oid = b.getAttribute("data-id"), oi = this.items.filter(function (y) { return y.id === oid; })[0];
        if (oi && oi.state === "dl") { oi.state = "p"; oi.speed = 0; } else if (oi && oi.state === "p") { oi.state = "dl"; oi.speed = oi.base || 3.2; }
        this.render(); break;
      case "ovopen": this.ovShow(false); this.cat = "all"; this.show("dl"); this.render(); break;
      // the browser
      case "addr": if (this.brPage === "page") this.browse("start"); else this.loadPage(null); break;
      case "tabs": this.browse("start"); break;
      case "tile": this.toast(t("in_app")); break;
      case "bdl": this.openSheet("vid"); break;
      // settings
      case "sw": var k = b.getAttribute("data-k"); this.set[k] = !this.set[k]; if (k === "amoled") this.retheme(); this.paintSet(); break;
      case "st":
        var sk = b.getAttribute("data-k"), lim = sk === "conc" ? [1, 10] : [1, 32];
        this.set[sk] = Math.max(lim[0], Math.min(lim[1], this.set[sk] + +b.getAttribute("data-d"))); this.paintSet(); break;
      case "th": this.set.theme = b.getAttribute("data-v"); this.retheme(); this.paintSet(); break;
      case "acc":
        var ai = +b.getAttribute("data-i");
        if (ai > 4) this.toast(t("in_app")); else { this.set.acc = ai; this.retheme(); this.paintSet(); }
        break;
      case "view": this.view = this.view === "list" ? "grid" : "list"; this.render(); break;
      case "row":
        var id = b.closest(".a-row").getAttribute("data-id"), x = this.items.filter(function (y) { return y.id === id; })[0];
        if (!x) break;
        if (x.state === "dl") { x.state = "p"; x.speed = 0; }
        else if (x.state === "p" || x.state === "w") { x.state = "dl"; x.speed = x.base || 3.2; }
        else this.toast(t("in_app"));
        this.render(); break;
      case "fab": this.openSheet("tor"); break;
      case "tf": var i = +b.getAttribute("data-i"); this.tor[i] = !this.tor[i]; this.renderTorrent(); break;
      case "selall": this.tor = [true, true, true]; this.renderTorrent(); break;
      case "selnone": this.tor = [false, false, false]; this.renderTorrent(); break;
      case "seq": this.seq = !this.seq; this.renderTorrent(); break;
      case "starttor": case "torpaused":
        var sz = [0.0001, 263.3, 0.3].filter(function (_, k) { return self.tor[k]; }).reduce(function (s, v) { return s + v; }, 0) || 263.3;
        this.addItem({ id: "tor" + Date.now(), name: "Big Buck Bunny", kind: "torrent", size: sz, done: 0, base: act === "torpaused" ? 0 : 4.1, speed: act === "torpaused" ? 0 : 4.1, peers: 23, state: act === "torpaused" ? "p" : "dl" });
        this.hideOverlays(); break;
      case "openpc":
        if (this.typed) {
          this.pcItems.unshift({ id: "pc" + Date.now(), name: this.typed.split("/").pop() || "download", kind: "video", size: 652, done: 0, speed: 9.4, state: "dl", copy: -1 });
          this.typed = ""; this.renderDev(); this.toast(t("sent_pc"));
          if (this.onToPc) this.onToPc(this.pcItems[0]);
        } else this.typeLink("https://download.blender.org/demo/movies/Sintel.2010.720p.mkv", null);
        break;
      case "copy":
        var pid = b.closest(".a-pcrow").getAttribute("data-pc"), p = this.pcItems.filter(function (y) { return y.id === pid; })[0];
        if (p && p.state === "ok" && p.copy < 0) { p.copy = 0; this.paintPc(p); }
        break;
    }
  };
  Phone.prototype.typeLink = function (s, tok) {
    var self = this, i = 0;
    return new Promise(function (res, rej) {
      (function step() {
        if (tok && tok.dead) return rej(STOP);
        self.typed = s.slice(0, i); self.renderDev();
        if (i++ < s.length) setTimeout(step, RM ? 0 : 28); else res();
      })();
    });
  };
  // a finger moves to an element and taps it
  Phone.prototype.tap = function (tok, target) {
    var self = this;
    var el = typeof target === "string" ? this.q(target) : target;
    if (!el) return wait(tok, 10);
    var k = parseFloat(getComputedStyle(this.el).getPropertyValue("--k")) || 1;
    var ra = this.el.getBoundingClientRect(), rb = el.getBoundingClientRect();
    var x = (rb.left + rb.width / 2 - ra.left) / k, y = (rb.top + rb.height / 2 - ra.top) / k;
    var f = this.touch;
    if (!f.classList.contains("on")) { f.style.transition = "none"; f.style.left = (x + 40) + "px"; f.style.top = (y + 90) + "px"; void f.offsetWidth; f.style.transition = ""; }
    f.classList.add("on"); f.style.left = x + "px"; f.style.top = y + "px";
    return wait(tok, 620).then(function () {
      f.classList.remove("tap"); void f.offsetWidth; f.classList.add("tap");
      return wait(tok, 160);
    }).then(function () {
      el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      return wait(tok, 260);
    }).then(function () { f.classList.remove("on"); });
  };

  /* =====================================================================================
     The PC (Barq for Windows, Barq look)
     ===================================================================================== */
  // the toolbar: [string, icon, tile colour (Barq look), icon colour in the Classic look ("" = greyed out, as when nothing is selected)]
  var TB = [["w_add", "plus", "#3b82f6", "#2fbf71"], ["w_res", "play", "#10b981", ""], ["w_stop", "pause", "#f59e0b", ""], ["w_stopall", "stop", "#64748b", ""], ["w_del", "trash", "#ef4444", ""],
    ["w_delc", "trashx", "#dc2626", "#e0567c"], null, ["w_opt", "gear", "#ec4899", "#8b7cf6"], ["w_sch", "clock", "#a78bfa", "#a78bfa"], ["w_sq", "play", "#0ea5e9", "#2b8ce6"],
    ["w_stq", "stop", "#f97316", "#e5533d"], ["w_grab", "globe", "#6366f1", "#6f7df2"], ["w_phone", "phone", "#14b8a6", "#14b8a6"]];
  var PAGES = {
    movies: ["download.blender.org", "https://download.blender.org/demo/movies/"],
    video: ["video.example", "https://video.example/watch?v=sintel"],
    magnet: ["open-movies.example", "https://open-movies.example/sintel"],
    news: ["news.example.org", "https://news.example.org/"]
  };
  // the files of the Sintel torrent (sizes in MB)
  var TFILES = [["Sintel.de.srt", 1.61 / 1024], ["Sintel.en.srt", 1.48 / 1024], ["Sintel.es.srt", 1.52 / 1024], ["Sintel.fr.srt", 1.58 / 1024], ["Sintel.it.srt", 1.51 / 1024],
    ["Sintel.mp4", 123.25], ["Sintel.nl.srt", 1.50 / 1024], ["Sintel.pl.srt", 1.49 / 1024], ["Sintel.pt.srt", 1.53 / 1024], ["Sintel.ru.srt", 1.90 / 1024], ["poster.jpg", 45.2 / 1024]];
  var HASH = "08ADA5A7A6183AAE1E09D831DF6748D566095A10";
  var AUDIO = [["m4a", 13.6, "129 kbps · m4a"], ["opus", 16.9, "160 kbps · opus"], ["opus", 7.4, "70 kbps · opus"], ["m4a", 5.3, "49 kbps · m4a"]];
  function kb(v) { return v < 1 ? (v * 1024).toFixed(2) + " KB" : v.toFixed(2) + " MB"; }

  function Pc(host, opt) {
    opt = opt || {};
    var self = this;
    this.kind = "pc";
    this.frame = h("div", "pcwin"); this.el = h("div", "win");
    this.frame.appendChild(this.el); host.appendChild(this.frame);
    fit(this.frame, this.el, 1200);
    this.look = "barq";
    this.build(); this.reset(opt);
    this.el.addEventListener("click", function (e) { self.onClick(e); });
    this.el.addEventListener("contextmenu", function (e) { e.preventDefault(); var r = e.target.closest(".w-tr"); if (r) self.menuAt(r, e); });
    this.el.addEventListener("pointerdown", function (e) { if (e.isTrusted && self.onUser) self.onUser(); });
    ALL.push(this);
  }
  Pc.prototype.q = Phone.prototype.q;
  Pc.prototype.build = function () {
    var tb = TB.map(function (b) {
      return b ? '<button class="w-tb" data-act="' + b[0] + '"><i style="--tile:' + b[2] + ";--tc:" + (b[3] || "var(--c-dis)") + '">' + ic(b[1], 16) + '</i><span data-t="' + b[0] + '"></span></button>' : '<span class="w-sep"></span>';
    }).join("");
    var menus = '<span class="mn" data-t="w_tasks"></span><span class="mn" data-t="w_file"></span><span class="mn" data-t="w_dls"></span><span class="mn" data-t="w_view"></span><span class="mn" data-t="w_help"></span>';
    var sw = function (k) { return '<div class="tg"><span data-t="' + k + '"></span><i></i></div>'; };
    this.el.innerHTML =
      '<div class="w-title"><img src="' + LOGO + '" alt=""><span class="w-ttl">Barq 1.19.3</span>' + menus +
      '<span class="g"></span><span class="wc">' + ic("min", 16) + '</span><span class="wc">' + ic("max", 15) + '</span><span class="wc">' + ic("x", 16) + "</span></div>" +
      '<div class="w-mbar">' + menus + "</div>" +
      '<div class="w-tool">' + tb + '<div class="w-srch">' + ic("search", 16) + '<span data-t="w_search"></span></div><span class="w-ti">' + ic("down", 18) + '</span><span class="w-ti">' + ic("updown", 18) + '</span><span class="w-ti">' + ic("gear", 18) + "</span></div>" +
      '<div class="w-body"><div class="w-side"></div><div class="w-tab"><div class="w-th"></div><div class="w-rows"></div></div></div>' +
      '<div class="w-stat"></div>' +
      // a browser window, with Barq's extension next to the address
      '<div class="w-br off"><div class="tabs"><div class="tab"><span></span></div></div><div class="addr">' + ic("globe", 16) + '<span class="u"></span>' +
      '<span class="ext" data-act="ext" title="Barq"><img src="' + LOGO + '" alt=""></span></div><div class="pg"></div>' +
      '<div class="w-pop"><div class="ph"><img src="' + LOGO + '" alt=""><b>Barq DM</b></div><div class="pt"><span class="on" data-t="x_shield"></span><span data-t="x_dls"></span></div>' +
      '<div class="ps"><span class="pw" data-act="shpow">' + ic("power", 22) + '</span><div><b>news.example.org</b><small class="st"></small></div></div>' +
      '<div class="pc"><div><b class="n1">0</b><small data-t="x_bpage"></small></div><div><b class="n2">0</b><small data-t="x_btotal"></small></div></div>' +
      '<div class="pl">' + sw("x_ads") + sw("x_trk") + sw("x_hide") + sw("x_pop") + '</div><div class="pb"><span data-t="x_block"></span><span data-t="x_pause"></span></div></div></div>' +
      // the new download window
      '<div class="w-dlg info" style="left:340px;top:120px;width:520px"><div class="w-dhd"><span class="big">' + ic("film", 26) + '</span><div><b>Sintel.2010.1080p.mkv</b><small><bdi>1.10 GB</bdi> · <bdi>download.blender.org</bdi> · <span class="ok" data-t="w_resume"></span></small></div><span class="x" data-act="closeinfo">' + ic("xb", 18) + '</span></div>' +
      '<div class="w-dbd"><div class="w-lbl"><span data-t="w_saveto"></span><a data-t="w_newcat"></a></div><div class="w-chips"></div><div class="w-path"></div>' +
      '<div class="w-box"><span data-t="w_conns"></span><span class="sel">16 ▾</span><span class="cbx">' + ic("check", 10) + '</span><span class="rem"></span></div>' +
      '<div class="w-box" data-t="w_desc"></div><div class="w-btns"><button class="w-btn pri" data-act="startdl" data-t="w_startd"></button><button class="w-btn" data-act="onphone" data-t="w_onphone"></button><button class="w-btn" data-act="laterdl" data-t="w_laterd"></button></div></div></div>' +
      // the progress window
      '<div class="w-dlg prog" style="left:300px;top:96px;width:600px"><div class="w-dhd"><span class="big pi">' + ic("film", 26) + '</span><div><b class="pn"></b><small><span class="ok" data-t="w_recv"></span> · <span class="ok" data-t="w_resume"></span></small></div><span class="x" data-act="bg">' + ic("xb", 18) + '</span></div>' +
      '<div class="w-dbd"><div style="display:flex;align-items:flex-end;gap:14px"><span class="w-big pp">0%</span><span class="pz" style="color:var(--dim);font-size:13px"></span><span style="margin-inline-start:auto;font-size:13px"><span data-t="w_left"></span>  <b class="pl" style="font-weight:500"></b></span></div>' +
      '<div class="w-seg">' + new Array(17).join("<i><b></b></i>") + '</div>' +
      '<div class="w-graph"><span data-t="w_speedmin"></span><b class="ps"></b><svg viewBox="0 0 300 64" preserveAspectRatio="none"><path class="gf" fill="var(--pri)" fill-opacity=".18"/><path class="gl" fill="none" stroke="var(--pri)" stroke-width="2"/></svg></div>' +
      '<div class="w-cards"><div><span data-t="w_avg"></span><b class="pa"></b></div><div><span data-t="w_conns"></span><b>16 / 16</b></div><div><span data-t="w_limit"></span><b data-t="w_none"></b></div><div><span data-t="w_when"></span><b data-t="w_nothing"></b></div></div>' +
      '<div class="w-btns"><button class="w-btn pri" data-act="pauseprog"></button><button class="w-btn" data-act="bg" data-t="w_bg"></button><button class="w-btn" data-t="w_showc"></button><button class="w-btn red" data-act="bg" data-t="w_cancel"></button></div></div></div>' +
      // the video window
      '<div class="w-dlg vd" style="left:270px;top:44px;width:660px"><div class="w-wt"><img src="' + LOGO + '" alt=""><span data-t="w_vtitle"></span><span class="x" data-act="vdclose">' + ic("x", 16) + "</span></div>" +
      '<div class="vd-hd"><span class="th" style="background-image:url(' + IMG + 'f_sintel.webp)"></span><div><b>Sintel - Open Movie by Blender Foundation</b><small>Blender  -  14:48  -  video.example</small></div></div>' +
      '<div class="w-dbd"><div class="vd-r"><span class="rd" data-act="vmode" data-v="va"><i></i><em data-t="w_va"></em></span><span class="rd" data-act="vmode" data-v="ao"><i></i><em data-t="w_ao"></em></span>' +
      '<span class="rd" data-act="vmode" data-v="vo"><i></i><em data-t="w_vo"></em></span><span class="g"></span><span data-t="w_fmt"></span><span class="sel fmt"></span></div>' +
      '<div class="vd-list"></div><div class="vd-est"></div>' +
      '<div class="vd-f"><span class="lb" data-t="w_fname"></span><span class="in">Sintel - Open Movie by Blender Foundation</span></div>' +
      '<div class="vd-f"><span class="lb" data-t="w_saveto"></span><span class="in path">C:\\Users\\you\\Downloads\\Video</span><span class="w-btn sm" data-t="w_browse"></span></div>' +
      '<div class="vd-f"><span class="lb" data-t="w_subs"></span><span class="sel" style="width:190px"><em data-t="w_none"></em> ▾</span><span class="lb" style="width:auto;margin-inline-start:14px" data-t="w_langs"></span><span class="in" style="flex:none;width:96px">en</span></div>' +
      '<div class="w-btns"><button class="w-btn" data-act="vdclose" data-t="w_cancel"></button><button class="w-btn" data-act="vdlater" data-t="w_laterd"></button><button class="w-btn pri" data-act="vdstart" data-t="w_startd"></button></div></div></div>' +
      // the torrent window
      '<div class="w-dlg tr" style="left:280px;top:40px;width:640px"><div class="w-wt"><img src="' + LOGO + '" alt=""><span data-t="w_ttitle"></span><span class="x" data-act="trclose">' + ic("x", 16) + "</span></div>" +
      '<div class="w-dbd"><b class="tn">Sintel</b><small class="th"></small>' +
      '<div class="vd-f"><span class="in path">C:\\Users\\you\\Downloads\\Torrents</span><span class="w-btn sm" data-t="w_browse"></span><span class="fr"></span></div>' +
      '<div class="tr-sel"><span class="w-btn sm" data-act="trall" data-t="w_selall"></span><span class="w-btn sm" data-act="trnone" data-t="w_selnone"></span><span class="cnt"></span></div>' +
      '<div class="tr-tab"><div class="tr-h"><span></span><span data-t="w_file"></span><span data-t="w_size" class="r"></span><span data-t="w_prio"></span></div><div class="tr-rows"></div></div>' +
      '<div class="w-btns"><button class="w-btn" data-act="trclose" data-t="w_cancel"></button><button class="w-btn" data-act="trlater" data-t="w_laterd"></button><button class="w-btn pri" data-act="trstart" data-t="w_download"></button></div></div></div>' +
      '<div class="w-menu"><div data-t="w_open"></div><div data-t="w_openf"></div><hr><div class="snd" data-act="sendphone">' + ic("phone", 15) + '<span data-t="w_send"></span></div><hr><div data-t="w_del"></div></div>' +
      '<div class="w-toast"><img src="' + LOGO + '" alt=""><div><b></b><span></span></div></div>' +
      '<div class="m-cur"><svg width="22" height="30" viewBox="0 0 22 30"><path d="M2 2v22l6-5.5 4 9 4-1.8-4-8.7h8z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg></div>';
    this.cur = this.q(".m-cur");
  };
  Pc.prototype.relabel = function () {
    this.el.dir = lang() === "ar" ? "rtl" : "ltr";
    this.el.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = t(e.getAttribute("data-t")); });
    this.page(this.pg || "movies");
    this.render(); this.renderVd(); this.renderTor(); this.paintShield();
    var p = this.items && this.items.filter(function (y) { return y.id === this.progId; }, this)[0];
    this.q('[data-act="pauseprog"]').textContent = t(p && p.state !== "dl" ? "w_res" : "w_pause");
  };
  Pc.prototype.reset = function (o) {
    o = o || {};
    this.items = clone(o.items || PC_ITEMS);
    this.cat = "w_vid"; this.side = "all"; this.sel = null; this.graph = []; this.progId = null;
    this.vmode = "va"; this.vq = 0; this.tsel = TFILES.map(function () { return true; }); this.tprio = TFILES.map(function () { return 0; });
    this.shOn = !!o.shield;
    for (var i = 0; i < 40; i++) this.graph.push(4 + Math.random() * 3);
    ["w-dlg.info", "w-dlg.prog", "w-dlg.vd", "w-dlg.tr", "w-menu", "w-toast", "w-pop"].forEach(function (c) { this.q("." + c).classList.remove("on"); }, this);
    this.pg = o.page || "movies";
    this.q(".w-br").classList.toggle("off", !o.browser);
    this.look = "barq"; this.el.classList.remove("classic"); this.el.removeAttribute("data-theme");
    this.cur.classList.remove("on");
    clearInterval(this._shc);
    this.relabel();
  };
  /* the page in the browser window */
  Pc.prototype.page = function (pg) {
    this.pg = pg;
    var P = PAGES[pg], br = this.q(".w-br"), c = br.querySelector(".pg");
    br.setAttribute("data-pg", pg);
    br.querySelector(".tab span").textContent = P[0]; br.querySelector(".addr .u").textContent = P[1];
    var file = function (name, size, act, icon) { return '<div class="fl">' + ic(icon || "film", 18) + "<a" + (act ? ' data-act="' + act + '"' : "") + ">" + name + "</a><span>" + size + "</span></div>"; };
    if (pg === "movies") c.innerHTML = "<h6>" + t("w_index") + "</h6><p>" + t("w_idx2") + "</p>" + file("Sintel.2010.1080p.mkv", "1.1G", "getsintel") + file("Sintel.2010.720p.mkv", "652M") +
      file("tears_of_steel_1080p.mov", "584M") + file("big_buck_bunny_1080p_h264.mov", "691M") + file("ToS/", "-", null, "folder");
    else if (pg === "video") c.innerHTML = '<div class="vp"><div class="pl" style="background-image:url(' + IMG + 'f_sintel.webp)"><div class="ken"></div><span class="xdl" data-act="xdl">⬇&nbsp; ' +
      t("x_dl") + '</span><i class="bar"><b></b></i></div><h6>Sintel - Open Movie by Blender Foundation</h6><p>Blender · 5.8M views</p></div>';
    else if (pg === "magnet") c.innerHTML = "<h6>" + t("m_h") + "</h6><p>" + t("m_p") + "</p>" +
      file("magnet:?xt=urn:btih:" + HASH.toLowerCase() + "&amp;dn=Sintel", t("m_mag"), "getmag", "magnet") + file("Sintel.torrent", "24K", "getmag", "torrent");
    else c.innerHTML = '<div class="nw-top">' + t("n_site") + '</div><div class="nw"><div class="ad">' + t("n_ad") + "</div><h6>" + t("n_h") + "</h6><p>" + t("n_p1") +
      '</p><div class="ad">' + t("n_ad") + "</div><p>" + t("n_p2") + '</p><div class="ad">' + t("n_ad") + "</div></div>";
    c.setAttribute("dir", pg === "news" || pg === "magnet" ? (lang() === "ar" ? "rtl" : "ltr") : "ltr");
    br.classList.toggle("shon", !!this.shOn);
  };
  /* Barq Shield in the extension's window: on hides the ads; the counters count up */
  Pc.prototype.shield = function (on) {
    var self = this; this.shOn = on;
    this.q(".w-br").classList.toggle("shon", on);
    clearInterval(this._shc);
    if (on) { var n = 0; this._shc = setInterval(function () { n++; self.paintShield(n); if (n >= 10) clearInterval(self._shc); }, RM ? 5 : 80); }
    this.paintShield(on ? 0 : null);
  };
  Pc.prototype.paintShield = function (n) {
    var p = this.q(".w-pop"); if (!p) return;
    if (n != null) this.shN = n;
    var k = this.shOn ? (this.shN || 0) : 0;
    p.classList.toggle("off", !this.shOn);
    p.querySelector(".st").textContent = t(this.shOn ? "x_prot" : "x_off");
    p.querySelector(".n1").textContent = k; p.querySelector(".n2").textContent = 1274 + k;
  };
  /* the video window: what to download, the qualities with their sizes */
  Pc.prototype.renderVd = function () {
    var self = this, d = this.q(".w-dlg.vd"); if (!d) return;
    d.querySelectorAll(".rd").forEach(function (r) { r.classList.toggle("on", r.getAttribute("data-v") === self.vmode); });
    var ao = this.vmode === "ao", rows = ao ? [[t("w_bestav") + " (m4a)", AUDIO[0][1]]].concat(AUDIO.map(function (a) { return [a[2], a[1]]; }))
      : [[t("w_bestav") + " (1080p)", QUALITIES[0][1]]].concat(QUALITIES.slice(0, 4).map(function (q) { return [q[0], self.vmode === "vo" ? q[1] * .93 : q[1]]; }));
    if (this.vq >= rows.length) this.vq = 0;
    d.querySelector(".vd-list").innerHTML = rows.map(function (r, i) { return '<div class="vq' + (i === self.vq ? " on" : "") + '" data-act="vq" data-i="' + i + '"><span>' + r[0] + '</span><span class="sz">' + bd("~" + mb2(r[1])) + "</span></div>"; }).join("");
    d.querySelector(".fmt").textContent = (ao ? "m4a" : "mp4") + " ▾";
    d.querySelector(".vd-est").textContent = t("w_est", [mb2(rows[this.vq][1])]);
    this.vsize = rows[this.vq][1]; this.vlabel = ao ? "m4a" : rows[this.vq][0].replace(/^.*\((\d+p)\)$/, "$1");
  };
  /* the torrent window: the files, which ones, and their priority */
  Pc.prototype.renderTor = function () {
    var self = this, d = this.q(".w-dlg.tr"); if (!d) return;
    var total = TFILES.reduce(function (s, f) { return s + f[1]; }, 0), on = TFILES.filter(function (_, i) { return self.tsel[i]; }), sz = on.reduce(function (s, f) { return s + f[1]; }, 0);
    d.querySelector(".th").innerHTML = bd(t("w_files", [TFILES.length, mb2(total)])) + "  -  " + t("w_hash") + '<span class="hs">' + HASH + "</span>";
    d.querySelector(".fr").textContent = t("w_free", ["212.4 GB"]);
    d.querySelector(".cnt").innerHTML = bd(t("w_selcount", [on.length, TFILES.length, mb2(sz)]));
    d.querySelector(".tr-rows").innerHTML = TFILES.map(function (f, i) {
      return '<div class="tr-r' + (self.tsel[i] ? " on" : "") + '"><span class="cb" data-act="trck" data-i="' + i + '">' + ic("check", 11) + "</span><span>" + f[0] + '</span><span class="r">' + kb(f[1]) +
        '</span><span class="pr' + (self.tprio[i] ? " hi" : "") + '" data-act="trpr" data-i="' + i + '">' + t(self.tprio[i] ? "w_high" : "w_normal") + " ▾</span></div>";
    }).join("");
    this.tsize = sz;
  };
  Pc.prototype.setLook = function (look, theme) {
    this.look = look; this.el.classList.toggle("classic", look === "classic");
    if (theme) this.el.setAttribute("data-theme", theme); else this.el.removeAttribute("data-theme");
    this.render(); if (this.onLook) this.onLook(look, theme || "");
  };
  var KIND = { video: ["var(--vbg)", "var(--vfg)", ""], exe: ["#2563eb", "#fff", "EXE"], zip: ["#7c3aed", "#fff", "ZIP"], audio: ["#0e9f6e", "#fff", "MP3"], torrent: ["#0f9d58", "#fff", "TOR"], iso: ["#e95420", "#fff", "ISO"] };
  var FOLDER = '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M3.5 1.5h6l3 3v10h-9z" fill="none" stroke="var(--c-folder)" stroke-width="1.3"/></svg>';
  Pc.prototype.render = function () {
    var self = this, it = this.items, C = this.look === "classic", n = function (f) { return it.filter(f).length; };
    if (C) {
      var tr = function (cls, icon, key) { return '<div class="c-tr ' + cls + '">' + icon + "<span>" + t(key) + "</span></div>"; };
      var tw = '<i class="tw">◢</i>';
      this.q(".w-side").innerHTML = '<div class="c-hd">' + t("w_cats") + "</div>" + tr("sel", tw + FOLDER, "w_alldl") +
        ["w_zip", "w_doc", "w_mus", "w_prg", "w_vid"].map(function (k) { return tr("l2", FOLDER, k); }).join("") +
        tr("", '<i class="ci" style="color:var(--c-green)">' + ic("dl", 15) + "</i>", "w_unf") + tr("", '<i class="ci" style="color:var(--c-acc)">' + ic("tick", 15) + "</i>", "w_fin") +
        tr("", '<i class="ci" style="color:var(--c-acc)">' + ic("globe", 15) + "</i>", "w_grabp") + tr("", tw + '<i class="ci" style="color:var(--c-folder)">' + ic("queue", 15) + "</i>", "w_queues") +
        tr("l2", FOLDER, "w_mainq");
      this.q(".w-th").innerHTML = ["w_name", "", "w_size", "w_stat", "w_left", "w_rate", "w_last"].map(function (k, i) { return "<span" + (i === 1 ? ' class="q"' : "") + ">" + (i === 1 ? "Q" : t(k)) + "</span>"; }).join("");
    } else {
      var side = [["all", "w_all", "--c-all", it.length], ["act", "w_act", "--c-act", n(function (x) { return x.state === "dl"; })], ["unf", "w_unf", "--c-unf", n(function (x) { return x.state !== "ok"; })],
        ["fin", "w_fin", "--c-fin", n(function (x) { return x.state === "ok"; })], ["fail", "w_fail", "--c-fail", 0]];
      var cats = [["w_zip", "--c-zip"], ["w_doc", "--c-doc"], ["w_mus", "--c-mus"], ["w_prg", "--c-prg"], ["w_vid", "--c-vid"]];
      this.q(".w-side").innerHTML = side.map(function (s) { return '<div class="w-si' + (self.side === s[0] ? " on" : "") + '" data-side="' + s[0] + '"><i style="background:var(' + s[2] + ')"></i>' + t(s[1]) + "<b>" + s[3] + "</b></div>"; }).join("") +
        '<div class="w-cat">' + t("w_cats") + "</div>" + cats.map(function (c) { return '<div class="w-si"><i style="background:var(' + c[1] + ')"></i>' + t(c[0]) + "<b>" + n(function (x) { return x.cat === c[0]; }) + "</b></div>"; }).join("");
      this.q(".w-th").innerHTML = ["w_name", "w_size", "w_prog", "w_stat", "w_left", "w_rate", "w_cat", "w_date"].map(function (k, i) { return "<span" + ([4, 5, 7].indexOf(i) >= 0 ? ' class="r"' : "") + ">" + t(k) + "</span>"; }).join("");
    }
    var rows = this.q(".w-rows"); rows.innerHTML = ""; this.rows = {};
    var side2 = C ? "all" : this.side;
    it.filter(function (x) { return side2 === "all" || (side2 === "act" ? x.state === "dl" : side2 === "unf" ? x.state !== "ok" : side2 === "fin" ? x.state === "ok" : false); }).forEach(function (x) {
      var k = KIND[x.kind] || KIND.exe, r = h("div", "w-tr" + (self.sel === x.id ? " sel" : "")); r.setAttribute("data-id", x.id);
      var nm = '<span class="nm"><span class="w-fi" style="background:' + k[0] + ";color:" + k[1] + '">' + (k[2] || ic("film", 12)) + "</span><span>" + esc(x.name) + "</span></span>";
      r.innerHTML = C ? nm + '<span class="q">▤</span><span>' + mb2(x.size) + '</span><span class="st"></span><span class="lf"></span><span class="rt"></span><span class="dim">' + stamp(x.ago || 0) + "</span>"
        : nm + '<span class="r">' + mb2(x.size) + '</span><span class="w-pg"></span><span class="st"></span><span class="r lf"></span><span class="r rt"></span><span class="dim">' + t(x.cat) + '</span><span class="r dim">' + stamp(x.ago || 0) + "</span>";
      rows.appendChild(r); self.rows[x.id] = r; self.paintRow(x);
    });
    this.paintStatus();
    var chips = ["w_gen", "w_zip", "w_doc", "w_mus", "w_prg", "w_vid"];
    this.q(".w-chips").innerHTML = chips.map(function (c) { return '<span class="w-chip' + (self.cat === c ? " on" : "") + '" data-chip="' + c + '">' + t(c) + "</span>"; }).join("") + '<span class="w-chip">' + ic("file", 13) + t("w_other") + "</span>";
    this.q(".w-path").textContent = "C:\\Users\\you\\Downloads\\" + (this.cat === "w_gen" ? "" : STR.en[this.cat]);
    this.q(".w-dlg.info .rem").textContent = t("w_remember", [t(this.cat)]);
  };
  Pc.prototype.paintRow = function (x) {
    var r = this.rows && this.rows[x.id]; if (!r) return;
    var pct = x.done / x.size * 100, C = this.look === "classic";
    var pg = r.querySelector(".w-pg"); if (pg) pg.innerHTML = x.state === "ok" ? "" : "<i><b style=\"width:" + pct.toFixed(1) + '%"></b></i><em>' + Math.floor(pct) + "%</em>";
    var st = r.querySelector(".st");
    if (C) { st.className = "st"; st.textContent = x.state === "ok" ? t("w_ok") : pct.toFixed(2) + "%"; }
    else { st.className = "st " + (x.state === "dl" ? "dl" : x.state === "ok" ? "ok" : "ps"); st.textContent = t(x.state === "dl" ? "w_dl" : x.state === "ok" ? "w_ok" : "w_p"); }
    var left = (x.size - x.done) / Math.max(x.speed, .05);
    r.querySelector(".lf").textContent = x.state === "dl" ? (left < 60 ? t("w_sec", [Math.round(left)]) : t("w_min", [Math.floor(left / 60), Math.round(left % 60)])) : "";
    r.querySelector(".rt").textContent = x.state === "dl" ? (x.speed >= 1 ? x.speed.toFixed(2) + " MB/sec" : (x.speed * 1024).toFixed(2) + " KB/sec") : "";
  };
  Pc.prototype.paintStatus = function () {
    var dl = this.items.filter(function (x) { return x.state === "dl"; }), sp = dl.reduce(function (s, x) { return s + x.speed; }, 0);
    var sb = "<span>" + esc(t("w_sbar", [this.items.length, dl.length, dl.length ? sp.toFixed(2) + " MB/sec" : t("w_idle")])) + "</span>";
    this.q(".w-stat").innerHTML = this.look === "classic" ? "<span><b>" + t("w_copyr") + "</b>   |   " + t("w_rights") + '</span><span class="g"></span>' + sb
      : sb + '<span class="g"></span><span>Barq 1.19.3  ©  2026 Abdullah Fouad</span>';
  };
  Pc.prototype.openProg = function (id) {
    var x = this.items.filter(function (y) { return y.id === id; })[0]; if (!x) return;
    var k = KIND[x.kind] || KIND.exe, d = this.q(".w-dlg.prog");
    this.progId = id;
    d.querySelector(".pn").textContent = x.name;
    var pi = d.querySelector(".pi"); pi.style.background = k[0]; pi.style.color = k[1]; pi.innerHTML = k[2] ? "<b style=\"font:700 13px 'IBM Plex Mono',monospace\">" + k[2] + "</b>" : ic("film", 26);
    d.querySelector('[data-act="pauseprog"]').textContent = t(x.state === "dl" ? "w_pause" : "w_res");
    d.classList.add("on");
  };
  Pc.prototype.tick = function (dt) {
    var self = this, changed = false;
    this.items.forEach(function (x) {
      if (x.state !== "dl") return;
      var base = x.base || x.speed; x.speed = base * (0.88 + Math.random() * 0.24); if (!x.base) x.base = base;
      x.done = Math.min(x.size, x.done + x.speed * dt * (x.boost || 1));
      if (x.done >= x.size) { x.state = "ok"; changed = true; } else self.paintRow(x);
    });
    if (changed) this.render(); else this.paintStatus();
    var pr = this.q(".w-dlg.prog.on");
    if (pr && this.progId) {
      var x = this.items.filter(function (y) { return y.id === self.progId; })[0];
      if (x) {
        var pct = x.done / x.size * 100, sp = x.state === "dl" ? x.speed : 0;
        pr.querySelector(".pp").textContent = Math.floor(pct) + "%";
        pr.querySelector(".pz").textContent = mb2(x.done) + " / " + mb2(x.size);
        var left = (x.size - x.done) / Math.max(x.speed, .05);
        pr.querySelector(".pl").textContent = x.state === "dl" ? t("w_min", [Math.floor(left / 60), Math.round(left % 60)]) : "—";
        pr.querySelector(".ps").textContent = sp.toFixed(2) + " MB/sec";
        pr.querySelector(".pa").textContent = (x.base * 0.93).toFixed(2) + " MB/sec";
        pr.querySelectorAll(".w-seg b").forEach(function (b, i) { var f = Math.max(0, Math.min(1, pct / 100 * 16 - i + (i % 3) * 0.22 * Math.min(1, pct / 30))); b.style.width = (f * 100).toFixed(0) + "%"; });
        this.graph.push(sp); this.graph.shift();
        var mx = Math.max.apply(null, this.graph.concat([1])) * 1.15, pts = this.graph.map(function (v, i) { return (i * 300 / 39).toFixed(1) + "," + (64 - v / mx * 60).toFixed(1); });
        pr.querySelector(".gl").setAttribute("d", "M" + pts.join("L")); pr.querySelector(".gf").setAttribute("d", "M0,64L" + pts.join("L") + "L300,64Z");
      }
    }
  };
  Pc.prototype.toast = function (b, s, ms) {
    var e = this.q(".w-toast"); e.querySelector("b").textContent = b; e.querySelector("span").textContent = s; e.classList.add("on"); clearTimeout(this._tt);
    this._tt = setTimeout(function () { e.classList.remove("on"); }, ms || 2600);
  };
  Pc.prototype.menuAt = function (row, e) {
    var m = this.q(".w-menu"), k = parseFloat(getComputedStyle(this.el).getPropertyValue("--k")) || 1, ra = this.el.getBoundingClientRect();
    var rb = row.getBoundingClientRect();
    var x = e && e.clientX ? (e.clientX - ra.left) / k : (rb.left - ra.left) / k + 160, y = e && e.clientY ? (e.clientY - ra.top) / k : (rb.top - ra.top) / k + 20;
    if (lang() === "ar") x -= 200;
    m.style.left = x + "px"; m.style.top = y + "px"; m.classList.add("on");
    this.sel = row.getAttribute("data-id"); this.el.querySelectorAll(".w-tr").forEach(function (r) { r.classList.toggle("sel", r === row); });
  };
  Pc.prototype.add = function (x) { this.items.unshift(x); this.render(); return x; };
  Pc.prototype.onClick = function (e) {
    var b = e.target.closest("[data-act],[data-chip],[data-side],.w-tr"); var self = this;
    if (!e.target.closest(".w-menu")) this.q(".w-menu").classList.remove("on");
    if (!b || !this.el.contains(b)) return;
    if (b.classList.contains("w-tr")) { this.sel = b.getAttribute("data-id"); this.el.querySelectorAll(".w-tr").forEach(function (r) { r.classList.toggle("sel", r === b); }); return; }
    if (b.hasAttribute("data-chip")) { this.cat = b.getAttribute("data-chip"); this.render(); return; }
    if (b.hasAttribute("data-side")) { this.side = b.getAttribute("data-side"); this.render(); return; }
    var act = b.getAttribute("data-act"), i = +b.getAttribute("data-i");
    switch (act) {
      case "getsintel": this.q(".w-br").classList.add("off"); this.cat = "w_vid"; this.render(); this.q(".w-dlg.info").classList.add("on"); break;
      case "closeinfo": this.q(".w-dlg.info").classList.remove("on"); break;
      case "startdl": case "laterdl": case "onphone":
        this.q(".w-dlg.info").classList.remove("on");
        var x = this.add({ id: "sintel" + Date.now(), name: "Sintel.2010.1080p.mkv", kind: "video", size: 1126.4, done: 0, speed: act === "startdl" ? 6.5 : 0, base: act === "startdl" ? 6.5 : 0, boost: this.fast ? 4 : 1, state: act === "startdl" ? "dl" : "p", cat: this.cat, ago: 0 });
        if (act === "startdl") this.openProg(x.id);
        if (act === "onphone" && this.onPhone) this.onPhone(x);
        break;
      case "bg": this.q(".w-dlg.prog").classList.remove("on"); break;
      case "pauseprog":
        var p = this.items.filter(function (y) { return y.id === self.progId; })[0];
        if (p) { p.state = p.state === "dl" ? "p" : "dl"; if (p.state === "dl") p.speed = p.base; b.textContent = t(p.state === "dl" ? "w_pause" : "w_res"); this.render(); }
        break;
      case "sendphone":
        this.q(".w-menu").classList.remove("on");
        var s = this.items.filter(function (y) { return y.id === self.sel; })[0];
        this.toast(t("w_sending"), s ? s.name : "", 1800);
        if (this.onSend && s) this.onSend(s);
        setTimeout(function () { self.toast(t("w_sent"), s ? s.name : ""); }, RM ? 100 : 1900);
        break;
      case "w_add": this.page("movies"); this.q(".w-br").classList.remove("off"); break;
      // the extension: its window (Barq Shield), and its Download button over videos
      case "ext": this.q(".w-pop").classList.toggle("on"); this.paintShield(); break;
      case "shpow": this.shield(!this.shOn); break;
      case "xdl": this.q(".w-br").classList.add("off"); this.vmode = "va"; this.vq = 0; this.renderVd(); this.q(".w-dlg.vd").classList.add("on"); break;
      case "vmode": this.vmode = b.getAttribute("data-v"); this.vq = 0; this.renderVd(); break;
      case "vq": this.vq = i; this.renderVd(); break;
      case "vdclose": this.q(".w-dlg.vd").classList.remove("on"); break;
      case "vdstart": case "vdlater":
        this.q(".w-dlg.vd").classList.remove("on");
        var ao = this.vmode === "ao", st = act === "vdstart";
        this.add({ id: "vid" + Date.now(), name: "Sintel - Open Movie by Blender Foundation" + (ao ? ".m4a" : " (" + this.vlabel + ").mp4"), kind: ao ? "audio" : "video", size: this.vsize, done: 0,
          speed: st ? 7.2 : 0, base: st ? 7.2 : 0, state: st ? "dl" : "p", cat: ao ? "w_mus" : "w_vid", ago: 0 });
        break;
      // the torrent window
      case "getmag": this.q(".w-br").classList.add("off"); this.tsel = TFILES.map(function () { return true; }); this.tprio = TFILES.map(function () { return 0; }); this.renderTor(); this.q(".w-dlg.tr").classList.add("on"); break;
      case "trck": this.tsel[i] = !this.tsel[i]; this.renderTor(); break;
      case "trpr": this.tprio[i] = this.tprio[i] ? 0 : 1; this.renderTor(); break;
      case "trall": this.tsel = TFILES.map(function () { return true; }); this.renderTor(); break;
      case "trnone": this.tsel = TFILES.map(function () { return false; }); this.renderTor(); break;
      case "trclose": this.q(".w-dlg.tr").classList.remove("on"); break;
      case "trstart": case "trlater":
        this.q(".w-dlg.tr").classList.remove("on");
        var go = act === "trstart";
        this.add({ id: "tor" + Date.now(), name: "Sintel", kind: "torrent", size: this.tsize || 123.31, done: 0, speed: go ? 5.4 : 0, base: go ? 5.4 : 0, state: go ? "dl" : "p", cat: "w_vid", ago: 0 });
        break;
      default:
        if (act && act.indexOf("w_") === 0) { b.classList.add("hit"); setTimeout(function () { b.classList.remove("hit"); }, 300); }
    }
  };
  // the pointer moves to an element and clicks it (right = a right click)
  Pc.prototype.click = function (tok, target, right) {
    var self = this, el = typeof target === "string" ? this.q(target) : target;
    if (!el) return wait(tok, 10);
    var k = parseFloat(getComputedStyle(this.el).getPropertyValue("--k")) || 1;
    var ra = this.el.getBoundingClientRect(), rb = el.getBoundingClientRect();
    var x = (rb.left + Math.min(rb.width / 2, 60) - ra.left) / k, y = (rb.top + rb.height / 2 - ra.top) / k;
    var c = this.cur;
    if (!c.classList.contains("on")) { c.style.transition = "none"; c.style.left = (x + 120) + "px"; c.style.top = (y + 140) + "px"; void c.offsetWidth; c.style.transition = ""; }
    c.classList.add("on"); c.style.left = (x - 3) + "px"; c.style.top = (y - 3) + "px";
    return wait(tok, 760).then(function () {
      c.classList.remove("tap"); void c.offsetWidth; c.classList.add("tap");
      var ring = h("div", "m-ring"); ring.style.left = x + "px"; ring.style.top = y + "px"; self.el.appendChild(ring); setTimeout(function () { ring.remove(); }, 600);
      if (right) { var rr = el.getBoundingClientRect(); self.menuAt(el, { clientX: rr.left + rr.width * 0.3, clientY: rr.top + rr.height * 0.8 }); }
      else el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      return wait(tok, 250);
    });
  };
  Pc.prototype.hover = function (tok, target) {
    var el = typeof target === "string" ? this.q(target) : target; if (!el) return wait(tok, 10);
    var k = parseFloat(getComputedStyle(this.el).getPropertyValue("--k")) || 1, ra = this.el.getBoundingClientRect(), rb = el.getBoundingClientRect();
    this.cur.classList.add("on"); this.cur.style.left = ((rb.left + 40 - ra.left) / k) + "px"; this.cur.style.top = ((rb.top + rb.height / 2 - ra.top) / k) + "px";
    return wait(tok, 700).then(function () { el.classList.add("hl"); });
  };

  /* =====================================================================================
     Scenes: what each copy shows by itself. A scene stops when the visitor touches the copy.
     ===================================================================================== */
  var SCENES = {
    // Phone: share a video from another app to Barq, pick the quality, keep watching, open Barq
    share: async function (P, tok) {
      P.reset({ screen: "vapp" }); P.fast = true;
      await wait(tok, 1300);
      await P.tap(tok, '[data-act="share"]'); await wait(tok, 900);
      await P.tap(tok, ".a-share .barq"); await wait(tok, 1100);
      await P.tap(tok, '.a-qr[data-q="1"]'); await wait(tok, 700);
      await P.tap(tok, ".a-sheet.vid .a-btn.pri"); await wait(tok, 5900);   // the capsule, then by itself the bubble
      await P.tap(tok, ".ov-bub"); await wait(tok, 1300);
      await P.tap(tok, ".ov-cap .tx"); await wait(tok, 1800);
      await P.tap(tok, '.ov-list [data-act="ovopen"]'); await wait(tok, 2600);
    },
    // Phone: Barq's browser; the ad blocker clears the page, a video shows a download button
    browser: async function (P, tok) {
      P.reset({ screen: "browser" }); P.fast = true;
      await wait(tok, 1400);
      await P.tap(tok, ".br-addr"); P.q(".br-addr .u").textContent = "";
      await P.loadPage(tok); await wait(tok, 2400);
      await P.tap(tok, ".a-br .bdl"); await wait(tok, 1000);
      await P.tap(tok, '.a-qr[data-q="2"]'); await wait(tok, 700);
      await P.tap(tok, ".a-sheet.vid .a-btn.pri"); await wait(tok, 3600);
    },
    // Phone: Settings > Downloads: Wi-Fi only, a schedule, how many at once
    settings: async function (P, tok) {
      P.reset({ screen: "settings" });
      await wait(tok, 1300);
      await P.tap(tok, '.srow[data-go="set_dl"]'); await wait(tok, 900);
      await P.tap(tok, '.ssw[data-k="wifi"] i'); await wait(tok, 900);
      await P.tap(tok, '.ssw[data-k="sched"] i'); await wait(tok, 1300);
      await P.tap(tok, '[data-act="st"][data-k="conc"][data-d="1"]'); await wait(tok, 500);
      await P.tap(tok, '[data-act="st"][data-k="conc"][data-d="1"]'); await wait(tok, 1300);
      await P.tap(tok, '.a-set[data-s="set_dl"] .bk'); await wait(tok, 2200);
    },
    // Phone: Settings > Appearance: light or dark, and the accent colour that tints the whole app
    looks: async function (P, tok) {
      P.reset({ screen: "settings" });
      await wait(tok, 1000);
      await P.tap(tok, '.srow[data-go="set_look"]'); await wait(tok, 900);
      var dark = document.documentElement.getAttribute("data-theme") !== "light";
      await P.tap(tok, '[data-act="th"][data-v="' + (dark ? "light" : "dark") + '"]'); await wait(tok, 1500);
      await P.tap(tok, '[data-act="acc"][data-i="4"]'); await wait(tok, 1400);
      await P.tap(tok, '[data-act="acc"][data-i="2"]'); await wait(tok, 1400);
      await P.tap(tok, '[data-act="acc"][data-i="1"]'); await wait(tok, 1400);
      await P.tap(tok, '[data-act="th"][data-v=""]'); await wait(tok, 900);
      await P.tap(tok, '[data-act="acc"][data-i="0"]'); await wait(tok, 1600);
    },
    // Phone: the list, the categories, the grid view, pause and resume
    list: async function (P, tok) {
      P.reset({ screen: "dl" });
      await wait(tok, 1400);
      await P.tap(tok, '[data-cat="videos"]'); await wait(tok, 1300);
      await P.tap(tok, '[data-act="view"]'); await wait(tok, 2200);
      await P.tap(tok, '[data-act="view"]'); await wait(tok, 900);
      await P.tap(tok, '[data-cat="all"]'); await wait(tok, 1000);
      await P.tap(tok, '.a-row[data-id="bbb"] .a-act'); await wait(tok, 1300);
      await P.tap(tok, '.a-row[data-id="bbb"] .a-act'); await wait(tok, 1800);
    },
    // Phone: a torrent, choose its files
    torrent: async function (P, tok) {
      P.reset({ screen: "dl" });
      await wait(tok, 1000);
      await P.tap(tok, '[data-act="fab"]'); await wait(tok, 1100);
      await P.tap(tok, '.a-check[data-i="2"]'); await wait(tok, 700);
      await P.tap(tok, '.a-check[data-i="0"]'); await wait(tok, 700);
      await P.tap(tok, '[data-act="seq"]'); await wait(tok, 800);
      await P.tap(tok, '[data-act="starttor"]'); await wait(tok, 3000);
    },
    // Phone: the PC in the phone; send it a link, copy a finished file to the phone
    devices: async function (P, tok) {
      P.reset({ screen: "dev" });
      await wait(tok, 1200);
      await P.typeLink("https://download.blender.org/demo/movies/Sintel.2010.720p.mkv", tok); await wait(tok, 500);
      await P.tap(tok, '[data-act="openpc"]'); await wait(tok, 1600);
      await P.tap(tok, '.a-pcrow:nth-child(3) .cp'); await wait(tok, 6500);
    },
    // PC: a download in the browser goes to Barq
    catch: async function (W, tok) {
      W.reset({ browser: true }); W.fast = false;
      await wait(tok, 1200);
      await W.click(tok, '[data-act="getsintel"]'); await wait(tok, 1300);
      await W.click(tok, '[data-chip="w_vid"]'); await wait(tok, 600);
      await W.click(tok, '[data-act="startdl"]'); await wait(tok, 4200);
      await W.click(tok, '.w-dlg.prog .w-btn[data-act="bg"]'); await wait(tok, 2400);
    },
    // PC: send a finished download to the phone
    tophone: async function (W, tok) {
      W.reset();
      await wait(tok, 1000);
      await W.click(tok, '.w-tr[data-id="trailer"]', true); await wait(tok, 500);
      await W.hover(tok, '.w-menu .snd'); await wait(tok, 400);
      await W.click(tok, '.w-menu .snd'); await wait(tok, 4200);
    },
    // PC: the extension's Download button over a video, then the qualities with their sizes
    pc_video: async function (W, tok) {
      W.reset({ browser: true, page: "video" });
      await wait(tok, 1100);
      await W.hover(tok, ".vp .pl"); W.q(".xdl").classList.add("on"); await wait(tok, 900);
      await W.click(tok, ".xdl"); await wait(tok, 1300);
      await W.click(tok, '.rd[data-v="ao"]'); await wait(tok, 1300);
      await W.click(tok, '.rd[data-v="va"]'); await wait(tok, 700);
      await W.click(tok, '.vq[data-i="2"]'); await wait(tok, 1000);
      await W.click(tok, '[data-act="vdstart"]'); await wait(tok, 3200);
    },
    // PC: one big file over 16 connections: the progress window, pause and resume
    pc_progress: async function (W, tok) {
      var its = clone(PC_ITEMS); its.unshift({ id: "iso", name: "ubuntu-24.04.1-desktop-amd64.iso", kind: "iso", size: 5831.5, done: 1840, speed: 11.6, state: "dl", cat: "w_prg", ago: 1 });
      W.reset({ items: its }); W.openProg("iso");
      await wait(tok, 4600);
      await W.click(tok, '[data-act="pauseprog"]'); await wait(tok, 2000);
      await W.click(tok, '[data-act="pauseprog"]'); await wait(tok, 3400);
      await W.click(tok, '.w-dlg.prog .w-btn[data-act="bg"]'); await wait(tok, 2000);
    },
    // PC: a magnet link opens the torrent window; keep only some files, raise one's priority
    pc_torrent: async function (W, tok) {
      W.reset({ browser: true, page: "magnet" });
      await wait(tok, 1300);
      await W.click(tok, '.fl [data-act="getmag"]'); await wait(tok, 1300);
      await W.click(tok, '[data-act="trnone"]'); await wait(tok, 900);
      await W.click(tok, '.cb[data-i="5"]'); await wait(tok, 600);
      await W.click(tok, '.cb[data-i="1"]'); await wait(tok, 700);
      await W.click(tok, '.pr[data-i="5"]'); await wait(tok, 1000);
      await W.click(tok, '[data-act="trstart"]'); await wait(tok, 3000);
    },
    // PC: Barq Shield off, then on: the ads go, the counters count
    pc_shield: async function (W, tok) {
      W.reset({ browser: true, page: "news" });
      await wait(tok, 1800);
      await W.click(tok, '[data-act="ext"]'); await wait(tok, 1200);
      await W.click(tok, '[data-act="shpow"]'); await wait(tok, 2800);
      await W.click(tok, '[data-act="ext"]'); await wait(tok, 2600);
    },
    // PC: the Barq look and the Classic look, dark and light
    pc_looks: async function (W, tok) {
      W.reset();
      var seq = [["barq", "dark"], ["barq", "light"], ["classic", "light"], ["classic", "dark"]];
      for (var i = 0; i < seq.length; i++) { W.setLook(seq[i][0], seq[i][1]); await wait(tok, 2700); }
      W.setLook("barq", ""); await wait(tok, 1600);
    }
  };

  var RUN = new WeakMap();
  function play(m, name, loop) {
    stop(m);
    var tok = { dead: false }; RUN.set(m, tok);
    m.onUser = function () { stop(m); if (m.onTakeover) m.onTakeover(); };
    var go = function () {
      return SCENES[name](m, tok).then(function () { if (loop && !tok.dead) return go(); }, function (e) { if (e !== STOP) console.error(e); });
    };
    return go();
  }
  function stop(m) {
    var tok = RUN.get(m); if (tok) tok.dead = true;
    RUN.delete(m);
    if (m.touch) m.touch.classList.remove("on");
    if (m.cur) m.cur.classList.remove("on");
    m.fast = false;
  }

  /* a file flying from one copy to another (Barq Drop between the phone and the PC) */
  function fly(fromEl, toEl, label) {
    if (RM || !fromEl || !toEl || !document.body.animate) return Promise.resolve();
    var a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect();
    var e = h("div", "m-fly", label || "MP4"); document.body.appendChild(e);
    var x0 = a.left + a.width / 2 - 23, y0 = a.top + a.height / 2 - 23, x1 = b.left + b.width / 2 - 23, y1 = b.top + b.height / 2 - 23;
    var mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 120;
    var an = e.animate([
      { transform: "translate(" + x0 + "px," + y0 + "px) scale(.6)", opacity: 0 },
      { transform: "translate(" + x0 + "px," + y0 + "px) scale(1)", opacity: 1, offset: .12 },
      { transform: "translate(" + mx + "px," + my + "px) scale(1.15) rotate(-8deg)", opacity: 1, offset: .55 },
      { transform: "translate(" + x1 + "px," + y1 + "px) scale(.7)", opacity: .2 }
    ], { duration: 1300, easing: "cubic-bezier(.45,0,.25,1)" });
    e.style.left = "0"; e.style.top = "0";
    return an.finished.then(function () { e.remove(); }, function () { e.remove(); });
  }

  /* one clock for every copy: downloads move while the copy is on screen */
  var last = performance.now();
  setInterval(function () {
    var now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
    each(function (m) { if (m.visible !== false && !document.hidden) m.tick(dt); });
  }, 400);
  var io = window.IntersectionObserver ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { var m = ALL.filter(function (x) { return x.frame === e.target; })[0]; if (m) { m.visible = e.isIntersecting; if (m.onVisible) m.onVisible(e.isIntersecting); } });
  }, { threshold: 0.15 }) : null;
  function watch(m) { if (io) io.observe(m.frame); }

  /* the language and the theme change with the page */
  new MutationObserver(function (ms) {
    var lng = ms.some(function (x) { return x.attributeName === "lang"; });
    each(function (m) { if (lng) m.relabel(); if (m.retheme) m.retheme(); });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });

  window.BarqLive = {
    phone: function (host, o) { var p = new Phone(host, o); watch(p); return p; },
    pc: function (host, o) { var w = new Pc(host, o); watch(w); return w; },
    play: play, stop: stop, fly: fly, wait: wait, scenes: SCENES, t: t, STOP: STOP
  };
})();
