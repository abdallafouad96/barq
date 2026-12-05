/* Barq website v3: English / Arabic for every page, visit counts, the latest versions from GitHub, and the live app copies
   on each page (the home page's first screen, the two apps, phone + PC; Android's "try it" and tour; the Windows tour). */
(function () {
  "use strict";
  var AR = {
    // shared
    "nav.and": "أندرويد", "nav.win": "ويندوز", "nav.both": "الموبايل + الكمبيوتر", "nav.faq": "أسئلة", "nav.dl": "تحميل",
    "t1": "مجاني", "t2": "بلا إعلانات", "t3": "بلا حساب", "t4": "عربي وإنجليزي",
    "again": "شغّل تاني", "dl.k": "تحميل", "dl.ver": "الإصدار", "dl.size": "الحجم", "fq.k": "أسئلة", "fq.h": "أسئلة بتتسأل كتير",
    "ft.by": "تطوير عبدالله فؤاد", "ft.privacy": "الخصوصية", "ft.home": "الرئيسية",
    "dl.a.req": "أندرويد 10+", "dl.a1": "نزّل ملف الـAPK.", "dl.a2": "لو أندرويد سأل، اسمح بالتثبيت من المتصفح.", "dl.a3": "افتح برق، هيطلب صلاحياته مرة واحدة.",
    "dl.a.btn": "تحميل للأندرويد", "dl.a.old": "موبايل قديم (32-bit)؟", "dl.a.old.l": "نزّل النسخة دي",
    "ta.p": "ده التطبيق نفسه، مش فيديو: جرّب تلمسه وهيرد عليك.", "ta.7.m": "إزاي الموبايل والكمبيوتر بيشتغلوا مع بعض",
    "q1": "برق مجاني؟", "a1": "أيوه. بلا إعلانات، بلا حساب، ومفيش نسخة مدفوعة.",
    "q2": "محتاج برنامج الكمبيوتر عشان أستخدم برق على الموبايل؟", "a2": "لأ. كل تطبيق شغال لوحده. اربطهم بس لو عايز تنقل ملفات بينهم وتتحكم في الكمبيوتر من الموبايل.",
    "q5": "يقدر يحمّل أي فيديو؟", "a5": "الفيديوهات العامة من المواقع المشهورة، أيوه. الفيديوهات المحمية بـDRM أو اللي محتاجة تسجيل دخول ممكن متتحملش.",

    // home
    "h.eye": "مجاني · أندرويد وويندوز", "h.h": "برق واحد. <em>لكل</em> تحميلاتك.",
    "h.p": "فيديوهات من أي تطبيق، وملفات كبيرة على اتصالات كتير، وتورنت. برق بيحمّلها بسرعة على موبايلك وكمبيوترك، وبينقل الملفات بينهم.",
    "h.and": "برق للأندرويد", "h.and.s": "أندرويد 10 أو أحدث", "h.win": "برق للويندوز", "h.win.s": "ويندوز 10 و 11",
    "h.live": "دول التطبيقين الحقيقيين شغالين. جرّب تلمسهم.",
    "ap.k": "تطبيقين، برق واحد", "ap.h": "اختار جهازك. أو استخدم الاتنين.", "ap.p": "كل تطبيق بيشتغل لوحده. ولما يتربطوا، موبايلك وكمبيوترك بيتبادلوا الروابط والملفات.",
    "ap.a.h": "برق للأندرويد", "ap.a.p": "حمّل من أي تطبيق من غير ما تفتح برق.", "ap.a.1": "فيديوهات من يوتيوب وتيك توك وفيسبوك وإنستجرام وX",
    "ap.a.2": "اتصالات كتير للملف الواحد، وبيكمّل لو النت فصل", "ap.a.3": "تورنت، ومتصفح من غير إعلانات، ونافذة عائمة", "ap.a.m": "شوف برق للأندرويد ←",
    "ap.w.h": "برق للويندوز", "ap.w.p": "مدير تحميل كامل، ومعاه إضافة بتسلّمه تحميلات المتصفح.", "ap.w.1": "تحميلات المتصفح بتروح لبرق على طول",
    "ap.w.2": "فيديو بكل الجودات، وتورنت، وقوائم، ومجدول", "ap.w.3": "درع برق بيمنع الإعلانات في المتصفح", "ap.w.m": "شوف برق للويندوز ←",
    "tg.k": "الموبايل + الكمبيوتر", "tg.h": "موبايلك وكمبيوترك، شغالين كأنهم جهاز واحد",
    "tg.p": "اربط برق على الموبايل ببرق على الكمبيوتر مرة واحدة. بعدها الملفات بتتنقل بينهم ببرق دروب، والموبايل بيبعت للكمبيوتر روابط يحمّلها.",
    "tg.1.h": "من الموبايل للكمبيوتر: برق دروب", "tg.1.p": "شارك أي ملف واختار برق دروب. الكمبيوتر بيبلّغك لما يوصل، في Downloads\\Barq Drop.",
    "tg.2.h": "من الكمبيوتر للموبايل: إرسال للهاتف", "tg.2.p": "كليك يمين على أي تحميل خلصان وابعته. الموبايل بيحفظه في Download/Barq/Barq Drop.",
    "tg.3.h": "لينك للكمبيوتر", "tg.3.p": "حط لينك في «الأجهزة» على موبايلك، والكمبيوتر يحمّله وانت برّه.",
    "tg.l.h": "اربطهم مرة واحدة، في ثواني",
    "tg.l1": "على الكمبيوتر: دوس «الهاتف»", "tg.l1p": "زرار «الهاتف» في برق للويندوز بيظهر كود.",
    "tg.l2": "على الموبايل: امسح الكود", "tg.l2p": "بكاميرا الموبايل، وبعدين أكّد في برق.",
    "tg.l3": "خلاص، كمبيوترك في جيبك", "tg.l3p": "افتح «الأجهزة» في برق على الموبايل، هتشوف تحميلات الكمبيوتر وتتحكم فيها.",
    "f1.h": "نفس الواي فاي: الأسرع", "f1.p": "في البيت، الملفات بتروح مباشرة من الموبايل للكمبيوتر.",
    "f2.h": "بعيد: عن طريق الإنترنت", "f2.p": "على باقة الموبايل أو شبكة تانية، برق بيوصّلهم عن طريق السيرفر الوسيط.",
    "f3.h": "مشفّر", "f3.p": "كل اللي بينهم مشفّر بمفتاح مع موبايلك وكمبيوترك بس.",
    "f4.h": "بيكمّل لو اتقطع", "f4.p": "النقل اللي اتقطع أو وقفته بيكمّل من مكان ما وقف.",
    "tg.need": "محتاج برق على الموبايل وبرق على الكمبيوتر، الاتنين آخر إصدار. ومفيش موبايل يقدر يتصل بكمبيوترك إلا اللي مسح الكود بتاعه.",
    "dl.h": "حمّل برق مجانًا", "dl.p": "التطبيقين بيحدّثوا نفسهم لما يطلع إصدار جديد.", "dl.a.h": "أندرويد", "dl.a.more": "اعرف أكتر عن برق للأندرويد",
    "dl.w.h": "ويندوز", "dl.w.req": "ويندوز 10 / 11، 64-bit",
    "dl.w1": "نزّل برنامج التثبيت وشغّله.", "dl.w2": "ضيف إضافة برق للمتصفح لما برق يعرضها عليك.", "dl.w3": "دوس «الهاتف» عشان تربط موبايلك.",
    "dl.w.btn": "تحميل للويندوز", "dl.w.zip": "أو نسخة محمولة (zip)", "dl.w.more": "اعرف أكتر عن برق للويندوز",
    "q3": "الربط بين موبايلي وكمبيوتري آمن؟", "a3": "أيوه. مفيش موبايل يقدر يتصل إلا اللي مسح كود كمبيوترك، وكل اللي بينهم مشفّر بمفتاح معمول من الكود ده. وعن طريق الإنترنت، السيرفر الوسيط بيعدّي بيانات مشفّرة مش بيقدر يقراها.",
    "q4": "برق دروب بيشتغل وأنا برّه البيت؟", "a4": "أيوه، عن طريق الإنترنت، طول ما الكمبيوتر شغال وبرق مفتوح عليه. وأسرع حاجة لما الاتنين على نفس الواي فاي.",
    "q6": "ملفاتي بتتحفظ فين؟", "a6": "على الموبايل في Download/Barq، متقسمة فولدرات حسب النوع. وعلى الكمبيوتر في الفولدر اللي تختاره، والملفات الجاية من الموبايل في Downloads\\Barq Drop.",
    "q7": "برق يعرف عني إيه؟", "a7": "تقريبًا ولا حاجة. مرة في اليوم برق بيبعت ملاحظة مجهولة عشان نعرف عدد المستخدمين ونصلّح المشاكل: رقم عشوائي معمول على جهازك، وإصدار التطبيق، وموديل الجهاز، وإصدار النظام، واللغة. وعلى الموبايل، وعلى الكمبيوتر من إصدار 1.19.3، كمان: عدد التحميلات اللي خلصت أو فشلت، وأسماء المواقع اللي جت منها (زي youtube.com). من غير اسم ولا حساب ولا روابط ولا أسماء ملفات. <a href=\"privacy.html\">سياسة الخصوصية</a>",

    // android
    "an.eye": "برق للأندرويد · أندرويد 10 أو أحدث", "an.h": "جرّب برق <em>من هنا.</em>",
    "an.p": "ده برق للأندرويد على الصفحة بشكله الحقيقي. شارك الفيديو لبرق زي ما بتعمل على موبايلك، وكمّل فرجتك.",
    "try.h": "جرّب بنفسك:", "try.1": "دوس «مشاركة» تحت الفيديو", "try.2": "اختار Barq", "try.3": "اختار الجودة", "try.4": "دوس «بدء التحميل»",
    "try.5": "دوس على النافذة العائمة", "try.6": "دوس «افتح برق»", "try.watch": "أو اتفرّج بس", "try.h2": "اتفرّج عليه، أو المس الموبايل وجرّبه بنفسك:", "try.self": "جرّبه بنفسك",
    "try.done": "خلاص: الفيديو بيتحمّل وانت بتكمّل فرجة، وبرق اتفتح على تحميلاتك.",
    "ta.k": "برق بيعمل إيه", "ta.h": "شوفه بيشتغل، خطوة بخطوة",
    "ta.1.h": "شارك من أي تطبيق", "ta.1.p": "بتتفرج على فيديو؟ دوس مشاركة، وبعدين برق. اختار الجودة وكمّل فرجة: نافذة عائمة بتوريك التحميل فوق أي تطبيق.",
    "ta.1.a": "يوتيوب وتيك توك وفيسبوك وإنستجرام وX وغيرهم", "ta.1.b": "كل جودة وقدامها حجمها الحقيقي، فيديو أو صوت بس، MP4 أو MKV",
    "ta.1.c": "النافذة العائمة بتصغر لفقاعة؛ دوس عليها تشوف تحميلاتك وتتحكم فيها",
    "ta.2.h": "تحميلاتك متنظمة", "ta.2.p": "الفيديوهات والملفات المضغوطة والتورنت والتطبيقات، كل حاجة في مكانها. حوّل للشبكة تشوف الصور، ووقّف وكمّل بلمسة.",
    "ta.2.a": "كل ملف بيتقسم أجزاء بتتحمل مع بعض", "ta.2.b": "لو النت فصل، بيكمّل لوحده", "ta.2.c": "بتتحفظ في Download/Barq، في فولدر لكل نوع",
    "ta.3.h": "تورنت، ملف ملف", "ta.3.p": "افتح رابط magnet أو ملف تورنت، وخلّي الملفات اللي عايزها بس، أو حمّل بالترتيب عشان تتفرج وهو بيحمّل.",
    "ta.4.h": "متصفح من غير إعلانات", "ta.4.p": "متصفح برق بيمنع الإعلانات والنوافذ المنبثقة وأزرار التشغيل المزيفة، والمواقع العربي كمان. ولما فيديو يشتغل، زرار تحميل بيظهر عليه.",
    "ta.5.h": "التحميل على مزاجك", "ta.5.p": "على الواي فاي بس عشان توفّر الباقة، أو في مواعيد معينة بس، وعدد التحميلات مع بعض زي ما تحب.",
    "ta.5.a": "عدد الاتصالات لكل ملف",
    "ta.6.h": "خلّيه على ذوقك", "ta.6.p": "فاتح أو غامق أو زي موبايلك، وخلفية سودا بالكامل لشاشات OLED، ولون أساسي بيلوّن التطبيق كله.",
    "ta.7.h": "كمبيوترك في جيبك", "ta.7.p": "لما يترَبط ببرق على الكمبيوتر: ابعتله لينك يحمّله، شوف تحميلاته، وانقل الملفات الخلصانة للموبايل.",
    "ag.h": "حمّل برق للأندرويد مجانًا", "ag.p": "أندرويد 10 أو أحدث. برق بيحدّث نفسه لما يطلع إصدار جديد.", "ag.c.h": "ثبّت برق", "ag.o.h": "حاجات تفيدك",
    "dl.a.upd": "عندك برق 0.24.1 أو أقدم؟ لو «حدّث الآن» مكملش، نزّل برق من هنا وثبّته فوق القديم. تحميلاتك وإعداداتك مش هتضيع.",
    "ag.pc": "عندك كمبيوتر؟ <a href=\"windows.html\">برق للويندوز</a> بيترَبط بموبايلك في ثواني.",
    "aq1": "أندرويد بيقول إنه منع التثبيت. أعمل إيه؟", "aa1": "برق بيتنزّل كملف APK من الموقع ده، مش من متجر، فأندرويد بيسأل مرة واحدة. اسمح بالتثبيت من المتصفح اللي نزّلت بيه، وافتح الملف تاني.",
    "aq2": "ملفاتي بتتحفظ فين؟", "aa2": "في Download/Barq على الموبايل، متقسمة فولدرات حسب النوع. والملفات اللي جاية من الكمبيوتر بتروح Download/Barq/Barq Drop.",
    "aq3": "برق يعرف عني إيه؟", "aa3": "تقريبًا ولا حاجة. مرة في اليوم برق بيبعت ملاحظة مجهولة عشان نعرف عدد المستخدمين ونصلّح المشاكل: رقم عشوائي معمول على موبايلك، وإصدار التطبيق، وموديل الموبايل، وإصدار أندرويد، واللغة، وعدد التحميلات اللي خلصت أو فشلت، وأسماء المواقع اللي جت منها (زي youtube.com). من غير اسم ولا حساب ولا روابط ولا أسماء ملفات. <a href=\"privacy.html\">سياسة الخصوصية</a>",

    // windows
    "wp.eye": "برق للويندوز · ويندوز 10 و 11", "wp.h": "مدير تحميل سريع لكمبيوترك",
    "wp.p": "الملفات الكبيرة على اتصالات كتير، والفيديوهات بالجودة اللي تختارها، والتورنت، كله في قائمة واحدة. وإضافة للمتصفح بتبعت تحميلاتك لبرق وبتمنع الإعلانات. وبرق على موبايلك يقدر يتحكم فيه.",
    "wp.btn": "تحميل للويندوز", "wp.zip": "نسخة محمولة", "wp.zip.s": "ملف zip من غير تثبيت", "wp.live": "ده برق للويندوز شغال. جرّب تدوس عليه.",
    "tw.k": "برق بيعمل إيه", "tw.h": "شوفه بيشتغل، خطوة بخطوة",
    "tw.1.h": "تحميلات المتصفح بتروح لبرق", "tw.1.p": "مع إضافة برق، أي تحميل تبدأه من المتصفح بيفتح في برق: اختار هيتحفظ فين وابدأ. الاتصالات الكتير بتخليه أسرع.",
    "tw.1.a": "كليك يمين على أي لينك: «تحميل ببرق» أو «تحميل كل الروابط»", "tw.1.b": "ولينكات الماجنت كمان بتفتح في برق",
    "tw.2.h": "أي فيديو، بالجودة اللي تحبها", "tw.2.p": "شغّل الفيديو ودوس «تحميل» اللي فوقه، أو حط اللينك في برق. كل جودة وقدامها حجمها.",
    "tw.2.a": "لحد 4K لو الموقع فيه، MP4 أو MKV", "tw.2.b": "صوت بس: MP3 أو M4A أو Opus أو FLAC", "tw.2.c": "الترجمة في ملف أو جوه الفيديو، وقوايم التشغيل",
    "tw.3.h": "الملفات الكبيرة، أسرع وأأمن", "tw.3.p": "كل ملف بيتقسم أجزاء بتتحمل مع بعض. ولو النت قطع أو الكمبيوتر اتقفل، برق بيكمّل من مكان ما وقف.",
    "tw.3.a": "لحد 32 اتصال للملف، وسرعة آخر دقيقة، والوقت الباقي", "tw.3.b": "قوائم ومجدول: حمّل بالليل، وحدد السرعة، وخلّي الكمبيوتر يقفل لما يخلص", "tw.3.c": "الجامع بيلاقي كل الملفات اللي في الصفحة",
    "tw.4.h": "التورنت في نفس القائمة", "tw.4.p": "افتح لينك ماجنت أو ملف تورنت، وبرق هيوريك ملفاته في ثواني. خلّي اللي محتاجه بس، واديه أولوية أعلى لو حبيت.",
    "tw.5.h": "درع برق بيمنع الإعلانات", "tw.5.p": "جوه الإضافة: الإعلانات والتتبع والنوافذ المنبثقة بتختفي من كل المواقع، والمواقع العربي كمان، والمربعات الفاضية اللي بتسيبها بتستخبى.",
    "tw.5.a": "EasyList وAdGuard وفلاتر uBlock وEasyPrivacy وقايمة عربي، وبتحدّث نفسها", "tw.5.b": "وقّفه في موقع واحد، أو اخفي أي حاجة في الصفحة بضغطة",
    "tw.6.h": "شكل برق أو الكلاسيكي: انت تختار", "tw.6.p": "شكل برق زي تطبيق الموبايل. والكلاسيكي هو الجدول المعروف مع شجرة التصنيفات. فاتح أو غامق أو زي الويندوز. برنامج التثبيت بيسألك مرة، وتقدر تغيّره من الخيارات ← المظاهر في أي وقت.",
    "wl.b1": "برق · غامق", "wl.b2": "برق · فاتح", "wl.b3": "كلاسيكي · غامق", "wl.b4": "كلاسيكي · فاتح",
    "tw.7.h": "كمبيوترك في جيبك", "tw.7.p": "دوس «الهاتف» في برق وامسح الكود ببرق على موبايلك، مرة واحدة. بعدها ابعت أي تحميل خلصان للموبايل، والموبايل يبعت للكمبيوتر روابط يحمّلها.",
    "wx.k": "إضافة المتصفح", "wx.h": "ضيف برق لمتصفحك",
    "wx.p": "ضيف إضافة برق لـ Edge أو Firefox من المتجر، أو لـ Chrome من فولدر برق نفسه. برق بيعرضها عليك وانت بتثبّته.",
    "wx.s1": "الملفات بتروح لبرق لوحدها", "wx.s1p": "أي تحميل تبدأه من المتصفح بيفتح في برق، باتصالات كتير واستكمال.",
    "wx.s2": "زرار تحميل على الفيديوهات", "wx.s2p": "شغّل الفيديو ودوس «تحميل» اللي فوقه: فيديو وصوت، أو صوت بس، أو جودة تانية.",
    "wx.s3": "كليك يمين على أي لينك", "wx.s3p": "«تحميل ببرق»، أو «تحميل كل الروابط»، أو «تحميل على الهاتف» عشان يروح لبرق على موبايلك.",
    "wx.s4": "درع برق بيمنع الإعلانات", "wx.s4p": "شغال من الأول، وتقدر توقّفه في أي موقع.",
    "wx.edge": "نزّلها لـ Edge", "wx.ff": "نزّلها لـ Firefox",
    "wx.tip": "Edge بيضيف الإضافة وهي مقفولة. لو Edge قال إن في إضافة جديدة اتضافت، دوس «تشغيل الإضافة». أو افتح edge://extensions وشغّل برق.",
    "wc.h": "بتستخدم Chrome؟",
    "wc.p": "برق لسه مش في متجر Chrome، فـ Chrome بياخده من فولدر برق: مرة واحدة في حوالي دقيقة. في برق افتح «مساعدة ← تثبيت إضافة المتصفح ← Google Chrome»، وزراير النافذة دي بتنسخلك كل حاجة.",
    "wc.1": "في Chrome افتح تاب جديد، واكتب chrome://extensions ودوس Enter.",
    "wc.2": "شغّل «Developer mode» («وضع مطوّر البرامج») من فوق الصفحة.",
    "wc.3": "دوس «Load unpacked» («تحميل إضافة تم فك حزمتها») واختار فولدر extension\\chrome-edge اللي جوه فولدر برق (نافذة برق بتنسخهولك).",
    "wc.4": "خلاص. سيب Developer mode شغال.",
    "wg.h": "حمّل برق للويندوز مجانًا", "wg.p": "ويندوز 10 أو 11، 64-bit. برنامج التثبيت بيضيف برق لقايمة ابدأ وبيعرض عليك إضافة المتصفح.",
    "wg.i.h": "برنامج التثبيت", "wg.i1": "نزّل برنامج التثبيت وشغّله.",
    "wg.i2": "لو الويندوز قال «Windows protected your PC»، دوس «More info» وبعدين «Run anyway».",
    "wg.i3": "اختار الشكل، وبعدين ضيف الإضافة لما برق يعرضها.",
    "wg.z.h": "نسخة محمولة", "wg.z.m": "ملف zip، من غير تثبيت",
    "wg.z1": "فكّه في أي مكان، حتى على فلاشة.", "wg.z2": "شغّل BarqDM.exe.", "wg.z3": "ضيف الإضافة من زراير المتاجر اللي فوق.",
    "wg.z.btn": "تحميل الـzip",
    "wq1": "الويندوز بيقول «Windows protected your PC». برق آمن؟",
    "wa1": "الويندوز بيقول كده على البرامج اللي لسه مش عارفها كويس. دوس «More info» وبعدين «Run anyway». وكل إصدار على GitHub ليه بصمة SHA-256، وبرق بيتأكد منها قبل ما يثبّت أي تحديث.",
    "wq2": "الإضافة اتضافت في Edge بس مش شغالة", "wa2": "Edge بيضيف الإضافات وهي مقفولة. افتح edge://extensions وشغّل برق، أو دوس «تشغيل الإضافة» لما Edge يسألك. وبرق كمان بيفكّرك.",
    "wq3": "بيشتغل مع كروم؟", "wa3": "أيوه. الإضافة لسه مش في متجر Chrome، فـ Chrome بياخدها من فولدر برق: في برق «مساعدة ← تثبيت إضافة المتصفح ← Google Chrome»، مرة واحدة في حوالي دقيقة (<a href=\"#chrome\">الخطوات</a>). ومن غيرها، برق بيحمّل أي لينك تحطه فيه.",
    "wq4": "برنامج التثبيت ولا النسخة المحمولة؟", "wa4": "برنامج التثبيت أسهل: قايمة ابدأ، وعرض الإضافة، والتحديث من جوه برق. والنسخة المحمولة بتحتفظ بكل حاجة في فولدرها.",
    "wq5": "برق بيبعت إيه عني؟", "wa5": "مرة في اليوم، ملاحظة مجهولة عشان نعدّ الأجهزة: رقم عشوائي معمول على كمبيوترك، وإصدار برق، وإصدار الويندوز، واللغة. ومن إصدار 1.19.3 كمان: عدد التحميلات اللي خلصت أو فشلت وسببها، وأنواع الملفات، وأسماء المواقع اللي جت منها (زي youtube.com)، والأجزاء اللي استخدمتها من برق. من غير اسم ولا روابط ولا أسماء ملفات. <a href=\"privacy.html\">سياسة الخصوصية</a>",
    "wq6": "أشيل برق إزاي؟", "wa6": "من إعدادات الويندوز ← التطبيقات، زي أي برنامج. والملفات اللي حمّلتها بتفضل مكانها."
  };
  // strings only the script shows
  var EN = { "try.done": "That's it: the video downloads while you keep watching, and Barq is open on your downloads.",
    "try.h2": "Watch it work, or tap the phone and try it yourself:", "try.self": "Try it yourself" };

  var D = document.documentElement;
  var nodes = document.querySelectorAll("[data-i]");
  nodes.forEach(function (n) { EN[n.getAttribute("data-i")] = n.innerHTML; });
  var titles = { en: document.title, ar: D.getAttribute("data-ar-title") || document.title };
  function isAr() { return D.lang === "ar"; }
  function tx(k) { var v = (isAr() ? AR : EN)[k]; return v == null ? EN[k] || "" : v; }
  function setLang(l) {
    var ar = l === "ar";
    D.lang = ar ? "ar" : "en"; D.dir = ar ? "rtl" : "ltr";
    nodes.forEach(function (n) { var k = n.getAttribute("data-i"), v = ar ? AR[k] : EN[k]; if (v != null) n.innerHTML = v; });
    document.title = titles[ar ? "ar" : "en"];
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === (ar ? "ar" : "en"))); });
    document.dispatchEvent(new Event("barq-lang"));
  }
  // The device's language until the visitor presses a language button; only that choice is kept.
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { var l = b.getAttribute("data-lang"); setLang(l); try { localStorage.setItem("barq-lang", l); } catch (e) {} });
  });
  setLang(isAr() ? "ar" : "en");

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
    var p = location.pathname;
    var page = /windows\.html$/i.test(p) ? "view_windows" : /android\.html$/i.test(p) ? "view_android" : /privacy\.html$/i.test(p) ? "view_privacy"
      : /(\/|index\.html)$/i.test(p) ? "view_home" : "";
    if (page) send(page);
    function pressed(e) {
      var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!a || (e.type === "auxclick" && e.button !== 1)) return;
      var id = a.id || "", u = a.href || "";
      var ev = /^wBtn/.test(id) || /BarqDM-Setup-[^/]*\.exe$/i.test(u) ? "dl_windows"
        : /^wZip/.test(id) || /BarqDM-Portable-[^/]*\.zip$/i.test(u) ? "dl_portable"
        : /^a32/.test(id) || /armeabi[^/]*\.apk$/i.test(u) ? "dl_android32"
        : /^aBtn/.test(id) || /\/Barq\.apk$/i.test(u) ? "dl_android"
        : /microsoftedge\.microsoft\.com\/addons/i.test(u) ? "ext_edge"
        : /addons\.mozilla\.org/i.test(u) ? "ext_firefox" : "";
      if (ev) send(ev);
    }
    document.addEventListener("click", pressed, true);
    document.addEventListener("auxclick", pressed, true);
  })();

  // light / dark button: the device's theme until it is pressed; pressing back to the device's theme forgets the choice
  (function () {
    var R = document.documentElement, mq = window.matchMedia ? matchMedia("(prefers-color-scheme: light)") : null;
    var btns = document.querySelectorAll("button.theme"); if (!btns.length) return;
    var lab = { en: { light: "Light colors", dark: "Dark colors" }, ar: { light: "ألوان فاتحة", dark: "ألوان غامقة" } };
    function cur() { return R.getAttribute("data-theme") === "light" ? "light" : "dark"; }
    function label() {
      var t = lab[R.lang === "ar" ? "ar" : "en"][cur() === "light" ? "dark" : "light"];
      btns.forEach(function (b) { b.setAttribute("aria-label", t); b.title = t; });
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var to = cur() === "light" ? "dark" : "light", dev = mq && mq.matches ? "light" : "dark";
        try { if (to === dev) localStorage.removeItem("barq-theme"); else localStorage.setItem("barq-theme", to); } catch (e) {}
        R.setAttribute("data-theme", to);
        document.querySelectorAll('meta[name="theme-color"]').forEach(function (c) { c.content = to === "light" ? "#f5f7fc" : "#050a18"; });
        label();
      });
    });
    document.addEventListener("barq-lang", label);
    if (mq) { if (mq.addEventListener) mq.addEventListener("change", label); else if (mq.addListener) mq.addListener(label); }
    label();
  })();

  // the latest versions, on every element that shows them (aVer, aVer2, ...)
  function mb(b) { return Math.round(b / 1048576) + " MB"; }
  function each(ids, f) { ids.forEach(function (id) { var e = document.getElementById(id); if (e) f(e); }); }
  function latest(repo, fn) {
    if (!window.fetch) return;
    fetch("https://api.github.com/repos/abdallafouad96/" + repo + "/releases/latest").then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.assets) fn(j); }).catch(function () {});
  }
  if (document.getElementById("aVer") || document.getElementById("aVer2")) latest("barq", function (j) {
    var v = String(j.tag_name || "").replace(/^v/i, "") || "—";
    each(["aVer", "aVer2"], function (e) { e.textContent = v; });
    j.assets.forEach(function (a) {
      if (a.name === "Barq.apk") { each(["aBtn", "aBtn2"], function (e) { e.href = a.browser_download_url; }); each(["aSize", "aSize2"], function (e) { e.textContent = mb(a.size); }); }
      else if (/armeabi/i.test(a.name)) each(["a32"], function (e) { e.href = a.browser_download_url; });
    });
  });
  if (document.getElementById("wVer") || document.getElementById("wVer2")) latest("barq-dm-windows-releases", function (j) {
    var v = String(j.tag_name || "").replace(/^v/i, "") || "—";
    each(["wVer", "wVer2"], function (e) { e.textContent = v; });
    j.assets.forEach(function (a) {
      if (/^BarqDM-Setup-.*\.exe$/i.test(a.name)) {
        each(["wBtn", "wBtn2"], function (e) { e.href = a.browser_download_url; });
        each(["wSize", "wSize2"], function (e) { e.textContent = mb(a.size); });
      } else if (/^BarqDM-Portable-.*\.zip$/i.test(a.name)) each(["wZip", "wZip2"], function (e) { e.href = a.browser_download_url; });
    });
  });

  /* ===================== the live app copies ===================== */
  var L = window.BarqLive; if (!L) return;
  var S = L.scenes, wait = L.wait, STOP = L.STOP;
  var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(id) { return document.getElementById(id); }
  function onScreen(el, fn, th) {
    if (!window.IntersectionObserver) { fn(true); return; }
    new IntersectionObserver(function (es) { fn(es[0].isIntersecting); }, { threshold: th || 0.2 }).observe(el);
  }

  /* a loop of scenes over one or more copies, while they are on screen; a touch hands them to the visitor for a while */
  function director(box, mocks, fn) {
    var tok = null, idle = null, vis = false, self = { active: !RM };
    function clean() { mocks.forEach(function (m) { if (m.touch) m.touch.classList.remove("on"); if (m.cur) m.cur.classList.remove("on"); m.fast = false; }); }
    self.start = function () {
      self.stop(); var my = tok = { dead: false };
      (async function () { try { while (!my.dead) { await fn(my); await wait(my, 30); } } catch (e) { if (e !== STOP) console.error(e); } })();
    };
    self.stop = function () { if (tok) tok.dead = true; tok = null; clean(); };
    self.user = function () { self.stop(); clearTimeout(idle); idle = setTimeout(function () { if (vis && self.active) self.start(); }, 16000); };
    mocks.forEach(function (m) { m.onUser = self.user; });
    onScreen(box, function (v) { vis = v; if (vis && self.active && !tok) self.start(); if (!vis) self.stop(); });
    return self;
  }

  /* a tour: the step in the middle of the screen plays on the copy next to it */
  function tour(stage, m, onStep) {
    var steps = stage.parentNode.querySelectorAll(".tstep"), cur = null;
    function go(st) {
      if (cur === st) return; cur = st;
      steps.forEach(function (s) { s.classList.toggle("on", s === st); });
      if (onStep) onStep(st);
      L.play(m, st.getAttribute("data-scene"));
    }
    steps.forEach(function (s) { var b = s.querySelector(".again"); if (b) b.addEventListener("click", function () { cur = null; go(s); }); });
    if (window.IntersectionObserver) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) go(e.target); }); }, { rootMargin: "-45% 0px -45% 0px" });
      steps.forEach(function (s) { io.observe(s); });
    } else go(steps[0]);
    m.onTakeover = function () {};
    return { go: go, cur: function () { return cur; } };
  }

  /* ---------- home: downloads from everywhere fly into the phone and the PC ---------- */
  var hero = $("heroStage");
  if (hero) (function () {
    var pc = L.pc(hero), ph = L.phone(hero, { screen: "dl" });
    // [label, letter, colour, kind, file name, size MB, where]; the last four hide on small screens
    var CH = [["YouTube", "Y", "#e5484d", "video", "Big Buck Bunny 4K.mp4", 512, "ph"], ["ubuntu-24.04.iso", "⬇", "#e95420", "iso", "ubuntu-24.04.1-desktop-amd64.iso", 5831.5, "pc"],
      ["TikTok", "T", "#111827", "video", "tiktok_7421.mp4", 9.6, "ph"], ["setup.exe", "⬇", "#2563eb", "exe", "BarqDM-Setup-1.19.3.exe", 105.2, "pc"],
      ["magnet:?xt=…", "⇣", "#16a34a", "torrent", "Big Buck Bunny", 263.6, "ph"], ["lecture.mp4", "▶", "#f59e0b", "video", "lecture-01.mp4", 356.1, "pc"],
      ["Facebook", "f", "#1877f2", "video", "fb_reel_0412.mp4", 22.4, "ph"], ["album.zip", "Z", "#7c3aed", "zip", "album-2026.zip", 184.3, "pc"],
      ["Instagram", "I", "#d6249f", "video", "insta_reel.mp4", 14.2, "ph"], ["X", "X", "#0f172a", "video", "x_video_1080.mp4", 31.7, "ph"]];
    var POS = [[-3, 8], [88, 3], [-6, 46], [92, 42], [3, 86], [79, 91], [27, 90], [53, 94], [-8, 27], [94, 66]];
    var chips = CH.map(function (c, i) {
      var e = document.createElement("div"); e.className = "chipf" + (i > 5 ? " x" : "");
      e.innerHTML = '<i style="background:' + c[2] + '">' + c[1] + "</i><bdi>" + c[0] + "</bdi>";
      e.style.left = POS[i][0] + "%"; e.style.top = POS[i][1] + "%";
      e.style.setProperty("--dx", (i % 2 ? -1 : 1) * (6 + i) + "px"); e.style.setProperty("--dy", (i % 3 ? 1 : -1) * (8 + i) + "px"); e.style.animationDelay = (-i * .7) + "s";
      hero.appendChild(e); return e;
    });
    director(hero, [pc, ph], async function (tok) {
      ph.reset({ screen: "dl" }); pc.reset();
      for (var i = 0; i < CH.length; i++) {
        var c = CH[i], e = chips[i];
        if (getComputedStyle(e).display === "none") continue;
        var to = c[6] === "ph" ? ph.frame : pc.frame, a = e.getBoundingClientRect(), b = to.getBoundingClientRect();
        e.classList.add("go"); e.style.transform = "translate(" + (b.left + b.width / 2 - a.left - a.width / 2) + "px," + (b.top + b.height * .35 - a.top - a.height / 2) + "px) scale(.5)"; e.style.opacity = "0";
        await wait(tok, 900);
        var id = "c" + i + Date.now();
        if (c[6] === "ph") { ph.addItem({ id: id, name: c[4], kind: c[3], size: c[5], done: 0, speed: 3 + Math.random() * 4, base: 4, state: "dl", peers: c[3] === "torrent" ? 21 : 0 }); }
        else pc.add({ id: id, name: c[4], kind: c[3], size: c[5], done: 0, speed: 8 + Math.random() * 6, base: 9, state: "dl", cat: c[3] === "video" ? "w_vid" : c[3] === "zip" ? "w_zip" : "w_prg", ago: 0 });
        await wait(tok, 1300);
        e.style.transition = "none"; e.style.transform = ""; void e.offsetWidth; e.style.transition = ""; e.classList.remove("go"); e.style.opacity = "";
      }
      await wait(tok, 2500);
    });
  })();

  /* ---------- home: the two apps ---------- */
  if ($("apPhone")) { var apPh = L.phone($("apPhone"), { screen: "dl" }); director($("apPhone"), [apPh], async function (tok) { await S.list(apPh, tok); }); }
  if ($("apPc")) { var apPc = L.pc($("apPc")); director($("apPc"), [apPc], async function (tok) { await S.catch(apPc, tok); }); }

  /* ---------- home: the phone and the PC together ---------- */
  var duo = $("duoStage");
  if (duo) (function () {
    var pc = L.pc(duo), ph = L.phone(duo, { screen: "dl" });
    var btns = document.querySelectorAll(".dstep"), order = ["drop", "send", "link"], at = 0, tok = null, timer = null, vis = false, user = false;
    ph.onDrop = function (name) { L.fly(ph.frame, pc.frame, "MP4").then(function () { pc.toast(L.t("w_recvd"), name || "VID_20261205_1932.mp4", 3600); }); };
    pc.onSend = function (x) { var row = pc.q('.w-tr[data-id="' + x.id + '"]'); L.fly(row || pc.frame, ph.frame, "MP4").then(function () { ph.notify(L.t("from_pc"), x.name); }); };
    ph.onToPc = function (x) {
      L.fly(ph.frame, pc.frame, "MKV").then(function () { pc.add({ id: "fromph" + Date.now(), name: x.name, kind: "video", size: x.size, done: 0, speed: 9.4, base: 9.4, state: "dl", cat: "w_vid", ago: 0 }); });
    };
    var PLAY = {
      drop: async function (t) {
        pc.reset(); ph.reset({ screen: "gal" });
        await wait(t, 1000);
        await ph.tap(t, ".a-gal .v"); await wait(t, 600);
        await ph.tap(t, '[data-act="galshare"]'); await wait(t, 900);
        await ph.tap(t, '[data-act="todrop"]'); await wait(t, 5200);
      },
      send: async function (t) {
        ph.reset({ screen: "dl" });
        await S.tophone(pc, t); await wait(t, 1800);
      },
      link: async function (t) {
        pc.reset(); ph.reset({ screen: "dev" });
        await wait(t, 900);
        await ph.typeLink("https://download.blender.org/demo/movies/Sintel.2010.720p.mkv", t); await wait(t, 400);
        await ph.tap(t, '[data-act="openpc"]'); await wait(t, 4600);
      }
    };
    function mark() { btns.forEach(function (b) { var on = b.getAttribute("data-duo") === order[at]; b.classList.toggle("on", on); var bar = b.querySelector(".bar"); if (bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; } }); }
    function stop() { if (tok) tok.dead = true; tok = null; [pc, ph].forEach(function (m) { if (m.touch) m.touch.classList.remove("on"); if (m.cur) m.cur.classList.remove("on"); }); }
    function run(loop) {
      stop(); mark(); var my = tok = { dead: false };
      PLAY[order[at]](my).then(function () {
        if (my.dead || !loop || !vis) return;
        at = (at + 1) % order.length; run(true);
      }, function (e) { if (e !== STOP) console.error(e); });
    }
    btns.forEach(function (b, i) { b.style.setProperty("--dur", "9s"); b.addEventListener("click", function () { at = i; user = false; clearTimeout(timer); run(!RM); }); });
    [pc, ph].forEach(function (m) { m.onUser = function () { stop(); btns.forEach(function (b) { b.classList.remove("on"); }); clearTimeout(timer); timer = setTimeout(function () { if (vis && !RM) run(true); }, 16000); }; });
    onScreen(duo, function (v) { vis = v; if (v && !tok && !RM) run(true); if (!v) stop(); });
    mark();
  })();

  /* ---------- android: it plays by itself; a tap on the phone hands it to the visitor ---------- */
  var tryBox = $("tryStage");
  if (tryBox) (function () {
    var ph = L.phone(tryBox, { screen: "vapp" }), lis = document.querySelectorAll("#tryList li"), done = $("tryDone"), head = $("tryHead"),
      btn = $("tryWatch"), hint = null, auto = null, at = 0, follow = null, vis = false, idle = null, mode = RM ? "self" : "auto";
    // [the action that finishes the step, where the hint points]
    var FLOW = [["share", '[data-act="share"]'], ["tobarq", ".a-share .barq"], ["q", ".a-qs"], ["startvid", ".a-sheet.vid .a-btn.pri"],
      ["ovcap", function () { return ph.ovM === "bub" ? ".ov-bub" : ".ov-cap"; }], ["ovopen", '.ov-list [data-act="ovopen"]']];
    function target() { var s = FLOW[at] && FLOW[at][1]; return s ? ph.q(typeof s === "function" ? s() : s) : null; }
    function place() {
      var el = target(); if (!el || mode !== "self") { if (hint) hint.style.opacity = "0"; return; }
      var k = parseFloat(getComputedStyle(ph.el).getPropertyValue("--k")) || 1, ra = ph.el.getBoundingClientRect(), rb = el.getBoundingClientRect();
      if (!rb.width) { hint.style.opacity = "0"; return; }
      hint.style.opacity = "1";
      hint.style.left = (rb.left - ra.left) / k - 3 + "px"; hint.style.top = (rb.top - ra.top) / k - 3 + "px"; hint.style.width = rb.width / k + 6 + "px"; hint.style.height = rb.height / k + 6 + "px";
    }
    function say(el, k) { if (el && el.getAttribute("data-i") !== k) { el.setAttribute("data-i", k); el.innerHTML = tx(k); } }
    function mark() {
      lis.forEach(function (li, i) { li.classList.toggle("ok", i < at); li.classList.toggle("now", i === at); });
      done.textContent = at >= FLOW.length ? tx("try.done") : "";
      if (!hint) { hint = document.createElement("div"); hint.className = "m-hint"; hint.style.opacity = "0"; ph.el.appendChild(hint); }
      clearInterval(follow);
      if (at < FLOW.length && mode === "self") follow = setInterval(place, 300); else hint.style.opacity = "0";
      say(head, mode === "auto" ? "try.h2" : "try.h");
      say(btn.querySelector("span"), mode === "auto" ? "try.self" : "try.watch");
      btn.querySelector("use").setAttribute("href", mode === "auto" ? "#i-hand" : "#i-play");
    }
    function stopAuto() { if (auto) auto.dead = true; auto = null; if (ph.touch) ph.touch.classList.remove("on"); ph.fast = false; }
    // the demo on a loop while it is on screen (once, without the loop, when the device asks for less motion)
    function runAuto() {
      stopAuto(); clearTimeout(idle); mode = "auto";
      var my = auto = { dead: false };
      (async function () {
        try {
          do { at = 0; mark(); await S.share(ph, my); at = FLOW.length; mark(); await wait(my, 3500); } while (!RM && !my.dead);
          if (auto === my) { auto = null; mode = "self"; mark(); }
        } catch (e) { if (e !== STOP) console.error(e); }
      })();
    }
    function toSelf() {
      stopAuto(); mode = "self"; ph.reset({ screen: "vapp" }); at = 0; mark();
      // a tap that started nothing (a scroll over the phone, say) gives the demo back after a while
      clearTimeout(idle); idle = setTimeout(function () { if (mode === "self" && at === 0 && vis && !RM) runAuto(); }, 20000);
    }
    ph.onUser = function () {};
    // while it plays, the visitor's first tap only takes over (the screen goes back to the video, the hint shows the way)
    ph.el.addEventListener("click", function (e) { if (e.isTrusted && mode === "auto") { e.stopImmediatePropagation(); e.preventDefault(); toSelf(); } }, true);
    // every tap, the visitor's or the demo's, moves the list on
    ph.el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]"); if (!b) return;
      var act = b.getAttribute("data-act");
      if ((act === "scrim" || act === "later") && at > 0 && at < 4) { at = 0; mark(); return; }
      if (act === "startvid" && at === 2) { at = 4; mark(); return; }   // the first quality was already picked
      if (act === "ovhd" && at === 5) { at = 4; mark(); return; }        // the list closed again
      if (at < FLOW.length && act === FLOW[at][0]) { at++; mark(); }
    });
    btn.addEventListener("click", function () { if (mode === "auto" && auto) toSelf(); else runAuto(); });
    onScreen(tryBox, function (v) { vis = v; if (v && mode === "auto" && !auto && !RM) runAuto(); if (!v && auto && !RM) stopAuto(); });
    document.addEventListener("barq-lang", function () { if (at >= FLOW.length) done.textContent = tx("try.done"); });
    mark();
  })();
  if ($("tourPhone")) tour($("tourPhone"), L.phone($("tourPhone"), { screen: "dl" }));

  /* ---------- windows: the PC on the first screen, and the tour ---------- */
  if ($("pcHero")) { var hp = L.pc($("pcHero")); director($("pcHero"), [hp], async function (tok) { await S.catch(hp, tok); await wait(tok, 600); await S.pc_video(hp, tok); await wait(tok, 600); }); }
  var tpc = $("tourPc");
  if (tpc) (function () {
    var pc = L.pc(tpc), pills = document.querySelectorAll("#looks .pill");
    function paint(look, th) { pills.forEach(function (p) { p.setAttribute("aria-pressed", String(p.getAttribute("data-look") === look && p.getAttribute("data-th") === th)); }); }
    pc.onLook = function (look, th) { paint(look, th || ""); };
    var t = tour(tpc, pc);
    pills.forEach(function (p) {
      p.addEventListener("click", function () {
        var st = p.closest(".tstep"); if (t.cur() !== st) t.go(st);
        L.stop(pc); pc.setLook(p.getAttribute("data-look"), p.getAttribute("data-th"));
      });
    });
  })();
})();
