/* ============================================================
   English for Grade 1 — Term 1
   Content data (Unit 1 complete)
   ============================================================ */

const APP = {
  author: "إعداد مستر سامح زين العابدين عبد العزيز الحلواني",
  credit: "إعداد مستر سامح زين العابدين عبد العزيز الحلواني",
  phone: "01005878067",
  en: "English for Grade 1",
  ar: "الصف الأول الابتدائي",
  term: "الترم الأول",
  year: "٢٠٢٥ / ٢٠٢٦"
};

/* ---------- Units ---------- */
const UNITS = [
  {
    n: 1, ready: true, color: "coral", icon: "school",
    en: "Welcome to My School", ar: "مرحبًا بمدرستي",
    lessons: ["u1l1", "u1l2", "u1l3", "u1l4"]
  },
  { n: 2, ready: false, color: "mint", icon: "tree",
    en: "The Garden of Colors and Shapes", ar: "حديقة الألوان والأشكال" },
  { n: 3, ready: false, color: "sun", icon: "friends",
    en: "I Love My Family", ar: "أحب عائلتي" },
  { n: 4, ready: false, color: "purple", icon: "ill",
    en: "My Body and My Senses", ar: "جسمي وحواسي" },
  { n: 5, ready: false, color: "green", icon: "tiger",
    en: "On the Farm", ar: "في المزرعة" },
  { n: 6, ready: false, color: "blue", icon: "insect",
    en: "Animals Around Me", ar: "الحيوانات من حولي" }
];

