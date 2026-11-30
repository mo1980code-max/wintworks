/* WintWorks Kids — shared JS. Vanilla only, everything guarded. */
(function () {
  "use strict";

  /* ---- Language: English / Arabic ---- */
  /* Arabic-first: first-time visitors (no stored choice) see Arabic.
     A stored choice always wins. */
  var LANG_KEY = "wwk-lang";
  var lang = "ar";
  try {
    var stored = window.localStorage && window.localStorage.getItem(LANG_KEY);
    if (stored === "ar" || stored === "en") lang = stored;
  } catch (e) { /* storage unavailable: stay on Arabic */ }

  var I18N = {
    "nav.home":     { en: "Home", ar: "الرئيسية" },
    "nav.colors":   { en: "Colors", ar: "الألوان" },
    "nav.numbers":  { en: "Numbers", ar: "الأرقام" },
    "nav.animals":  { en: "Animals", ar: "الحيوانات" },
    "nav.shapes":   { en: "Shapes", ar: "الأشكال" },
    "nav.alphabet": { en: "Alphabet", ar: "الحروف" },
    "nav.coloring": { en: "Coloring", ar: "التلوين" },
    "nav.quiz":     { en: "Quiz", ar: "الاختبار" },
    "nav.parents":  { en: "For Parents", ar: "للأهل" },
    "logo.tag":     { en: "LEARN • PLAY • COLOR", ar: "تعلّم • العب • لوّن" },
    "footer.tag":   { en: "Made with love for little learners. Free forever. No ads, no tracking.",
                      ar: "صُنع بحب لصغار المتعلمين. مجاني للأبد. بلا إعلانات وبلا تتبع." },
    "btn.hear":     { en: "🔊 Hear it!", ar: "🔊 اسمع!" },
    "btn.print":    { en: "🖨️ Print", ar: "🖨️ اطبع" },

    "title.index":    { en: "WintWorks Kids — Learn, Play & Color!", ar: "وينت ووركس للأطفال — تعلّم، العب ولوّن!" },
    "title.colors":   { en: "Learn Colors — WintWorks Kids", ar: "تعلّم الألوان — وينت ووركس للأطفال" },
    "title.numbers":  { en: "Learn Numbers 1–10 — WintWorks Kids", ar: "تعلّم الأرقام من 1 إلى 10 — وينت ووركس للأطفال" },
    "title.animals":  { en: "Learn Animals — WintWorks Kids", ar: "تعلّم الحيوانات — وينت ووركس للأطفال" },
    "title.shapes":   { en: "Learn Shapes — WintWorks Kids", ar: "تعلّم الأشكال — وينت ووركس للأطفال" },
    "title.alphabet": { en: "Learn the Alphabet A–Z — WintWorks Kids", ar: "تعلّم الحروف — وينت ووركس للأطفال" },
    "title.coloring": { en: "Coloring Pages — WintWorks Kids", ar: "صفحات التلوين — وينت ووركس للأطفال" },
    "title.quiz":     { en: "Fun Quiz for Kids — WintWorks Kids", ar: "اختبار ممتع للأطفال — وينت ووركس للأطفال" },
    "title.matching": { en: "Letter Matching Game — WintWorks Kids", ar: "لعبة مطابقة الحروف — وينت ووركس للأطفال" },
    "title.parents":  { en: "For Parents — WintWorks Kids", ar: "للأهل — وينت ووركس للأطفال" },

    "home.hero":     { en: "Learn, Play & Color!", ar: "تعلّم، العب ولوّن!" },
    "home.heroSub":  { en: "Big bright cards, cute animals and happy colors — made for little learners.",
                       ar: "بطاقات كبيرة ملوّنة وحيوانات لطيفة وألوان سعيدة — صُنعت لصغار المتعلمين." },
    "home.cotd":     { en: "Color of the Day:", ar: "لون اليوم:" },
    "home.cardColors":   { en: "Colors", ar: "الألوان" },
    "home.cardColorsD":  { en: "12 bright colors to learn and say!", ar: "12 لوناً ساطعاً لتتعلمها وتقولها!" },
    "home.cardNumbers":  { en: "Numbers", ar: "الأرقام" },
    "home.cardNumbersD": { en: "Count from 1 to 10 with fun pictures!", ar: "عدّ من 1 إلى 10 مع صور ممتعة!" },
    "home.cardAnimals":  { en: "Animals", ar: "الحيوانات" },
    "home.cardAnimalsD": { en: "Meet 12 friends and hear their sounds!", ar: "تعرّف على 12 صديقاً واسمع أصواتهم!" },
    "home.cardShapes":   { en: "Shapes", ar: "الأشكال" },
    "home.cardShapesD":  { en: "Circles, stars, hearts and more!", ar: "دوائر ونجوم وقلوب وأكثر!" },
    "home.cardAlphabet": { en: "Alphabet", ar: "الحروف" },
    "home.cardAlphabetD": { en: "A to Z — one fun word for every letter!",
                            ar: "من A إلى Z ومن أ إلى ي — كلمة ممتعة لكل حرف!" },
    "home.cardColoring":  { en: "Coloring Pages", ar: "صفحات التلوين" },
    "home.cardColoringD": { en: "Print and color 8 cute pictures!", ar: "اطبع ولوّن 8 صور لطيفة!" },
    "home.cardQuiz":   { en: "Fun Quiz", ar: "اختبار ممتع" },
    "home.cardQuizD":  { en: "10 happy questions — win 3 stars!", ar: "10 أسئلة ممتعة — اربح 3 نجوم!" },
    "home.cardParents":  { en: "For Parents", ar: "للأهل" },
    "home.cardParentsD": { en: "How to learn together — safe and free.", ar: "كيف نتعلم معاً — بأمان ومجاناً." },
    "home.cardMatching":  { en: "Letter Match", ar: "مطابقة الحروف" },
    "home.cardMatchingD": { en: "Match each letter to its word — a fun game!", ar: "طابق كل حرف مع كلمته — لعبة ممتعة!" },
    "home.cardWorksheets":  { en: "Worksheets", ar: "أوراق العمل" },
    "home.cardWorksheetsD": { en: "Trace and color every letter — print for free!", ar: "تتبّع ولوّن كل حرف — اطبع مجاناً!" },

    "nav.worksheets": { en: "Worksheets", ar: "أوراق العمل" },
    "title.letter":     { en: "Learn the Letter — WintWorks Kids", ar: "تعلّم الحرف — وينت ووركس للأطفال" },
    "title.worksheet":  { en: "Tracing Worksheet — WintWorks Kids", ar: "ورقة عمل التتبّع — وينت ووركس للأطفال" },
    "title.worksheets": { en: "Tracing Worksheets — WintWorks Kids", ar: "أوراق عمل التتبّع — وينت ووركس للأطفال" },
    "title.thisweek":   { en: "Letter of the Week — WintWorks Kids", ar: "حرف الأسبوع — وينت ووركس للأطفال" },

    "home.heroCta1": { en: "▶ Start Learning Free", ar: "▶ ابدأ التعلم مجاناً" },
    "home.heroCta2": { en: "Browse the Letters", ar: "تصفح الحروف" },
    "home.badge1": { en: "100% Free", ar: "مجاني بالكامل" },
    "home.badge2": { en: "No Sign-up", ar: "بلا تسجيل" },
    "home.badge3": { en: "Ready to Print", ar: "جاهز للطباعة" },
    "home.weekTitle": { en: "Letter of the Week", ar: "حرف الأسبوع" },
    "home.weekBtn":   { en: "Start the Letter of the Week →", ar: "← ابدأ حرف الأسبوع" },
    "home.howTitle": { en: "How to Use the Site?", ar: "كيف تستخدم الموقع؟" },
    "home.how1t": { en: "1. Pick a letter", ar: "1. اختر حرفاً" },
    "home.how1d": { en: "Open the Alphabet and tap any letter to see its page.",
                     ar: "افتح صفحة الحروف واضغط على أي حرف لترى صفحته." },
    "home.how2t": { en: "2. Listen & trace", ar: "2. اسمع وتتبّع" },
    "home.how2d": { en: "Hear the letter and its words, then trace it with your finger.",
                     ar: "اسمع الحرف وكلماته، ثم تتبّعه بإصبعك على الشاشة." },
    "home.how3t": { en: "3. Print & color", ar: "3. اطبع ولوّن" },
    "home.how3d": { en: "Print the tracing worksheet and color it with real crayons!",
                     ar: "اطبع ورقة عمل التتبّع ولوّنها بألوان شمعية حقيقية!" },
    "home.faqTitle": { en: "Questions Parents Ask", ar: "أسئلة شائعة" },
    "home.faq1q": { en: "Is the site really free?", ar: "هل الموقع مجاني فعلاً؟" },
    "home.faq1a": { en: "Yes — every page, game and printable worksheet is 100% free, forever.",
                     ar: "نعم — كل صفحة ولعبة وورقة عمل قابلة للطباعة مجانية 100%، للأبد." },
    "home.faq2q": { en: "What age is it for?", ar: "لأي عمر يناسب الموقع؟" },
    "home.faq2a": { en: "Children aged 3 to 7. Younger children can listen and color with a grown-up; older children can play the quiz and the matching game alone.",
                     ar: "للأطفال من عمر 3 إلى 7 سنوات. يستطيع الصغار الاستماع والتلوين مع شخص كبير، بينما يلعب الأكبر الاختبار ولعبة المطابقة بمفردهم." },
    "home.faq3q": { en: "Do I need to sign up?", ar: "هل أحتاج إلى تسجيل؟" },
    "home.faq3a": { en: "No. There are no accounts, no passwords and no personal information collected — just open the site and play.",
                     ar: "لا. لا توجد حسابات ولا كلمات مرور ولا نجمع أي معلومات شخصية — فقط افتح الموقع والعب." },
    "home.faq4q": { en: "How do I print a worksheet?", ar: "كيف أطبع أوراق العمل؟" },
    "home.faq4a": { en: "Open any letter page, tap “Print the Worksheet”, then press the print button. The sheet prints on one A4 page.",
                     ar: "افتح صفحة أي حرف، واضغط «اطبع ورقة العمل»، ثم اضغط زر الطباعة. تُطبع الورقة على صفحة A4 واحدة." },
    "home.faq5q": { en: "Is there real Arabic pronunciation?", ar: "هل يوجد نطق عربي حقيقي؟" },
    "home.faq5a": { en: "Yes! Every Arabic letter and word is spoken with a recorded Arabic voice, so it sounds right even on devices with no Arabic voice installed.",
                     ar: "نعم! كل حرف وكلمة عربية يُنطق بصوت عربي مسجّل، فيبدو صحيحاً حتى على الأجهزة التي لا يوجد فيها صوت عربي." },
    "home.faq6q": { en: "Does it work on a phone?", ar: "هل يعمل على الهاتف؟" },
    "home.faq6a": { en: "Yes — the whole site works on phones and tablets. Children can trace letters with a finger right on the screen.",
                     ar: "نعم — الموقع كله يعمل على الهواتف والأجهزة اللوحية، ويمكن للأطفال تتبّع الحروف بإصبعهم على الشاشة مباشرة." },

    "alphabet.learnLetter": { en: "Learn this letter →", ar: "← تعلّم الحرف" },

    "letter.back":       { en: "← All Letters", ar: "← كل الحروف" },
    "letter.weekBadge":  { en: "⭐ Letter of the Week", ar: "⭐ حرف الأسبوع" },
    "letter.formsTitle": { en: "Letter Forms", ar: "أشكال الحرف" },
    "form.isolated": { en: "Alone", ar: "منفصل" },
    "form.initial":  { en: "At the start", ar: "في أول الكلمة" },
    "form.medial":   { en: "In the middle", ar: "في وسط الكلمة" },
    "form.final":    { en: "At the end", ar: "في آخر الكلمة" },
    "letter.harakatTitle": { en: "Sounds & Harakaat", ar: "الحركات" },
    "letter.harakRow":   { en: "With harakaat:", ar: "بالحركات:" },
    "letter.maddRow":    { en: "With madd:", ar: "مع المدود:" },
    "letter.tanweenRow": { en: "With tanween:", ar: "بالتنوين:" },
    "letter.wordsTitle": { en: "Words that Start with the Letter", ar: "كلمات تبدأ بالحرف" },
    "letter.traceTitle": { en: "Trace the Letter", ar: "تتبّع الحرف" },
    "letter.traceSub":   { en: "Draw over the letter with your finger or mouse — cover it to win stars!",
                           ar: "ارسم فوق الحرف بإصبعك أو بالفأرة — غطِّه لتربح النجوم!" },
    "letter.traceClear": { en: "🧹 Clear", ar: "🧹 امسح" },
    "letter.traceHear":  { en: "🔊 Hear the Letter", ar: "🔊 اسمع الحرف" },
    "letter.traceDone":  { en: "🎉 Well done! ★★★", ar: "🎉 أحسنت! ★★★" },
    "letter.worksheetBtn": { en: "🖨️ Print the Worksheet", ar: "🖨️ اطبع ورقة العمل" },
    "letter.matchBtn":     { en: "🎮 Play the Matching Game", ar: "🎮 العب لعبة المطابقة" },
    "letter.airBtn":       { en: "✋ Trace in the Air", ar: "✋ تتبّع في الهواء" },

    "title.airtrace": { en: "Air Trace — Draw in the Air! — WintWorks Kids",
                        ar: "التتبّع في الهواء — ارسم في الهواء! — وينت ووركس للأطفال" },
    "home.cardAir":  { en: "Air Trace", ar: "التتبّع في الهواء" },
    "home.cardAirD": { en: "Draw letters in the air with your fingertip!", ar: "ارسم الحروف في الهواء بطرف إصبعك!" },
    "air.title": { en: "✋ Air Trace", ar: "✋ التتبّع في الهواء" },
    "air.sub":   { en: "Draw the letter in the air with your fingertip — or with your mouse or finger on the screen!",
                    ar: "ارسم الحرف في الهواء بطرف إصبعك — أو بالفأرة أو بإصبعك على الشاشة!" },
    "air.privacyTitle": { en: "🔒 Your camera stays private", ar: "🔒 كاميرتك تبقى خاصة" },
    "air.privacy": { en: "The camera image stays on your device. Nothing is recorded or sent anywhere — only the position of your fingertip is used. You can stop the camera at any time.",
                      ar: "صورة الكاميرا تبقى على جهازك. لا يُسجَّل شيء ولا يُرسَل أي شيء إلى أي مكان — نستخدم موضع طرف الإصبع فقط، ويمكنك إيقاف الكاميرا في أي وقت." },
    "air.pick": { en: "Pick a letter:", ar: "اختر حرفاً:" },
    "air.traceTitle": { en: "Draw in the Air", ar: "ارسم في الهواء" },
    "air.traceSub":   { en: "Start the camera and draw with your fingertip in the air — or just use your mouse or finger here!",
                        ar: "شغّل الكاميرا وارسم بطرف إصبعك في الهواء — أو استخدم الفأرة أو إصبعك هنا!" },
    "air.startCam": { en: "📷 Start Camera", ar: "📷 شغّل الكاميرا" },
    "air.stopCam":  { en: "⏹ Stop Camera", ar: "⏹ أوقف الكاميرا" },
    "air.clear":    { en: "🧹 Clear", ar: "🧹 امسح" },
    "air.statusReady":   { en: "Trace with your mouse or finger — or start the camera to draw in the air!",
                           ar: "تتبّع بالفأرة أو بإصبعك — أو شغّل الكاميرا لترسم في الهواء!" },
    "air.statusLoading": { en: "Loading hand-tracking…", ar: "جارٍ تحميل تتبّع اليد…" },
    "air.statusCamOn":   { en: "Camera on! Move your fingertip in the air to draw.",
                           ar: "الكاميرا تعمل! حرّك طرف إصبعك في الهواء لترسم." },
    "air.statusCamOff":  { en: "Camera off. Trace with your mouse or finger.",
                           ar: "الكاميرا متوقفة. تتبّع بالفأرة أو بإصبعك." },
    "air.statusNoCam":   { en: "No camera found — you can still trace with your mouse or finger!",
                           ar: "لا توجد كاميرا — يمكنك التتبّع بالفأرة أو بإصبعك!" },
    "air.statusDenied":  { en: "Camera permission was denied — you can still trace with your mouse or finger!",
                           ar: "تم رفض إذن الكاميرا — يمكنك التتبّع بالفأرة أو بإصبعك!" },
    "air.statusLoadFail": { en: "Hand-tracking could not load — you can still trace with your mouse or finger!",
                           ar: "تعذّر تحميل تتبّع اليد — يمكنك التتبّع بالفأرة أو بإصبعك!" },

    "ws.title": { en: "📄 Tracing Worksheets!", ar: "📄 أوراق عمل التتبّع!" },
    "ws.sub":   { en: "Print any letter, trace it, and color it — all free!",
                   ar: "اطبع أي حرف وتتبّعه ولوّنه — كلها مجانية!" },
    "ws.cardCta": { en: "Print the sheet →", ar: "← اطبع الورقة" },
    "ws.sheetTitle":  { en: "Tracing Worksheet", ar: "ورقة عمل التتبّع" },
    "ws.starsNote":   { en: "Color a star for every row you finish!", ar: "لوّن نجمة لكل سطر تكمله!" },
    "ws.findTitle":   { en: "Find the letter and color it!", ar: "ابحث عن الحرف ولوّنه!" },
    "ws.colorWord":   { en: "Color the picture and the word!", ar: "لوّن الصورة والكلمة!" },
    "ws.nameLine":    { en: "My name:", ar: "اسمي:" },
    "ws.printBtn":    { en: "🖨️ Print the Sheet", ar: "🖨️ اطبع الورقة" },
    "ws.backLetter":  { en: "← Back to the Letter", ar: "← عودة إلى الحرف" },
    "ws.backAll":     { en: "← All Worksheets", ar: "← كل أوراق العمل" },

    "week.title":     { en: "Letter of the Week", ar: "حرف الأسبوع" },
    "week.planTitle": { en: "Your 5-Day Plan", ar: "خطتك في 5 أيام" },
    "week.day":       { en: "Day {n}", ar: "اليوم {n}" },
    "week.go":        { en: "Start →", ar: "← ابدأ" },
    "week.day1t": { en: "Meet the letter", ar: "تعرّف على الحرف" },
    "week.day1d": { en: "Hear the letter and its word, and say it out loud together!",
                     ar: "اسمع الحرف وكلمته وقُلها بصوت عالٍ معاً!" },
    "week.day2t": { en: "Letter forms", ar: "أشكال الحرف" },
    "week.day2d": { en: "See how the letter looks at the start, in the middle and at the end of a word.",
                     ar: "شاهد كيف يبدو الحرف في أول الكلمة ووسطها وآخرها." },
    "week.day3t": { en: "Harakaat", ar: "الحركات" },
    "week.day3d": { en: "Tap the letter with َ ِ ُ and hear how its sound changes!",
                     ar: "اضغط على الحرف بالحركات واسمع كيف يتغير صوته!" },
    "week.day4t": { en: "Words", ar: "الكلمات" },
    "week.day4d": { en: "Learn 6 words that start with the letter — with pictures!",
                     ar: "تعلّم 6 كلمات تبدأ بالحرف — مع الصور!" },
    "week.day5t": { en: "Review & play", ar: "مراجعة ولعب" },
    "week.day5d": { en: "Play the matching game and win 3 stars!",
                     ar: "العب لعبة المطابقة واربح 3 نجوم!" },

    "colors.title":  { en: "🌈 Learn Colors!", ar: "🌈 تعلّم الألوان!" },
    "colors.sub":    { en: "Tap a card to hear the color. Can you find something this color at home?",
                       ar: "اضغط على بطاقة لتسمع اللون. هل تستطيع أن تجد شيئاً بهذا اللون في المنزل؟" },
    "numbers.title": { en: "🔢 Numbers 1 to 10!", ar: "🔢 الأرقام من 1 إلى 10!" },
    "numbers.sub":   { en: "Tap a card to hear the number — then count the dots out loud!",
                       ar: "اضغط على بطاقة لتسمع الرقم — ثم عدّ النقاط بصوت عالٍ!" },
    "animals.title": { en: "🐾 Meet the Animals!", ar: "🐾 تعرّف على الحيوانات!" },
    "animals.sub":   { en: "Tap a card to hear the animal — can you make its sound too?",
                       ar: "اضغط على بطاقة لتسمع الحيوان — هل تستطيع تقليد صوته أيضاً؟" },
    "shapes.title":  { en: "⭐ Learn Shapes!", ar: "⭐ تعلّم الأشكال!" },
    "shapes.sub":    { en: "Tap a card to hear the shape — shapes are everywhere around you!",
                       ar: "اضغط على بطاقة لتسمع الشكل — الأشكال في كل مكان حولك!" },
    "alphabet.title":   { en: "🔤 The Alphabet A to Z!", ar: "🔤 الحروف من A إلى Z!" },
    "alphabet.sub":     { en: "Tap a card to hear the letter and its word!", ar: "اضغط على بطاقة لتسمع الحرف وكلمته!" },
    "alphabet.enTitle": { en: "English Alphabet A–Z", ar: "الحروف الإنجليزية A–Z" },
    "alphabet.arTitle": { en: "Arabic Alphabet", ar: "الحروف العربية" },
    "alphabet.arSub":   { en: "Tap a card to hear the Arabic letter and its word!",
                          ar: "اضغط على بطاقة لتسمع الحرف العربي وكلمته!" },
    "alphabet.playMatch": { en: "🎮 Play the Letter Matching Game!", ar: "🎮 العب لعبة مطابقة الحروف!" },
    "coloring.title": { en: "🖍️ Coloring Pages!", ar: "🖍️ صفحات التلوين!" },
    "coloring.sub":   { en: "Pick a picture, print it, and color it any way you like!",
                        ar: "اختر صورة واطبعها ولوّنها كما تحب!" },
    "quiz.title":    { en: "🎉 Fun Quiz!", ar: "🎉 اختبار ممتع!" },
    "quiz.sub":      { en: "10 happy questions. Can you win 3 stars?", ar: "10 أسئلة ممتعة. هل تستطيع الفوز بـ 3 نجوم؟" },
    "quiz.endTitle": { en: "Quiz Finished!", ar: "انتهى الاختبار!" },
    "quiz.endNote":  { en: "Ask a grown-up to play with you and try again!",
                       ar: "اطلب من شخص كبير أن يلعب معك وحاول مرة أخرى!" },
    "quiz.again":    { en: "🔄 Play Again", ar: "🔄 العب مجدداً" },

    "quiz.qnum":  { en: "QUESTION {n} OF {t}", ar: "السؤال {n} من {t}" },
    "quiz.score": { en: "Score: {s}", ar: "النقاط: {s}" },
    "quiz.great": { en: "Great job!", ar: "أحسنت!" },
    "quiz.try":   { en: "Good try!", ar: "محاولة جيدة!" },
    "quiz.well":  { en: "Well done!", ar: "أحسنت!" },
    "quiz.finishPre":     { en: "You got {s} out of {t} right!", ar: "أجبت عن {s} من {t} إجابات صحيحة!" },
    "quiz.finishPerfect": { en: "Amazing! You are a superstar!", ar: "رائع! أنت نجم خارق!" },
    "quiz.finishGood":    { en: "Well done, clever kid!", ar: "أحسنت يا بطل!" },
    "quiz.finishTry":     { en: "Good try! Play again and beat your score!", ar: "محاولة جيدة! العب مجدداً وحسّن نتيجتك!" },

    "match.title":    { en: "🎮 Letter Matching Game!", ar: "🎮 لعبة مطابقة الحروف!" },
    "match.sub":      { en: "Match each letter to its word — 10 rounds, win 3 stars!",
                        ar: "طابق كل حرف مع كلمته — 10 جولات، واربح 3 نجوم!" },
    "match.how":      { en: "Tap the big letter to hear it, then tap the word that starts with that letter. 10 rounds — good luck!",
                        ar: "اضغط على الحرف الكبير لتسمعه، ثم اضغط على الكلمة التي تبدأ بهذا الحرف. 10 جولات — بالتوفيق!" },
    "match.play":     { en: "▶ Play!", ar: "▶ العب!" },
    "match.tap":      { en: "Tap the letter to hear it — then tap the matching word!",
                        ar: "اضغط على الحرف لتسمعه — ثم اضغط على الكلمة المطابقة!" },
    "match.round":    { en: "ROUND {n} OF {t}", ar: "الجولة {n} من {t}" },
    "match.score":    { en: "Score: {s}", ar: "النقاط: {s}" },
    "match.endTitle": { en: "Game Finished!", ar: "انتهت اللعبة!" },
    "match.finish":   { en: "You matched {s} out of {t}!", ar: "طابقت {s} من {t}!" },
    "match.endNote":  { en: "Ask a grown-up to play with you and try again!",
                        ar: "اطلب من شخص كبير أن يلعب معك وحاول مرة أخرى!" },
    "match.endNotePerfect": { en: "🌟 Amazing! A perfect score — you're a letter superstar!",
                        ar: "🌟 مذهل! علامة كاملة — أنت نجم الحروف!" },
    "match.endNoteGreat":   { en: "🎉 Great job! You matched almost all the letters!",
                        ar: "🎉 أحسنت! طابقت معظم الحروف!" },
    "match.endNoteGood":    { en: "👍 Good try! Practice makes perfect — play again!",
                        ar: "👍 محاولة جيدة! التدريب يصنع الإتقان — العب مجدداً!" },
    "match.again":    { en: "🔄 Play Again", ar: "🔄 العب مجدداً" },

    "parents.title": { en: "👨‍👩‍👧 For Parents", ar: "👨‍👩‍👧 للأهل" },
    "parents.sub":   { en: "Everything you need to know about learning here — in one minute.",
                       ar: "كل ما تحتاج معرفته عن التعلم هنا — في دقيقة واحدة." },
    "parents.s1t": { en: "🌈 What children learn here", ar: "🌈 ماذا يتعلم الأطفال هنا" },
    "parents.s1l1": { en: "<strong>Colors:</strong> 12 colors with real examples (Red — Apple, Blue — Sky).",
                      ar: "<strong>الألوان:</strong> 12 لوناً مع أمثلة حقيقية (أحمر — تفاحة، أزرق — سماء)." },
    "parents.s1l2": { en: "<strong>Numbers:</strong> counting 1–10 with dots and everyday examples.",
                      ar: "<strong>الأرقام:</strong> العد من 1 إلى 10 مع النقاط وأمثلة من الحياة اليومية." },
    "parents.s1l3": { en: "<strong>Animals:</strong> 12 animals and the sounds they make.",
                      ar: "<strong>الحيوانات:</strong> 12 حيواناً وأصواتها." },
    "parents.s1l4": { en: "<strong>Shapes:</strong> 8 shapes linked to things children know (Circle — Ball).",
                      ar: "<strong>الأشكال:</strong> 8 أشكال مرتبطة بأشياء يعرفها الأطفال (دائرة — كرة)." },
    "parents.s1l5": { en: "<strong>Alphabet:</strong> A–Z, one simple English word per letter.",
                      ar: "<strong>الحروف:</strong> A–Z بالإنجليزية وأ–ي بالعربية، كلمة بسيطة لكل حرف." },
    "parents.s1l6": { en: "<strong>Coloring:</strong> 8 printable pictures for crayons and quiet time.",
                      ar: "<strong>التلوين:</strong> 8 صور قابلة للطباعة للألوان الشمعية ووقت هادئ." },
    "parents.s1l7": { en: "<strong>Quiz:</strong> a gentle 10-question game that builds confidence with stars, never with failure.",
                      ar: "<strong>الاختبار:</strong> لعبة لطيفة من 10 أسئلة تبني الثقة بالنجوم، دون أي فشل." },
    "parents.s1p": { en: "All words are simple English, chosen for ages 3–7 and for learning together.",
                     ar: "كل الكلمات بسيطة باللغتين الإنجليزية والعربية، ومناسبة لعمر 3–7 سنوات وللتعلم معاً." },
    "parents.s2t": { en: "💡 How to use the cards with your child", ar: "💡 كيف تستخدم البطاقات مع طفلك" },
    "parents.s2l1": { en: "<strong>10 minutes is enough.</strong> Pick one section a day — Colors on Monday, Animals on Tuesday.",
                      ar: "<strong>10 دقائق تكفي.</strong> اختر قسماً واحداً كل يوم — الألوان يوم الاثنين، والحيوانات يوم الثلاثاء." },
    "parents.s2l2": { en: "<strong>Say it, then ask.</strong> Tap a card to hear the word, say it together, then ask: “Can you find something red in this room?”",
                      ar: "<strong>قُلها ثم اسأل.</strong> اضغط على بطاقة لتسمع الكلمة، وقولاها معاً، ثم اسأل: «هل تستطيع أن تجد شيئاً أحمر في هذه الغرفة؟»" },
    "parents.s2l3": { en: "<strong>Count everything.</strong> On the Numbers page, count the dots out loud together, then count real things: fingers, apples, toys.",
                      ar: "<strong>عدّ كل شيء.</strong> في صفحة الأرقام، عدّوا النقاط بصوت عالٍ معاً، ثم عدّوا أشياء حقيقية: الأصابع والتفاح والألعاب." },
    "parents.s2l4": { en: "<strong>Make the sounds.</strong> Animal sounds are the easiest win — children love to roar like a lion and moo like a cow.",
                      ar: "<strong>قلّد الأصوات.</strong> أصوات الحيوانات أسهل متعة — الأطفال يحبون الزئير كالأسد والخوار كالبقرة." },
    "parents.s2l5": { en: "<strong>Print and color.</strong> Coloring pages work best away from the screen, with real crayons and praise for every picture.",
                      ar: "<strong>اطبع ولوّن.</strong> صفحات التلوين أفضل بعيداً عن الشاشة، مع ألوان شمعية حقيقية ومدح لكل صورة." },
    "parents.s2l6": { en: "<strong>Celebrate, don’t test.</strong> The quiz gives stars for effort. If your child gets one wrong, laugh together and try again.",
                      ar: "<strong>احتفل ولا تختبر.</strong> الاختبار يمنح نجوماً على الجهد. إذا أخطأ طفلك في إجابة، اضحكا معاً وحاولا مجدداً." },
    "parents.s3t": { en: "⏰ A note on screen time", ar: "⏰ ملاحظة عن وقت الشاشة" },
    "parents.s3p": { en: "Short, shared sessions beat long solo ones. Sit with your child, talk about the pictures, and stop while it is still fun — they will ask to come back tomorrow. For children aged 3–5, about 10–15 minutes a day is plenty.",
                     ar: "الجلسات القصيرة المشتركة أفضل من الجلسات الطويلة المنفردة. اجلس مع طفلك وتحدث عن الصور وتوقف بينما الأمر ما زال ممتعاً — سيطلب العودة غداً. للأطفال من عمر 3–5 سنوات، تكفي نحو 10–15 دقيقة في اليوم." },
    "parents.s4t": { en: "🔒 Safe, free, and private", ar: "🔒 آمن ومجاني وخاص" },
    "parents.s4l1": { en: "<strong>100% free.</strong> Every page, card and coloring sheet costs nothing.",
                      ar: "<strong>مجاني 100%.</strong> كل صفحة وبطاقة وورقة تلوين لا تكلف شيئاً." },
    "parents.s4l2": { en: "<strong>No ads.</strong> There are no advertisements anywhere on this site.",
                      ar: "<strong>بلا إعلانات.</strong> لا توجد إعلانات في أي مكان في هذا الموقع." },
    "parents.s4l3": { en: "<strong>No tracking.</strong> We do not use analytics, cookies or accounts, and we collect no information about your child.",
                      ar: "<strong>بلا تتبع.</strong> لا نستخدم التحليلات أو ملفات تعريف الارتباط أو الحسابات، ولا نجمع أي معلومات عن طفلك." },
    "parents.s4l4": { en: "<strong>No links out.</strong> Every link on the site stays inside WintWorks Kids — children cannot wander to other websites from here.",
                      ar: "<strong>بلا روابط خارجية.</strong> كل روابط الموقع تبقى داخل وينت ووركس للأطفال — لا يستطيع الأطفال الانتقال إلى مواقع أخرى من هنا." },
    "parents.s4l5": { en: "<strong>Works offline-ish.</strong> Once a page has loaded, it needs no internet connection to keep working (except the optional read-aloud voice, which uses your device’s own speech).",
                      ar: "<strong>يعمل دون اتصال تقريباً.</strong> بعد تحميل الصفحة، لا تحتاج إلى اتصال بالإنترنت لتعمل (باستثناء صوت القراءة الاختياري، الذي يستخدم النطق الخاص بجهازك)." },
    "parents.s5t": { en: "✉️ Questions or ideas?", ar: "✉️ أسئلة أو أفكار؟" },
    "parents.s5p": { en: "We love hearing from families. If a word is too hard, a picture is confusing, or your child wants a new section (dinosaurs? space? food?), tell us and we will try to add it.",
                     ar: "يسعدنا أن نسمع من العائلات. إذا كانت كلمة صعبة أو صورة مربكة، أو أراد طفلك قسماً جديداً (ديناصورات؟ فضاء؟ طعام؟)، أخبرنا وسنحاول إضافته." },
    "parents.back": { en: "← Back to the fun", ar: "← عودة إلى المرح" }
  };

  function tr(key) {
    var e = I18N[key];
    return (e && e[lang]) || (e && e.en) || "";
  }
  function fmt(str, map) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) {
      return (map[k] != null) ? map[k] : m;
    });
  }

  /* ---- Speak a word aloud (Web Speech API, guarded) ----
     Picking an explicit voice matters: setting only utterance.lang
     leaves many browsers on their default (English) voice, which then
     reads Arabic text with English pronunciation. So we choose a real
     Arabic voice (ar-SA, ar-EG, or any ar-*) when the text is Arabic,
     and an English voice otherwise. If the device has no Arabic voice
     at all, the browser falls back to its default voice. */
  function pickVoice(wantAr) {
    try {
      var vs = window.speechSynthesis.getVoices() || [];
      var exact = wantAr ? "ar-SA" : "en-US";
      var prefix = wantAr ? "ar" : "en";
      var i;
      for (i = 0; i < vs.length; i++) if (vs[i].lang === exact) return vs[i];
      for (i = 0; i < vs.length; i++) {
        if (vs[i].lang && vs[i].lang.toLowerCase().indexOf(prefix) === 0) return vs[i];
      }
    } catch (e) { /* no voices: fall back to lang only */ }
    return null;
  }
  /* ---- Pre-recorded Arabic audio ----
     Real Arabic voice clips (audio/ar/*.mp3). Used first for Arabic
     text so the words sound Arabic even on devices with no Arabic
     TTS voice installed at all. Falls back to speechSynthesis. */
  var AUDIO_AR = {
    "أ أسد": "audio/ar/alif-asad.mp3",
    "أبيض": "audio/ar/abyad.mp3",
    "أحسنت يا بطل!": "audio/ar/ahsant-batal.mp3",
    "أحسنت!": "audio/ar/ahsant.mp3",
    "أحمر": "audio/ar/ahmar.mp3",
    "أخضر": "audio/ar/akhdar.mp3",
    "أربعة": "audio/ar/arbaa.mp3",
    "أزرق": "audio/ar/azraq.mp3",
    "أسد": "audio/ar/asad.mp3",
    "أسود": "audio/ar/aswad.mp3",
    "أصفر": "audio/ar/asfar.mp3",
    "أي حيوان يقول «زئير»؟": "audio/ar/q-roar.mp3",
    "أي شكل له 3 أضلاع؟": "audio/ar/q-3-sides.mp3",
    "اثنان": "audio/ar/ithnan.mp3",
    "ب بطة": "audio/ar/ba-batta.mp3",
    "برتقالي": "audio/ar/burtuqali.mp3",
    "بطة": "audio/ar/batta.mp3",
    "بطّ!": "audio/ar/batt.mp3",
    "بقرة": "audio/ar/baqara.mp3",
    "بنفسجي": "audio/ar/banafsaji.mp3",
    "بني": "audio/ar/bunni.mp3",
    "بيضاوي": "audio/ar/baydawi.mp3",
    "ت تفاحة": "audio/ar/ta-tuffaha.mp3",
    "تسعة": "audio/ar/tisaa.mp3",
    "ث ثعلب": "audio/ar/tha-thalab.mp3",
    "ثلاثة": "audio/ar/thalatha.mp3",
    "ثمانية": "audio/ar/thamaniya.mp3",
    "ج جمل": "audio/ar/jim-jamal.mp3",
    "ح حصان": "audio/ar/ha-hisan.mp3",
    "خ خروف": "audio/ar/kha-kharuf.mp3",
    "خمسة": "audio/ar/khamsa.mp3",
    "خنزير": "audio/ar/khinzir.mp3",
    "خوار!": "audio/ar/khuwar.mp3",
    "د دب": "audio/ar/dal-dubb.mp3",
    "دائرة": "audio/ar/daira.mp3",
    "ذ ذئب": "audio/ar/dhal-dhib.mp3",
    "ذهبي": "audio/ar/dhahabi.mp3",
    "ر رمان": "audio/ar/ra-rumman.mp3",
    "رائع! أنت نجم خارق!": "audio/ar/rai-najm.mp3",
    "رمادي": "audio/ar/ramadi.mp3",
    "ز زرافة": "audio/ar/zay-zarafa.mp3",
    "س سمكة": "audio/ar/sin-samaka.mp3",
    "سبعة": "audio/ar/sabaa.mp3",
    "ستة": "audio/ar/sitta.mp3",
    "سمكة": "audio/ar/samaka.mp3",
    "ش شمس": "audio/ar/shin-shams.mp3",
    "ص صقر": "audio/ar/sad-saqr.mp3",
    "ض ضفدع": "audio/ar/dad-difdaa.mp3",
    "ضفدع": "audio/ar/difdaa.mp3",
    "ط طائر": "audio/ar/tah-taair.mp3",
    "طائر": "audio/ar/taair.mp3",
    "ظ ظرف": "audio/ar/dha-dharf.mp3",
    "ع عصفور": "audio/ar/ayn-usfur.mp3",
    "عشرة": "audio/ar/ashara.mp3",
    "غ غزال": "audio/ar/ghayn-ghazal.mp3",
    "ف فيل": "audio/ar/fa-fiil.mp3",
    "فيل": "audio/ar/fiil.mp3",
    "ق قمر": "audio/ar/qaf-qamar.mp3",
    "قرد": "audio/ar/qird.mp3",
    "قطة": "audio/ar/qitta.mp3",
    "قلب": "audio/ar/qalb.mp3",
    "ك كتاب": "audio/ar/kaf-kitab.mp3",
    "كلب": "audio/ar/kalb.mp3",
    "كم تفاحة في 3 + 2؟": "audio/ar/q-3-plus-2.mp3",
    "كم رجلاً للعنكبوت؟": "audio/ar/q-spider-legs.mp3",
    "ل ليمون": "audio/ar/lam-laymun.mp3",
    "م موز": "audio/ar/mim-mawz.mp3",
    "ما أول حرف في كلمة Apple؟": "audio/ar/q-apple-letter.mp3",
    "ما اللون الذي تحصل عليه عند خلط الأزرق والأصفر؟": "audio/ar/q-mix-blue-yellow.mp3",
    "ما شكل الكرة؟": "audio/ar/q-ball-shape.mp3",
    "ما صوت البقرة؟": "audio/ar/q-cow-sound.mp3",
    "ما لون السماء في يوم مشمس؟": "audio/ar/q-sky-color.mp3",
    "ما لون الموز؟": "audio/ar/q-banana-color.mp3",
    "مثلث": "audio/ar/muthallath.mp3",
    "محاولة جيدة!": "audio/ar/muhawala-jayyida.mp3",
    "محاولة جيدة! العب مجدداً وحسّن نتيجتك!": "audio/ar/muhawala-retry.mp3",
    "مربع": "audio/ar/murabbaa.mp3",
    "مستطيل": "audio/ar/mustatiil.mp3",
    "معيّن": "audio/ar/muayyan.mp3",
    "مواء!": "audio/ar/muwaa.mp3",
    "ن نحلة": "audio/ar/nun-nahla.mp3",
    "نباح!": "audio/ar/nubah.mp3",
    "نجمة": "audio/ar/najma.mp3",
    "نحلة": "audio/ar/nahla.mp3",
    "هـ هلال": "audio/ar/ha-hilal.mp3",
    "و وردة": "audio/ar/waw-warda.mp3",
    "واحد": "audio/ar/wahid.mp3",
    "وردي": "audio/ar/wardi.mp3",
    "ي يد": "audio/ar/ya-yad.mp3",
    "أذن": "audio/ar/w-0-3.mp3",
    "أرز": "audio/ar/w-0-5.mp3",
    "أرنب": "audio/ar/w-0-1.mp3",
    "أم": "audio/ar/w-0-4.mp3",
    "أناناس": "audio/ar/w-0-2.mp3",
    "أًا": "audio/ar/t-0-0.mp3",
    "أٌ": "audio/ar/t-0-2.mp3",
    "أٍ": "audio/ar/t-0-1.mp3",
    "أَ": "audio/ar/h-0-0.mp3",
    "أَا": "audio/ar/m-0-0.mp3",
    "أُ": "audio/ar/h-0-2.mp3",
    "أُو": "audio/ar/m-0-1.mp3",
    "أِ": "audio/ar/h-0-1.mp3",
    "أِي": "audio/ar/m-0-2.mp3",
    "أْ": "audio/ar/h-0-3.mp3",
    "باب": "audio/ar/w-1-2.mp3",
    "بحر": "audio/ar/w-1-3.mp3",
    "برتقالة": "audio/ar/w-1-4.mp3",
    "بيت": "audio/ar/w-1-1.mp3",
    "بًا": "audio/ar/t-1-0.mp3",
    "بٌ": "audio/ar/t-1-2.mp3",
    "بٍ": "audio/ar/t-1-1.mp3",
    "بَ": "audio/ar/h-1-0.mp3",
    "بَا": "audio/ar/m-1-0.mp3",
    "بُ": "audio/ar/h-1-2.mp3",
    "بُو": "audio/ar/m-1-1.mp3",
    "بِ": "audio/ar/h-1-1.mp3",
    "بِي": "audio/ar/m-1-2.mp3",
    "بْ": "audio/ar/h-1-3.mp3",
    "تاج": "audio/ar/w-2-3.mp3",
    "تلفاز": "audio/ar/w-2-2.mp3",
    "تمر": "audio/ar/w-2-1.mp3",
    "تمساح": "audio/ar/w-2-4.mp3",
    "توت": "audio/ar/w-2-5.mp3",
    "تًا": "audio/ar/t-2-0.mp3",
    "تٌ": "audio/ar/t-2-2.mp3",
    "تٍ": "audio/ar/t-2-1.mp3",
    "تَ": "audio/ar/h-2-0.mp3",
    "تَا": "audio/ar/m-2-0.mp3",
    "تُ": "audio/ar/h-2-2.mp3",
    "تُو": "audio/ar/m-2-1.mp3",
    "تِ": "audio/ar/h-2-1.mp3",
    "تِي": "audio/ar/m-2-2.mp3",
    "تْ": "audio/ar/h-2-3.mp3",
    "ثعبان": "audio/ar/w-3-5.mp3",
    "ثلج": "audio/ar/w-3-2.mp3",
    "ثمرة": "audio/ar/w-3-3.mp3",
    "ثوب": "audio/ar/w-3-1.mp3",
    "ثوم": "audio/ar/w-3-4.mp3",
    "ثًا": "audio/ar/t-3-0.mp3",
    "ثٌ": "audio/ar/t-3-2.mp3",
    "ثٍ": "audio/ar/t-3-1.mp3",
    "ثَ": "audio/ar/h-3-0.mp3",
    "ثَا": "audio/ar/m-3-0.mp3",
    "ثُ": "audio/ar/h-3-2.mp3",
    "ثُو": "audio/ar/m-3-1.mp3",
    "ثِ": "audio/ar/h-3-1.mp3",
    "ثِي": "audio/ar/m-3-2.mp3",
    "ثْ": "audio/ar/h-3-3.mp3",
    "جبل": "audio/ar/w-4-1.mp3",
    "جبن": "audio/ar/w-4-3.mp3",
    "جرة": "audio/ar/w-4-5.mp3",
    "جرس": "audio/ar/w-4-2.mp3",
    "جزرة": "audio/ar/w-4-4.mp3",
    "جًا": "audio/ar/t-4-0.mp3",
    "جٌ": "audio/ar/t-4-2.mp3",
    "جٍ": "audio/ar/t-4-1.mp3",
    "جَ": "audio/ar/h-4-0.mp3",
    "جَا": "audio/ar/m-4-0.mp3",
    "جُ": "audio/ar/h-4-2.mp3",
    "جُو": "audio/ar/m-4-1.mp3",
    "جِ": "audio/ar/h-4-1.mp3",
    "جِي": "audio/ar/m-4-2.mp3",
    "جْ": "audio/ar/h-4-3.mp3",
    "حديقة": "audio/ar/w-5-2.mp3",
    "حذاء": "audio/ar/w-5-5.mp3",
    "حقيبة": "audio/ar/w-5-4.mp3",
    "حليب": "audio/ar/w-5-1.mp3",
    "حوت": "audio/ar/w-5-3.mp3",
    "حًا": "audio/ar/t-5-0.mp3",
    "حٌ": "audio/ar/t-5-2.mp3",
    "حٍ": "audio/ar/t-5-1.mp3",
    "حَ": "audio/ar/h-5-0.mp3",
    "حَا": "audio/ar/m-5-0.mp3",
    "حُ": "audio/ar/h-5-2.mp3",
    "حُو": "audio/ar/m-5-1.mp3",
    "حِ": "audio/ar/h-5-1.mp3",
    "حِي": "audio/ar/m-5-2.mp3",
    "حْ": "audio/ar/h-5-3.mp3",
    "خاتم": "audio/ar/w-6-4.mp3",
    "خبز": "audio/ar/w-6-1.mp3",
    "خشب": "audio/ar/w-6-5.mp3",
    "خيار": "audio/ar/w-6-3.mp3",
    "خيمة": "audio/ar/w-6-2.mp3",
    "خًا": "audio/ar/t-6-0.mp3",
    "خٌ": "audio/ar/t-6-2.mp3",
    "خٍ": "audio/ar/t-6-1.mp3",
    "خَ": "audio/ar/h-6-0.mp3",
    "خَا": "audio/ar/m-6-0.mp3",
    "خُو": "audio/ar/m-6-1.mp3",
    "خِ": "audio/ar/h-6-1.mp3",
    "خِي": "audio/ar/m-6-2.mp3",
    "خْ": "audio/ar/h-6-3.mp3",
    "دجاجة": "audio/ar/w-7-1.mp3",
    "دفتر": "audio/ar/w-7-2.mp3",
    "دلفين": "audio/ar/w-7-3.mp3",
    "دلو": "audio/ar/w-7-4.mp3",
    "دودة": "audio/ar/w-7-5.mp3",
    "دًا": "audio/ar/t-7-0.mp3",
    "دٌ": "audio/ar/t-7-2.mp3",
    "دٍ": "audio/ar/t-7-1.mp3",
    "دَ": "audio/ar/h-7-0.mp3",
    "دَا": "audio/ar/m-7-0.mp3",
    "دُ": "audio/ar/h-7-2.mp3",
    "دُو": "audio/ar/m-7-1.mp3",
    "دِ": "audio/ar/h-7-1.mp3",
    "دِي": "audio/ar/m-7-2.mp3",
    "دْ": "audio/ar/h-7-3.mp3",
    "ذبابة": "audio/ar/w-8-3.mp3",
    "ذراع": "audio/ar/w-8-4.mp3",
    "ذرة": "audio/ar/w-8-1.mp3",
    "ذقن": "audio/ar/w-8-5.mp3",
    "ذهب": "audio/ar/w-8-2.mp3",
    "ذًا": "audio/ar/t-8-0.mp3",
    "ذٌ": "audio/ar/t-8-2.mp3",
    "ذٍ": "audio/ar/t-8-1.mp3",
    "ذَ": "audio/ar/h-8-0.mp3",
    "ذَا": "audio/ar/m-8-0.mp3",
    "ذُ": "audio/ar/h-8-2.mp3",
    "ذُو": "audio/ar/m-8-1.mp3",
    "ذِ": "audio/ar/h-8-1.mp3",
    "ذِي": "audio/ar/m-8-2.mp3",
    "ذْ": "audio/ar/h-8-3.mp3",
    "راديو": "audio/ar/w-9-5.mp3",
    "رجل": "audio/ar/w-9-3.mp3",
    "رمل": "audio/ar/w-9-2.mp3",
    "ريح": "audio/ar/w-9-4.mp3",
    "ريشة": "audio/ar/w-9-1.mp3",
    "رًا": "audio/ar/t-9-0.mp3",
    "رٌ": "audio/ar/t-9-2.mp3",
    "رٍ": "audio/ar/t-9-1.mp3",
    "رَ": "audio/ar/h-9-0.mp3",
    "رَا": "audio/ar/m-9-0.mp3",
    "رُ": "audio/ar/h-9-2.mp3",
    "رُو": "audio/ar/m-9-1.mp3",
    "رِ": "audio/ar/h-9-1.mp3",
    "رِي": "audio/ar/m-9-2.mp3",
    "رْ": "audio/ar/h-9-3.mp3",
    "زبدة": "audio/ar/w-10-5.mp3",
    "زجاجة": "audio/ar/w-10-3.mp3",
    "زر": "audio/ar/w-10-4.mp3",
    "زهرة": "audio/ar/w-10-1.mp3",
    "زيتون": "audio/ar/w-10-2.mp3",
    "زًا": "audio/ar/t-10-0.mp3",
    "زٌ": "audio/ar/t-10-2.mp3",
    "زٍ": "audio/ar/t-10-1.mp3",
    "زَ": "audio/ar/h-10-0.mp3",
    "زَا": "audio/ar/m-10-0.mp3",
    "زُ": "audio/ar/h-10-2.mp3",
    "زُو": "audio/ar/m-10-1.mp3",
    "زِ": "audio/ar/h-10-1.mp3",
    "زِي": "audio/ar/m-10-2.mp3",
    "زْ": "audio/ar/h-10-3.mp3",
    "ساعة": "audio/ar/w-11-4.mp3",
    "سرير": "audio/ar/w-11-5.mp3",
    "سلحفاة": "audio/ar/w-11-3.mp3",
    "سماء": "audio/ar/w-11-2.mp3",
    "سيارة": "audio/ar/w-11-1.mp3",
    "سًا": "audio/ar/t-11-0.mp3",
    "سٌ": "audio/ar/t-11-2.mp3",
    "سٍ": "audio/ar/t-11-1.mp3",
    "سَ": "audio/ar/h-11-0.mp3",
    "سَا": "audio/ar/m-11-0.mp3",
    "سُ": "audio/ar/h-11-2.mp3",
    "سُو": "audio/ar/m-11-1.mp3",
    "سِ": "audio/ar/h-11-1.mp3",
    "سِي": "audio/ar/m-11-2.mp3",
    "سْ": "audio/ar/h-11-3.mp3",
    "شاحنة": "audio/ar/w-12-3.mp3",
    "شاي": "audio/ar/w-12-5.mp3",
    "شجرة": "audio/ar/w-12-1.mp3",
    "شمعة": "audio/ar/w-12-2.mp3",
    "شوكة": "audio/ar/w-12-4.mp3",
    "شًا": "audio/ar/t-12-0.mp3",
    "شٌ": "audio/ar/t-12-2.mp3",
    "شٍ": "audio/ar/t-12-1.mp3",
    "شَ": "audio/ar/h-12-0.mp3",
    "شَا": "audio/ar/m-12-0.mp3",
    "شُ": "audio/ar/h-12-2.mp3",
    "شُو": "audio/ar/m-12-1.mp3",
    "شِ": "audio/ar/h-12-1.mp3",
    "شِي": "audio/ar/m-12-2.mp3",
    "شْ": "audio/ar/h-12-3.mp3",
    "صابون": "audio/ar/w-13-4.mp3",
    "صباح": "audio/ar/w-13-1.mp3",
    "صديق": "audio/ar/w-13-5.mp3",
    "صندوق": "audio/ar/w-13-2.mp3",
    "صورة": "audio/ar/w-13-3.mp3",
    "صًا": "audio/ar/t-13-0.mp3",
    "صٌ": "audio/ar/t-13-2.mp3",
    "صٍ": "audio/ar/t-13-1.mp3",
    "صَ": "audio/ar/h-13-0.mp3",
    "صَا": "audio/ar/m-13-0.mp3",
    "صُ": "audio/ar/h-13-2.mp3",
    "صُو": "audio/ar/m-13-1.mp3",
    "صِ": "audio/ar/h-13-1.mp3",
    "صِي": "audio/ar/m-13-2.mp3",
    "صْ": "audio/ar/h-13-3.mp3",
    "ضباب": "audio/ar/w-14-3.mp3",
    "ضحك": "audio/ar/w-14-4.mp3",
    "ضرس": "audio/ar/w-14-2.mp3",
    "ضمادة": "audio/ar/w-14-5.mp3",
    "ضوء": "audio/ar/w-14-1.mp3",
    "ضًا": "audio/ar/t-14-0.mp3",
    "ضٌ": "audio/ar/t-14-2.mp3",
    "ضٍ": "audio/ar/t-14-1.mp3",
    "ضَ": "audio/ar/h-14-0.mp3",
    "ضَا": "audio/ar/m-14-0.mp3",
    "ضُ": "audio/ar/h-14-2.mp3",
    "ضُو": "audio/ar/m-14-1.mp3",
    "ضِ": "audio/ar/h-14-1.mp3",
    "ضِي": "audio/ar/m-14-2.mp3",
    "ضْ": "audio/ar/h-14-3.mp3",
    "طائرة": "audio/ar/w-15-1.mp3",
    "طاولة": "audio/ar/w-15-2.mp3",
    "طريق": "audio/ar/w-15-5.mp3",
    "طفل": "audio/ar/w-15-4.mp3",
    "طماطم": "audio/ar/w-15-3.mp3",
    "طًا": "audio/ar/t-15-0.mp3",
    "طٌ": "audio/ar/t-15-2.mp3",
    "طٍ": "audio/ar/t-15-1.mp3",
    "طَ": "audio/ar/h-15-0.mp3",
    "طَا": "audio/ar/m-15-0.mp3",
    "طُ": "audio/ar/h-15-2.mp3",
    "طُو": "audio/ar/m-15-1.mp3",
    "طِ": "audio/ar/h-15-1.mp3",
    "طِي": "audio/ar/m-15-2.mp3",
    "طْ": "audio/ar/h-15-3.mp3",
    "ظبي": "audio/ar/w-16-4.mp3",
    "ظفر": "audio/ar/w-16-1.mp3",
    "ظل": "audio/ar/w-16-5.mp3",
    "ظلام": "audio/ar/w-16-3.mp3",
    "ظهر": "audio/ar/w-16-2.mp3",
    "ظًا": "audio/ar/t-16-0.mp3",
    "ظٌ": "audio/ar/t-16-2.mp3",
    "ظٍ": "audio/ar/t-16-1.mp3",
    "ظَ": "audio/ar/h-16-0.mp3",
    "ظَا": "audio/ar/m-16-0.mp3",
    "ظُ": "audio/ar/h-16-2.mp3",
    "ظُو": "audio/ar/m-16-1.mp3",
    "ظِي": "audio/ar/m-16-2.mp3",
    "ظْ": "audio/ar/h-16-3.mp3",
    "عربة": "audio/ar/w-17-5.mp3",
    "عسل": "audio/ar/w-17-3.mp3",
    "علم": "audio/ar/w-17-4.mp3",
    "عنب": "audio/ar/w-17-1.mp3",
    "عين": "audio/ar/w-17-2.mp3",
    "عًا": "audio/ar/t-17-0.mp3",
    "عٌ": "audio/ar/t-17-2.mp3",
    "عٍ": "audio/ar/t-17-1.mp3",
    "عَ": "audio/ar/h-17-0.mp3",
    "عَا": "audio/ar/m-17-0.mp3",
    "عُ": "audio/ar/h-17-2.mp3",
    "عُو": "audio/ar/m-17-1.mp3",
    "عِ": "audio/ar/h-17-1.mp3",
    "عِي": "audio/ar/m-17-2.mp3",
    "عْ": "audio/ar/h-17-3.mp3",
    "غابة": "audio/ar/w-18-2.mp3",
    "غراب": "audio/ar/w-18-5.mp3",
    "غروب": "audio/ar/w-18-3.mp3",
    "غناء": "audio/ar/w-18-4.mp3",
    "غيمة": "audio/ar/w-18-1.mp3",
    "غًا": "audio/ar/t-18-0.mp3",
    "غٌ": "audio/ar/t-18-2.mp3",
    "غٍ": "audio/ar/t-18-1.mp3",
    "غَ": "audio/ar/h-18-0.mp3",
    "غَا": "audio/ar/m-18-0.mp3",
    "غُ": "audio/ar/h-18-2.mp3",
    "غُو": "audio/ar/m-18-1.mp3",
    "غِي": "audio/ar/m-18-2.mp3",
    "غْ": "audio/ar/h-18-3.mp3",
    "فراشة": "audio/ar/w-19-1.mp3",
    "فرس": "audio/ar/w-19-5.mp3",
    "فستان": "audio/ar/w-19-3.mp3",
    "فم": "audio/ar/w-19-4.mp3",
    "فول": "audio/ar/w-19-2.mp3",
    "فًا": "audio/ar/t-19-0.mp3",
    "فٌ": "audio/ar/t-19-2.mp3",
    "فٍ": "audio/ar/t-19-1.mp3",
    "فَ": "audio/ar/h-19-0.mp3",
    "فَا": "audio/ar/m-19-0.mp3",
    "فُ": "audio/ar/h-19-2.mp3",
    "فُو": "audio/ar/m-19-1.mp3",
    "فِ": "audio/ar/h-19-1.mp3",
    "فِي": "audio/ar/m-19-2.mp3",
    "فْ": "audio/ar/h-19-3.mp3",
    "قارب": "audio/ar/w-20-5.mp3",
    "قلم": "audio/ar/w-20-3.mp3",
    "قًا": "audio/ar/t-20-0.mp3",
    "قٌ": "audio/ar/t-20-2.mp3",
    "قٍ": "audio/ar/t-20-1.mp3",
    "قَ": "audio/ar/h-20-0.mp3",
    "قَا": "audio/ar/m-20-0.mp3",
    "قُ": "audio/ar/h-20-2.mp3",
    "قُو": "audio/ar/m-20-1.mp3",
    "قِ": "audio/ar/h-20-1.mp3",
    "قِي": "audio/ar/m-20-2.mp3",
    "قْ": "audio/ar/h-20-3.mp3",
    "كرة": "audio/ar/w-21-2.mp3",
    "كرسي": "audio/ar/w-21-4.mp3",
    "كعكة": "audio/ar/w-21-5.mp3",
    "كوب": "audio/ar/w-21-3.mp3",
    "كًا": "audio/ar/t-21-0.mp3",
    "كٌ": "audio/ar/t-21-2.mp3",
    "كٍ": "audio/ar/t-21-1.mp3",
    "كَ": "audio/ar/h-21-0.mp3",
    "كَا": "audio/ar/m-21-0.mp3",
    "كُ": "audio/ar/h-21-2.mp3",
    "كُو": "audio/ar/m-21-1.mp3",
    "كِ": "audio/ar/h-21-1.mp3",
    "كِي": "audio/ar/m-21-2.mp3",
    "كْ": "audio/ar/h-21-3.mp3",
    "لحم": "audio/ar/w-22-2.mp3",
    "لسان": "audio/ar/w-22-4.mp3",
    "لعبة": "audio/ar/w-22-1.mp3",
    "لون": "audio/ar/w-22-5.mp3",
    "ليل": "audio/ar/w-22-3.mp3",
    "لًا": "audio/ar/t-22-0.mp3",
    "لٌ": "audio/ar/t-22-2.mp3",
    "لٍ": "audio/ar/t-22-1.mp3",
    "لَ": "audio/ar/h-22-0.mp3",
    "لَا": "audio/ar/m-22-0.mp3",
    "لُ": "audio/ar/h-22-2.mp3",
    "لُو": "audio/ar/m-22-1.mp3",
    "لِ": "audio/ar/h-22-1.mp3",
    "لِي": "audio/ar/m-22-2.mp3",
    "لْ": "audio/ar/h-22-3.mp3",
    "ماء": "audio/ar/w-23-2.mp3",
    "مدرسة": "audio/ar/w-23-1.mp3",
    "مطر": "audio/ar/w-23-3.mp3",
    "مفتاح": "audio/ar/w-23-4.mp3",
    "موسيقى": "audio/ar/w-23-5.mp3",
    "مًا": "audio/ar/t-23-0.mp3",
    "مٌ": "audio/ar/t-23-2.mp3",
    "مٍ": "audio/ar/t-23-1.mp3",
    "مَ": "audio/ar/h-23-0.mp3",
    "مَا": "audio/ar/m-23-0.mp3",
    "مُ": "audio/ar/h-23-2.mp3",
    "مُو": "audio/ar/m-23-1.mp3",
    "مِ": "audio/ar/h-23-1.mp3",
    "مِي": "audio/ar/m-23-2.mp3",
    "مْ": "audio/ar/h-23-3.mp3",
    "نار": "audio/ar/w-24-2.mp3",
    "نبات": "audio/ar/w-24-4.mp3",
    "نهر": "audio/ar/w-24-3.mp3",
    "نوم": "audio/ar/w-24-5.mp3",
    "نًا": "audio/ar/t-24-0.mp3",
    "نٌ": "audio/ar/t-24-2.mp3",
    "نٍ": "audio/ar/t-24-1.mp3",
    "نَ": "audio/ar/h-24-0.mp3",
    "نَا": "audio/ar/m-24-0.mp3",
    "نُ": "audio/ar/h-24-2.mp3",
    "نُو": "audio/ar/m-24-1.mp3",
    "نِ": "audio/ar/h-24-1.mp3",
    "نِي": "audio/ar/m-24-2.mp3",
    "نْ": "audio/ar/h-24-3.mp3",
    "هاتف": "audio/ar/w-25-2.mp3",
    "هدهد": "audio/ar/w-25-4.mp3",
    "هدية": "audio/ar/w-25-1.mp3",
    "هرم": "audio/ar/w-25-5.mp3",
    "هواء": "audio/ar/w-25-3.mp3",
    "هًا": "audio/ar/t-25-0.mp3",
    "هٌ": "audio/ar/t-25-2.mp3",
    "هٍ": "audio/ar/t-25-1.mp3",
    "هَ": "audio/ar/h-25-0.mp3",
    "هَا": "audio/ar/m-25-0.mp3",
    "هُ": "audio/ar/h-25-2.mp3",
    "هُو": "audio/ar/m-25-1.mp3",
    "هِ": "audio/ar/h-25-1.mp3",
    "هِي": "audio/ar/m-25-2.mp3",
    "هْ": "audio/ar/h-25-3.mp3",
    "وادي": "audio/ar/w-26-2.mp3",
    "وجه": "audio/ar/w-26-1.mp3",
    "ورقة": "audio/ar/w-26-3.mp3",
    "وسادة": "audio/ar/w-26-5.mp3",
    "ولد": "audio/ar/w-26-4.mp3",
    "وًا": "audio/ar/t-26-0.mp3",
    "وٌ": "audio/ar/t-26-2.mp3",
    "وٍ": "audio/ar/t-26-1.mp3",
    "وَ": "audio/ar/h-26-0.mp3",
    "وَا": "audio/ar/m-26-0.mp3",
    "وُ": "audio/ar/h-26-2.mp3",
    "وُو": "audio/ar/m-26-1.mp3",
    "وِ": "audio/ar/h-26-1.mp3",
    "وِي": "audio/ar/m-26-2.mp3",
    "وْ": "audio/ar/h-26-3.mp3",
    "ياسمين": "audio/ar/w-27-3.mp3",
    "يقطين": "audio/ar/w-27-2.mp3",
    "يمين": "audio/ar/w-27-4.mp3",
    "يوسفي": "audio/ar/w-27-5.mp3",
    "يوم": "audio/ar/w-27-1.mp3",
    "يًا": "audio/ar/t-27-0.mp3",
    "يٌ": "audio/ar/t-27-2.mp3",
    "يٍ": "audio/ar/t-27-1.mp3",
    "يَ": "audio/ar/h-27-0.mp3",
    "يَا": "audio/ar/m-27-0.mp3",
    "يُ": "audio/ar/h-27-2.mp3",
    "يُو": "audio/ar/m-27-1.mp3",
    "يِ": "audio/ar/h-27-1.mp3",
    "يِي": "audio/ar/m-27-2.mp3",
    "يْ": "audio/ar/h-27-3.mp3",
    "تفاحة": "audio/ar/w-2-0.mp3",
    "ثعلب": "audio/ar/w-3-0.mp3",
    "جمل": "audio/ar/w-4-0.mp3",
    "حصان": "audio/ar/w-5-0.mp3",
    "خروف": "audio/ar/w-6-0.mp3",
    "دب": "audio/ar/w-7-0.mp3",
    "ذئب": "audio/ar/w-8-0.mp3",
    "رمان": "audio/ar/w-9-0.mp3",
    "زرافة": "audio/ar/w-10-0.mp3",
    "شمس": "audio/ar/w-12-0.mp3",
    "صقر": "audio/ar/w-13-0.mp3",
    "ظرف": "audio/ar/w-16-0.mp3",
    "عصفور": "audio/ar/w-17-0.mp3",
    "غزال": "audio/ar/w-18-0.mp3",
    "قمر": "audio/ar/w-20-0.mp3",
    "كتاب": "audio/ar/w-21-0.mp3",
    "ليمون": "audio/ar/w-22-0.mp3",
    "موز": "audio/ar/w-23-0.mp3",
    "هلال": "audio/ar/w-25-0.mp3",
    "وردة": "audio/ar/w-26-0.mp3",
    "يد": "audio/ar/w-27-0.mp3",
  };
  function speakViaSynthesis(text) {
    try {
      if (!("speechSynthesis" in window)) return false;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      var isAr = /[؀-ۿ]/.test(text);
      var v = pickVoice(isAr);
      if (v) { u.voice = v; u.lang = v.lang; }
      else { u.lang = isAr ? "ar-SA" : "en-US"; }
      u.rate = 0.85;
      u.pitch = 1.1;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  var currentClip = null;
  function speak(text) {
    try {
      var file = AUDIO_AR[text];
      if (file && typeof Audio !== "undefined") {
        if (currentClip) { try { currentClip.pause(); } catch (e) {} }
        if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
        var a = new Audio(file);
        currentClip = a;
        a.onerror = function () { speakViaSynthesis(text); };
        var p = a.play();
        if (p && p.catch) p.catch(function () { speakViaSynthesis(text); });
        return true;
      }
    } catch (e) { /* fall through to synthesis */ }
    return speakViaSynthesis(text);
  }
  /* Warm up the voice list (Chrome loads voices asynchronously). */
  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      if (window.speechSynthesis.addEventListener) {
        window.speechSynthesis.addEventListener("voiceschanged", function () {
          window.speechSynthesis.getVoices();
        });
      }
    }
  } catch (e) { /* voices unavailable */ }
  window.kidsSpeak = speak;

  /* ---- Apply a language to the whole page ---- */
  function syncAttr(selector, attr) {
    var nodes = document.querySelectorAll(selector);
    for (var i = 0; i < nodes.length; i++) {
      var v = nodes[i].getAttribute(lang === "ar" ? attr + "-ar" : attr + "-en");
      if (v != null) nodes[i].setAttribute(attr, v);
    }
  }
  function applyLang(next) {
    lang = (next === "ar") ? "ar" : "en";
    try {
      if (window.localStorage) window.localStorage.setItem(LANG_KEY, lang);
    } catch (e) { /* storage unavailable */ }
    var root = document.documentElement;
    root.lang = lang;
    root.dir = (lang === "ar") ? "rtl" : "ltr";
    var btns = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute("data-lang-btn") === lang;
      btns[i].classList.toggle("active", active);
      btns[i].setAttribute("aria-pressed", active ? "true" : "false");
    }
    var els = document.querySelectorAll("[data-i18n]");
    for (var j = 0; j < els.length; j++) {
      var val = tr(els[j].getAttribute("data-i18n"));
      if (!val) continue;
      if (els[j].hasAttribute("data-i18n-html")) els[j].innerHTML = val;
      else els[j].textContent = val;
    }
    var pairs = document.querySelectorAll("[data-en]");
    for (var k = 0; k < pairs.length; k++) {
      var pv = pairs[k].getAttribute(lang === "ar" ? "data-ar" : "data-en");
      if (pv != null) pairs[k].textContent = pv;
    }
    syncAttr("[data-say-en]", "data-say");
    syncAttr("[data-speak-en]", "data-speak");
    renderCotd();
    renderQuiz();
    renderMatchLang();
    renderWeekCard();
    renderLetterPage();
    renderAirPage();
    renderWorksheetPage();
    renderThisWeekPage();
  }

  /* ---- Language toggle ---- */
  document.addEventListener("click", function (ev) {
    var lb = ev.target.closest ? ev.target.closest("[data-lang-btn]") : null;
    if (!lb) return;
    applyLang(lb.getAttribute("data-lang-btn"));
  });

  /* ---- Card tap: bounce + speak ----
     A tap on a link inside a card (e.g. "Learn this letter") must
     navigate cleanly without also speaking the card. */
  document.addEventListener("click", function (ev) {
    if (ev.target.closest && ev.target.closest("a[href]")) return;
    var card = ev.target.closest ? ev.target.closest(".card[data-say]") : null;
    if (!card) return;
    card.classList.remove("bounce");
    void card.offsetWidth; /* restart animation */
    card.classList.add("bounce");
    speak(card.getAttribute("data-say"));
  });

  /* ---- Speak buttons ---- */
  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest ? ev.target.closest("[data-speak]") : null;
    if (!btn) return;
    speak(btn.getAttribute("data-speak"));
  });

  /* ---- Color of the Day (home page) ---- */
  var COLORS = [
    { name: "Red",    ar: "أحمر",    hex: "#ef476f", thing: "Apples",    arThing: "التفاح" },
    { name: "Orange", ar: "برتقالي", hex: "#ff9f1c", thing: "Oranges",   arThing: "البرتقال" },
    { name: "Yellow", ar: "أصفر",    hex: "#ffd60a", thing: "the Sun",   arThing: "الشمس" },
    { name: "Green",  ar: "أخضر",    hex: "#52b788", thing: "Leaves",    arThing: "أوراق الشجر" },
    { name: "Blue",   ar: "أزرق",    hex: "#4cc9f0", thing: "the Sky",   arThing: "السماء" },
    { name: "Purple", ar: "بنفسجي",  hex: "#7b2fbe", thing: "Grapes",    arThing: "العنب" },
    { name: "Pink",   ar: "وردي",    hex: "#ff5d8f", thing: "Flowers",   arThing: "الزهور" },
    { name: "Brown",  ar: "بني",     hex: "#8b5a2b", thing: "Bears",     arThing: "الدببة" },
    { name: "Black",  ar: "أسود",    hex: "#2b2d42", thing: "Penguins",  arThing: "البطاريق" },
    { name: "White",  ar: "أبيض",    hex: "#f8f9fa", thing: "Snow",      arThing: "الثلج" },
    { name: "Gray",   ar: "رمادي",   hex: "#8d99ae", thing: "Elephants", arThing: "الفيلة" },
    { name: "Gold",   ar: "ذهبي",    hex: "#ffb703", thing: "Stars",     arThing: "النجوم" }
  ];
  function colorOfDay() {
    var now = new Date();
    var start = new Date(now.getFullYear(), 0, 0);
    var day = Math.floor((now - start) / 86400000);
    return COLORS[day % COLORS.length];
  }
  var cotdName = document.getElementById("cotd-name");
  var cotdSwatch = document.getElementById("cotd-swatch");
  var cotdThing = document.getElementById("cotd-thing");
  var cotdSpeak = document.getElementById("cotd-speak");
  function renderCotd() {
    if (!cotdName) return;
    var c = colorOfDay();
    cotdName.textContent = (lang === "ar") ? c.ar : c.name;
    if (cotdSwatch) cotdSwatch.style.background = c.hex;
    if (cotdThing) {
      cotdThing.textContent = (lang === "ar")
        ? "ابحث عن " + c.arThing + " اليوم!"
        : "Look for " + c.thing.toLowerCase() + " today!";
    }
    if (cotdSpeak) cotdSpeak.setAttribute("data-speak", (lang === "ar") ? c.ar : c.name);
  }


  /* ---- Letter Matching Game data ----
     Letter + word pairs, taken exactly from alphabet.html.
     "letter" is what the big card shows, "word" is the option
     the player must match, "phrase" is what is spoken when the
     big letter is tapped (Arabic phrases all have a recorded
     clip in AUDIO_AR; English phrases use speech synthesis). */
  var MATCH_EN = [
  { letter: "Aa", word: "Apple", phrase: "A for Apple" },
  { letter: "Bb", word: "Ball", phrase: "B for Ball" },
  { letter: "Cc", word: "Cat", phrase: "C for Cat" },
  { letter: "Dd", word: "Dog", phrase: "D for Dog" },
  { letter: "Ee", word: "Egg", phrase: "E for Egg" },
  { letter: "Ff", word: "Fish", phrase: "F for Fish" },
  { letter: "Gg", word: "Grapes", phrase: "G for Grapes" },
  { letter: "Hh", word: "Hat", phrase: "H for Hat" },
  { letter: "Ii", word: "Ice Cream", phrase: "I for Ice Cream" },
  { letter: "Jj", word: "Juice", phrase: "J for Juice" },
  { letter: "Kk", word: "Kite", phrase: "K for Kite" },
  { letter: "Ll", word: "Lion", phrase: "L for Lion" },
  { letter: "Mm", word: "Moon", phrase: "M for Moon" },
  { letter: "Nn", word: "Nose", phrase: "N for Nose" },
  { letter: "Oo", word: "Octopus", phrase: "O for Octopus" },
  { letter: "Pp", word: "Penguin", phrase: "P for Penguin" },
  { letter: "Qq", word: "Queen", phrase: "Q for Queen" },
  { letter: "Rr", word: "Rainbow", phrase: "R for Rainbow" },
  { letter: "Ss", word: "Sun", phrase: "S for Sun" },
  { letter: "Tt", word: "Tree", phrase: "T for Tree" },
  { letter: "Uu", word: "Umbrella", phrase: "U for Umbrella" },
  { letter: "Vv", word: "Violin", phrase: "V for Violin" },
  { letter: "Ww", word: "Whale", phrase: "W for Whale" },
  { letter: "Xx", word: "Xylophone", phrase: "X for Xylophone" },
  { letter: "Yy", word: "Yo-yo", phrase: "Y for Yo-yo" },
  { letter: "Zz", word: "Zebra", phrase: "Z for Zebra" },
  ];
  var MATCH_AR = [
  { letter: "أ", word: "أسد", phrase: "أ أسد" },
  { letter: "ب", word: "بطة", phrase: "ب بطة" },
  { letter: "ت", word: "تفاحة", phrase: "ت تفاحة" },
  { letter: "ث", word: "ثعلب", phrase: "ث ثعلب" },
  { letter: "ج", word: "جمل", phrase: "ج جمل" },
  { letter: "ح", word: "حصان", phrase: "ح حصان" },
  { letter: "خ", word: "خروف", phrase: "خ خروف" },
  { letter: "د", word: "دب", phrase: "د دب" },
  { letter: "ذ", word: "ذئب", phrase: "ذ ذئب" },
  { letter: "ر", word: "رمان", phrase: "ر رمان" },
  { letter: "ز", word: "زرافة", phrase: "ز زرافة" },
  { letter: "س", word: "سمكة", phrase: "س سمكة" },
  { letter: "ش", word: "شمس", phrase: "ش شمس" },
  { letter: "ص", word: "صقر", phrase: "ص صقر" },
  { letter: "ض", word: "ضفدع", phrase: "ض ضفدع" },
  { letter: "ط", word: "طائر", phrase: "ط طائر" },
  { letter: "ظ", word: "ظرف", phrase: "ظ ظرف" },
  { letter: "ع", word: "عصفور", phrase: "ع عصفور" },
  { letter: "غ", word: "غزال", phrase: "غ غزال" },
  { letter: "ف", word: "فيل", phrase: "ف فيل" },
  { letter: "ق", word: "قمر", phrase: "ق قمر" },
  { letter: "ك", word: "كتاب", phrase: "ك كتاب" },
  { letter: "ل", word: "ليمون", phrase: "ل ليمون" },
  { letter: "م", word: "موز", phrase: "م موز" },
  { letter: "ن", word: "نحلة", phrase: "ن نحلة" },
  { letter: "هـ", word: "هلال", phrase: "هـ هلال" },
  { letter: "و", word: "وردة", phrase: "و وردة" },
  { letter: "ي", word: "يد", phrase: "ي يد" },
  ];

  /* ---- Arabic Letters: depth data ----
     28 letters. The first word of each letter is the same one as in
     MATCH_AR (and alphabet.html), so its recorded audio clip keeps
     working. The other 5 words are simple, age-appropriate nouns
     written originally for this site. "name" and "song" are bilingual. */
  var LETTERS_AR = [
  { letter: "أ", name: { ar: "ألف", en: "Alef" }, color: "#ef476f",
    song: { ar: "أ أسد، يزأر في الغابة!", en: "A is for Lion, roaring in the jungle!" },
    words: [
      { ar: "أسد", en: "Lion", emoji: "🦁" }, { ar: "أرنب", en: "Rabbit", emoji: "🐇" },
      { ar: "أناناس", en: "Pineapple", emoji: "🍍" }, { ar: "أذن", en: "Ear", emoji: "👂" },
      { ar: "أم", en: "Mother", emoji: "👩" }, { ar: "أرز", en: "Rice", emoji: "🍚" } ] },
  { letter: "ب", name: { ar: "باء", en: "Baa" }, color: "#ff9f1c",
    song: { ar: "ب بطة، تسبح في الماء!", en: "B is for Duck, swimming in the water!" },
    words: [
      { ar: "بطة", en: "Duck", emoji: "🦆" }, { ar: "بيت", en: "House", emoji: "🏠" },
      { ar: "باب", en: "Door", emoji: "🚪" }, { ar: "بحر", en: "Sea", emoji: "🌊" },
      { ar: "برتقالة", en: "Orange", emoji: "🍊" }, { ar: "بقرة", en: "Cow", emoji: "🐄" } ] },
  { letter: "ت", name: { ar: "تاء", en: "Taa" }, color: "#ffd60a",
    song: { ar: "ت تفاحة، حمراء ولذيذة!", en: "T is for Apple, red and yummy!" },
    words: [
      { ar: "تفاحة", en: "Apple", emoji: "🍎" }, { ar: "تمر", en: "Dates", emoji: "🌴" },
      { ar: "تلفاز", en: "TV", emoji: "📺" }, { ar: "تاج", en: "Crown", emoji: "👑" },
      { ar: "تمساح", en: "Crocodile", emoji: "🐊" }, { ar: "توت", en: "Berries", emoji: "🫐" } ] },
  { letter: "ث", name: { ar: "ثاء", en: "Thaa" }, color: "#52b788",
    song: { ar: "ث ثعلب، ذكي وسريع!", en: "Th is for Fox, clever and quick!" },
    words: [
      { ar: "ثعلب", en: "Fox", emoji: "🦊" }, { ar: "ثوب", en: "Dress", emoji: "👗" },
      { ar: "ثلج", en: "Snow", emoji: "❄️" }, { ar: "ثمرة", en: "Fruit", emoji: "🍓" },
      { ar: "ثوم", en: "Garlic", emoji: "🧄" }, { ar: "ثعبان", en: "Snake", emoji: "🐍" } ] },
  { letter: "ج", name: { ar: "جيم", en: "Jeem" }, color: "#4cc9f0",
    song: { ar: "ج جمل، يسير في الصحراء!", en: "J is for Camel, walking in the desert!" },
    words: [
      { ar: "جمل", en: "Camel", emoji: "🐪" }, { ar: "جبل", en: "Mountain", emoji: "⛰️" },
      { ar: "جرس", en: "Bell", emoji: "🔔" }, { ar: "جبن", en: "Cheese", emoji: "🧀" },
      { ar: "جزرة", en: "Carrot", emoji: "🥕" }, { ar: "جرة", en: "Jar", emoji: "🏺" } ] },
  { letter: "ح", name: { ar: "حاء", en: "Hah" }, color: "#7b2fbe",
    song: { ar: "ح حصان، يجري بسرعة!", en: "H is for Horse, running fast!" },
    words: [
      { ar: "حصان", en: "Horse", emoji: "🐴" }, { ar: "حليب", en: "Milk", emoji: "🥛" },
      { ar: "حديقة", en: "Garden", emoji: "🌳" }, { ar: "حوت", en: "Whale", emoji: "🐋" },
      { ar: "حقيبة", en: "Bag", emoji: "🎒" }, { ar: "حذاء", en: "Shoe", emoji: "👟" } ] },
  { letter: "خ", name: { ar: "خاء", en: "Khah" }, color: "#ff5d8f",
    song: { ar: "خ خروف، صوفه أبيض ناعم!", en: "Kh is for Sheep, with soft white wool!" },
    words: [
      { ar: "خروف", en: "Sheep", emoji: "🐑" }, { ar: "خبز", en: "Bread", emoji: "🍞" },
      { ar: "خيمة", en: "Tent", emoji: "⛺" }, { ar: "خيار", en: "Cucumber", emoji: "🥒" },
      { ar: "خاتم", en: "Ring", emoji: "💍" }, { ar: "خشب", en: "Wood", emoji: "🪵" } ] },
  { letter: "د", name: { ar: "دال", en: "Daal" }, color: "#06d6a0",
    song: { ar: "د دب، يحب العسل!", en: "D is for Bear, who loves honey!" },
    words: [
      { ar: "دب", en: "Bear", emoji: "🐻" }, { ar: "دجاجة", en: "Hen", emoji: "🐔" },
      { ar: "دفتر", en: "Notebook", emoji: "📓" }, { ar: "دلفين", en: "Dolphin", emoji: "🐬" },
      { ar: "دلو", en: "Bucket", emoji: "🪣" }, { ar: "دودة", en: "Worm", emoji: "🐛" } ] },
  { letter: "ذ", name: { ar: "ذال", en: "Dhaal" }, color: "#ef476f",
    song: { ar: "ذ ذئب، يعوي في الليل!", en: "Dh is for Wolf, howling at night!" },
    words: [
      { ar: "ذئب", en: "Wolf", emoji: "🐺" }, { ar: "ذرة", en: "Corn", emoji: "🌽" },
      { ar: "ذهب", en: "Gold", emoji: "🪙" }, { ar: "ذبابة", en: "Fly", emoji: "🪰" },
      { ar: "ذراع", en: "Arm", emoji: "💪" }, { ar: "ذقن", en: "Chin", emoji: "🧔" } ] },
  { letter: "ر", name: { ar: "راء", en: "Raa" }, color: "#ff9f1c",
    song: { ar: "ر رمان، حباته حمراء حلوة!", en: "R is for Pomegranate, sweet and red!" },
    words: [
      { ar: "رمان", en: "Pomegranate", emoji: "🍒" }, { ar: "ريشة", en: "Feather", emoji: "🪶" },
      { ar: "رمل", en: "Sand", emoji: "🏖️" }, { ar: "رجل", en: "Man", emoji: "👨" },
      { ar: "ريح", en: "Wind", emoji: "🌬️" }, { ar: "راديو", en: "Radio", emoji: "📻" } ] },
  { letter: "ز", name: { ar: "زاي", en: "Zaay" }, color: "#ffd60a",
    song: { ar: "ز زرافة، رقبتها طويلة!", en: "Z is for Giraffe, with a very long neck!" },
    words: [
      { ar: "زرافة", en: "Giraffe", emoji: "🦒" }, { ar: "زهرة", en: "Flower", emoji: "🌸" },
      { ar: "زيتون", en: "Olives", emoji: "🫒" }, { ar: "زجاجة", en: "Bottle", emoji: "🍼" },
      { ar: "زر", en: "Button", emoji: "🔘" }, { ar: "زبدة", en: "Butter", emoji: "🧈" } ] },
  { letter: "س", name: { ar: "سين", en: "Seen" }, color: "#52b788",
    song: { ar: "س سمكة، تسبح في البحر!", en: "S is for Fish, swimming in the sea!" },
    words: [
      { ar: "سمكة", en: "Fish", emoji: "🐟" }, { ar: "سيارة", en: "Car", emoji: "🚗" },
      { ar: "سماء", en: "Sky", emoji: "🌤️" }, { ar: "سلحفاة", en: "Turtle", emoji: "🐢" },
      { ar: "ساعة", en: "Clock", emoji: "🕐" }, { ar: "سرير", en: "Bed", emoji: "🛏️" } ] },
  { letter: "ش", name: { ar: "شين", en: "Sheen" }, color: "#4cc9f0",
    song: { ar: "ش شمس، تشرق كل صباح!", en: "Sh is for Sun, shining every morning!" },
    words: [
      { ar: "شمس", en: "Sun", emoji: "☀️" }, { ar: "شجرة", en: "Tree", emoji: "🌳" },
      { ar: "شمعة", en: "Candle", emoji: "🕯️" }, { ar: "شاحنة", en: "Truck", emoji: "🚚" },
      { ar: "شوكة", en: "Fork", emoji: "🍴" }, { ar: "شاي", en: "Tea", emoji: "🍵" } ] },
  { letter: "ص", name: { ar: "صاد", en: "Saad" }, color: "#7b2fbe",
    song: { ar: "ص صقر، يطير عالياً!", en: "S is for Falcon, flying high!" },
    words: [
      { ar: "صقر", en: "Falcon", emoji: "🦅" }, { ar: "صباح", en: "Morning", emoji: "🌅" },
      { ar: "صندوق", en: "Box", emoji: "📦" }, { ar: "صورة", en: "Picture", emoji: "🖼️" },
      { ar: "صابون", en: "Soap", emoji: "🧼" }, { ar: "صديق", en: "Friend", emoji: "🧒" } ] },
  { letter: "ض", name: { ar: "ضاد", en: "Daad" }, color: "#ff5d8f",
    song: { ar: "ض ضفدع، يقفز في البركة!", en: "D is for Frog, jumping in the pond!" },
    words: [
      { ar: "ضفدع", en: "Frog", emoji: "🐸" }, { ar: "ضوء", en: "Light", emoji: "💡" },
      { ar: "ضرس", en: "Tooth", emoji: "🦷" }, { ar: "ضباب", en: "Fog", emoji: "🌫️" },
      { ar: "ضحك", en: "Laughter", emoji: "😄" }, { ar: "ضمادة", en: "Bandage", emoji: "🩹" } ] },
  { letter: "ط", name: { ar: "طاء", en: "Tah" }, color: "#06d6a0",
    song: { ar: "ط طائر، يغرد في السماء!", en: "T is for Bird, singing in the sky!" },
    words: [
      { ar: "طائر", en: "Bird", emoji: "🐦" }, { ar: "طائرة", en: "Plane", emoji: "✈️" },
      { ar: "طاولة", en: "Table", emoji: "🍽️" }, { ar: "طماطم", en: "Tomato", emoji: "🍅" },
      { ar: "طفل", en: "Child", emoji: "🧒" }, { ar: "طريق", en: "Road", emoji: "🛣️" } ] },
  { letter: "ظ", name: { ar: "ظاء", en: "Dhah" }, color: "#ef476f",
    song: { ar: "ظ ظرف، فيه رسالة جميلة!", en: "Dh is for Envelope, with a lovely letter inside!" },
    words: [
      { ar: "ظرف", en: "Envelope", emoji: "✉️" }, { ar: "ظفر", en: "Nail", emoji: "💅" },
      { ar: "ظهر", en: "Noon", emoji: "🌞" }, { ar: "ظلام", en: "Darkness", emoji: "🌑" },
      { ar: "ظبي", en: "Gazelle", emoji: "🦌" }, { ar: "ظل", en: "Shadow", emoji: "👤" } ] },
  { letter: "ع", name: { ar: "عين", en: "Ayn" }, color: "#ff9f1c",
    song: { ar: "ع عصفور، يغني فوق الشجرة!", en: "Ayn is for Sparrow, singing in the tree!" },
    words: [
      { ar: "عصفور", en: "Sparrow", emoji: "🐤" }, { ar: "عنب", en: "Grapes", emoji: "🍇" },
      { ar: "عين", en: "Eye", emoji: "👁️" }, { ar: "عسل", en: "Honey", emoji: "🍯" },
      { ar: "علم", en: "Flag", emoji: "🚩" }, { ar: "عربة", en: "Cart", emoji: "🛒" } ] },
  { letter: "غ", name: { ar: "غين", en: "Ghayn" }, color: "#ffd60a",
    song: { ar: "غ غزال، يجري في الغابة!", en: "Gh is for Gazelle, running in the forest!" },
    words: [
      { ar: "غزال", en: "Gazelle", emoji: "🦌" }, { ar: "غيمة", en: "Cloud", emoji: "☁️" },
      { ar: "غابة", en: "Forest", emoji: "🌲" }, { ar: "غروب", en: "Sunset", emoji: "🌇" },
      { ar: "غناء", en: "Song", emoji: "🎤" }, { ar: "غراب", en: "Crow", emoji: "🐦‍⬛" } ] },
  { letter: "ف", name: { ar: "فاء", en: "Faa" }, color: "#52b788",
    song: { ar: "ف فيل، خرطومه طويل!", en: "F is for Elephant, with a long trunk!" },
    words: [
      { ar: "فيل", en: "Elephant", emoji: "🐘" }, { ar: "فراشة", en: "Butterfly", emoji: "🦋" },
      { ar: "فول", en: "Beans", emoji: "🫘" }, { ar: "فستان", en: "Dress", emoji: "👗" },
      { ar: "فم", en: "Mouth", emoji: "👄" }, { ar: "فرس", en: "Mare", emoji: "🐎" } ] },
  { letter: "ق", name: { ar: "قاف", en: "Qaaf" }, color: "#4cc9f0",
    song: { ar: "ق قمر، يضيء في الليل!", en: "Q is for Moon, glowing at night!" },
    words: [
      { ar: "قمر", en: "Moon", emoji: "🌙" }, { ar: "قطة", en: "Cat", emoji: "🐱" },
      { ar: "قرد", en: "Monkey", emoji: "🐒" }, { ar: "قلم", en: "Pencil", emoji: "✏️" },
      { ar: "قلب", en: "Heart", emoji: "❤️" }, { ar: "قارب", en: "Boat", emoji: "⛵" } ] },
  { letter: "ك", name: { ar: "كاف", en: "Kaaf" }, color: "#7b2fbe",
    song: { ar: "ك كتاب، فيه قصص جميلة!", en: "K is for Book, full of lovely stories!" },
    words: [
      { ar: "كتاب", en: "Book", emoji: "📖" }, { ar: "كلب", en: "Dog", emoji: "🐶" },
      { ar: "كرة", en: "Ball", emoji: "⚽" }, { ar: "كوب", en: "Cup", emoji: "🥛" },
      { ar: "كرسي", en: "Chair", emoji: "🪑" }, { ar: "كعكة", en: "Cake", emoji: "🍰" } ] },
  { letter: "ل", name: { ar: "لام", en: "Laam" }, color: "#ff5d8f",
    song: { ar: "ل ليمون، أصفر وحامض!", en: "L is for Lemon, yellow and sour!" },
    words: [
      { ar: "ليمون", en: "Lemon", emoji: "🍋" }, { ar: "لعبة", en: "Toy", emoji: "🧸" },
      { ar: "لحم", en: "Meat", emoji: "🍖" }, { ar: "ليل", en: "Night", emoji: "🌃" },
      { ar: "لسان", en: "Tongue", emoji: "👅" }, { ar: "لون", en: "Color", emoji: "🎨" } ] },
  { letter: "م", name: { ar: "ميم", en: "Meem" }, color: "#06d6a0",
    song: { ar: "م موز، أصفر ولذيذ!", en: "M is for Banana, yellow and yummy!" },
    words: [
      { ar: "موز", en: "Banana", emoji: "🍌" }, { ar: "مدرسة", en: "School", emoji: "🏫" },
      { ar: "ماء", en: "Water", emoji: "💧" }, { ar: "مطر", en: "Rain", emoji: "🌧️" },
      { ar: "مفتاح", en: "Key", emoji: "🔑" }, { ar: "موسيقى", en: "Music", emoji: "🎵" } ] },
  { letter: "ن", name: { ar: "نون", en: "Noon" }, color: "#ef476f",
    song: { ar: "ن نحلة، تصنع العسل!", en: "N is for Bee, making honey!" },
    words: [
      { ar: "نحلة", en: "Bee", emoji: "🐝" }, { ar: "نجمة", en: "Star", emoji: "⭐" },
      { ar: "نار", en: "Fire", emoji: "🔥" }, { ar: "نهر", en: "River", emoji: "🌊" },
      { ar: "نبات", en: "Plant", emoji: "🌱" }, { ar: "نوم", en: "Sleep", emoji: "😴" } ] },
  { letter: "هـ", name: { ar: "هاء", en: "Hah" }, color: "#ff9f1c",
    song: { ar: "هـ هلال، يظهر في السماء!", en: "H is for Crescent, shining in the sky!" },
    words: [
      { ar: "هلال", en: "Crescent", emoji: "🌜" }, { ar: "هدية", en: "Gift", emoji: "🎁" },
      { ar: "هاتف", en: "Phone", emoji: "📞" }, { ar: "هواء", en: "Air", emoji: "🌬️" },
      { ar: "هدهد", en: "Hoopoe", emoji: "🐦" }, { ar: "هرم", en: "Pyramid", emoji: "🏜️" } ] },
  { letter: "و", name: { ar: "واو", en: "Waaw" }, color: "#ffd60a",
    song: { ar: "و وردة، حمراء وجميلة!", en: "W is for Rose, red and lovely!" },
    words: [
      { ar: "وردة", en: "Rose", emoji: "🌹" }, { ar: "وجه", en: "Face", emoji: "😊" },
      { ar: "وادي", en: "Valley", emoji: "🏞️" }, { ar: "ورقة", en: "Paper", emoji: "📄" },
      { ar: "ولد", en: "Boy", emoji: "👦" }, { ar: "وسادة", en: "Pillow", emoji: "🛏️" } ] },
  { letter: "ي", name: { ar: "ياء", en: "Yaa" }, color: "#52b788",
    song: { ar: "ي يد، نكتب بها ونلعب!", en: "Y is for Hand, we write and play with it!" },
    words: [
      { ar: "يد", en: "Hand", emoji: "✋" }, { ar: "يوم", en: "Day", emoji: "☀️" },
      { ar: "يقطين", en: "Pumpkin", emoji: "🎃" }, { ar: "ياسمين", en: "Jasmine", emoji: "🌸" },
      { ar: "يمين", en: "Right", emoji: "➡️" }, { ar: "يوسفي", en: "Mandarin", emoji: "🍊" } ] }
  ];

  /* ---- Letter forms, harakaat, madd, tanween ----
     Forms are computed, not hardcoded. Letters that do NOT connect to
     the following letter (أ د ذ ر ز و) have initial == isolated and
     medial == final. The tatweel "ـ" (U+0640) marks the joining side:
     initial = letter + ـ, medial = ـ + letter + ـ, final = ـ + letter.
     For أ the connected forms use a bare alif (ـا), as taught to kids.
     هـ is stored with its tatweel (as in MATCH_AR) and keeps the
     special forms هـ / هـ / ـهـ / ـه. */
  var NON_CONNECTORS = ["أ", "ا", "د", "ذ", "ر", "ز", "و"];
  function letterForms(entry) {
    var L = entry.letter;
    if (L === "هـ") return { isolated: "هـ", initial: "هـ", medial: "ـهـ", final: "ـه" };
    if (NON_CONNECTORS.indexOf(L) >= 0) {
      var tail = (L === "أ") ? "ا" : L;
      return { isolated: L, initial: L, medial: "ـ" + tail, final: "ـ" + tail };
    }
    return { isolated: L, initial: L + "ـ", medial: "ـ" + L + "ـ", final: "ـ" + L };
  }
  function letterBase(entry) { return entry.letter.replace(/ـ/g, ""); }
  function letterHarakaat(entry) {
    var b = letterBase(entry);
    return [b + "َ", b + "ِ", b + "ُ", b + "ْ"];
  }
  function letterMadd(entry) {
    var b = letterBase(entry);
    return [b + "َا", b + "ُو", b + "ِي"];
  }
  function letterTanween(entry) {
    var b = letterBase(entry);
    return [b + "ًا", b + "ٍ", b + "ٌ"];
  }
  var PASTELS = ["#ffe4ec", "#fff3bf", "#dbeafe", "#ede9fe", "#d1fae5"];
  function pastelFor(i) { return PASTELS[i % PASTELS.length]; }

  /* ---- Letter of the Week: ISO week number -> letter index ---- */
  function isoWeek(d) {
    var date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var dayNum = (date.getUTCDay() + 6) % 7; /* Monday = 0 */
    date.setUTCDate(date.getUTCDate() - dayNum + 3);
    var firstThursday = new Date(Date.UTC(date.getUTCFullYear(), 0, 4));
    var firstDayNum = (firstThursday.getUTCDay() + 6) % 7;
    firstThursday.setUTCDate(firstThursday.getUTCDate() - firstDayNum + 3);
    return 1 + Math.round((date - firstThursday) / 604800000);
  }
  function letterOfWeek() {
    var w = isoWeek(new Date());
    var idx = (w - 1) % LETTERS_AR.length;
    return { entry: LETTERS_AR[idx], index: idx, week: w };
  }
  function currentLetterEntry() {
    try {
      var q = new URLSearchParams(window.location.search);
      var i = parseInt(q.get("i"), 10);
      if (!isNaN(i) && LETTERS_AR[i]) return { entry: LETTERS_AR[i], index: i };
      var l = q.get("l");
      if (l) {
        for (var j = 0; j < LETTERS_AR.length; j++) {
          if (LETTERS_AR[j].letter === l) return { entry: LETTERS_AR[j], index: j };
        }
      }
    } catch (e) { /* bad query: fall through to the first letter */ }
    return { entry: LETTERS_AR[0], index: 0 };
  }

  /* ---- Fun Quiz ---- */
  var QUIZ = {
    en: [
      { q: "What color is a banana?", opts: ["Red", "Yellow", "Blue", "Purple"], a: 1 },
      { q: "What sound does a cow make?", opts: ["Meow!", "Woof!", "Moo!", "Quack!"], a: 2 },
      { q: "How many legs does a spider have?", opts: ["6", "4", "8", "10"], a: 2 },
      { q: "Which shape has 3 sides?", opts: ["Circle", "Square", "Triangle", "Star"], a: 2 },
      { q: "What letter does Apple start with?", opts: ["B", "A", "C", "D"], a: 1 },
      { q: "What color is the sky on a sunny day?", opts: ["Green", "Blue", "Pink", "Brown"], a: 1 },
      { q: "How many apples are 3 + 2?", opts: ["4", "6", "5", "3"], a: 2 },
      { q: "Which animal says Roar?", opts: ["Duck", "Lion", "Frog", "Bee"], a: 1 },
      { q: "What shape is a ball?", opts: ["Square", "Triangle", "Circle", "Star"], a: 2 },
      { q: "What color do you get when you mix blue and yellow?", opts: ["Purple", "Pink", "Green", "Orange"], a: 2 }
    ],
    ar: [
      { q: "ما لون الموز؟", opts: ["أحمر", "أصفر", "أزرق", "بنفسجي"], a: 1 },
      { q: "ما صوت البقرة؟", opts: ["مواء!", "نباح!", "خوار!", "بطّ!"], a: 2 },
      { q: "كم رجلاً للعنكبوت؟", opts: ["6", "4", "8", "10"], a: 2 },
      { q: "أي شكل له 3 أضلاع؟", opts: ["دائرة", "مربع", "مثلث", "نجمة"], a: 2 },
      { q: "ما أول حرف في كلمة Apple؟", opts: ["B", "A", "C", "D"], a: 1 },
      { q: "ما لون السماء في يوم مشمس؟", opts: ["أخضر", "أزرق", "وردي", "بني"], a: 1 },
      { q: "كم تفاحة في 3 + 2؟", opts: ["4", "6", "5", "3"], a: 2 },
      { q: "أي حيوان يقول «زئير»؟", opts: ["بطة", "أسد", "ضفدع", "نحلة"], a: 1 },
      { q: "ما شكل الكرة؟", opts: ["مربع", "مثلث", "دائرة", "نجمة"], a: 2 },
      { q: "ما اللون الذي تحصل عليه عند خلط الأزرق والأصفر؟", opts: ["بنفسجي", "وردي", "أخضر", "برتقالي"], a: 2 }
    ]
  };
  var qBox = document.getElementById("quiz-box");
  var qNum = document.getElementById("quiz-num");
  var qText = document.getElementById("quiz-q");
  var qOpts = document.getElementById("quiz-opts");
  var qScore = document.getElementById("quiz-score");
  var qBar = document.getElementById("quiz-bar");
  var qEnd = document.getElementById("quiz-end");
  var qStars = document.getElementById("quiz-stars");
  var qFinal = document.getElementById("quiz-final");
  var qAgain = document.getElementById("quiz-again");
  var qIdx = 0, qScoreN = 0, qLocked = false;

  function quizList() { return QUIZ[lang]; }
  function renderQuiz() {
    if (!qBox) return;
    qLocked = false;
    var list = quizList();
    if (qIdx >= list.length) { finishQuiz(); return; }
    var item = list[qIdx];
    if (qNum) qNum.textContent = fmt(tr("quiz.qnum"), { n: qIdx + 1, t: list.length });
    if (qText) qText.textContent = item.q;
    if (qOpts) {
      qOpts.innerHTML = "";
      item.opts.forEach(function (opt, i) {
        var b = document.createElement("button");
        b.className = "quiz-opt";
        b.type = "button";
        b.textContent = opt;
        b.addEventListener("click", function () { answerQuiz(i, b); });
        qOpts.appendChild(b);
      });
    }
    if (qScore) qScore.textContent = fmt(tr("quiz.score"), { s: qScoreN });
    if (qBar) qBar.style.width = (qIdx / list.length * 100) + "%";
  }
  function answerQuiz(i, btn) {
    if (qLocked) return;
    qLocked = true;
    var item = quizList()[qIdx];
    var btns = qOpts.querySelectorAll(".quiz-opt");
    btns.forEach(function (b) { b.disabled = true; });
    if (i === item.a) {
      qScoreN++;
      btn.classList.add("correct");
      speak(tr("quiz.great"));
    } else {
      btn.classList.add("wrong");
      btns[item.a].classList.add("correct");
      speak(tr("quiz.try"));
    }
    if (qScore) qScore.textContent = fmt(tr("quiz.score"), { s: qScoreN });
    setTimeout(function () { qIdx++; renderQuiz(); }, 1100);
  }
  function finishQuiz() {
    if (!qBox || !qEnd) return;
    qBox.style.display = "none";
    qEnd.style.display = "block";
    var list = quizList();
    var stars = qScoreN >= 9 ? 3 : qScoreN >= 6 ? 2 : qScoreN >= 3 ? 1 : 0;
    if (qStars) qStars.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
    if (qFinal) {
      qFinal.textContent = fmt(tr("quiz.finishPre"), { s: qScoreN, t: list.length }) +
        (qScoreN === list.length ? " " + tr("quiz.finishPerfect") :
         qScoreN >= 6 ? " " + tr("quiz.finishGood") : " " + tr("quiz.finishTry"));
    }
    if (qBar) qBar.style.width = "100%";
    if (qScoreN >= 6) speak(tr("quiz.well"));
  }
  if (qAgain) qAgain.addEventListener("click", function () {
    qIdx = 0; qScoreN = 0;
    qEnd.style.display = "none";
    qBox.style.display = "block";
    renderQuiz();
  });

  /* ---- Letter Matching Game ----
     One big letter, 3 word buttons — tap the word that starts with
     the letter. 10 rounds per game. A correct answer on the first try
     scores a point; a wrong tap is gently disabled (no point lost)
     and the player tries again. Speaking uses speak(): tapping the
     big letter speaks the letter+word phrase (recorded clip in
     Arabic, synthesis in English); a correct answer speaks the
     praise clip, a wrong answer speaks "Good try!". Bare Arabic
     words are never spoken — they have no recorded clips. */
  function shuffled(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  var mStart = document.getElementById("match-start");
  var mBox = document.getElementById("match-box");
  var mEnd = document.getElementById("match-end");
  var mPlay = document.getElementById("match-play");
  var mAgain = document.getElementById("match-again");
  var mNum = document.getElementById("match-num");
  var mLetter = document.getElementById("match-letter");
  var mOpts = document.getElementById("match-opts");
  var mScoreEl = document.getElementById("match-score");
  var mBar = document.getElementById("match-bar");
  var mStars = document.getElementById("match-stars");
  var mFinal = document.getElementById("match-final");
  var mRounds = [], mIdx = 0, mScoreN = 0, mTried = false, mLocked = false, mState = "start";

  function matchList() { return (lang === "ar") ? MATCH_AR : MATCH_EN; }
  function matchStart() {
    mRounds = shuffled(matchList()).slice(0, 10);
    mIdx = 0; mScoreN = 0; mState = "play";
    if (mStart) mStart.style.display = "none";
    if (mEnd) mEnd.style.display = "none";
    if (mBox) mBox.style.display = "block";
    renderMatch();
  }
  function renderMatch() {
    if (!mBox) return;
    if (mState === "start") return;
    if (mState === "end") {
      if (mFinal) mFinal.textContent = fmt(tr("match.finish"), { s: mScoreN, t: mRounds.length });
      return;
    }
    mLocked = false; mTried = false;
    var item = mRounds[mIdx];
    if (!item) { finishMatch(); return; }
    if (mNum) mNum.textContent = fmt(tr("match.round"), { n: mIdx + 1, t: mRounds.length });
    if (mLetter) mLetter.textContent = item.letter;
    if (mOpts) {
      mOpts.innerHTML = "";
      var wrongs = shuffled(matchList().filter(function (e) { return e.word !== item.word; })).slice(0, 2);
      shuffled([item.word, wrongs[0].word, wrongs[1].word]).forEach(function (w) {
        var b = document.createElement("button");
        b.className = "quiz-opt";
        b.type = "button";
        b.textContent = w;
        b.addEventListener("click", function () { answerMatch(w, b); });
        mOpts.appendChild(b);
      });
    }
    if (mScoreEl) mScoreEl.textContent = fmt(tr("match.score"), { s: mScoreN });
    if (mBar) mBar.style.width = (mIdx / mRounds.length * 100) + "%";
  }
  /* Language toggle mid-game: restart a fresh game in the new
     language (like the quiz re-renders via renderQuiz). On the end
     screen, just re-render the score text in the new language. */
  function renderMatchLang() {
    if (!mBox) return;
    if (mState === "play") { matchStart(); return; }
    if (mState === "end" && mFinal) {
      mFinal.textContent = fmt(tr("match.finish"), { s: mScoreN, t: mRounds.length });
    }
  }
  function answerMatch(word, btn) {
    if (mLocked) return;
    var item = mRounds[mIdx];
    if (!item) return;
    if (word === item.word) {
      mLocked = true;
      if (!mTried) mScoreN++;
      btn.classList.add("correct");
      var btns = mOpts.querySelectorAll(".quiz-opt");
      btns.forEach(function (b) { b.disabled = true; });
      speak(tr("quiz.great"));
      if (mScoreEl) mScoreEl.textContent = fmt(tr("match.score"), { s: mScoreN });
      setTimeout(function () {
        mIdx++;
        if (mIdx >= mRounds.length) finishMatch(); else renderMatch();
      }, 1300);
    } else {
      mTried = true;
      btn.classList.add("wrong");
      btn.classList.add("shake");
      btn.disabled = true;
      speak(tr("quiz.try"));
    }
  }
  function finishMatch() {
    if (!mBox || !mEnd) return;
    mState = "end";
    mBox.style.display = "none";
    mEnd.style.display = "block";
    var stars = mScoreN >= 9 ? 3 : mScoreN >= 6 ? 2 : mScoreN >= 3 ? 1 : 0;
    if (mStars) mStars.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
    if (mFinal) mFinal.textContent = fmt(tr("match.finish"), { s: mScoreN, t: mRounds.length });
    /* Score-based end note: celebrate high scores instead of showing the
       generic "ask a grown-up" line. The data-i18n key is swapped too, so
       a language toggle on the end screen re-translates the right message. */
    var mNote = document.getElementById("match-note");
    if (mNote) {
      var noteKey = mScoreN >= mRounds.length ? "match.endNotePerfect"
        : mScoreN >= 6 ? "match.endNoteGreat"
        : mScoreN >= 3 ? "match.endNoteGood" : "match.endNote";
      mNote.setAttribute("data-i18n", noteKey);
      mNote.textContent = tr(noteKey);
    }
    if (mBar) mBar.style.width = "100%";
    if (mScoreN === mRounds.length) speak(tr("quiz.finishPerfect"));
    else if (mScoreN >= 6) speak(tr("quiz.finishGood"));
    else speak(tr("quiz.try"));
  }
  if (mPlay) mPlay.addEventListener("click", matchStart);
  if (mAgain) mAgain.addEventListener("click", matchStart);
  if (mLetter) mLetter.addEventListener("click", function () {
    var item = mRounds[mIdx];
    if (item) speak(item.phrase);
  });

  /* ---- Letter of the Week card (home page) ---- */
  var wkLetter = document.getElementById("week-letter");
  var wkName = document.getElementById("week-name");
  var wkSong = document.getElementById("week-song");
  function renderWeekCard() {
    if (!wkLetter) return;
    var w = letterOfWeek();
    wkLetter.textContent = w.entry.letter;
    if (wkName) wkName.textContent = w.entry.name[lang];
    if (wkSong) wkSong.textContent = w.entry.song[lang];
  }

  /* ---- Letter page (letter.html, dynamic from ?l= / ?i=) ---- */
  var ltBig = document.getElementById("letter-big");
  var ltTitle = document.getElementById("letter-title");
  var ltWord = document.getElementById("letter-word");
  var ltHear = document.getElementById("letter-hear");
  var ltBadge = document.getElementById("letter-week-badge");
  var ltForms = document.getElementById("forms-grid");
  var ltHarak = document.getElementById("harakat-row");
  var ltMadd = document.getElementById("madd-row");
  var ltTanween = document.getElementById("tanween-row");
  var ltWords = document.getElementById("words-grid");
  var ltWs = document.getElementById("letter-worksheet");
  var ltAir = document.getElementById("letter-air");
  var ltPrev = document.getElementById("prev-letter");
  var ltNext = document.getElementById("next-letter");
  function renderHarakRow(box, label, items) {
    if (!box) return;
    box.innerHTML = "";
    var lab = document.createElement("span");
    lab.className = "harak-label";
    lab.textContent = label;
    box.appendChild(lab);
    items.forEach(function (s) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "harak-chip";
      b.textContent = s;
      b.setAttribute("data-speak", s);
      box.appendChild(b);
    });
  }
  function renderLetterPage() {
    if (!ltBig) return;
    var cur = currentLetterEntry();
    var e = cur.entry, idx = cur.index;
    document.title = e.letter + " " + e.name[lang] + " — WintWorks Kids";
    ltBig.textContent = e.letter;
    ltBig.style.background = pastelFor(idx);
    ltBig.style.color = e.color;
    if (ltTitle) ltTitle.textContent = e.letter + " — " + e.name[lang];
    if (ltWord) ltWord.textContent = e.letter + " " + e.words[0].ar + " " + e.words[0].emoji;
    if (ltHear) ltHear.setAttribute("data-speak", e.letter + " " + e.words[0].ar);
    if (ltBadge) ltBadge.hidden = (letterOfWeek().index !== idx);
    if (ltForms) {
      var f = letterForms(e);
      var labels = ["form.isolated", "form.initial", "form.medial", "form.final"];
      var vals = [f.isolated, f.initial, f.medial, f.final];
      ltForms.innerHTML = "";
      vals.forEach(function (v, i) {
        var c = document.createElement("article");
        c.className = "card form-card";
        var big = document.createElement("div");
        big.className = "form-letter";
        big.style.color = e.color;
        big.textContent = v;
        var lab = document.createElement("p");
        lab.className = "form-label";
        lab.textContent = tr(labels[i]);
        c.appendChild(big);
        c.appendChild(lab);
        ltForms.appendChild(c);
      });
    }
    renderHarakRow(ltHarak, tr("letter.harakRow"), letterHarakaat(e));
    renderHarakRow(ltMadd, tr("letter.maddRow"), letterMadd(e));
    renderHarakRow(ltTanween, tr("letter.tanweenRow"), letterTanween(e));
    if (ltWords) {
      ltWords.innerHTML = "";
      e.words.forEach(function (w) {
        var c = document.createElement("article");
        c.className = "card word-card";
        c.setAttribute("data-say", w.ar);
        var em = document.createElement("div");
        em.className = "word-emoji";
        em.textContent = w.emoji;
        var h = document.createElement("h3");
        h.className = "big-word";
        h.textContent = w.ar;
        var p = document.createElement("p");
        p.className = "example";
        p.textContent = w.en;
        c.appendChild(em);
        c.appendChild(h);
        c.appendChild(p);
        ltWords.appendChild(c);
      });
    }
    if (ltWs) ltWs.href = "worksheet.html?l=" + encodeURIComponent(e.letter);
    if (ltAir) ltAir.href = "air-trace.html?i=" + idx;
    if (ltPrev) {
      var p = (idx + LETTERS_AR.length - 1) % LETTERS_AR.length;
      ltPrev.href = "letter.html?i=" + p;
      ltPrev.textContent = "← " + LETTERS_AR[p].letter + " " + LETTERS_AR[p].name[lang];
    }
    if (ltNext) {
      var n = (idx + 1) % LETTERS_AR.length;
      ltNext.href = "letter.html?i=" + n;
      ltNext.textContent = LETTERS_AR[n].letter + " " + LETTERS_AR[n].name[lang] + " →";
    }
    initTrace(e);
    /* Anchor links from the 5-day plan (#forms / #harakat / #words /
       #trace) land after the dynamic content is rendered. */
    try {
      var h = window.location.hash;
      if (h === "#forms" || h === "#harakat" || h === "#words" || h === "#trace") {
        var t = document.querySelector(h);
        if (t) t.scrollIntoView();
      }
    } catch (err) { /* bad hash: ignore */ }
  }

  /* ---- Finger tracing (letter.html canvas) ----
     The letter is drawn as a big dashed guide; the child draws over it
     with mouse or finger. Coverage is measured against sample points
     of the filled letter shape; at 60% the stars + praise appear. */
  var traceCanvas = document.getElementById("trace-canvas");
  var traceBar = document.getElementById("trace-bar");
  var tracePct = document.getElementById("trace-pct");
  var traceMsg = document.getElementById("trace-msg");
  var traceClearBtn = document.getElementById("trace-clear");
  var traceHearBtn = document.getElementById("trace-hear");
  var traceState = null;
  function initTrace(entry) {
    if (!traceCanvas || !traceCanvas.getContext) return;
    var size = 340;
    var dpr = window.devicePixelRatio || 1;
    traceCanvas.width = size * dpr;
    traceCanvas.height = size * dpr;
    var ctx = traceCanvas.getContext("2d");
    if (!ctx) return; /* canvas unsupported: tracing stays off, page still works */
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    /* Sample points where the filled letter actually is. */
    var off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    var octx = off.getContext("2d");
    if (!octx) return;
    octx.font = "900 240px 'Segoe UI', Tahoma, sans-serif";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillText(entry.letter, size / 2, size / 2 + 10);
    var img = octx.getImageData(0, 0, size, size).data;
    var pts = [];
    for (var y = 0; y < size; y += 6) {
      for (var x = 0; x < size; x += 6) {
        if (img[(y * size + x) * 4 + 3] > 0) pts.push({ x: x, y: y, hit: false });
      }
    }
    var step = Math.max(1, Math.floor(pts.length / 220));
    var samples = [];
    for (var i = 0; i < pts.length; i += step) samples.push(pts[i]);
    /* Paint layer + mask: strokes are drawn on the paint canvas and
       shown only where the filled letter is, so colour never spills
       outside the letter. */
    var paint = document.createElement("canvas");
    paint.width = size; paint.height = size;
    var pctx = paint.getContext("2d");
    var tmp = document.createElement("canvas");
    tmp.width = size; tmp.height = size;
    var tctx = tmp.getContext("2d");
    if (!pctx || !tctx) return;
    traceState = { ctx: ctx, size: size, samples: samples, covered: 0,
                   done: false, drawing: false, last: null, entry: entry,
                   mask: off, paint: paint, pctx: pctx, tmp: tmp, tctx: tctx };
    drawTraceGuide();
    updateTraceProgress();
  }
  function drawTraceGuide() {
    if (!traceState) return;
    var ctx = traceState.ctx, size = traceState.size;
    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.font = "900 240px 'Segoe UI', Tahoma, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.setLineDash([10, 8]);
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 3;
    ctx.strokeText(traceState.entry.letter, size / 2, size / 2 + 10);
    ctx.restore();
    /* Orange start dot: Arabic letters start at the top right. */
    ctx.beginPath();
    ctx.arc(size * 0.78, size * 0.22, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#ff9f1c";
    ctx.fill();
  }
  /* Redraw the visible canvas: dashed guide first, then the paint
     layer masked by the filled letter, so colour stays inside it. */
  function redrawTrace() {
    if (!traceState) return;
    drawTraceGuide();
    var st = traceState;
    st.tctx.clearRect(0, 0, st.size, st.size);
    st.tctx.drawImage(st.paint, 0, 0);
    st.tctx.globalCompositeOperation = "destination-in";
    st.tctx.drawImage(st.mask, 0, 0);
    st.tctx.globalCompositeOperation = "source-over";
    st.ctx.drawImage(st.tmp, 0, 0);
  }
  function tracePos(ev) {
    var r = traceCanvas.getBoundingClientRect();
    var k = traceState.size / r.width;
    return { x: (ev.clientX - r.left) * k, y: (ev.clientY - r.top) * k };
  }
  function segDist(px, py, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay;
    var len2 = dx * dx + dy * dy;
    var t = len2 === 0 ? 0 : ((px - ax) * dx + (py - ay) * dy) / len2;
    t = Math.max(0, Math.min(1, t));
    var cx = ax + t * dx, cy = ay + t * dy;
    var ex = px - cx, ey = py - cy;
    return Math.sqrt(ex * ex + ey * ey);
  }
  function traceStrokeTo(p) {
    var st = traceState;
    if (!st) return;
    /* Paint on the hidden layer, not the visible canvas — the
       redraw below shows it only inside the letter shape. */
    var ctx = st.pctx;
    ctx.beginPath();
    ctx.strokeStyle = "#ff5d8f";
    ctx.lineWidth = 26;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    var ax = st.last ? st.last.x : p.x, ay = st.last ? st.last.y : p.y;
    if (st.last) ctx.moveTo(st.last.x, st.last.y);
    else ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    redrawTrace();
    /* Hit-test against the whole drawn segment (not just its end
       point), so fast strokes and the gaps between them still count,
       and 100% is reachable. Radius 26 matches the stroke width. */
    for (var i = 0; i < st.samples.length; i++) {
      var s = st.samples[i];
      if (s.hit) continue;
      if (segDist(s.x, s.y, ax, ay, p.x, p.y) <= 26) { s.hit = true; st.covered++; }
    }
    st.last = p;
    updateTraceProgress();
  }
  function updateTraceProgress() {
    if (!traceState) return;
    var total = traceState.samples.length || 1;
    var pct = Math.min(100, Math.round(traceState.covered / total * 100));
    if (traceBar) traceBar.style.width = pct + "%";
    if (tracePct) tracePct.textContent = pct + "%";
    if (pct >= 60 && !traceState.done) {
      traceState.done = true;
      if (traceMsg) traceMsg.hidden = false;
      speak("أحسنت!");
    }
  }
  if (traceCanvas) {
    traceCanvas.addEventListener("pointerdown", function (ev) {
      if (!traceState) return;
      ev.preventDefault();
      try { traceCanvas.setPointerCapture(ev.pointerId); } catch (e) {}
      traceState.drawing = true;
      traceState.last = null;
      traceStrokeTo(tracePos(ev));
    });
    traceCanvas.addEventListener("pointermove", function (ev) {
      if (!traceState || !traceState.drawing) return;
      ev.preventDefault();
      traceStrokeTo(tracePos(ev));
    });
    var traceEnd = function () {
      if (traceState) { traceState.drawing = false; traceState.last = null; }
    };
    traceCanvas.addEventListener("pointerup", traceEnd);
    traceCanvas.addEventListener("pointercancel", traceEnd);
  }
  if (traceClearBtn) traceClearBtn.addEventListener("click", function () {
    if (!traceState) return;
    traceState.samples.forEach(function (s) { s.hit = false; });
    traceState.covered = 0;
    traceState.done = false;
    if (traceMsg) traceMsg.hidden = true;
    traceState.pctx.clearRect(0, 0, traceState.size, traceState.size);
    redrawTrace();
    updateTraceProgress();
  });
  if (traceHearBtn) traceHearBtn.addEventListener("click", function () {
    if (!traceState) return;
    var e = traceState.entry;
    speak(e.letter + " " + e.words[0].ar);
  });

  /* ---- Printable worksheet (worksheet.html, dynamic from ?l= / ?i=) ---- */
  var wsSheet = document.getElementById("ws-sheet");
  var wsPrint = document.getElementById("ws-print");
  function dottedLetterSVG(letter, fontSize) {
    return '<svg viewBox="0 0 200 200" role="img" aria-label="' + letter + '">' +
      '<text x="100" y="148" text-anchor="middle" font-size="' + fontSize +
      '" fill="none" stroke="#0f766e" stroke-width="2" stroke-dasharray="7 7"' +
      ' font-family="Segoe UI, Tahoma, sans-serif">' + letter + '</text>' +
      '<circle cx="152" cy="42" r="9" fill="#ff9f1c"/></svg>';
  }
  function dottedRowSVG(letter) {
    var row = letter + " " + letter + " " + letter + " " + letter + " " + letter;
    return '<svg viewBox="0 0 400 90" role="img" aria-label="' + letter + '">' +
      '<text x="200" y="66" text-anchor="middle" font-size="58"' +
      ' fill="none" stroke="#0f766e" stroke-width="2" stroke-dasharray="6 6"' +
      ' font-family="Segoe UI, Tahoma, sans-serif">' + row + '</text></svg>';
  }
  function renderWorksheetPage() {
    if (!wsSheet) return;
    var cur = currentLetterEntry();
    var e = cur.entry, idx = cur.index;
    document.title = tr("ws.sheetTitle") + ": " + e.letter + " " + e.name[lang] + " — WintWorks Kids";
    var big = document.getElementById("ws-letter-big");
    if (big) { big.textContent = e.letter; big.style.color = e.color; }
    var t = document.getElementById("ws-title");
    if (t) t.textContent = tr("ws.sheetTitle") + ": " + e.letter + " " + e.name[lang];
    var tb = document.getElementById("ws-trace-big");
    if (tb) tb.innerHTML = dottedLetterSVG(e.letter, 150);
    var rows = document.getElementById("ws-rows");
    if (rows) {
      rows.innerHTML = "";
      for (var r = 0; r < 3; r++) {
        var d = document.createElement("div");
        d.className = "ws-row";
        d.innerHTML = dottedRowSVG(e.letter);
        rows.appendChild(d);
      }
    }
    var find = document.getElementById("ws-find");
    if (find) {
      find.innerHTML = "";
      var pool = LETTERS_AR.filter(function (x) { return x.letter !== e.letter; });
      var distract = shuffled(pool).slice(0, 8).map(function (x) { return x.letter; });
      var cells = shuffled([e.letter, e.letter, e.letter, e.letter].concat(distract));
      cells.forEach(function (L) {
        var c = document.createElement("div");
        c.textContent = L;
        find.appendChild(c);
      });
    }
    var ww = document.getElementById("ws-word");
    if (ww) {
      ww.innerHTML = "";
      var em = document.createElement("div");
      em.className = "ws-emoji";
      em.textContent = e.words[0].emoji;
      var w = document.createElement("div");
      w.className = "ws-w";
      w.textContent = e.letter + " " + e.words[0].ar;
      var en = document.createElement("p");
      en.className = "example";
      en.textContent = e.words[0].en;
      ww.appendChild(em);
      ww.appendChild(w);
      ww.appendChild(en);
    }
    var back = document.getElementById("ws-back");
    if (back) back.href = "letter.html?l=" + encodeURIComponent(e.letter);
  }
  if (wsPrint) wsPrint.addEventListener("click", function () { window.print(); });

  /* ---- Letter of the Week page (this-week.html) ---- */
  var twLetter = document.getElementById("tw-letter");
  function renderThisWeekPage() {
    if (!twLetter) return;
    var w = letterOfWeek();
    var e = w.entry;
    twLetter.textContent = e.letter;
    var nm = document.getElementById("tw-name");
    if (nm) nm.textContent = e.name[lang];
    var sg = document.getElementById("tw-song");
    if (sg) sg.textContent = e.song[lang];
    var hear = document.getElementById("tw-hear");
    if (hear) hear.setAttribute("data-speak", e.letter + " " + e.words[0].ar);
    var plan = document.getElementById("tw-plan");
    if (plan) {
      plan.innerHTML = "";
      var base = "letter.html?l=" + encodeURIComponent(e.letter);
      var days = [
        { t: "week.day1t", d: "week.day1d", href: base },
        { t: "week.day2t", d: "week.day2d", href: base + "#forms" },
        { t: "week.day3t", d: "week.day3d", href: base + "#harakat" },
        { t: "week.day4t", d: "week.day4d", href: base + "#words" },
        { t: "week.day5t", d: "week.day5d", href: "matching.html" }
      ];
      days.forEach(function (day, i) {
        var c = document.createElement("div");
        c.className = "info-card";
        var h = document.createElement("h2");
        h.textContent = fmt(tr("week.day"), { n: i + 1 }) + " — " + tr(day.t);
        var p = document.createElement("p");
        p.textContent = tr(day.d);
        var a = document.createElement("a");
        a.className = "btn";
        a.href = day.href;
        a.textContent = tr("week.go");
        c.appendChild(h);
        c.appendChild(p);
        c.appendChild(a);
        plan.appendChild(c);
      });
    }
  }

  /* ---- Air trace (air-trace.html) ----
     Draw the letter in the air with a fingertip (front camera +
     on-device hand tracking), or with mouse / finger / pen right on
     the canvas — all three feed the same hit-testing as the letter
     page, so covering the letter reaches 100% and wins the stars.
     The hand-tracking library loads ONLY when the user taps
     "Start Camera"; if it fails, mouse/finger tracing keeps working. */
  var airVideo = document.getElementById("air-video");
  var airCanvas = document.getElementById("air-canvas");
  var airBig = document.getElementById("air-big");
  var airTitle = document.getElementById("air-title");
  var airWord = document.getElementById("air-word");
  var airHear = document.getElementById("air-hear");
  var airBar = document.getElementById("air-bar");
  var airPct = document.getElementById("air-pct");
  var airMsg = document.getElementById("air-msg");
  var airStatus = document.getElementById("air-status");
  var airStartBtn = document.getElementById("air-start");
  var airStopBtn = document.getElementById("air-stop");
  var airClearBtn = document.getElementById("air-clear");
  var airPicker = document.getElementById("air-picker");
  var airPrev = document.getElementById("air-prev");
  var airNext = document.getElementById("air-next");
  var airState = null;
  var airStream = null;
  var airLandmarker = null;
  var airLandmarkerPromise = null;
  var airRaf = 0;
  var airLastHandMs = 0;
  var airCamOn = false;

  function airSetStatus(key) {
    if (airStatus) airStatus.textContent = tr(key);
  }
  function airInit(entry) {
    if (!airCanvas || !airCanvas.getContext) return;
    var size = 340;
    var dpr = window.devicePixelRatio || 1;
    airCanvas.width = size * dpr;
    airCanvas.height = size * dpr;
    var ctx = airCanvas.getContext("2d");
    if (!ctx) return; /* canvas unsupported: page still works */
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    /* Sample points where the filled letter actually is
       (same method as the letter page's initTrace). */
    var off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    var octx = off.getContext("2d");
    if (!octx) return;
    octx.font = "900 240px 'Segoe UI', Tahoma, sans-serif";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillText(entry.letter, size / 2, size / 2 + 10);
    var img = octx.getImageData(0, 0, size, size).data;
    var pts = [];
    for (var y = 0; y < size; y += 6) {
      for (var x = 0; x < size; x += 6) {
        if (img[(y * size + x) * 4 + 3] > 0) pts.push({ x: x, y: y, hit: false });
      }
    }
    var step = Math.max(1, Math.floor(pts.length / 220));
    var samples = [];
    for (var i = 0; i < pts.length; i += step) samples.push(pts[i]);
    /* Paint layer + mask: strokes are drawn on the paint canvas and
       shown only where the filled letter is, so colour never spills
       outside the letter. */
    var paint = document.createElement("canvas");
    paint.width = size; paint.height = size;
    var pctx = paint.getContext("2d");
    var tmp = document.createElement("canvas");
    tmp.width = size; tmp.height = size;
    var tctx = tmp.getContext("2d");
    if (!pctx || !tctx) return;
    airState = { ctx: ctx, size: size, samples: samples, covered: 0,
                 done: false, drawing: false, last: null, entry: entry,
                 mask: off, paint: paint, pctx: pctx, tmp: tmp, tctx: tctx };
    airDrawGuide();
    airUpdateProgress();
  }
  function airDrawGuide() {
    if (!airState) return;
    var ctx = airState.ctx, size = airState.size;
    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.font = "900 240px 'Segoe UI', Tahoma, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.setLineDash([10, 8]);
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 3;
    ctx.strokeText(airState.entry.letter, size / 2, size / 2 + 10);
    ctx.restore();
    /* Orange start dot: Arabic letters start at the top right. */
    ctx.beginPath();
    ctx.arc(size * 0.78, size * 0.22, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#ff9f1c";
    ctx.fill();
  }
  /* Redraw the visible canvas: dashed guide first, then the paint
     layer masked by the filled letter, so colour stays inside it. */
  function airRedraw() {
    if (!airState) return;
    airDrawGuide();
    var st = airState;
    st.tctx.clearRect(0, 0, st.size, st.size);
    st.tctx.drawImage(st.paint, 0, 0);
    st.tctx.globalCompositeOperation = "destination-in";
    st.tctx.drawImage(st.mask, 0, 0);
    st.tctx.globalCompositeOperation = "source-over";
    st.ctx.drawImage(st.tmp, 0, 0);
  }
  function airPos(ev) {
    var r = airCanvas.getBoundingClientRect();
    var k = airState.size / r.width;
    return { x: (ev.clientX - r.left) * k, y: (ev.clientY - r.top) * k };
  }
  function airStrokeTo(p) {
    var st = airState;
    if (!st) return;
    /* Paint on the hidden layer, not the visible canvas — the
       redraw below shows it only inside the letter shape. */
    var ctx = st.pctx;
    ctx.beginPath();
    ctx.strokeStyle = "#ff5d8f";
    ctx.lineWidth = 26;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    var ax = st.last ? st.last.x : p.x, ay = st.last ? st.last.y : p.y;
    if (st.last) ctx.moveTo(st.last.x, st.last.y);
    else ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    airRedraw();
    /* Same segment hit-testing as the letter page, so fast strokes
       and the gaps between them still count, and 100% is reachable. */
    for (var i = 0; i < st.samples.length; i++) {
      var s = st.samples[i];
      if (s.hit) continue;
      if (segDist(s.x, s.y, ax, ay, p.x, p.y) <= 26) { s.hit = true; st.covered++; }
    }
    st.last = p;
    airUpdateProgress();
  }
  function airUpdateProgress() {
    if (!airState) return;
    var total = airState.samples.length || 1;
    var pct = Math.min(100, Math.round(airState.covered / total * 100));
    if (airBar) airBar.style.width = pct + "%";
    if (airPct) airPct.textContent = pct + "%";
    if (pct >= 60 && !airState.done) {
      airState.done = true;
      if (airMsg) airMsg.hidden = false;
      speak("أحسنت!");
    }
  }
  /* Mouse, finger and pen all draw on the canvas through pointer
     events — the mouse is a first-class way to trace here, not only
     a fallback for a missing camera. */
  if (airCanvas) {
    airCanvas.addEventListener("pointerdown", function (ev) {
      if (!airState) return;
      ev.preventDefault();
      try { airCanvas.setPointerCapture(ev.pointerId); } catch (e) {}
      airState.drawing = true;
      airState.last = null;
      airStrokeTo(airPos(ev));
    });
    airCanvas.addEventListener("pointermove", function (ev) {
      if (!airState || !airState.drawing) return;
      ev.preventDefault();
      airStrokeTo(airPos(ev));
    });
    var airEnd = function () {
      if (airState) { airState.drawing = false; airState.last = null; }
    };
    airCanvas.addEventListener("pointerup", airEnd);
    airCanvas.addEventListener("pointercancel", airEnd);
  }
  if (airClearBtn) airClearBtn.addEventListener("click", function () {
    if (!airState) return;
    airState.samples.forEach(function (s) { s.hit = false; });
    airState.covered = 0;
    airState.done = false;
    if (airMsg) airMsg.hidden = true;
    airState.pctx.clearRect(0, 0, airState.size, airState.size);
    airRedraw();
    airUpdateProgress();
  });

  /* ---- Camera + hand tracking (lazy: only after "Start Camera") ---- */
  var AIR_VISION_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs";
  var AIR_WASM_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm";
  var AIR_MODEL_URL = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";
  function airEnsureLandmarker() {
    if (airLandmarker) return Promise.resolve(airLandmarker);
    if (airLandmarkerPromise) return airLandmarkerPromise;
    airLandmarkerPromise = import(AIR_VISION_URL).then(function (mod) {
      return mod.FilesetResolver.forVisionTasks(AIR_WASM_URL).then(function (vision) {
        return mod.HandLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: AIR_MODEL_URL, delegate: "GPU" },
          runningMode: "VIDEO",
          numHands: 1
        });
      });
    }).then(function (lm) {
      airLandmarker = lm;
      return lm;
    }).catch(function (err) {
      airLandmarkerPromise = null;
      throw err;
    });
    return airLandmarkerPromise;
  }
  function airLoop() {
    if (!airCamOn || !airStream || !airLandmarker || !airVideo) return;
    if (airVideo.readyState >= 2 && airState) {
      var now = performance.now();
      var results = null;
      try { results = airLandmarker.detectForVideo(airVideo, now); } catch (e) { results = null; }
      if (results && results.landmarks && results.landmarks.length) {
        var tip = results.landmarks[0][8]; /* index fingertip */
        if (tip) {
          /* The video is mirrored (CSS scaleX(-1)) so the trail moves
             the same way as the hand; a long gap means a new stroke. */
          if (now - airLastHandMs > 250) airState.last = null;
          airStrokeTo({ x: (1 - tip.x) * airState.size, y: tip.y * airState.size });
          airLastHandMs = now;
        }
      }
    }
    airRaf = requestAnimationFrame(airLoop);
  }
  function airStartCamera() {
    if (airCamOn) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      airSetStatus("air.statusNoCam");
      return;
    }
    airSetStatus("air.statusLoading");
    if (airStartBtn) airStartBtn.disabled = true;
    airEnsureLandmarker().then(function () {
      return navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false
      });
    }).then(function (stream) {
      airStream = stream;
      airVideo.srcObject = stream;
      return airVideo.play();
    }).then(function () {
      airCamOn = true;
      airLastHandMs = 0;
      if (airVideo) airVideo.classList.add("on");
      if (airStopBtn) airStopBtn.disabled = false;
      airSetStatus("air.statusCamOn");
      airRaf = requestAnimationFrame(airLoop);
    }).catch(function (err) {
      if (airStartBtn) airStartBtn.disabled = false;
      if (!err) { airSetStatus("air.statusLoadFail"); return; }
      if (err.name === "NotAllowedError" || err.name === "SecurityError") airSetStatus("air.statusDenied");
      else if (err.name === "NotFoundError" || err.name === "OverconstrainedError") airSetStatus("air.statusNoCam");
      else airSetStatus("air.statusLoadFail");
    });
  }
  function airStopCamera() {
    airCamOn = false;
    if (airRaf) { try { cancelAnimationFrame(airRaf); } catch (e) {} airRaf = 0; }
    if (airStream) {
      airStream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
      airStream = null;
    }
    if (airVideo) { airVideo.srcObject = null; airVideo.classList.remove("on"); }
    if (airStartBtn) airStartBtn.disabled = false;
    if (airStopBtn) airStopBtn.disabled = true;
    airSetStatus("air.statusCamOff");
  }
  if (airStartBtn) airStartBtn.addEventListener("click", airStartCamera);
  if (airStopBtn) airStopBtn.addEventListener("click", airStopCamera);

  function renderAirPicker() {
    if (!airPicker) return;
    var cur = currentLetterEntry();
    airPicker.innerHTML = "";
    LETTERS_AR.forEach(function (e, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "air-pick" + (i === cur.index ? " active" : "");
      b.textContent = e.letter;
      b.setAttribute("aria-label", e.letter + " " + e.name[lang]);
      b.addEventListener("click", function () { airGoTo(i); });
      airPicker.appendChild(b);
    });
  }
  function airGoTo(i) {
    var e = LETTERS_AR[i];
    if (!e) return;
    try { history.replaceState(null, "", "air-trace.html?i=" + i); } catch (err) { /* history unavailable */ }
    if (airMsg) airMsg.hidden = true;
    renderAirPage();
  }
  function renderAirPage() {
    if (!airCanvas) return;
    var cur = currentLetterEntry();
    var e = cur.entry, idx = cur.index;
    document.title = e.letter + " " + e.name[lang] + " — WintWorks Kids";
    if (airBig) { airBig.textContent = e.letter; airBig.style.color = e.color; }
    if (airTitle) airTitle.textContent = e.letter + " — " + e.name[lang];
    if (airWord) airWord.textContent = e.letter + " " + e.words[0].ar + " " + e.words[0].emoji;
    if (airHear) airHear.setAttribute("data-speak", e.letter + " " + e.words[0].ar);
    if (airPrev) {
      var p = (idx + LETTERS_AR.length - 1) % LETTERS_AR.length;
      airPrev.href = "air-trace.html?i=" + p;
      airPrev.textContent = "← " + LETTERS_AR[p].letter + " " + LETTERS_AR[p].name[lang];
    }
    if (airNext) {
      var n = (idx + 1) % LETTERS_AR.length;
      airNext.href = "air-trace.html?i=" + n;
      airNext.textContent = LETTERS_AR[n].letter + " " + LETTERS_AR[n].name[lang] + " →";
    }
    renderAirPicker();
    airInit(e);
    if (!airCamOn) airSetStatus("air.statusReady");
  }
  /* Test hook (local smoke test only): drives the fingertip feed and
     reads coverage without a camera. Harmless on the live site. */
  if (airCanvas) {
    window.wwkAirTest = {
      feedTip: function (x, y) { if (airState) airStrokeTo({ x: x, y: y }); },
      coverage: function () {
        return airState ? Math.min(100, Math.round(airState.covered / (airState.samples.length || 1) * 100)) : 0;
      },
      done: function () { return !!(airState && airState.done); },
      samples: function () { return airState ? airState.samples.length : 0; }
    };
  }

  /* ---- Initial render in the stored (or default Arabic) language ---- */
  applyLang(lang);
})();
