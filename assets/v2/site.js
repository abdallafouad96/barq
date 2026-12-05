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
    "w.f4": "بيبعت لموبايلك", "w.f4p": "زرار «إرسال للموبايل» على أي تحميل خلص. التفاصيل في الجزء اللي جاي.", "w.more": "كل حاجة عن برق للويندوز",

    "tg.num": "الموبايل + الكمبيوتر", "tg.h": "موبايلك وكمبيوترك، شغالين كأنهم جهاز واحد",
    "tg.p": "اربط برق على الموبايل ببرق على الكمبيوتر مرة واحدة. بعدها الموبايل بيتحكم في تحميلات الكمبيوتر، والملفات بتتنقل بينهم ببرق دروب.",
    "tg.a.h": "الربط", "tg.a.p": "موبايلك بيشوف تحميلات الكمبيوتر ويتحكم فيها: إيقاف، استكمال، إضافة روابط، ونقل الملفات الخلصانة للموبايل.",
    "tg.b.h": "برق دروب", "tg.b.p": "شارك أي ملف من الموبايل للكمبيوتر، أو ابعت أي تحميل من الكمبيوتر للموبايل. من غير كابل ولا حساب سحابي.",
    "tg.l.h": "اربطهم مرة واحدة، في ثواني",
    "tg.l1": "على الكمبيوتر: دوس «الهاتف»", "tg.l1p": "زرار «الهاتف» في برق للويندوز بيظهر كود.",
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
    "dl.w1": "نزّل برنامج التثبيت وشغّله.", "dl.w2": "ضيف إضافة برق للمتصفح لما برق يعرضها عليك.", "dl.w3": "دوس «الهاتف» عشان تربط موبايلك.",
    "dl.w.btn": "تحميل للويندوز", "dl.w.more": "اعرف أكتر عن برق للويندوز",

    "fq.num": "أسئلة", "fq.h": "أسئلة بتتسأل كتير",
    "q1": "برق مجاني؟", "a1": "أيوه. بلا إعلانات، بلا حساب، ومفيش نسخة مدفوعة.",
    "q2": "محتاج برنامج الكمبيوتر عشان أستخدم برق على الموبايل؟", "a2": "لأ. كل تطبيق شغال لوحده. اربطهم بس لو عايز تتحكم في الكمبيوتر من الموبايل وتنقل ملفات بينهم.",
    "q3": "الربط بين موبايلي وكمبيوتري آمن؟", "a3": "أيوه. مفيش موبايل يقدر يتصل إلا اللي مسح كود كمبيوترك، وكل اللي بينهم مشفّر بمفتاح معمول من الكود ده. وعن طريق الإنترنت، السيرفر الوسيط بيعدّي بيانات مشفّرة مش بيقدر يقراها.",
    "q4": "برق دروب بيشتغل وأنا برّه البيت؟", "a4": "أيوه، عن طريق الإنترنت، طول ما الكمبيوتر شغال وبرق مفتوح عليه. وأسرع حاجة لما الاتنين على نفس الواي فاي.",
    "q5": "يقدر يحمّل أي فيديو؟", "a5": "الفيديوهات العامة من المواقع المشهورة، أيوه. الفيديوهات المحمية بـDRM أو اللي محتاجة تسجيل دخول ممكن متتحملش.",
    "q6": "ملفاتي بتتحفظ فين؟", "a6": "على الموبايل في Download/Barq، متقسمة فولدرات حسب النوع. وعلى الكمبيوتر في الفولدر اللي تختاره، والملفات الجاية من الموبايل في Downloads\\Barq Drop.",
    "q7": "برق يعرف عني إيه؟", "a7": "تقريبًا ولا حاجة. مرة في اليوم برق بيبعت ملاحظة مجهولة عشان نعرف عدد المستخدمين ونصلّح المشاكل: رقم عشوائي معمول على جهازك، وإصدار التطبيق، وموديل الجهاز، وإصدار النظام، واللغة. وعلى الموبايل، وعلى الكمبيوتر من إصدار 1.19.3، كمان: عدد التحميلات اللي خلصت أو فشلت، وأسماء المواقع اللي جت منها (زي youtube.com). من غير اسم ولا حساب ولا روابط ولا أسماء ملفات.",
    "dl.w.zip": "أو نسخة محمولة (zip)",
    "ft.by": "تطوير عبدالله فؤاد", "ft.privacy": "الخصوصية",

    // windows.html
    "wp.eye": "برق للويندوز · ويندوز 10 و11", "wp.h": "مدير تحميل سريع لكمبيوترك",
    "wp.p": "الملفات الكبيرة على اتصالات كتير، والفيديوهات بالجودة اللي تختارها، والتورنت، كله في قائمة واحدة. وإضافة للمتصفح بتبعت تحميلاتك لبرق وبتمنع الإعلانات. وبرق على موبايلك يقدر يتحكم فيه.",
    "wp.btn": "تحميل للويندوز", "wp.zip": "نسخة محمولة", "wp.zip.s": "ملف zip من غير تثبيت",
    "wx.num": "إضافة المتصفح", "wx.h": "تحميلات المتصفح بتروح لبرق",
    "wx.p": "ضيف إضافة برق لـ Edge أو Firefox من المتجر، أو لـ Chrome من فولدر برق نفسه. برق بيعرضها عليك وانت بتثبّته.",
    "wc.h": "بتستخدم Chrome؟",
    "wc.p": "برق لسه مش في متجر Chrome، فـ Chrome بياخده من فولدر برق: مرة واحدة في حوالي دقيقة. في برق افتح «مساعدة ← تثبيت إضافة المتصفح ← Google Chrome»، وزراير النافذة دي بتنسخلك كل حاجة.",
    "wc.1": "في Chrome افتح تاب جديد، واكتب chrome://extensions ودوس Enter.",
    "wc.2": "شغّل «Developer mode» («وضع مطوّر البرامج») من فوق الصفحة.",
    "wc.3": "دوس «Load unpacked» («تحميل إضافة تم فك حزمتها») واختار فولدر extension\\chrome-edge اللي جوه فولدر برق (نافذة برق بتنسخهولك).",
    "wc.4": "خلاص. سيب Developer mode شغال.",
    "wx.s1": "الملفات بتروح لبرق لوحدها", "wx.s1p": "أي تحميل تبدأه من المتصفح بيفتح في برق، باتصالات كتير واستكمال.",
    "wx.s2": "زرار تحميل على الفيديوهات", "wx.s2p": "شغّل الفيديو ودوس «تحميل» اللي فوقه: فيديو وصوت، أو صوت بس، أو جودة تانية.",
    "wx.s3": "كليك يمين على أي لينك", "wx.s3p": "«تحميل ببرق»، أو «تحميل كل الروابط»، أو «تحميل على الهاتف» عشان يروح لبرق على موبايلك.",
    "wx.s4": "درع برق بيمنع الإعلانات", "wx.s4p": "شغال من الأول. التفاصيل تحت.",
    "wx.edge": "نزّلها لـ Edge", "wx.ff": "نزّلها لـ Firefox",
    "wx.tip": "Edge بيضيف الإضافة وهي مقفولة. لو Edge قال إن في إضافة جديدة اتضافت، دوس «تشغيل الإضافة». أو افتح edge://extensions وشغّل برق.",
    "wv.num": "الفيديوهات", "wv.h": "أي فيديو، بالجودة اللي تحبها",
    "wv.p": "يوتيوب وتيك توك وفيسبوك وإنستجرام وإكس ومواقع تانية كتير. حط اللينك، أو دوس «تحميل» في المتصفح.",
    "wv.s1": "كل جودة وقدامها حجمها", "wv.s1p": "لحد 4K لو الموقع فيه، MP4 أو MKV.",
    "wv.s2": "صوت بس", "wv.s2p": "MP3 أو M4A أو Opus أو FLAC، بالجودة اللي تختارها.",
    "wv.s3": "الترجمة وقوايم التشغيل", "wv.s3p": "احفظ الترجمة في ملف أو جوه الفيديو، واختار فيديوهات من قايمة تشغيل.",
    "wv.s4": "بيبدأ على طول", "wv.s4p": "برق بيقرا الفيديو بنفسه، فالاختيارات بتظهر في ثواني.",
    "wf.num": "الملفات", "wf.h": "الملفات الكبيرة، أسرع وأأمن",
    "wf.p": "كل ملف بيتقسم أجزاء بتتحمل مع بعض. ولو النت قطع أو الكمبيوتر اتقفل، برق بيكمّل من مكان ما وقف.",
    "wf.s1": "لحد 32 اتصال للملف", "wf.s1p": "شوف السرعة في آخر دقيقة، والوقت الباقي، وكل اتصال.",
    "wf.s2": "متقسمة حسب النوع", "wf.s2p": "الفيديوهات والأغاني والبرامج والمستندات والملفات المضغوطة كل واحدة في فولدرها.",
    "wf.s3": "قوائم ومواعيد", "wf.s3p": "ابدأ التحميل بالليل، وحدد السرعة، وخلّي الكمبيوتر يقفل لما يخلص.",
    "wf.s4": "التحميل في الخلفية", "wf.s4p": "برق بيفضل شغال جنب الساعة وبيقولك لما الملف يجهز.",
    "wc1.h": "الجامع", "wc1.p": "اديله صفحة وهو يلاقي كل الملفات اللي فيها، وانت تختار تحمّل إيه.",
    "wc2.h": "تحديد السرعة", "wc2.p": "سيب مساحة للي معاك على نفس النت، لتحميل واحد أو للكل.",
    "wc3.h": "بيحدّث نفسه", "wc3.p": "برق بيقولك لما يطلع إصدار جديد، وبيثبّته بعد ما يتأكد إن الملف سليم.",
    "wt.num": "التورنت", "wt.h": "التورنت في نفس القائمة",
    "wt.p": "افتح لينك ماجنت أو ملف تورنت، وبرق هيوريك ملفاته في ثواني. اختار اللي محتاجه بس.",
    "wt.s1": "اختار الملفات", "wt.s1p": "علّم على الملفات اللي عايزها، واديها أولوية أعلى لو حبيت.",
    "wt.s2": "ابدأ قبل ما القايمة توصل", "wt.s2p": "برق بيختار الملفات أول ما يعرفها.",
    "wt.s3": "بيفتح لينكات الماجنت من المتصفح", "wt.s3p": "دوس على لينك ماجنت وهيروح لبرق على طول.",
    "ws.num": "درع برق", "ws.h": "مانع إعلانات جوه الإضافة",
    "ws.p": "درع برق بيمنع الإعلانات والتتبع والنوافذ المنبثقة في كل المواقع، والمواقع العربي كمان، وبيخفي المربعات الفاضية اللي بتفضل مكانها.",
    "ws.s1": "قوائم فلاتر معروفة", "ws.s1p": "EasyList وAdGuard وفلاتر uBlock وEasyPrivacy وقايمة عربي. وبتحدّث نفسها.",
    "ws.s2": "النوافذ المنبثقة والزراير المزيفة", "ws.s2p": "بيوقف النوافذ والطبقات المخفية اللي بتفتح إعلان في أي حتة تدوس عليها.",
    "ws.s3": "القرار ليك", "ws.s3p": "وقّفه في موقع واحد، أو اخفي أي حاجة في الصفحة بضغطة، أو ضيف فلاترك.",
    "ws.off": "الدرع مقفول", "ws.on": "الدرع شغال",
    "wl.num": "شكلين", "wl.h": "شكل برق أو الكلاسيكي: انت تختار",
    "wl.p": "شكل برق زي تطبيق الموبايل. والكلاسيكي هو الجدول المعروف مع شجرة التصنيفات. فاتح أو غامق أو زي الويندوز. برنامج التثبيت بيسألك مرة، وتقدر تغيّره من الخيارات ← المظاهر في أي وقت.",
    "wl.b1": "برق · غامق", "wl.b2": "برق · فاتح", "wl.b3": "كلاسيكي · غامق", "wl.b4": "كلاسيكي · فاتح", "wl.b5": "بالعربي",
    "wp2.num": "مع موبايلك", "wp2.h": "كمبيوترك في جيبك",
    "wp2.p": "دوس «الهاتف» في برق للويندوز وامسح الكود ببرق على موبايلك، مرة واحدة. بعدها الموبايل بيشوف تحميلات الكمبيوتر ويتحكم فيها، والملفات بتتنقل بينهم ببرق دروب.",
    "wp2.s1": "ابعت لينك من الموبايل", "wp2.s1p": "الكمبيوتر يحمّله وانت برّه.",
    "wp2.s2": "«إرسال للهاتف» على أي تحميل", "wp2.s2p": "أو كليك يمين على أي ملف في الويندوز وابعته.",
    "wp2.s3": "مشفّر، على أي شبكة", "wp2.s3p": "أسرع على نفس الواي فاي، وبيشتغل عن طريق الإنترنت كمان.",
    "wp2.more": "إزاي الموبايل والكمبيوتر بيشتغلوا مع بعض",
    "wg.num": "تحميل", "wg.h": "حمّل برق للويندوز مجانًا",
    "wg.p": "ويندوز 10 أو 11، 64-bit. برنامج التثبيت بيضيف برق لقايمة ابدأ وبيعرض عليك إضافة المتصفح.",
    "wg.i.h": "برنامج التثبيت", "wg.i1": "نزّل برنامج التثبيت وشغّله.",
    "wg.i2": "لو الويندوز قال «Windows protected your PC»، دوس «More info» وبعدين «Run anyway».",
    "wg.i3": "اختار الشكل، وبعدين ضيف الإضافة لما برق يعرضها.",
    "wg.z.h": "نسخة محمولة", "wg.z.m": "ملف zip، من غير تثبيت",
    "wg.z1": "فكّه في أي مكان، حتى على فلاشة.", "wg.z2": "شغّل BarqDM.exe.", "wg.z3": "ضيف الإضافة من زراير المتاجر اللي فوق.",
    "wg.z.btn": "تحميل الـzip", "wg.all": "كل الإصدارات وبصمة SHA-256 بتاعتها",
    "wq1": "الويندوز بيقول «Windows protected your PC». برق آمن؟",
    "wa1": "الويندوز بيقول كده على البرامج اللي لسه مش عارفها كويس. دوس «More info» وبعدين «Run anyway». وكل إصدار على GitHub ليه بصمة SHA-256، وبرق بيتأكد منها قبل ما يثبّت أي تحديث.",
    "wq2": "الإضافة اتضافت في Edge بس مش شغالة", "wa2": "Edge بيضيف الإضافات وهي مقفولة. افتح edge://extensions وشغّل برق، أو دوس «تشغيل الإضافة» لما Edge يسألك. وبرق كمان بيفكّرك.",
    "wq3": "بيشتغل مع كروم؟", "wa3": "أيوه. الإضافة لسه مش في متجر Chrome، فـ Chrome بياخدها من فولدر برق: في برق «مساعدة ← تثبيت إضافة المتصفح ← Google Chrome»، مرة واحدة في حوالي دقيقة (الخطوات فوق في جزء الإضافة). ومن غيرها، برق بيحمّل أي لينك تحطه فيه.",
    "wq4": "برنامج التثبيت ولا النسخة المحمولة؟", "wa4": "برنامج التثبيت أسهل: قايمة ابدأ، وعرض الإضافة، والتحديث من جوه برق. والنسخة المحمولة بتحتفظ بكل حاجة في فولدرها.",
    "wq5": "برق بيبعت إيه عني؟", "wa5": "مرة في اليوم، ملاحظة مجهولة عشان نعدّ الأجهزة: رقم عشوائي معمول على كمبيوترك، وإصدار برق، وإصدار الويندوز، واللغة. ومن إصدار 1.19.3 كمان: عدد التحميلات اللي خلصت أو فشلت وسببها، وأنواع الملفات، وأسماء المواقع اللي جت منها (زي youtube.com)، والأجزاء اللي استخدمتها من برق. من غير اسم ولا روابط ولا أسماء ملفات.",
    "wq6": "أشيل برق إزاي؟", "wa6": "من إعدادات الويندوز ← التطبيقات، زي أي برنامج. والملفات اللي حمّلتها بتفضل مكانها."
  };
  var EN = {};
  var nodes = document.querySelectorAll("[data-i]");
  nodes.forEach(function (n) { EN[n.getAttribute("data-i")] = n.textContent; });
  var titles = { en: document.title, ar: document.documentElement.getAttribute("data-ar-title") || "برق — مدير تحميل للأندرويد والويندوز" };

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
    videos(ar ? "ar" : "en");
  }
  // The device's language (Windows / the phone) until the visitor presses a language button; only that choice is kept.
  document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () {
    var l = b.getAttribute("data-lang"); setLang(l);
    try { localStorage.setItem("barq-lang", l); } catch (e) {}
  }); });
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
  var zoom = document.querySelector(".zoom");
  if (zoom) {
    var zimg = zoom.querySelector("img");
    document.querySelectorAll(".gal img, .strip img, .shotcard img, .lookimg").forEach(function (i) {
      i.style.cursor = "zoom-in";
      i.addEventListener("click", function () { zimg.src = i.src; zoom.hidden = false; });
    });
    zoom.addEventListener("click", function () { zoom.hidden = true; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") zoom.hidden = true; });
  }

  // windows.html: the looks, and Barq Shield before / after
  var lookImg = document.getElementById("lookImg");
  document.querySelectorAll(".look-sw button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".look-sw button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      if (lookImg) lookImg.src = "assets/v2/shots/" + b.getAttribute("data-look") + ".webp";
    });
  });
  var ba = document.getElementById("ba");
  if (ba) { var rg = ba.querySelector(".ba-range"); rg.addEventListener("input", function () { ba.style.setProperty("--x", rg.value + "%"); }); }

  // Visits: which page was opened and which download button was pressed, with a fixed word for where the visitor came
  // from (?src=fb in the link, else the site that sent them). No cookie, no id: Barq's server adds one to a count for the
  // day and keeps no address. Only on the published site, and not when the browser asks not to be tracked.
  (function () {
    var STATS = "https://barq-stats.barq-link.workers.dev/v1/visit";
    if (!/\.github\.io$/i.test(location.hostname) || !navigator.sendBeacon) return;
    if (navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;
    var src = "";
    try { src = sessionStorage.getItem("barq-src") || ""; } catch (e) {}
    if (!src) {
      var q = /[?&]src=([a-z0-9_-]{1,24})(?:&|$)/i.exec(location.search);
      var h = ""; try { h = new URL(document.referrer).hostname.toLowerCase(); } catch (e) {}
      src = q ? q[1].toLowerCase() : !h || h === location.hostname ? "direct"
        : /facebook|(^|\.)fb\.(com|me)$|messenger/.test(h) ? "fb"
        : /(^|\.)t\.me$|telegram/.test(h) ? "tg"
        : /tiktok|musically|ss\.android\.ugc/.test(h) ? "tt"
        : /instagram/.test(h) ? "ig"
        : /youtube|(^|\.)youtu\.be$/.test(h) ? "yt"
        : /whatsapp|(^|\.)wa\.me$/.test(h) ? "wa"
        : /reddit/.test(h) ? "reddit"
        : /(^|\.)(x|twitter|t)\.com?$/.test(h) ? "x"
        : /(^|\.)google\.[a-z.]+$|googlequicksearchbox/.test(h) ? "google"
        : /(^|\.)github\.com$/.test(h) ? "github" : "other";
      try { sessionStorage.setItem("barq-src", src); } catch (e) {}
    }
    function send(ev) { try { navigator.sendBeacon(STATS, JSON.stringify({ ev: ev, src: src })); } catch (e) {} }
    var page = /windows\.html$/i.test(location.pathname) ? "view_windows" : /privacy\.html$/i.test(location.pathname) ? "view_privacy"
      : /(\/|index\.html)$/i.test(location.pathname) ? "view_home" : "";
    if (page) send(page);
    function pressed(e) {
      var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!a || (e.type === "auxclick" && e.button !== 1)) return;
      var id = a.id || "", u = a.href || "";
      var ev = /^wBtn/.test(id) || /BarqDM-Setup-[^/]*\.exe$/i.test(u) ? "dl_windows"
        : /^wZip/.test(id) || /BarqDM-Portable-[^/]*\.zip$/i.test(u) ? "dl_portable"
        : id === "a32" || /armeabi[^/]*\.apk$/i.test(u) ? "dl_android32"
        : id === "aBtn" || /\/Barq\.apk$/i.test(u) ? "dl_android"
        : /microsoftedge\.microsoft\.com\/addons/i.test(u) ? "ext_edge"
        : /addons\.mozilla\.org/i.test(u) ? "ext_firefox" : "";
      if (ev) send(ev);
    }
    document.addEventListener("click", pressed, true);
    document.addEventListener("auxclick", pressed, true);
  })();

  // the latest versions
  function mb(b) { return Math.round(b / 1048576) + " MB"; }
  function set(id, f) { var e = document.getElementById(id); if (e) f(e); }
  function latest(repo, each) {
    fetch("https://api.github.com/repos/abdallafouad96/" + repo + "/releases/latest").then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.assets) each(j); }).catch(function () {});
  }
  latest("barq", function (j) {
    set("aVer", function (e) { e.textContent = String(j.tag_name || "").replace(/^v/i, "") || "—"; });
    j.assets.forEach(function (a) {
      if (a.name === "Barq.apk") { set("aBtn", function (e) { e.href = a.browser_download_url; }); set("aSize", function (e) { e.textContent = mb(a.size); }); }
      else if (/armeabi/i.test(a.name)) set("a32", function (e) { e.href = a.browser_download_url; });
    });
  });
  latest("barq-dm-windows-releases", function (j) {
    var v = String(j.tag_name || "").replace(/^v/i, "") || "—";
    ["wVer", "wVer2"].forEach(function (id) { set(id, function (e) { e.textContent = v; }); });
    j.assets.forEach(function (a) {
      if (/^BarqDM-Setup-.*\.exe$/i.test(a.name)) {
        ["wBtn", "wBtn2"].forEach(function (id) { set(id, function (e) { e.href = a.browser_download_url; }); });
        ["wSize", "wSize2"].forEach(function (id) { set(id, function (e) { e.textContent = mb(a.size); }); });
      } else if (/^BarqDM-Portable-.*\.zip$/i.test(a.name))
        ["wZip", "wZip2", "wZipI"].forEach(function (id) { set(id, function (e) { e.href = a.browser_download_url; }); });
    });
  });
})();