/* ---------- Lessons ---------- */
const LESSONS = {

  /* ======================= UNIT 1 · LESSON 1 ======================= */
  u1l1: {
    id: "u1l1", unit: 1, n: 1, kind: "talk", color: "coral",
    en: "Greetings", ar: "التحيات", icon: "hello",
    goals: [
      "أُحيّي وأردّ التحية بالإنجليزية.",
      "أسأل: What's your name? وأجيب عن اسمي.",
      "أعرف معنى: Hello · Goodbye · shake hands · play · friends"
    ],
    dialog: [
      { who: "Maya", en: "Hello!", ar: "أهلاً!" },
      { who: "Hana", en: "Hello! What's your name?", ar: "أهلاً! ما اسمك؟" },
      { who: "Maya", en: "My name is Maya.", ar: "اسمي مايا." },
      { who: "Hana", en: "I'm Hana! Nice to meet you, Maya!", ar: "أنا هنا! تشرفت بمعرفتك يا مايا!" },
      { who: "Maya", en: "Nice to meet you, too, Hana!", ar: "تشرفت بكِ أيضًا يا هنا!" },
      { who: "Maya", en: "Do you want to shake hands?", ar: "هل نصافح بعضنا؟" },
      { who: "Hana", en: "Yes!", ar: "نعم!" },
      { who: "Maya", en: "Goodbye, Hana!", ar: "إلى اللقاء يا هنا!" }
    ],
    vocab: [
      { w: "Hello", syl: ["Hel", "lo"], ar: "أهلاً", art: "hello" },
      { w: "Goodbye", syl: ["Good", "bye"], ar: "إلى اللقاء", art: "goodbye" },
      { w: "shake hands", syl: ["shake", "hands"], ar: "يُصافح", art: "shakeHands" },
      { w: "play", syl: ["play"], ar: "يلعب", art: "play" },
      { w: "friends", syl: ["friends"], ar: "أصدقاء", art: "friends" }
    ],
    phrases: [
      { en: "What's your name?", ar: "ما اسمك؟" },
      { en: "My name is Hana.", ar: "اسمي هنا." },
      { en: "We are friends now!", ar: "نحن أصدقاء الآن!" }
    ],
    video: [
      { art: "school", cap: "Hello! Hello!", ar: "نقول أهلاً",
        say: [{ t: "Hello! Hello!", lang: "en" }, { t: "نقول أهلاً", lang: "ar" }], hold: 4800 },
      { art: "hello", cap: "Hello! What's your name?", ar: "أهلاً! ما اسمك؟",
        say: [{ t: "Hello! What's your name?", lang: "en", rate: .85 }, { t: "أهلاً! ما اسمك؟", lang: "ar" }], hold: 6200 },
      { art: "hello", cap: "My name is Maya.", ar: "اسمي مايا.",
        say: [{ t: "My name is Maya.", lang: "en", rate: .85 }, { t: "اسمي مايا", lang: "ar" }], hold: 5200 },
      { art: "hello", cap: "I'm Hana. Nice to meet you!", ar: "أنا هنا. تشرفت بمعرفتك!",
        say: [{ t: "I'm Hana. Nice to meet you!", lang: "en", rate: .85 }, { t: "تشرفت بمعرفتك", lang: "ar" }], hold: 6000 },
      { art: "shakeHands", cap: "Nice to meet you, too! Do you want to shake hands?", ar: "تشرفت بك أيضًا! هل نصافح بعضنا؟",
        say: [{ t: "Nice to meet you, too! Do you want to shake hands?", lang: "en", rate: .85 }, { t: "هل نصافح بعضنا؟", lang: "ar" }], hold: 7200 },
      { art: "friends", cap: "We are friends now!", ar: "نحن أصدقاء الآن!",
        say: [{ t: "We are friends now!", lang: "en", rate: .85 }, { t: "نحن أصدقاء الآن", lang: "ar" }], hold: 5200 },
      { art: "goodbye", cap: "Goodbye, Hana!", ar: "إلى اللقاء يا هنا!",
        say: [{ t: "Goodbye, Hana!", lang: "en", rate: .85 }, { t: "إلى اللقاء", lang: "ar" }], hold: 5200 },
      { art: "friends", cap: "Hello · Goodbye · shake hands · play · friends", ar: "كلمات الدرس",
        say: [{ t: "Hello.", lang: "en" }, { t: "Goodbye.", lang: "en" }, { t: "Shake hands.", lang: "en" },
              { t: "Play.", lang: "en" }, { t: "Friends.", lang: "en" }], hold: 9000 }
    ],
    quiz: [
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "hello", w: "Hello" }, { art: "goodbye", w: "Goodbye" }, { art: "shakeHands", w: "shake hands" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "shakeHands", label: "shake hands", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "goodbye", label: "Hello", ans: false },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "play", word: "play", idx: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "hello", say: "Hello", options: ["Goodbye", "Hello"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "play", say: "play", options: ["play", "friends"], ans: 0 },
      { type: "reply", say: "What's your name?", prompt: "اسمع السؤال واختر الإجابة", options: ["My name is Hana.", "Goodbye!", "Sit down."], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "What's your name?" }
    ]
  },

  /* ======================= UNIT 1 · LESSON 2 ======================= */
  u1l2: {
    id: "u1l2", unit: 1, n: 2, kind: "phonics", color: "mint",
    en: "Phonics · Tt", ar: "الصوتيات · حرف Tt", icon: "letterT",
    letter: { up: "T", low: "t", sound: "/t/" },
    goals: [
      "أعرف شكل الحرف Tt وصوته /t/.",
      "أقرأ كلمات تبدأ بـ Tt: tomato · table · tiger · teacher · tree",
      "أكتب الحرف Tt."
    ],
    vocab: [
      { w: "tomato", syl: ["to", "ma", "to"], ar: "طماطم", art: "tomato" },
      { w: "table", syl: ["ta", "ble"], ar: "طاولة", art: "table" },
      { w: "tiger", syl: ["ti", "ger"], ar: "نمر", art: "tiger" },
      { w: "teacher", syl: ["teach", "er"], ar: "مدرّسة", art: "teacher" },
      { w: "tree", syl: ["tree"], ar: "شجرة", art: "tree" }
    ],
    video: [
      { art: "letterT", cap: "This is the letter T.", ar: "هذا هو حرف T",
        say: [{ t: "This is the letter T.", lang: "en", rate: .8 }, { t: "هذا حرف T", lang: "ar" }], hold: 5200 },
      { art: "letterT", draw: true, cap: "Across, then down.", ar: "خط أفقي، ثم خط لأسفل",
        say: [{ t: "Across. Then down.", lang: "en", rate: .75 }, { t: "نكتبه: خط أفقي ثم خط لأسفل", lang: "ar" }], hold: 6200 },
      { art: "tomato", cap: "T is for tomato.", ar: "T من كلمة tomato (طماطم)",
        say: [{ t: "T is for tomato. Tomato.", lang: "en", rate: .8 }, { t: "طماطم", lang: "ar" }], hold: 5600 },
      { art: "table", cap: "T is for table.", ar: "T من كلمة table (طاولة)",
        say: [{ t: "T is for table. Table.", lang: "en", rate: .8 }, { t: "طاولة", lang: "ar" }], hold: 5600 },
      { art: "tiger", cap: "T is for tiger.", ar: "T من كلمة tiger (نمر)",
        say: [{ t: "T is for tiger. Tiger.", lang: "en", rate: .8 }, { t: "نمر", lang: "ar" }], hold: 5600 },
      { art: "teacher", cap: "T is for teacher.", ar: "T من كلمة teacher (مدرّسة)",
        say: [{ t: "T is for teacher. Teacher.", lang: "en", rate: .8 }, { t: "مدرّسة", lang: "ar" }], hold: 5600 },
      { art: "tree", cap: "T is for tree.", ar: "T من كلمة tree (شجرة)",
        say: [{ t: "T is for tree. Tree.", lang: "en", rate: .8 }, { t: "شجرة", lang: "ar" }], hold: 5600 },
      { art: "letterT", cap: "T · t · /t/ · /t/ · tomato!", ar: "صوت الحرف /t/",
        say: [{ t: "T. t. t. Tomato!", lang: "en", rate: .75 }, { t: "صوت الحرف ت", lang: "ar" }], hold: 6500 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "tree", say: "tree", options: ["teacher", "tree"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "tomato", say: "tomato", options: ["tomato", "tiger"], ans: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "tiger", word: "tiger", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "teacher", word: "teacher", idx: 3 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "tomato", w: "tomato" }, { art: "tiger", w: "tiger" }, { art: "tree", w: "tree" } ] },
      { type: "listen", prompt: "اسمع الكلمة واختر الصورة", say: "tomato", options: ["tomato", "table", "tiger"], ans: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Tt؟", options: ["table", "ink", "insect"], ans: 0 },
      { type: "count", prompt: "عُدّ الأشجار واختر الرقم", art: "tree", n: 1 }
    ]
  },

  /* ======================= UNIT 1 · LESSON 3 ======================= */
  u1l3: {
    id: "u1l3", unit: 1, n: 3, kind: "talk", color: "sun",
    en: "Around My Classroom", ar: "في فصلي", icon: "classroom",
    goals: [
      "أسمّي أشياء الفصل بالإنجليزية.",
      "أنفّذ الأوامر: sit down · stand up · open your book",
      "أعرف معنى: book · teacher · bag · chair · pencil · desk · board"
    ],
    vocab: [
      { w: "book", syl: ["book"], ar: "كتاب", art: "book" },
      { w: "teacher", syl: ["teach", "er"], ar: "مدرّسة", art: "teacher" },
      { w: "bag", syl: ["bag"], ar: "حقيبة", art: "bag" },
      { w: "chair", syl: ["chair"], ar: "كرسي", art: "chair" },
      { w: "pencil", syl: ["pen", "cil"], ar: "قلم رصاص", art: "pencil" },
      { w: "desk", syl: ["desk"], ar: "مكتب", art: "desk" },
      { w: "board", syl: ["board"], ar: "سبورة", art: "board" }
    ],
    phrases: [
      { en: "Sit down.", ar: "اجلس.", art: "sitDown" },
      { en: "Stand up.", ar: "قف.", art: "standUp" },
      { en: "Open your book.", ar: "افتح كتابك.", art: "openBook" }
    ],
    video: [
      { art: "classroom", cap: "This is my classroom.", ar: "هذا فصلي",
        say: [{ t: "This is my classroom.", lang: "en", rate: .85 }, { t: "هذا فصلي", lang: "ar" }], hold: 5200 },
      { art: "board", cap: "This is the board.", ar: "هذه هي السبورة",
        say: [{ t: "This is the board. Board.", lang: "en", rate: .85 }, { t: "سبورة", lang: "ar" }], hold: 5200 },
      { art: "desk", cap: "This is a desk.", ar: "هذا مكتب",
        say: [{ t: "This is a desk. Desk.", lang: "en", rate: .85 }, { t: "مكتب", lang: "ar" }], hold: 5200 },
      { art: "chair", cap: "This is a chair.", ar: "هذا كرسي",
        say: [{ t: "This is a chair. Chair.", lang: "en", rate: .85 }, { t: "كرسي", lang: "ar" }], hold: 5200 },
      { art: "book", cap: "This is a book.", ar: "هذا كتاب",
        say: [{ t: "This is a book. Book.", lang: "en", rate: .85 }, { t: "كتاب", lang: "ar" }], hold: 5200 },
      { art: "pencil", cap: "This is a pencil.", ar: "هذا قلم رصاص",
        say: [{ t: "This is a pencil. Pencil.", lang: "en", rate: .85 }, { t: "قلم رصاص", lang: "ar" }], hold: 5200 },
      { art: "bag", cap: "This is my bag.", ar: "هذه حقيبتي",
        say: [{ t: "This is my bag. Bag.", lang: "en", rate: .85 }, { t: "حقيبة", lang: "ar" }], hold: 5200 },
      { art: "teacher", cap: "This is my teacher.", ar: "هذه مدرّستي",
        say: [{ t: "This is my teacher. Teacher.", lang: "en", rate: .85 }, { t: "مدرّسة", lang: "ar" }], hold: 5200 },
      { art: "sitDown", cap: "Sit down, please.", ar: "اجلس، من فضلك",
        say: [{ t: "Sit down, please.", lang: "en", rate: .85 }, { t: "اجلس", lang: "ar" }], hold: 5200 },
      { art: "standUp", cap: "Stand up, please.", ar: "قف، من فضلك",
        say: [{ t: "Stand up, please.", lang: "en", rate: .85 }, { t: "قف", lang: "ar" }], hold: 5200 },
      { art: "openBook", cap: "Open your book, please.", ar: "افتح كتابك، من فضلك",
        say: [{ t: "Open your book, please.", lang: "en", rate: .85 }, { t: "افتح كتابك", lang: "ar" }], hold: 5600 }
    ],
    quiz: [
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "bag", w: "bag" }, { art: "table", w: "table" }, { art: "board", w: "board" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "pencil", label: "book", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "sitDown", label: "sit down", ans: true },
      { type: "count", prompt: "عُدّ الأقلام واختر الرقم", art: "pencil", n: 2 },
      { type: "count", prompt: "عُدّ الكراسي واختر الرقم", art: "chair", n: 4 },
      { type: "count", prompt: "عُدّ الطماطم واختر الرقم", art: "tomato", n: 5 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "board", word: "board", idx: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "bag", say: "bag", options: ["book", "bag"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "chair", say: "chair", options: ["chair", "table"], ans: 0 }
    ]
  },

  /* ======================= UNIT 1 · LESSON 4 ======================= */
  u1l4: {
    id: "u1l4", unit: 1, n: 4, kind: "phonics", color: "purple",
    en: "Phonics · Ii", ar: "الصوتيات · حرف Ii", icon: "letterI",
    letter: { up: "I", low: "i", sound: "/ɪ/" },
    goals: [
      "أعرف شكل الحرف Ii وصوته /ɪ/.",
      "أقرأ كلمات تبدأ بـ Ii: ink · insect · ill · in",
      "أكتب الحرف Ii."
    ],
    vocab: [
      { w: "ink", syl: ["ink"], ar: "حبر", art: "ink" },
      { w: "insect", syl: ["in", "sect"], ar: "حشرة", art: "insect" },
      { w: "ill", syl: ["ill"], ar: "مريض", art: "ill" },
      { w: "in", syl: ["in"], ar: "داخل / في", art: "in" }
    ],
    video: [
      { art: "letterI", cap: "This is the letter I.", ar: "هذا هو حرف I",
        say: [{ t: "This is the letter I.", lang: "en", rate: .8 }, { t: "هذا حرف I", lang: "ar" }], hold: 5200 },
      { art: "letterI", draw: true, cap: "Down, then dot.", ar: "خط لأسفل، ثم نقطة",
        say: [{ t: "Down. Then a dot.", lang: "en", rate: .75 }, { t: "نكتبه: خط لأسفل ثم نقطة", lang: "ar" }], hold: 6200 },
      { art: "ink", cap: "I is for ink.", ar: "I من كلمة ink (حبر)",
        say: [{ t: "I is for ink. Ink.", lang: "en", rate: .8 }, { t: "حبر", lang: "ar" }], hold: 5600 },
      { art: "insect", cap: "I is for insect.", ar: "I من كلمة insect (حشرة)",
        say: [{ t: "I is for insect. Insect.", lang: "en", rate: .8 }, { t: "حشرة", lang: "ar" }], hold: 5600 },
      { art: "ill", cap: "I is for ill.", ar: "I من كلمة ill (مريض)",
        say: [{ t: "I is for ill. Ill.", lang: "en", rate: .8 }, { t: "مريض", lang: "ar" }], hold: 5600 },
      { art: "in", cap: "The ball is in the box.", ar: "الكرة داخل الصندوق",
        say: [{ t: "In. The ball is in the box.", lang: "en", rate: .8 }, { t: "داخل", lang: "ar" }], hold: 6000 },
      { art: "letterI", cap: "I · i · /ɪ/ · /ɪ/ · ink!", ar: "صوت الحرف /ɪ/",
        say: [{ t: "I. i. i. Ink!", lang: "en", rate: .75 }, { t: "صوت الحرف إِ", lang: "ar" }], hold: 6500 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "insect", say: "insect", options: ["insect", "ink"], ans: 0 },
      { type: "listen", prompt: "اسمع الكلمة واختر الصورة", say: "ink", options: ["ink", "insect", "ill"], ans: 0 },
      { type: "word", prompt: "اختر الكلمة الصحيحة للصورة", art: "ill", options: ["ill", "in", "ink"], ans: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Ii؟", options: ["insect", "table", "tree"], ans: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "insect", word: "insect", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "ink", word: "ink", idx: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "in", label: "in", ans: true },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "ill", say: "ill", options: ["ill", "in"], ans: 0 }
    ]
  }
};


