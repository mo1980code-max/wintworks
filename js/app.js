/* WintWorks Kids — shared JS. Vanilla only, everything guarded. */
(function () {
  "use strict";

  /* ---- Language: English / Arabic ---- */
  var LANG_KEY = "wwk-lang";
  var lang = "en";
  try {
    var stored = window.localStorage && window.localStorage.getItem(LANG_KEY);
    if (stored === "ar" || stored === "en") lang = stored;
  } catch (e) { /* storage unavailable: stay on English */ }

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
    "ي يد": "audio/ar/ya-yad.mp3"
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
  }

  /* ---- Language toggle ---- */
  document.addEventListener("click", function (ev) {
    var lb = ev.target.closest ? ev.target.closest("[data-lang-btn]") : null;
    if (!lb) return;
    applyLang(lb.getAttribute("data-lang-btn"));
  });

  /* ---- Card tap: bounce + speak ---- */
  document.addEventListener("click", function (ev) {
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

  /* ---- Initial render in the stored (or default English) language ---- */
  applyLang(lang);
})();
