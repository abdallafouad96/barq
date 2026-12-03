/* Barq website v2: English / Arabic, videos per language, screenshot tabs and zoom, latest versions from GitHub. */
(function () {
  "use strict";
  var AR = {
    "nav.phone": "الموبايل", "nav.win": "الكمبيوتر", "nav.together": "الموبايل + الكمبيوتر", "nav.screens": "صور", "nav.faq": "أسئلة", "nav.dl": "تحميل",
    "hero.eye": "مدير تحميل مجاني · أندرويد وويندوز",
    "hero.h": "حمّل من أي مكان. على موبايلك وكمبيوترك.",
    "hero.p": "شارك أي فيديو من أي تطبيق، وبرق يحمّله في الخلفية. الملفات الكبيرة بتتحمل على اتصالات كتير في نفس الوقت، والتورنت كمان. وموبايلك وكمبيوترك بيشتغلوا كأنهم جهاز واحد: ابعت روابط وملفات بينهم ببرق دروب.",
    "hero.and": "برق للأندرويد", "hero.and.s": "أندرويد 10 أو أحدث", "hero.win": "برق للويندوز", "hero.win.s": "ويندوز 10 أو 11",
    "t1": "مجاني", "t2": "بلا إعلانات", "t3": "بلا حساب", "t4": "عربي وإنجليزي",

    "ph.num": "برق للأندرويد", "ph.h": "كل اللي موبايلك محتاجه للتحميل، في تطبيق واحد",
    "ph.p": "محمّل فيديوهات، ومدير تحميل، وتورنت، ومتصفح من غير إعلانات. وكل جزء معمول عشان يبقى سريع.",
    "ph.any.h": "حمّل من أي تطبيق، من غير ما تفتح برق",
    "ph.any.p": "بتتفرج على حاجة في يوتيوب أو تيك توك أو فيسبوك أو إنستجرام أو إكس؟ مش محتاج تنسخ لينك ولا تنقل بين التطبيقات.",
    "ph.s1": "دوس مشاركة، واختار برق", "ph.s1p": "من أي تطبيق فيه زرار مشاركة.",
    "ph.s2": "اختار الجودة", "ph.s2p": "كل جودة وقدامها حجمها الحقيقي، فيديو أو صوت بس، MP4 أو MKV.",
    "ph.s3": "كمّل فرجتك", "ph.s3p": "التحميل بيكمّل في الخلفية، وفقاعة صغيرة بتوريك التقدم.",
    "c1.h": "اتصالات كتير للملف الواحد", "c1.p": "كل ملف بيتقسم أجزاء بتتحمل مع بعض، ولو النت قطع بيكمّل لوحده.",
    "c2.h": "التورنت في نفس القائمة", "c2.p": "روابط ماجنت وملفات تورنت: اختار الملفات اللي عايزها، وشوف الأقران والسرعة.",
    "c3.h": "متصفح من غير إعلانات", "c3.p": "الإعلانات والنوافذ المنبثقة وأزرار التشغيل المزيفة متقفولة، والمواقع العربي كمان. وزرار التحميل بيظهر لما فيديو يشتغل.",
    "c4.h": "نافذة عائمة", "c4.p": "التقدم والتحكم فوق أي تطبيق، وبتصغر لفقاعة لما متحتاجهاش.",
    "c5.h": "مواعيد وواي فاي بس", "c5.p": "ابدأ التحميل في وقت معين، أو على الواي فاي بس عشان توفّر باقة الموبايل.",
    "c6.h": "ملفاتك متنظمة", "c6.p": "الفيديوهات والأغاني والملفات المضغوطة والتطبيقات كل واحد في فولدر، بمعاينات و3 طرق عرض.",
    "st1": "تحميلاتك", "st2": "عرض الشبكة بالمعاينات", "st3": "التورنت", "st4": "المتصفح",

    "w.num": "برق للويندوز", "w.h": "نفس السرعة على كمبيوترك",
    "w.p": "مدير تحميل كامل لويندوز 10 أو 11، مع إضافة للمتصفح بتبعتله تحميلاتك.",
    "w.f1": "بياخد تحميلات المتصفح", "w.f1p": "مع إضافة برق، أي تحميل تبدأه من المتصفح بيروح لبرق.",
    "w.f2": "اتصالات كتير، استكمال، وقوائم", "w.f2p": "تصنيفات حسب النوع، ومواعيد، وقوائم بتبدأ وقت ما تحب.",
    "w.f3": "فيديوهات وتورنت", "w.f3p": "صفحات الفيديو وقوائم التشغيل وروابط الماجنت، كله في نفس القائمة.",
    "w.f4": "بيبعت لموبايلك", "w.f4p": "زرار «إرسال للموبايل» على أي تحميل خلص. التفاصيل في الجزء اللي جاي.",

    "tg.num": "الموبايل + الكمبيوتر", "tg.h": "موبايلك وكمبيوترك، شغالين كأنهم جهاز واحد",
    "tg.p": "اربط برق على الموبايل ببرق على الكمبيوتر مرة واحدة. بعدها الموبايل بيتحكم في تحميلات الكمبيوتر، والملفات بتتنقل بينهم ببرق دروب.",
    "tg.a.h": "الربط", "tg.a.p": "موبايلك بيشوف تحميلات الكمبيوتر ويتحكم فيها: إيقاف، استكمال، إضافة روابط، ونقل الملفات الخلصانة للموبايل.",
    "tg.b.h": "برق دروب", "tg.b.p": "شارك أي ملف من الموبايل للكمبيوتر، أو ابعت أي تحميل من الكمبيوتر للموبايل. من غير كابل ولا حساب سحابي.",
    "tg.l.h": "اربطهم مرة واحدة، في ثواني",
    "tg.l1": "على الكمبيوتر: افتح «الموبايل»", "tg.l1p": "زرار الموبايل في برق للويندوز بيظهر كود.",
    "tg.l2": "على الموبايل: امسح الكود", "tg.l2p": "بكاميرا الموبايل، وبعدين أكّد في برق.",
    "tg.l3": "خلاص، كمبيوترك في جيبك", "tg.l3p": "افتح «الأجهزة» في برق على الموبايل، هتشوف تحميلات الكمبيوتر وتتحكم فيها، أو حط لينك والكمبيوتر يحمّله.",
    "tg.d.h": "برق دروب: ملفات في الاتجاهين",
    "tg.d1": "من الموبايل للكمبيوتر: مشاركة، ثم Barq Drop", "tg.d1p": "صور، فيديوهات، مستندات، وأكتر من ملف مرة واحدة. وقّف مؤقتًا أو كمّل أو ألغي من الإشعار.",
    "tg.d2": "الكمبيوتر بيبلّغك لما يوصل", "tg.d2p": "بتفتح نافذة فيها «فتح» و«فتح المجلد». الملفات بتتحفظ في Downloads\\Barq Drop.",
    "tg.d3": "من الكمبيوتر للموبايل: «إرسال للموبايل»", "tg.d3p": "على أي تحميل خلص، والملف بيتحفظ على الموبايل في Download/Barq/Barq Drop.",
    "f1.h": "نفس الواي فاي: الأسرع", "f1.p": "في البيت، الملفات بتروح مباشرة من الموبايل للكمبيوتر.",
    "f2.h": "بعيد: عن طريق الإنترنت", "f2.p": "على باقة الموبايل أو شبكة تانية، برق بيوصّلهم عن طريق السيرفر الوسيط.",
    "f3.h": "مشفّر", "f3.p": "كل اللي بينهم مشفّر بمفتاح مع موبايلك وكمبيوترك بس.",
    "f4.h": "بيكمّل لو اتقطع", "f4.p": "النقل اللي اتقطع أو وقفته بيكمّل من مكان ما وقف.",
    "tg.need": "محتاج برق على الموبايل وبرق على الكمبيوتر، الاتنين آخر إصدار. ومفيش موبايل يقدر يتصل بكمبيوترك إلا اللي مسح الكود بتاعه.",

    "sc.num": "صور", "sc.h": "صور حقيقية", "sc.p": "متصورة من التطبيقين على موبايل وكمبيوتر حقيقيين.", "sc.t1": "الموبايل", "sc.t2": "الويندوز",

    "dl.num": "تحميل", "dl.h": "حمّل برق مجانًا", "dl.p": "التطبيقين بيحدّثوا نفسهم لما يطلع إصدار جديد.",
    "dl.ver": "الإصدار", "dl.size": "الحجم",
    "dl.a.h": "أندرويد", "dl.a.req": "أندرويد 10+",
    "dl.a1": "نزّل ملف الـAPK.", "dl.a2": "لو أندرويد سأل، اسمح بالتثبيت من المتصفح.", "dl.a3": "افتح برق، هيطلب صلاحياته مرة واحدة.",
    "dl.a.btn": "تحميل للأندرويد", "dl.a.old": "موبايل قديم (32-bit)؟", "dl.a.old.l": "نزّل النسخة دي", "dl.a.upd": "عندك برق 0.24.1 أو أقدم؟ لو التحديث من جوه التطبيق مكملش، نزّل برق من هنا وثبّته فوق القديم. تحميلاتك وإعداداتك مش هتضيع.",
    "dl.w.h": "ويندوز", "dl.w.req": "ويندوز 10 / 11، 64-bit",
    "dl.w1": "نزّل برنامج التثبيت وشغّله.", "dl.w2": "ضيف إضافة برق للمتصفح لما برق يعرضها عليك.", "dl.w3": "دوس «الموبايل» عشان تربط موبايلك.",
    "dl.w.btn": "تحميل للويندوز", "dl.w.more": "اعرف أكتر عن برق للويندوز",

    "fq.num": "أسئلة", "fq.h": "أسئلة بتتسأل كتير",
    "q1": "برق مجاني؟", "a1": "أيوه. بلا إعلانات، بلا حساب، ومفيش نسخة مدفوعة.",
    "q2": "محتاج برنامج الكمبيوتر عشان أستخدم برق على الموبايل؟", "a2": "لأ. كل تطبيق شغال لوحده. اربطهم بس لو عايز تتحكم في الكمبيوتر من الموبايل وتنقل ملفات بينهم.",
    "q3": "الربط بين موبايلي وكمبيوتري آمن؟", "a3": "أيوه. مفيش موبايل يقدر يتصل إلا اللي مسح كود كمبيوترك، وكل اللي بينهم مشفّر بمفتاح معمول من الكود ده. وعن طريق الإنترنت، السيرفر الوسيط بيعدّي بيانات مشفّرة مش بيقدر يقراها.",
    "q4": "برق دروب بيشتغل وأنا برّه البيت؟", "a4": "أيوه، عن طريق الإنترنت، طول ما الكمبيوتر شغال وبرق مفتوح عليه. وأسرع حاجة لما الاتنين على نفس الواي فاي.",
    "q5": "يقدر يحمّل أي فيديو؟", "a5": "الفيديوهات العامة من المواقع المشهورة، أيوه. الفيديوهات المحمية بـDRM أو اللي محتاجة تسجيل دخول ممكن متتحملش.",
    "q6": "ملفاتي بتتحفظ فين؟", "a6": "على الموبايل في Download/Barq، متقسمة فولدرات حسب النوع. وعلى الكمبيوتر في الفولدر اللي تختاره، والملفات الجاية من الموبايل في Downloads\\Barq Drop.",
    "q7": "برق يعرف عني إيه؟", "a7": "تقريبًا ولا حاجة. مرة في اليوم برق بيبعت ملاحظة مجهولة عشان نعرف عدد المستخدمين: رقم عشوائي معمول على جهازك، وإصدار التطبيق، وموديل الجهاز، وإصدار النظام، واللغة. من غير اسم ولا حساب ولا روابط ولا أسماء ملفات.",
    "ft.by": "تطوير عبدالله فؤاد", "ft.privacy": "الخصوصية"
  };
  var EN = {};
  var nodes = document.querySelectorAll("[data-i]");
  nodes.forEach(function (n) { EN[n.getAttribute("data-i")] = n.textContent; });
  var titles = { en: document.title, ar: "برق — مدير تحميل للأندرويد والويندوز" };

  function videos(lang) {
    document.querySelectorAll("video[data-v]").forEach(function (v) {
      var name = v.getAttribute("data-v") + "-" + lang, base = "assets/v2/video/" + name;
      if (v.getAttribute("data-cur") === name) return;
      v.setAttribute("data-cur", name);
      v.poster = base + ".jpg";
      v.innerHTML = '<source src="' + base + '.webm" type="video/webm"><source src="' + base + '.mp4" type="video/mp4">';
      v.load();
      if (v.autoplay || v.getAttribute("data-play") === "1") { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    });
  }
  function setLang(lang) {
    var ar = lang === "ar";
    document.documentElement.lang = ar ? "ar" : "en";
    document.documentElement.dir = ar ? "rtl" : "ltr";
    nodes.forEach(function (n) { var k = n.getAttribute("data-i"); var t = ar ? AR[k] : EN[k]; if (t) n.textContent = t; });
    document.title = titles[ar ? "ar" : "en"];
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    try { localStorage.setItem("barq-lang", lang); } catch (e) {}
    videos(ar ? "ar" : "en");
  }
  document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); }); });
  setLang(document.documentElement.lang === "ar" ? "ar" : "en");

  // videos play only while on screen
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { v.setAttribute("data-play", "1"); if (v.preload === "none") v.preload = "auto"; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else { v.setAttribute("data-play", "0"); v.pause(); }
      });
    }, { threshold: .35 });
    document.querySelectorAll("video[data-v]").forEach(function (v) { io.observe(v); });
  }

  // screenshot tabs and zoom
  document.querySelectorAll(".tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".tabs button").forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
      document.querySelectorAll("[data-gal]").forEach(function (g) { g.hidden = g.getAttribute("data-gal") !== b.getAttribute("data-tab"); });
    });
  });
  var zoom = document.querySelector(".zoom"), zimg = zoom.querySelector("img");
  document.querySelectorAll(".gal img, .strip img").forEach(function (i) {
    i.addEventListener("click", function () { zimg.src = i.src; zoom.hidden = false; });
  });
  zoom.addEventListener("click", function () { zoom.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") zoom.hidden = true; });

  // the latest versions
  function mb(b) { return Math.round(b / 1048576) + " MB"; }
  function latest(repo, each) {
    fetch("https://api.github.com/repos/abdallafouad96/" + repo + "/releases/latest").then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.assets) each(j); }).catch(function () {});
  }
  latest("barq", function (j) {
    document.getElementById("aVer").textContent = String(j.tag_name || "").replace(/^v/i, "") || "—";
    j.assets.forEach(function (a) {
      if (a.name === "Barq.apk") { document.getElementById("aBtn").href = a.browser_download_url; document.getElementById("aSize").textContent = mb(a.size); }
      else if (/armeabi/i.test(a.name)) document.getElementById("a32").href = a.browser_download_url;
    });
  });
  latest("barq-dm-windows-releases", function (j) {
    document.getElementById("wVer").textContent = String(j.tag_name || "").replace(/^v/i, "") || "—";
    j.assets.forEach(function (a) {
      if (/^BarqDM-Setup-.*\.exe$/i.test(a.name)) { document.getElementById("wBtn").href = a.browser_download_url; document.getElementById("wSize").textContent = mb(a.size); }
    });
  });
})();