/* ---------- Unit 1 test (the guide's Sample Test 1, rebuilt) ---------- */
const UNITTEST = {
  id: "u1test", unit: 1, n: 5, isTest: true,
  en: "Unit 1 Test", ar: "اختبار الوحدة الأولى",
  quiz: [
    { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "tree", say: "tree", options: ["teacher", "tree"], ans: 1 },
    { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "tomato", say: "tomato", options: ["tomato", "tiger"], ans: 0 },
    { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "insect", say: "insect", options: ["insect", "ink"], ans: 0 },
    { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
        { art: "hello", w: "Hello" }, { art: "bag", w: "bag" }, { art: "table", w: "table" } ] },
    { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "shakeHands", label: "shake hands", ans: true },
    { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "pencil", label: "book", ans: false },
    { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "sitDown", label: "sit down", ans: true },
    { type: "count", prompt: "عُدّ الأقلام واختر الرقم", art: "pencil", n: 2 },
    { type: "count", prompt: "عُدّ الكراسي واختر الرقم", art: "chair", n: 4 },
    { type: "count", prompt: "عُدّ الأشجار واختر الرقم", art: "tree", n: 1 },
    { type: "count", prompt: "عُدّ الطماطم واختر الرقم", art: "tomato", n: 5 },
    { type: "missing", prompt: "اكتب الحرف الناقص", art: "tiger", word: "tiger", idx: 3 },
    { type: "missing", prompt: "اكتب الحرف الناقص", art: "teacher", word: "teacher", idx: 3 },
    { type: "missing", prompt: "اكتب الحرف الناقص", art: "board", word: "board", idx: 1 },
    { type: "missing", prompt: "اكتب الحرف الناقص", art: "play", word: "play", idx: 1 },
    { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "What's your name?" }
  ]
}; 
