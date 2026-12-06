/* ============================================================
   English for Grade 1 — Term 1
   Content data (Unit 1 complete)
   ============================================================ */

const APP = {
  author: "Mr. Sameh Zain El-Abedin Abdel Aziz El-Halawany",
  credit: "Mr. Sameh Zain El-Abedin Abdel Aziz El-Halawany",
  phone: "01005878067",
  en: "English for Grade 1",
  ar: "الصف الأول الابتدائي",
  term: "الترم الأول",
  year: "2025 / 2026"
};

/* ---------- Units ---------- */
const UNITS = [
  {
    n: 1, ready: true, color: "coral", icon: "school",
    en: "Welcome to My School", ar: "مرحبًا بمدرستي",
    lessons: ["u1l1", "u1l2", "u1l3", "u1l4"]
  },
  {
    n: 2, ready: true, color: "mint", icon: "garden",
    en: "The Garden of Colors and Shapes", ar: "حديقة الألوان والأشكال",
    lessons: ["u2l1", "u2l2", "u2l3", "u2l4"]
  },
  {
    n: 3, ready: true, color: "sun", icon: "friends",
    en: "I Love My Family", ar: "أحب عائلتي",
    lessons: ["u3l1", "u3l2", "u3l3", "u3l4"]
  },
  {
    n: 4, ready: true, color: "purple", icon: "head",
    en: "My Body and My Senses", ar: "جسمي وحواسي",
    lessons: ["u4l1", "u4l2", "u4l3", "u4l4"]
  },
  {
    n: 5, ready: true, color: "green", icon: "farm",
    en: "On the Farm", ar: "في المزرعة",
    lessons: ["u5l1", "u5l2", "u5l3", "u5l4"]
  },
  {
    n: 6, ready: true, color: "blue", icon: "jungle",
    en: "Animals Around Me", ar: "الحيوانات من حولي",
    lessons: ["u6l1", "u6l2", "u6l3", "u6l4"]
  }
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
  },

  /* ======================= UNIT 2 · LESSON 1 ======================= */
  u2l1: {
    id: "u2l1", unit: 2, n: 1, kind: "talk", color: "mint",
    en: "In the Garden", ar: "في الحديقة", icon: "garden",
    goals: [
      "أسمّي ما أراه في الحديقة بالإنجليزية.",
      "أسأل: What's this? وأجيب: This is a …",
      "أعرف معاني: sky · bird · butterfly · flower · grass"
    ],
    dialog: [
      { who: "Maya", en: "Look! This is my garden.", ar: "انظري! هذه حديقتي." },
      { who: "Hana", en: "Wow! The sky is blue.", ar: "واو! السماء زرقاء." },
      { who: "Maya", en: "What's this?", ar: "ما هذا؟" },
      { who: "Hana", en: "This is a bird.", ar: "هذا عصفور." },
      { who: "Maya", en: "Look at the butterfly!", ar: "انظري إلى الفراشة!" },
      { who: "Hana", en: "The butterfly is flying.", ar: "الفراشة تطير." },
      { who: "Maya", en: "And this is a red flower.", ar: "وهذه زهرة حمراء." },
      { who: "Hana", en: "I love the garden!", ar: "أحب الحديقة!" }
    ],
    vocab: [
      { w: "sky", syl: ["sky"], ar: "سماء", art: "sky" },
      { w: "bird", syl: ["bird"], ar: "عصفور", art: "bird" },
      { w: "butterfly", syl: ["but", "ter", "fly"], ar: "فراشة", art: "butterfly" },
      { w: "flower", syl: ["flow", "er"], ar: "زهرة", art: "flower" },
      { w: "grass", syl: ["grass"], ar: "عشب", art: "grass" }
    ],
    phrases: [
      { en: "What's this?", ar: "ما هذا؟" },
      { en: "This is a bird.", ar: "هذا عصفور." },
      { en: "The butterfly is flying.", ar: "الفراشة تطير." }
    ],
    video: [
      { art: "garden", cap: "This is my garden.", ar: "هذه حديقتي.",
        say: [{ t: "This is my garden.", lang: "en", rate: .85 }, { t: "هذه حديقتي", lang: "ar" }], hold: 5200 },
      { art: "sky", cap: "The sky is blue.", ar: "السماء زرقاء.",
        say: [{ t: "The sky is blue.", lang: "en", rate: .85 }, { t: "السماء زرقاء", lang: "ar" }], hold: 4800 },
      { art: "bird", cap: "What's this? This is a bird.", ar: "ما هذا؟ هذا عصفور.",
        say: [{ t: "What's this? This is a bird.", lang: "en", rate: .85 }, { t: "ما هذا؟ هذا عصفور", lang: "ar" }], hold: 6000 },
      { art: "butterfly", cap: "Look at the butterfly!", ar: "انظري إلى الفراشة!",
        say: [{ t: "Look at the butterfly!", lang: "en", rate: .85 }, { t: "انظري إلى الفراشة", lang: "ar" }], hold: 5200 },
      { art: "butterfly", cap: "The butterfly is flying.", ar: "الفراشة تطير.",
        say: [{ t: "The butterfly is flying.", lang: "en", rate: .85 }, { t: "الفراشة تطير", lang: "ar" }], hold: 5200 },
      { art: "flower", cap: "This is a red flower.", ar: "هذه زهرة حمراء.",
        say: [{ t: "This is a red flower.", lang: "en", rate: .85 }, { t: "هذه زهرة حمراء", lang: "ar" }], hold: 5200 },
      { art: "grass", cap: "The grass is green.", ar: "العشب أخضر.",
        say: [{ t: "The grass is green.", lang: "en", rate: .85 }, { t: "العشب أخضر", lang: "ar" }], hold: 4800 },
      { art: "garden", cap: "I love the garden!", ar: "أحب الحديقة!",
        say: [{ t: "I love the garden!", lang: "en", rate: .85 }, { t: "أحب الحديقة", lang: "ar" }], hold: 4800 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "bird", say: "bird", options: ["bird", "butterfly"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "flower", say: "flower", options: ["grass", "flower"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "sky", label: "sky", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "bird", label: "flower", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "butterfly", w: "butterfly" }, { art: "sky", w: "sky" }, { art: "grass", w: "grass" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "flower", word: "flower", idx: 0 },
      { type: "reply", say: "What's this?", prompt: "اسمع السؤال واختر الإجابة", options: ["This is a bird.", "Goodbye!", "Sit down."], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The butterfly is flying." }
    ]
  },

  /* ======================= UNIT 2 · LESSON 2 ======================= */
  u2l2: {
    id: "u2l2", unit: 2, n: 2, kind: "phonics", color: "sun",
    en: "Phonics · Ss", ar: "الصوتيات · حرف Ss", icon: "letterS",
    letter: { up: "S", low: "s", sound: "/s/" },
    goals: [
      "أعرف شكل الحرف Ss وصوته /s/.",
      "أقرأ كلمات تبدأ بـ Ss: sun · star · snake · sky · spoon",
      "أكتب الحرف Ss."
    ],
    vocab: [
      { w: "sun", syl: ["sun"], ar: "شمس", art: "sun" },
      { w: "star", syl: ["star"], ar: "نجمة", art: "star" },
      { w: "snake", syl: ["snake"], ar: "ثعبان", art: "snake" },
      { w: "sky", syl: ["sky"], ar: "سماء", art: "sky" },
      { w: "spoon", syl: ["spoon"], ar: "ملعقة", art: "spoon" }
    ],
    video: [
      { art: "letterS", cap: "This is the letter S.", ar: "هذا حرف S.",
        say: [{ t: "This is the letter S.", lang: "en", rate: .85 }, { t: "هذا حرف S", lang: "ar" }], hold: 5000 },
      { art: "letterS", cap: "S says /s/.", ar: "حرف S ينطق /s/.",
        say: [{ t: "S says ssss.", lang: "en", rate: .8 }, { t: "حرف S ينطق سسس", lang: "ar" }], hold: 5000 },
      { art: "sun", cap: "Sun. Sun starts with S.", ar: "شمس. تبدأ بـ S.",
        say: [{ t: "Sun. Sun starts with S.", lang: "en", rate: .82 }, { t: "شمس، تبدأ بحرف S", lang: "ar" }], hold: 5600 },
      { art: "star", cap: "Star. Star starts with S.", ar: "نجمة. تبدأ بـ S.",
        say: [{ t: "Star. Star starts with S.", lang: "en", rate: .82 }, { t: "نجمة، تبدأ بحرف S", lang: "ar" }], hold: 5600 },
      { art: "snake", cap: "Snake. Snake starts with S.", ar: "ثعبان. يبدأ بـ S.",
        say: [{ t: "Snake. Snake starts with S.", lang: "en", rate: .82 }, { t: "ثعبان، يبدأ بحرف S", lang: "ar" }], hold: 5600 },
      { art: "spoon", cap: "Spoon. Spoon starts with S.", ar: "ملعقة. تبدأ بـ S.",
        say: [{ t: "Spoon. Spoon starts with S.", lang: "en", rate: .82 }, { t: "ملعقة، تبدأ بحرف S", lang: "ar" }], hold: 5600 },
      { art: "letterS", cap: "Write it: down and around.", ar: "اكتبه: لأسفل ثم حول.",
        say: [{ t: "Write it. Down and around.", lang: "en", rate: .82 }, { t: "اكتب الحرف: لأسفل ثم حول", lang: "ar" }], hold: 5600 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "sun", say: "sun", options: ["sun", "star"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "snake", say: "snake", options: ["snake", "spoon"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "star", label: "star", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "spoon", label: "snake", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "sun", w: "sun" }, { art: "star", w: "star" }, { art: "snake", w: "snake" } ] },
      { type: "count", prompt: "عُدّ النجوم واختر الرقم", art: "star", n: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "sun", word: "sun", idx: 1 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Ss؟", options: ["sun", "ant"], ans: 0 }
    ]
  },

  /* ======================= UNIT 2 · LESSON 3 ======================= */
  u2l3: {
    id: "u2l3", unit: 2, n: 3, kind: "talk", color: "coral",
    en: "Colors and Shapes", ar: "الألوان والأشكال", icon: "circle",
    goals: [
      "أسمّي الألوان: red · yellow · green · blue.",
      "أسمّي الأشكال: circle · square · triangle · rectangle.",
      "أقول لون الشيء: The sky is blue."
    ],
    dialog: [
      { who: "Hana", en: "Look at the shapes!", ar: "انظري إلى الأشكال!" },
      { who: "Maya", en: "This is a circle. It is red.", ar: "هذه دائرة. إنها حمراء." },
      { who: "Hana", en: "This is a square. It is green.", ar: "هذا مربع. إنه أخضر." },
      { who: "Maya", en: "This is a triangle. It is yellow.", ar: "هذا مثلث. إنه أصفر." },
      { who: "Hana", en: "This is a rectangle. It is blue.", ar: "هذا مستطيل. إنه أزرق." },
      { who: "Maya", en: "The sun is yellow.", ar: "الشمس صفراء." },
      { who: "Hana", en: "The flower is red.", ar: "الزهرة حمراء." }
    ],
    vocab: [
      { w: "red", syl: ["red"], ar: "أحمر", art: "colorRed" },
      { w: "yellow", syl: ["yel", "low"], ar: "أصفر", art: "colorYellow" },
      { w: "green", syl: ["green"], ar: "أخضر", art: "colorGreen" },
      { w: "blue", syl: ["blue"], ar: "أزرق", art: "colorBlue" },
      { w: "circle", syl: ["cir", "cle"], ar: "دائرة", art: "circle" },
      { w: "square", syl: ["square"], ar: "مربع", art: "square" },
      { w: "triangle", syl: ["tri", "an", "gle"], ar: "مثلث", art: "triangle" },
      { w: "rectangle", syl: ["rec", "tan", "gle"], ar: "مستطيل", art: "rectangle" }
    ],
    phrases: [
      { en: "The sky is blue.", ar: "السماء زرقاء." },
      { en: "The grass is green.", ar: "العشب أخضر." },
      { en: "The sun is yellow.", ar: "الشمس صفراء." },
      { en: "The flower is red.", ar: "الزهرة حمراء." }
    ],
    video: [
      { art: "circle", cap: "This is a circle.", ar: "هذه دائرة.",
        say: [{ t: "This is a circle.", lang: "en", rate: .85 }, { t: "هذه دائرة", lang: "ar" }], hold: 4800 },
      { art: "square", cap: "This is a square.", ar: "هذا مربع.",
        say: [{ t: "This is a square.", lang: "en", rate: .85 }, { t: "هذا مربع", lang: "ar" }], hold: 4800 },
      { art: "triangle", cap: "This is a triangle.", ar: "هذا مثلث.",
        say: [{ t: "This is a triangle.", lang: "en", rate: .85 }, { t: "هذا مثلث", lang: "ar" }], hold: 4800 },
      { art: "rectangle", cap: "This is a rectangle.", ar: "هذا مستطيل.",
        say: [{ t: "This is a rectangle.", lang: "en", rate: .85 }, { t: "هذا مستطيل", lang: "ar" }], hold: 4800 },
      { art: "colorRed", cap: "Red. The flower is red.", ar: "أحمر. الزهرة حمراء.",
        say: [{ t: "Red. The flower is red.", lang: "en", rate: .85 }, { t: "أحمر، الزهرة حمراء", lang: "ar" }], hold: 5200 },
      { art: "colorGreen", cap: "Green. The grass is green.", ar: "أخضر. العشب أخضر.",
        say: [{ t: "Green. The grass is green.", lang: "en", rate: .85 }, { t: "أخضر، العشب أخضر", lang: "ar" }], hold: 5200 },
      { art: "colorBlue", cap: "Blue. The sky is blue.", ar: "أزرق. السماء زرقاء.",
        say: [{ t: "Blue. The sky is blue.", lang: "en", rate: .85 }, { t: "أزرق، السماء زرقاء", lang: "ar" }], hold: 5200 },
      { art: "colorYellow", cap: "Yellow. The sun is yellow.", ar: "أصفر. الشمس صفراء.",
        say: [{ t: "Yellow. The sun is yellow.", lang: "en", rate: .85 }, { t: "أصفر، الشمس صفراء", lang: "ar" }], hold: 5200 }
    ],
    quiz: [
      { type: "word", prompt: "اختر اسم الشكل", art: "circle", options: ["circle", "square"], ans: 0 },
      { type: "word", prompt: "اختر اسم الشكل", art: "triangle", options: ["rectangle", "triangle"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "colorYellow", label: "yellow", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "colorBlue", label: "red", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "colorRed", w: "red" }, { art: "circle", w: "circle" }, { art: "square", w: "square" } ] },
      { type: "count", prompt: "عُدّ المربعات واختر الرقم", art: "square", n: 4 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "rectangle", word: "rectangle", idx: 1 },
      { type: "reply", say: "What color is the sky?", prompt: "اسمع السؤال واختر الإجابة", options: ["It is blue.", "It is a bird.", "Goodbye!"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The grass is green." }
    ]
  },

  /* ======================= UNIT 2 · LESSON 4 ======================= */
  u2l4: {
    id: "u2l4", unit: 2, n: 4, kind: "phonics", color: "purple",
    en: "Phonics · Aa", ar: "الصوتيات · حرف Aa", icon: "letterA",
    letter: { up: "A", low: "a", sound: "/æ/" },
    goals: [
      "أعرف شكل الحرف Aa وصوته /æ/.",
      "أقرأ كلمات تبدأ بـ Aa: ant · axe · apple · arrow",
      "أكتب الحرف Aa."
    ],
    vocab: [
      { w: "ant", syl: ["ant"], ar: "نملة", art: "ant" },
      { w: "axe", syl: ["axe"], ar: "فأس", art: "axe" },
      { w: "apple", syl: ["ap", "ple"], ar: "تفاحة", art: "apple" },
      { w: "arrow", syl: ["ar", "row"], ar: "سهم", art: "arrow" }
    ],
    video: [
      { art: "letterA", cap: "This is the letter A.", ar: "هذا حرف A.",
        say: [{ t: "This is the letter A.", lang: "en", rate: .85 }, { t: "هذا حرف A", lang: "ar" }], hold: 5000 },
      { art: "letterA", cap: "A says a, a, a.", ar: "حرف A ينطق آ.",
        say: [{ t: "A says a. a, a, a.", lang: "en", rate: .8 }, { t: "حرف A ينطق آ", lang: "ar" }], hold: 5000 },
      { art: "ant", cap: "Ant. Ant starts with A.", ar: "نملة. تبدأ بـ A.",
        say: [{ t: "Ant. Ant starts with A.", lang: "en", rate: .82 }, { t: "نملة، تبدأ بحرف A", lang: "ar" }], hold: 5400 },
      { art: "axe", cap: "Axe. Axe starts with A.", ar: "فأس. يبدأ بـ A.",
        say: [{ t: "Axe. Axe starts with A.", lang: "en", rate: .82 }, { t: "فأس، يبدأ بحرف A", lang: "ar" }], hold: 5400 },
      { art: "apple", cap: "Apple. Apple starts with A.", ar: "تفاحة. تبدأ بـ A.",
        say: [{ t: "Apple. Apple starts with A.", lang: "en", rate: .82 }, { t: "تفاحة، تبدأ بحرف A", lang: "ar" }], hold: 5400 },
      { art: "arrow", cap: "Arrow. Arrow starts with A.", ar: "سهم. يبدأ بـ A.",
        say: [{ t: "Arrow. Arrow starts with A.", lang: "en", rate: .82 }, { t: "سهم، يبدأ بحرف A", lang: "ar" }], hold: 5400 },
      { art: "letterA", cap: "Write it: up, down, across.", ar: "اكتبه: أعلى، أسفل، ثم خط.",
        say: [{ t: "Write it. Up, down, across.", lang: "en", rate: .82 }, { t: "اكتب الحرف: أعلى ثم أسفل ثم خط", lang: "ar" }], hold: 5600 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "apple", say: "apple", options: ["apple", "ant"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "axe", say: "axe", options: ["arrow", "axe"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "ant", label: "ant", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "arrow", label: "apple", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "apple", w: "apple" }, { art: "ant", w: "ant" }, { art: "axe", w: "axe" } ] },
      { type: "count", prompt: "عُدّ النملات واختر الرقم", art: "ant", n: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "apple", word: "apple", idx: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Aa؟", options: ["apple", "sun"], ans: 0 }
    ]
  },

  /* ======================= UNIT 3 · LESSON 1 ======================= */
  u3l1: {
    id: "u3l1", unit: 3, n: 1, kind: "talk", color: "sun",
    en: "My Family", ar: "عائلتي", icon: "family",
    goals: [
      "أسمّي أفراد عائلتي بالإنجليزية.",
      "أسأل: Who's this? وأجيب: This is my father.",
      "أعرف معاني: father · mother · sister · brother · grandmother · grandfather"
    ],
    dialog: [
      { who: "Maya", en: "Look! This is my family.", ar: "انظري! هذه عائلتي." },
      { who: "Hana", en: "Who's this?", ar: "من هذا؟" },
      { who: "Maya", en: "This is my father.", ar: "هذا أبي." },
      { who: "Hana", en: "And who's this?", ar: "ومن هذه؟" },
      { who: "Maya", en: "This is my mother.", ar: "هذه أمي." },
      { who: "Hana", en: "Is this your sister?", ar: "هل هذه أختك؟" },
      { who: "Maya", en: "Yes! This is my sister, and this is my brother.", ar: "نعم! هذه أختي، وهذا أخي." },
      { who: "Hana", en: "And who's this?", ar: "ومن هذه؟" },
      { who: "Maya", en: "This is my grandmother, and this is my grandfather.", ar: "هذه جدتي، وهذا جدي." },
      { who: "Hana", en: "I love my family!", ar: "أنا أحب عائلتي!" }
    ],
    vocab: [
      { w: "father", syl: ["fa", "ther"], ar: "أب", art: "father" },
      { w: "mother", syl: ["mo", "ther"], ar: "أم", art: "mother" },
      { w: "sister", syl: ["sis", "ter"], ar: "أخت", art: "sister" },
      { w: "brother", syl: ["bro", "ther"], ar: "أخ", art: "brother" },
      { w: "grandmother", syl: ["grand", "mo", "ther"], ar: "جدة", art: "grandmother" },
      { w: "grandfather", syl: ["grand", "fa", "ther"], ar: "جد", art: "grandfather" }
    ],
    phrases: [
      { en: "Who's this?", ar: "من هذا؟" },
      { en: "This is my father.", ar: "هذا أبي." },
      { en: "I have one brother.", ar: "عندي أخ واحد." }
    ],
    video: [
      { art: "family", cap: "This is my family.", ar: "هذه عائلتي.",
        say: [{ t: "This is my family.", lang: "en", rate: .85 }, { t: "هذه عائلتي", lang: "ar" }], hold: 5200 },
      { art: "father", cap: "This is my father.", ar: "هذا أبي.",
        say: [{ t: "This is my father.", lang: "en", rate: .85 }, { t: "هذا أبي", lang: "ar" }], hold: 4800 },
      { art: "mother", cap: "This is my mother.", ar: "هذه أمي.",
        say: [{ t: "This is my mother.", lang: "en", rate: .85 }, { t: "هذه أمي", lang: "ar" }], hold: 4800 },
      { art: "sister", cap: "This is my sister.", ar: "هذه أختي.",
        say: [{ t: "This is my sister.", lang: "en", rate: .85 }, { t: "هذه أختي", lang: "ar" }], hold: 4800 },
      { art: "brother", cap: "This is my brother.", ar: "هذا أخي.",
        say: [{ t: "This is my brother.", lang: "en", rate: .85 }, { t: "هذا أخي", lang: "ar" }], hold: 4800 },
      { art: "grandmother", cap: "This is my grandmother.", ar: "هذه جدتي.",
        say: [{ t: "This is my grandmother.", lang: "en", rate: .85 }, { t: "هذه جدتي", lang: "ar" }], hold: 5200 },
      { art: "grandfather", cap: "This is my grandfather.", ar: "هذا جدي.",
        say: [{ t: "This is my grandfather.", lang: "en", rate: .85 }, { t: "هذا جدي", lang: "ar" }], hold: 5200 },
      { art: "family", cap: "I love my family!", ar: "أحب عائلتي!",
        say: [{ t: "I love my family!", lang: "en", rate: .85 }, { t: "أحب عائلتي", lang: "ar" }], hold: 4800 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "father", say: "father", options: ["father", "mother"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "mother", say: "mother", options: ["sister", "mother"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "sister", label: "sister", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "brother", label: "sister", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "grandmother", w: "grandmother" }, { art: "grandfather", w: "grandfather" }, { art: "mother", w: "mother" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "father", word: "father", idx: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "grandmother", say: "grandmother", options: ["grandfather", "grandmother"], ans: 1 },
      { type: "reply", say: "Who's this?", prompt: "اسمع السؤال واختر الإجابة", options: ["This is my sister.", "Goodbye!", "I see five trees."], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "This is my mother." }
    ]
  },

  /* ======================= UNIT 3 · LESSON 2 ======================= */
  u3l2: {
    id: "u3l2", unit: 3, n: 2, kind: "phonics", color: "mint",
    en: "Phonics · Nn & Pp", ar: "الصوتيات · حرفا Nn و Pp", icon: "letterN",
    letter: { up: "N", low: "n", sound: "/n/" },
    goals: [
      "أسمع صوت /n/ وأربطه بحرف Nn.",
      "أسمع صوت /p/ وأربطه بحرف Pp.",
      "أعرف معاني: nose · neck · net · pencil · pizza · panda"
    ],
    dialog: [
      { who: "Maya", en: "Listen! /n/ /n/ nose.", ar: "اسمعي! ن ن nose." },
      { who: "Hana", en: "/n/ nose!", ar: "ن nose!" },
      { who: "Maya", en: "/n/ neck, /n/ net.", ar: "ن neck، ن net." },
      { who: "Hana", en: "Nn is for nose and net.", ar: "حرف Nn لكلمتي nose و net." },
      { who: "Maya", en: "Now listen: /p/ /p/ pencil.", ar: "والآن اسمعي: ب pencil." },
      { who: "Hana", en: "/p/ pizza, /p/ panda.", ar: "ب pizza، ب panda." },
      { who: "Maya", en: "Pp is for pencil and pizza.", ar: "حرف Pp لكلمتي pencil و pizza." },
      { who: "Hana", en: "I can hear /n/ and /p/!", ar: "أستطيع أن أسمع الصوتين /n/ و /p/!" }
    ],
    vocab: [
      { w: "nose", syl: ["nose"], ar: "أنف", art: "nose" },
      { w: "neck", syl: ["neck"], ar: "رقبة", art: "neck" },
      { w: "net", syl: ["net"], ar: "شبكة", art: "net" },
      { w: "pencil", syl: ["pen", "cil"], ar: "قلم رصاص", art: "pencil" },
      { w: "pizza", syl: ["piz", "za"], ar: "بيتزا", art: "pizza" },
      { w: "panda", syl: ["pan", "da"], ar: "باندا", art: "panda" }
    ],
    phrases: [
      { en: "Nn is for nose.", ar: "حرف Nn لكلمة nose." },
      { en: "Pp is for panda.", ar: "حرف Pp لكلمة panda." },
      { en: "Listen to the sound.", ar: "اسمع الصوت." }
    ],
    video: [
      { art: "letterN", cap: "This is letter Nn.", ar: "هذا حرف Nn.",
        say: [{ t: "Letter N. Nn.", lang: "en", rate: .85 }, { t: "حرف Nn", lang: "ar" }], hold: 4800 },
      { art: "nose", cap: "/n/ /n/ nose.", ar: "ن nose.",
        say: [{ t: "Nose.", lang: "en", rate: .8 }, { t: "أنف", lang: "ar" }], hold: 4200 },
      { art: "neck", cap: "/n/ /n/ neck.", ar: "ن neck.",
        say: [{ t: "Neck.", lang: "en", rate: .8 }, { t: "رقبة", lang: "ar" }], hold: 4200 },
      { art: "net", cap: "/n/ /n/ net.", ar: "ن net.",
        say: [{ t: "Net.", lang: "en", rate: .8 }, { t: "شبكة", lang: "ar" }], hold: 4200 },
      { art: "letterP", cap: "This is letter Pp.", ar: "هذا حرف Pp.",
        say: [{ t: "Letter P. Pp.", lang: "en", rate: .85 }, { t: "حرف Pp", lang: "ar" }], hold: 4800 },
      { art: "pencil", cap: "/p/ /p/ pencil.", ar: "ب pencil.",
        say: [{ t: "Pencil.", lang: "en", rate: .8 }, { t: "قلم رصاص", lang: "ar" }], hold: 4400 },
      { art: "pizza", cap: "/p/ /p/ pizza.", ar: "ب pizza.",
        say: [{ t: "Pizza.", lang: "en", rate: .8 }, { t: "بيتزا", lang: "ar" }], hold: 4200 },
      { art: "panda", cap: "/p/ /p/ panda.", ar: "ب panda.",
        say: [{ t: "Panda.", lang: "en", rate: .8 }, { t: "باندا", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "nose", say: "nose", options: ["nose", "neck"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "panda", say: "panda", options: ["pizza", "panda"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "net", label: "net", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "pencil", label: "panda", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "net", w: "net" }, { art: "nose", w: "nose" }, { art: "pizza", w: "pizza" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "neck", word: "neck", idx: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Nn؟", options: ["nose", "panda"], ans: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Pp؟", options: ["net", "pizza"], ans: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Pp is for panda." }
    ]
  },

  /* ======================= UNIT 3 · LESSON 3 ======================= */
  u3l3: {
    id: "u3l3", unit: 3, n: 3, kind: "numbers", color: "blue",
    en: "Numbers 1 to 5", ar: "الأعداد من 1 إلى 5", icon: "count3",
    goals: [
      "أعدّ الأشياء من 1 إلى 5 بالإنجليزية.",
      "أسأل: How many birds? وأجيب: There are 3 birds.",
      "أقول: I have 2 sisters."
    ],
    dialog: [
      { who: "Maya", en: "Look at my garden! How many birds?", ar: "انظري إلى حديقتي! كم عصفورًا؟" },
      { who: "Hana", en: "There are 3 birds.", ar: "هناك 3 عصافير." },
      { who: "Maya", en: "How many butterflies?", ar: "وكم فراشة؟" },
      { who: "Hana", en: "There is 1 butterfly.", ar: "هناك فراشة واحدة." },
      { who: "Maya", en: "I see 5 trees.", ar: "أرى 5 أشجار." },
      { who: "Hana", en: "I have 1 brother and 2 sisters.", ar: "عندي أخ واحد وأختان." },
      { who: "Maya", en: "How many flowers?", ar: "وكم زهرة؟" },
      { who: "Hana", en: "There are 4 flowers!", ar: "هناك 4 زهور!" }
    ],
    vocab: [
      { w: "one", syl: ["one"], ar: "واحد", art: "count1" },
      { w: "two", syl: ["two"], ar: "اثنان", art: "count2" },
      { w: "three", syl: ["three"], ar: "ثلاثة", art: "count3" },
      { w: "four", syl: ["four"], ar: "أربعة", art: "count4" },
      { w: "five", syl: ["five"], ar: "خمسة", art: "count5" }
    ],
    phrases: [
      { en: "How many birds?", ar: "كم عصفورًا؟" },
      { en: "There are 3 birds.", ar: "هناك 3 عصافير." },
      { en: "I have 2 sisters.", ar: "عندي أختان." }
    ],
    video: [
      { art: "count1", cap: "One apple.", ar: "تفاحة واحدة.",
        say: [{ t: "One apple.", lang: "en", rate: .85 }, { t: "تفاحة واحدة", lang: "ar" }], hold: 4200 },
      { art: "count2", cap: "Two apples.", ar: "تفاحتان.",
        say: [{ t: "Two apples.", lang: "en", rate: .85 }, { t: "تفاحتان", lang: "ar" }], hold: 4200 },
      { art: "count3", cap: "Three apples.", ar: "ثلاث تفاحات.",
        say: [{ t: "Three apples.", lang: "en", rate: .85 }, { t: "ثلاث تفاحات", lang: "ar" }], hold: 4400 },
      { art: "count4", cap: "Four apples.", ar: "أربع تفاحات.",
        say: [{ t: "Four apples.", lang: "en", rate: .85 }, { t: "أربع تفاحات", lang: "ar" }], hold: 4400 },
      { art: "count5", cap: "Five apples.", ar: "خمس تفاحات.",
        say: [{ t: "Five apples.", lang: "en", rate: .85 }, { t: "خمس تفاحات", lang: "ar" }], hold: 4400 },
      { art: "bird", cap: "How many birds? There are 3 birds.", ar: "كم عصفورًا؟ هناك 3 عصافير.",
        say: [{ t: "How many birds? There are three birds.", lang: "en", rate: .85 }, { t: "كم عصفورًا؟ هناك ثلاثة عصافير", lang: "ar" }], hold: 6000 },
      { art: "flower", cap: "How many flowers? There are 4 flowers.", ar: "كم زهرة؟ هناك 4 زهور.",
        say: [{ t: "How many flowers? There are four flowers.", lang: "en", rate: .85 }, { t: "كم زهرة؟ هناك أربع زهور", lang: "ar" }], hold: 6000 },
      { art: "sister", cap: "I have 2 sisters.", ar: "عندي أختان.",
        say: [{ t: "I have two sisters.", lang: "en", rate: .85 }, { t: "عندي أختان", lang: "ar" }], hold: 4800 }
    ],
    quiz: [
      { type: "count", prompt: "عُدّ العصافير واختر الرقم", art: "bird", n: 3 },
      { type: "count", prompt: "عُدّ التفاحات واختر الرقم", art: "apple", n: 5 },
      { type: "count", prompt: "عُدّ النجوم واختر الرقم", art: "star", n: 2 },
      { type: "listenWord", prompt: "اسمع واختر الرقم", pic: "count4", say: "four", options: ["four", "two"], ans: 0 },
      { type: "count", prompt: "عُدّ الزهور واختر الرقم", art: "flower", n: 4 },
      { type: "count", prompt: "عُدّ الفراشات واختر الرقم", art: "butterfly", n: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "count2", label: "two", ans: true },
      { type: "reply", say: "How many birds?", prompt: "اسمع السؤال واختر الإجابة", options: ["There are 3 birds.", "This is my father.", "Goodbye!"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "There are four flowers." }
    ]
  },

  /* ======================= UNIT 3 · LESSON 4 ======================= */
  u3l4: {
    id: "u3l4", unit: 3, n: 4, kind: "phonics", color: "purple",
    en: "Phonics · Hh & Dd", ar: "الصوتيات · حرفا Hh و Dd", icon: "letterH",
    letter: { up: "H", low: "h", sound: "/h/" },
    goals: [
      "أسمع صوت /h/ وأربطه بحرف Hh.",
      "أسمع صوت /d/ وأربطه بحرف Dd.",
      "أعرف معاني: hat · hair · horse · door · dog · drum"
    ],
    dialog: [
      { who: "Maya", en: "Listen: /h/ /h/ hat.", ar: "اسمعي: ه hat." },
      { who: "Hana", en: "/h/ hair, /h/ horse.", ar: "ه hair، ه horse." },
      { who: "Maya", en: "Hh is for hat and horse.", ar: "حرف Hh لكلمتي hat و horse." },
      { who: "Hana", en: "Now listen: /d/ /d/ door.", ar: "والآن اسمعي: د door." },
      { who: "Maya", en: "/d/ dog, /d/ drum.", ar: "د dog، د drum." },
      { who: "Hana", en: "Dd is for dog and drum.", ar: "حرف Dd لكلمتي dog و drum." },
      { who: "Maya", en: "Listen: hat, horse, dog, drum!", ar: "اسمعي: hat، horse، dog، drum!" },
      { who: "Hana", en: "I can hear /h/ and /d/!", ar: "أستطيع أن أسمع الصوتين /h/ و /d/!" }
    ],
    vocab: [
      { w: "hat", syl: ["hat"], ar: "قبعة", art: "hat" },
      { w: "hair", syl: ["hair"], ar: "شعر", art: "hair" },
      { w: "horse", syl: ["horse"], ar: "حصان", art: "horse" },
      { w: "door", syl: ["door"], ar: "باب", art: "door" },
      { w: "dog", syl: ["dog"], ar: "كلب", art: "dog" },
      { w: "drum", syl: ["drum"], ar: "طبل", art: "drum" }
    ],
    phrases: [
      { en: "Hh is for hat.", ar: "حرف Hh لكلمة hat." },
      { en: "Dd is for drum.", ar: "حرف Dd لكلمة drum." },
      { en: "I can hear /h/ and /d/.", ar: "أسمع الصوتين /h/ و /d/." }
    ],
    video: [
      { art: "letterH", cap: "This is letter Hh.", ar: "هذا حرف Hh.",
        say: [{ t: "Letter H. Hh.", lang: "en", rate: .85 }, { t: "حرف Hh", lang: "ar" }], hold: 4800 },
      { art: "hat", cap: "/h/ /h/ hat.", ar: "ه hat.",
        say: [{ t: "Hat.", lang: "en", rate: .8 }, { t: "قبعة", lang: "ar" }], hold: 4200 },
      { art: "hair", cap: "/h/ /h/ hair.", ar: "ه hair.",
        say: [{ t: "Hair.", lang: "en", rate: .8 }, { t: "شعر", lang: "ar" }], hold: 4200 },
      { art: "horse", cap: "/h/ /h/ horse.", ar: "ه horse.",
        say: [{ t: "Horse.", lang: "en", rate: .8 }, { t: "حصان", lang: "ar" }], hold: 4400 },
      { art: "letterD", cap: "This is letter Dd.", ar: "هذا حرف Dd.",
        say: [{ t: "Letter D. Dd.", lang: "en", rate: .85 }, { t: "حرف Dd", lang: "ar" }], hold: 4800 },
      { art: "door", cap: "/d/ /d/ door.", ar: "د door.",
        say: [{ t: "Door.", lang: "en", rate: .8 }, { t: "باب", lang: "ar" }], hold: 4200 },
      { art: "dog", cap: "/d/ /d/ dog.", ar: "د dog.",
        say: [{ t: "Dog.", lang: "en", rate: .8 }, { t: "كلب", lang: "ar" }], hold: 4200 },
      { art: "drum", cap: "/d/ /d/ drum.", ar: "د drum.",
        say: [{ t: "Drum.", lang: "en", rate: .8 }, { t: "طبل", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "horse", say: "horse", options: ["horse", "hair"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "drum", say: "drum", options: ["door", "drum"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "hat", label: "hat", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "dog", label: "drum", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "door", w: "door" }, { art: "dog", w: "dog" }, { art: "horse", w: "horse" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "hat", word: "hat", idx: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Hh؟", options: ["horse", "door"], ans: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Dd؟", options: ["hair", "drum"], ans: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Dd is for dog." }
    ]
  },

  /* ======================= UNIT 4 · LESSON 1 ======================= */
  u4l1: {
    id: "u4l1", unit: 4, n: 1, kind: "talk", color: "coral",
    en: "My Body", ar: "جسمي", icon: "head",
    goals: [
      "أسمّي أجزاء وجهي بالإنجليزية.",
      "أقول: I have 1 nose. · I have 2 eyes.",
      "أعرف معاني: head · eyes · ears · nose · mouth · tongue"
    ],
    dialog: [
      { who: "Maya", en: "Look at me! This is my head.", ar: "انظري إليّ! هذا رأسي." },
      { who: "Hana", en: "I have 1 head.", ar: "عندي رأس واحد." },
      { who: "Maya", en: "These are my eyes. I have 2 eyes.", ar: "هاتان عيناي. عندي عينان." },
      { who: "Hana", en: "My eyes are brown.", ar: "عيوني بنية." },
      { who: "Maya", en: "This is my nose. I have 1 nose.", ar: "هذا أنفي. عندي أنف واحد." },
      { who: "Hana", en: "And this is my mouth.", ar: "وهذا فمي." },
      { who: "Maya", en: "This is my tongue. I have 1 tongue.", ar: "هذا لساني. عندي لسان واحد." },
      { who: "Hana", en: "These are my ears. I have 2 ears.", ar: "هاتان أذناي. عندي أذنان." }
    ],
    vocab: [
      { w: "head", syl: ["head"], ar: "رأس", art: "head" },
      { w: "eyes", syl: ["eyes"], ar: "عيون", art: "eyes" },
      { w: "ears", syl: ["ears"], ar: "آذان", art: "ears" },
      { w: "nose", syl: ["nose"], ar: "أنف", art: "nose" },
      { w: "mouth", syl: ["mouth"], ar: "فم", art: "mouth" },
      { w: "tongue", syl: ["tongue"], ar: "لسان", art: "tongue" }
    ],
    phrases: [
      { en: "This is my head.", ar: "هذا رأسي." },
      { en: "I have 1 nose.", ar: "عندي أنف واحد." },
      { en: "I have 2 eyes.", ar: "عندي عينان." }
    ],
    video: [
      { art: "head", cap: "This is my head.", ar: "هذا رأسي.",
        say: [{ t: "This is my head.", lang: "en", rate: .85 }, { t: "هذا رأسي", lang: "ar" }], hold: 4800 },
      { art: "eyes", cap: "These are my eyes.", ar: "هاتان عيناي.",
        say: [{ t: "These are my eyes.", lang: "en", rate: .85 }, { t: "هاتان عيناي", lang: "ar" }], hold: 4800 },
      { art: "ears", cap: "These are my ears.", ar: "هاتان أذناي.",
        say: [{ t: "These are my ears.", lang: "en", rate: .85 }, { t: "هاتان أذناي", lang: "ar" }], hold: 4800 },
      { art: "nose", cap: "This is my nose.", ar: "هذا أنفي.",
        say: [{ t: "This is my nose.", lang: "en", rate: .85 }, { t: "هذا أنفي", lang: "ar" }], hold: 4600 },
      { art: "mouth", cap: "This is my mouth.", ar: "هذا فمي.",
        say: [{ t: "This is my mouth.", lang: "en", rate: .85 }, { t: "هذا فمي", lang: "ar" }], hold: 4600 },
      { art: "tongue", cap: "This is my tongue.", ar: "هذا لساني.",
        say: [{ t: "This is my tongue.", lang: "en", rate: .85 }, { t: "هذا لساني", lang: "ar" }], hold: 4600 },
      { art: "head", cap: "I have 1 head and 2 eyes.", ar: "عندي رأس واحد وعينان.",
        say: [{ t: "I have one head and two eyes.", lang: "en", rate: .85 }, { t: "عندي رأس واحد وعينان", lang: "ar" }], hold: 5600 },
      { art: "mouth", cap: "I have 1 mouth and 1 tongue.", ar: "عندي فم واحد ولسان واحد.",
        say: [{ t: "I have one mouth and one tongue.", lang: "en", rate: .85 }, { t: "عندي فم واحد ولسان واحد", lang: "ar" }], hold: 5600 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "head", say: "head", options: ["head", "nose"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "eyes", say: "eyes", options: ["ears", "eyes"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "mouth", label: "mouth", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "ears", label: "eyes", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "nose", w: "nose" }, { art: "mouth", w: "mouth" }, { art: "eyes", w: "eyes" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "head", word: "head", idx: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "tongue", say: "tongue", options: ["tongue", "mouth"], ans: 0 },
      { type: "reply", say: "How many eyes?", prompt: "اسمع السؤال واختر الإجابة", options: ["I have 2 eyes.", "I have 1 nose.", "Goodbye!"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "I have two eyes." }
    ]
  },

  /* ======================= UNIT 4 · LESSON 2 ======================= */
  u4l2: {
    id: "u4l2", unit: 4, n: 2, kind: "phonics", color: "mint",
    en: "Phonics · Rr & Kk", ar: "الصوتيات · حرفا Rr و Kk", icon: "letterR",
    letter: { up: "R", low: "r", sound: "/r/" },
    goals: [
      "أسمع صوت /r/ وأربطه بحرف Rr.",
      "أسمع صوت /k/ وأربطه بحرف Kk.",
      "أعرف معاني: red · rabbit · rocket · kite · king · kitchen"
    ],
    dialog: [
      { who: "Maya", en: "Listen: /r/ /r/ red.", ar: "اسمعي: ر red." },
      { who: "Hana", en: "/r/ rabbit, /r/ rocket.", ar: "ر rabbit، ر rocket." },
      { who: "Maya", en: "Rr is for red and rabbit.", ar: "حرف Rr لكلمتي red و rabbit." },
      { who: "Hana", en: "Now listen: /k/ /k/ kite.", ar: "والآن اسمعي: ك kite." },
      { who: "Maya", en: "/k/ king, /k/ kitchen.", ar: "ك king، ك kitchen." },
      { who: "Hana", en: "Kk is for kite and king.", ar: "حرف Kk لكلمتي kite و king." },
      { who: "Maya", en: "Red kite, big king!", ar: "طائرة ورقية حمراء، ملك كبير!" },
      { who: "Hana", en: "I can hear /r/ and /k/!", ar: "أستطيع أن أسمع الصوتين /r/ و /k/!" }
    ],
    vocab: [
      { w: "red", syl: ["red"], ar: "أحمر", art: "colorRed" },
      { w: "rabbit", syl: ["rab", "bit"], ar: "أرنب", art: "rabbit" },
      { w: "rocket", syl: ["rock", "et"], ar: "صاروخ", art: "rocket" },
      { w: "kite", syl: ["kite"], ar: "طائرة ورقية", art: "kite" },
      { w: "king", syl: ["king"], ar: "ملك", art: "king" },
      { w: "kitchen", syl: ["kitch", "en"], ar: "مطبخ", art: "kitchen" }
    ],
    phrases: [
      { en: "Rr is for red.", ar: "حرف Rr لكلمة red." },
      { en: "Kk is for kite.", ar: "حرف Kk لكلمة kite." },
      { en: "I can hear /r/ and /k/.", ar: "أسمع الصوتين /r/ و /k/." }
    ],
    video: [
      { art: "letterR", cap: "This is letter Rr.", ar: "هذا حرف Rr.",
        say: [{ t: "Letter R. Rr.", lang: "en", rate: .85 }, { t: "حرف Rr", lang: "ar" }], hold: 4800 },
      { art: "colorRed", cap: "/r/ /r/ red.", ar: "ر red.",
        say: [{ t: "Red.", lang: "en", rate: .8 }, { t: "أحمر", lang: "ar" }], hold: 4200 },
      { art: "rabbit", cap: "/r/ /r/ rabbit.", ar: "ر rabbit.",
        say: [{ t: "Rabbit.", lang: "en", rate: .8 }, { t: "أرنب", lang: "ar" }], hold: 4400 },
      { art: "rocket", cap: "/r/ /r/ rocket.", ar: "ر rocket.",
        say: [{ t: "Rocket.", lang: "en", rate: .8 }, { t: "صاروخ", lang: "ar" }], hold: 4400 },
      { art: "letterK", cap: "This is letter Kk.", ar: "هذا حرف Kk.",
        say: [{ t: "Letter K. Kk.", lang: "en", rate: .85 }, { t: "حرف Kk", lang: "ar" }], hold: 4800 },
      { art: "kite", cap: "/k/ /k/ kite.", ar: "ك kite.",
        say: [{ t: "Kite.", lang: "en", rate: .8 }, { t: "طائرة ورقية", lang: "ar" }], hold: 4400 },
      { art: "king", cap: "/k/ /k/ king.", ar: "ك king.",
        say: [{ t: "King.", lang: "en", rate: .8 }, { t: "ملك", lang: "ar" }], hold: 4200 },
      { art: "kitchen", cap: "/k/ /k/ kitchen.", ar: "ك kitchen.",
        say: [{ t: "Kitchen.", lang: "en", rate: .8 }, { t: "مطبخ", lang: "ar" }], hold: 4400 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "rabbit", say: "rabbit", options: ["rabbit", "rocket"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "kite", say: "kite", options: ["king", "kite"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "rocket", label: "rocket", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "king", label: "kite", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "rabbit", w: "rabbit" }, { art: "kitchen", w: "kitchen" }, { art: "king", w: "king" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "kite", word: "kite", idx: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Rr؟", options: ["rabbit", "kite"], ans: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Kk؟", options: ["rocket", "kitchen"], ans: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Kk is for kite." }
    ]
  },

  /* ======================= UNIT 4 · LESSON 3 ======================= */
  u4l3: {
    id: "u4l3", unit: 4, n: 3, kind: "talk", color: "blue",
    en: "My Hands and Feet", ar: "يداي وقدمي", icon: "hand",
    goals: [
      "أسمّي أطرافي بالإنجليزية.",
      "أقول: These are my hands. · This is my foot.",
      "أعرف معاني: arm · hand · leg · foot · toes"
    ],
    dialog: [
      { who: "Maya", en: "These are my arms.", ar: "هاتان ذراعاي." },
      { who: "Hana", en: "These are my hands. I have 2 hands.", ar: "هاتان يداي. عندي يدان." },
      { who: "Maya", en: "This is my leg.", ar: "هذه ساقي." },
      { who: "Hana", en: "These are my legs. I have 2 legs.", ar: "هاتان ساقاي. عندي ساقان." },
      { who: "Maya", en: "This is my foot. I have 2 feet.", ar: "هذه قدمي. عندي قدمان." },
      { who: "Hana", en: "Look at my toes!", ar: "انظري إلى أصابع قدمي!" },
      { who: "Maya", en: "How many toes?", ar: "كم إصبعًا؟" },
      { who: "Hana", en: "I have 10 toes!", ar: "عندي عشرة أصابع!" }
    ],
    vocab: [
      { w: "arm", syl: ["arm"], ar: "ذراع", art: "arm" },
      { w: "hand", syl: ["hand"], ar: "يد", art: "hand" },
      { w: "leg", syl: ["leg"], ar: "ساق", art: "leg" },
      { w: "foot", syl: ["foot"], ar: "قدم", art: "foot" },
      { w: "toes", syl: ["toes"], ar: "أصابع القدم", art: "toes" }
    ],
    phrases: [
      { en: "These are my hands.", ar: "هاتان يداي." },
      { en: "This is my foot.", ar: "هذه قدمي." },
      { en: "I have 2 hands.", ar: "عندي يدان." }
    ],
    video: [
      { art: "arm", cap: "This is my arm.", ar: "هذه ذراعي.",
        say: [{ t: "This is my arm.", lang: "en", rate: .85 }, { t: "هذه ذراعي", lang: "ar" }], hold: 4600 },
      { art: "hand", cap: "This is my hand.", ar: "هذه يدي.",
        say: [{ t: "This is my hand.", lang: "en", rate: .85 }, { t: "هذه يدي", lang: "ar" }], hold: 4600 },
      { art: "hand", cap: "I have 2 hands.", ar: "عندي يدان.",
        say: [{ t: "I have two hands.", lang: "en", rate: .85 }, { t: "عندي يدان", lang: "ar" }], hold: 4800 },
      { art: "leg", cap: "This is my leg.", ar: "هذه ساقي.",
        say: [{ t: "This is my leg.", lang: "en", rate: .85 }, { t: "هذه ساقي", lang: "ar" }], hold: 4600 },
      { art: "foot", cap: "This is my foot.", ar: "هذه قدمي.",
        say: [{ t: "This is my foot.", lang: "en", rate: .85 }, { t: "هذه قدمي", lang: "ar" }], hold: 4600 },
      { art: "toes", cap: "These are my toes.", ar: "هذه أصابع قدمي.",
        say: [{ t: "These are my toes.", lang: "en", rate: .85 }, { t: "هذه أصابع قدمي", lang: "ar" }], hold: 4800 },
      { art: "foot", cap: "I have 2 feet.", ar: "عندي قدمان.",
        say: [{ t: "I have two feet.", lang: "en", rate: .85 }, { t: "عندي قدمان", lang: "ar" }], hold: 4600 },
      { art: "hand", cap: "Clap your hands!", ar: "صفّقي بيديك!",
        say: [{ t: "Clap your hands!", lang: "en", rate: .85 }, { t: "صفقي بيديك", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "hand", say: "hand", options: ["hand", "foot"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "foot", say: "foot", options: ["arm", "foot"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "leg", label: "leg", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "arm", label: "hand", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "arm", w: "arm" }, { art: "hand", w: "hand" }, { art: "toes", w: "toes" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "leg", word: "leg", idx: 0 },
      { type: "word", prompt: "اختر الكلمة", art: "foot", options: ["foot", "hand"], ans: 0 },
      { type: "reply", say: "How many hands?", prompt: "اسمع السؤال واختر الإجابة", options: ["I have 2 hands.", "I have 1 nose.", "Sit down."], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "These are my hands." }
    ]
  },

  /* ======================= UNIT 4 · LESSON 4 ======================= */
  u4l4: {
    id: "u4l4", unit: 4, n: 4, kind: "talk", color: "purple",
    en: "My Senses", ar: "حواسي", icon: "see",
    goals: [
      "أسمّي حواسي الخمس بالإنجليزية.",
      "أقول: I can see with my eyes.",
      "أعرف معاني: see · hear · smell · taste · touch"
    ],
    dialog: [
      { who: "Maya", en: "I can see with my eyes.", ar: "أستطيع أن أرى بعينيّ." },
      { who: "Hana", en: "I can hear with my ears.", ar: "أستطيع أن أسمع بأذنيّ." },
      { who: "Maya", en: "I can smell with my nose.", ar: "أستطيع أن أشم بأنفي." },
      { who: "Hana", en: "I can taste with my tongue.", ar: "أستطيع أن أتذوق بلساني." },
      { who: "Maya", en: "I can touch with my hands.", ar: "أستطيع أن ألمس بيديّ." },
      { who: "Hana", en: "The flower smells good!", ar: "رائحة الزهرة جميلة!" },
      { who: "Maya", en: "The apple tastes sweet!", ar: "طعم التفاحة حلو!" },
      { who: "Hana", en: "I have five senses!", ar: "عندي خمس حواس!" }
    ],
    vocab: [
      { w: "see", syl: ["see"], ar: "يرى", art: "see" },
      { w: "hear", syl: ["hear"], ar: "يسمع", art: "hear" },
      { w: "smell", syl: ["smell"], ar: "يشمّ", art: "smell" },
      { w: "taste", syl: ["taste"], ar: "يتذوق", art: "taste" },
      { w: "touch", syl: ["touch"], ar: "يلمس", art: "touch" }
    ],
    phrases: [
      { en: "I can see with my eyes.", ar: "أرى بعينيّ." },
      { en: "I can hear with my ears.", ar: "أسمع بأذنيّ." },
      { en: "I can touch with my hands.", ar: "ألمس بيديّ." }
    ],
    video: [
      { art: "see", cap: "I can see with my eyes.", ar: "أستطيع أن أرى بعينيّ.",
        say: [{ t: "I can see with my eyes.", lang: "en", rate: .85 }, { t: "أستطيع أن أرى بعيني", lang: "ar" }], hold: 5400 },
      { art: "hear", cap: "I can hear with my ears.", ar: "أستطيع أن أسمع بأذنيّ.",
        say: [{ t: "I can hear with my ears.", lang: "en", rate: .85 }, { t: "أستطيع أن أسمع بأذني", lang: "ar" }], hold: 5400 },
      { art: "smell", cap: "I can smell with my nose.", ar: "أستطيع أن أشمّ بأنفي.",
        say: [{ t: "I can smell with my nose.", lang: "en", rate: .85 }, { t: "أستطيع أن أشم بأنفي", lang: "ar" }], hold: 5400 },
      { art: "taste", cap: "I can taste with my tongue.", ar: "أستطيع أن أتذوق بلساني.",
        say: [{ t: "I can taste with my tongue.", lang: "en", rate: .85 }, { t: "أستطيع أن أتذوق بلساني", lang: "ar" }], hold: 5600 },
      { art: "touch", cap: "I can touch with my hands.", ar: "أستطيع أن ألمس بيديّ.",
        say: [{ t: "I can touch with my hands.", lang: "en", rate: .85 }, { t: "أستطيع أن ألمس بيدي", lang: "ar" }], hold: 5400 },
      { art: "flower", cap: "The flower smells good.", ar: "رائحة الزهرة جميلة.",
        say: [{ t: "The flower smells good.", lang: "en", rate: .85 }, { t: "رائحة الزهرة جميلة", lang: "ar" }], hold: 5200 },
      { art: "apple", cap: "The apple tastes sweet.", ar: "طعم التفاحة حلو.",
        say: [{ t: "The apple tastes sweet.", lang: "en", rate: .85 }, { t: "طعم التفاحة حلو", lang: "ar" }], hold: 5200 },
      { art: "see", cap: "I have five senses!", ar: "عندي خمس حواس!",
        say: [{ t: "I have five senses!", lang: "en", rate: .85 }, { t: "عندي خمس حواس", lang: "ar" }], hold: 4800 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "see", say: "see", options: ["see", "hear"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "hear", say: "hear", options: ["smell", "hear"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "smell", label: "smell", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "touch", label: "taste", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "see", w: "see" }, { art: "hear", w: "hear" }, { art: "touch", w: "touch" } ] },
      { type: "word", prompt: "اختر الكلمة", art: "taste", options: ["taste", "smell"], ans: 0 },
      { type: "reply", say: "What can you do with your eyes?", prompt: "اسمع السؤال واختر الإجابة", options: ["I can see with my eyes.", "I have 2 feet.", "Goodbye!"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "touch", say: "touch", options: ["taste", "touch"], ans: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "I can see with my eyes." }
    ]
  },

  /* ======================= UNIT 5 · LESSON 1 ======================= */
  u5l1: {
    id: "u5l1", unit: 5, n: 1, kind: "talk", color: "green",
    en: "On the Farm", ar: "في المزرعة", icon: "farm",
    goals: [
      "أسمّي حيوانات المزرعة بالإنجليزية.",
      "أقول: The cow is big. · The duck is small.",
      "أعرف معاني: farm · cow · horse · duck · chicken"
    ],
    dialog: [
      { who: "Maya", en: "Welcome to my farm!", ar: "أهلاً بكِ في مزرعتي!" },
      { who: "Hana", en: "The farm is big!", ar: "المزرعة كبيرة!" },
      { who: "Maya", en: "Look! This is a cow.", ar: "انظري! هذه بقرة." },
      { who: "Hana", en: "The cow is big.", ar: "البقرة كبيرة." },
      { who: "Maya", en: "This is a horse. The horse is big, too.", ar: "هذا حصان. الحصان كبير أيضًا." },
      { who: "Hana", en: "And this is a duck. The duck is small.", ar: "وهذه بطة. البطة صغيرة." },
      { who: "Maya", en: "This is a chicken. The chicken is small.", ar: "هذه دجاجة. الدجاجة صغيرة." },
      { who: "Hana", en: "I love the farm!", ar: "أحب المزرعة!" }
    ],
    vocab: [
      { w: "farm", syl: ["farm"], ar: "مزرعة", art: "farm" },
      { w: "cow", syl: ["cow"], ar: "بقرة", art: "cow" },
      { w: "horse", syl: ["horse"], ar: "حصان", art: "horse" },
      { w: "duck", syl: ["duck"], ar: "بطة", art: "duck" },
      { w: "chicken", syl: ["chick", "en"], ar: "دجاجة", art: "chicken" }
    ],
    phrases: [
      { en: "The cow is big.", ar: "البقرة كبيرة." },
      { en: "The duck is small.", ar: "البطة صغيرة." },
      { en: "Welcome to my farm!", ar: "أهلاً بكِ في مزرعتي!" }
    ],
    video: [
      { art: "farm", cap: "This is my farm.", ar: "هذه مزرعتي.",
        say: [{ t: "This is my farm.", lang: "en", rate: .85 }, { t: "هذه مزرعتي", lang: "ar" }], hold: 4800 },
      { art: "cow", cap: "This is a cow.", ar: "هذه بقرة.",
        say: [{ t: "This is a cow.", lang: "en", rate: .85 }, { t: "هذه بقرة", lang: "ar" }], hold: 4600 },
      { art: "cow", cap: "The cow is big.", ar: "البقرة كبيرة.",
        say: [{ t: "The cow is big.", lang: "en", rate: .85 }, { t: "البقرة كبيرة", lang: "ar" }], hold: 4600 },
      { art: "horse", cap: "The horse is big, too.", ar: "الحصان كبير أيضًا.",
        say: [{ t: "The horse is big, too.", lang: "en", rate: .85 }, { t: "الحصان كبير أيضًا", lang: "ar" }], hold: 5000 },
      { art: "duck", cap: "This is a duck.", ar: "هذه بطة.",
        say: [{ t: "This is a duck.", lang: "en", rate: .85 }, { t: "هذه بطة", lang: "ar" }], hold: 4600 },
      { art: "duck", cap: "The duck is small.", ar: "البطة صغيرة.",
        say: [{ t: "The duck is small.", lang: "en", rate: .85 }, { t: "البطة صغيرة", lang: "ar" }], hold: 4800 },
      { art: "chicken", cap: "This is a chicken.", ar: "هذه دجاجة.",
        say: [{ t: "This is a chicken.", lang: "en", rate: .85 }, { t: "هذه دجاجة", lang: "ar" }], hold: 4800 },
      { art: "farm", cap: "I love the farm!", ar: "أحب المزرعة!",
        say: [{ t: "I love the farm!", lang: "en", rate: .85 }, { t: "أحب المزرعة", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "cow", say: "cow", options: ["cow", "duck"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "duck", say: "duck", options: ["chicken", "duck"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "chicken", label: "chicken", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "farm", label: "cow", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "cow", w: "cow" }, { art: "horse", w: "horse" }, { art: "duck", w: "duck" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "duck", word: "duck", idx: 0 },
      { type: "word", prompt: "اختر الكلمة", art: "chicken", options: ["chicken", "duck"], ans: 0 },
      { type: "reply", say: "Is the cow big?", prompt: "اسمع السؤال واختر الإجابة", options: ["Yes, the cow is big.", "The duck is small.", "Goodbye!"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The cow is big." }
    ]
  },

  /* ======================= UNIT 5 · LESSON 2 ======================= */
  u5l2: {
    id: "u5l2", unit: 5, n: 2, kind: "phonics", color: "mint",
    en: "Phonics · Ee & Cc", ar: "الصوتيات · حرفا Ee و Cc", icon: "letterE",
    letter: { up: "E", low: "e", sound: "/e/" },
    goals: [
      "أسمع صوت /e/ وأربطه بحرف Ee.",
      "أسمع صوت /k/ وأربطه بحرف Cc.",
      "أعرف معاني: egg · elephant · elbow · cat · cake · cup"
    ],
    dialog: [
      { who: "Maya", en: "Listen: /e/ /e/ egg.", ar: "اسمعي: إ egg." },
      { who: "Hana", en: "/e/ elephant, /e/ elbow.", ar: "إ elephant، إ elbow." },
      { who: "Maya", en: "Ee is for egg and elephant.", ar: "حرف Ee لكلمتي egg و elephant." },
      { who: "Hana", en: "Now listen: /k/ /k/ cat.", ar: "والآن اسمعي: ك cat." },
      { who: "Maya", en: "/k/ cake, /k/ cup.", ar: "ك cake، ك cup." },
      { who: "Hana", en: "Cc is for cat and cake.", ar: "حرف Cc لكلمتي cat و cake." },
      { who: "Maya", en: "A cat and a cake!", ar: "قطة وكعكة!" },
      { who: "Hana", en: "I can hear /e/ and /k/!", ar: "أستطيع أن أسمع الصوتين /e/ و /k/!" }
    ],
    vocab: [
      { w: "egg", syl: ["egg"], ar: "بيضة", art: "egg" },
      { w: "elephant", syl: ["el", "e", "phant"], ar: "فيل", art: "elephant" },
      { w: "elbow", syl: ["el", "bow"], ar: "مرفق", art: "elbow" },
      { w: "cat", syl: ["cat"], ar: "قطة", art: "cat" },
      { w: "cake", syl: ["cake"], ar: "كعكة", art: "cake" },
      { w: "cup", syl: ["cup"], ar: "كوب", art: "cup" }
    ],
    phrases: [
      { en: "Ee is for egg.", ar: "حرف Ee لكلمة egg." },
      { en: "Cc is for cat.", ar: "حرف Cc لكلمة cat." },
      { en: "I can hear /e/ and /k/.", ar: "أسمع الصوتين /e/ و /k/." }
    ],
    video: [
      { art: "letterE", cap: "This is letter Ee.", ar: "هذا حرف Ee.",
        say: [{ t: "Letter E. Ee.", lang: "en", rate: .85 }, { t: "حرف Ee", lang: "ar" }], hold: 4800 },
      { art: "egg", cap: "/e/ /e/ egg.", ar: "إ egg.",
        say: [{ t: "Egg.", lang: "en", rate: .8 }, { t: "بيضة", lang: "ar" }], hold: 4200 },
      { art: "elephant", cap: "/e/ /e/ elephant.", ar: "إ elephant.",
        say: [{ t: "Elephant.", lang: "en", rate: .8 }, { t: "فيل", lang: "ar" }], hold: 4600 },
      { art: "elbow", cap: "/e/ /e/ elbow.", ar: "إ elbow.",
        say: [{ t: "Elbow.", lang: "en", rate: .8 }, { t: "مرفق", lang: "ar" }], hold: 4400 },
      { art: "letterC", cap: "This is letter Cc.", ar: "هذا حرف Cc.",
        say: [{ t: "Letter C. Cc.", lang: "en", rate: .85 }, { t: "حرف Cc", lang: "ar" }], hold: 4800 },
      { art: "cat", cap: "/k/ /k/ cat.", ar: "ك cat.",
        say: [{ t: "Cat.", lang: "en", rate: .8 }, { t: "قطة", lang: "ar" }], hold: 4200 },
      { art: "cake", cap: "/k/ /k/ cake.", ar: "ك cake.",
        say: [{ t: "Cake.", lang: "en", rate: .8 }, { t: "كعكة", lang: "ar" }], hold: 4200 },
      { art: "cup", cap: "/k/ /k/ cup.", ar: "ك cup.",
        say: [{ t: "Cup.", lang: "en", rate: .8 }, { t: "كوب", lang: "ar" }], hold: 4200 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "elephant", say: "elephant", options: ["elephant", "elbow"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "cat", say: "cat", options: ["cup", "cat"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "cake", label: "cake", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "cup", label: "cat", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "egg", w: "egg" }, { art: "elephant", w: "elephant" }, { art: "cake", w: "cake" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "cat", word: "cat", idx: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Ee؟", options: ["egg", "cat"], ans: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Cc؟", options: ["elbow", "cup"], ans: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Cc is for cat." }
    ]
  },

  /* ======================= UNIT 5 · LESSON 3 ======================= */
  u5l3: {
    id: "u5l3", unit: 5, n: 3, kind: "numbers", color: "blue",
    en: "Numbers 6 to 10", ar: "الأعداد من 6 إلى 10", icon: "count6",
    goals: [
      "أعدّ من 6 إلى 10 بالإنجليزية.",
      "أسأل: How many horses can you see? وأجيب: I can see 6 horses.",
      "أعرف معاني: six · seven · eight · nine · ten"
    ],
    dialog: [
      { who: "Maya", en: "Look at the farm! How many horses can you see?", ar: "انظري إلى المزرعة! كم حصانًا ترين؟" },
      { who: "Hana", en: "I can see 6 horses.", ar: "أرى 6 أحصنة." },
      { who: "Maya", en: "How many ducks?", ar: "وكم بطة؟" },
      { who: "Hana", en: "I can see 7 ducks.", ar: "أرى 7 بطات." },
      { who: "Maya", en: "Count the chickens!", ar: "عُدّي الدجاجات!" },
      { who: "Hana", en: "There are 8 chickens.", ar: "هناك 8 دجاجات." },
      { who: "Maya", en: "And how many cows?", ar: "وكم بقرة؟" },
      { who: "Hana", en: "I can see 10 cows!", ar: "أرى 10 بقرات!" }
    ],
    vocab: [
      { w: "six", syl: ["six"], ar: "ستة", art: "count6" },
      { w: "seven", syl: ["sev", "en"], ar: "سبعة", art: "count7" },
      { w: "eight", syl: ["eight"], ar: "ثمانية", art: "count8" },
      { w: "nine", syl: ["nine"], ar: "تسعة", art: "count9" },
      { w: "ten", syl: ["ten"], ar: "عشرة", art: "count10" }
    ],
    phrases: [
      { en: "How many horses can you see?", ar: "كم حصانًا ترين؟" },
      { en: "I can see 6 horses.", ar: "أرى 6 أحصنة." },
      { en: "Count the chickens.", ar: "عُدّي الدجاجات." }
    ],
    video: [
      { art: "count6", cap: "Six apples.", ar: "ست تفاحات.",
        say: [{ t: "Six apples.", lang: "en", rate: .85 }, { t: "ست تفاحات", lang: "ar" }], hold: 4200 },
      { art: "count7", cap: "Seven apples.", ar: "سبع تفاحات.",
        say: [{ t: "Seven apples.", lang: "en", rate: .85 }, { t: "سبع تفاحات", lang: "ar" }], hold: 4400 },
      { art: "count8", cap: "Eight apples.", ar: "ثماني تفاحات.",
        say: [{ t: "Eight apples.", lang: "en", rate: .85 }, { t: "ثماني تفاحات", lang: "ar" }], hold: 4400 },
      { art: "count9", cap: "Nine apples.", ar: "تسع تفاحات.",
        say: [{ t: "Nine apples.", lang: "en", rate: .85 }, { t: "تسع تفاحات", lang: "ar" }], hold: 4400 },
      { art: "count10", cap: "Ten apples.", ar: "عشر تفاحات.",
        say: [{ t: "Ten apples.", lang: "en", rate: .85 }, { t: "عشر تفاحات", lang: "ar" }], hold: 4400 },
      { art: "horse", cap: "How many horses can you see? I can see 6 horses.", ar: "كم حصانًا ترين؟ أرى 6 أحصنة.",
        say: [{ t: "How many horses can you see? I can see six horses.", lang: "en", rate: .85 }, { t: "كم حصانًا ترين؟ أرى ستة أحصنة", lang: "ar" }], hold: 6200 },
      { art: "duck", cap: "I can see 7 ducks.", ar: "أرى 7 بطات.",
        say: [{ t: "I can see seven ducks.", lang: "en", rate: .85 }, { t: "أرى سبع بطات", lang: "ar" }], hold: 5000 },
      { art: "cow", cap: "Count the cows. There are 10 cows.", ar: "عُدّي البقرات. هناك 10 بقرات.",
        say: [{ t: "Count the cows. There are ten cows.", lang: "en", rate: .85 }, { t: "عُدّي البقرات. هناك عشر بقرات", lang: "ar" }], hold: 6000 }
    ],
    quiz: [
      { type: "count", prompt: "عُدّ الأحصنة واختر الرقم", art: "horse", n: 6 },
      { type: "count", prompt: "عُدّ البطات واختر الرقم", art: "duck", n: 7 },
      { type: "count", prompt: "عُدّ الدجاجات واختر الرقم", art: "chicken", n: 8 },
      { type: "count", prompt: "عُدّ البقرات واختر الرقم", art: "cow", n: 10 },
      { type: "listenWord", prompt: "اسمع واختر الرقم", pic: "count9", say: "nine", options: ["nine", "seven"], ans: 0 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "count6", label: "six", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "count8", label: "ten", ans: false },
      { type: "reply", say: "How many horses can you see?", prompt: "اسمع السؤال واختر الإجابة", options: ["I can see 6 horses.", "The duck is small.", "Goodbye!"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "I can see six horses." }
    ]
  },

  /* ======================= UNIT 5 · LESSON 4 ======================= */
  u5l4: {
    id: "u5l4", unit: 5, n: 4, kind: "talk", color: "sun",
    en: "What the Farm Gives Us", ar: "ما تعطينا المزرعة", icon: "milk",
    goals: [
      "أسمّي طعام المزرعة بالإنجليزية.",
      "أقول: The cow gives us milk. · The chicken gives us eggs.",
      "أعرف معاني: milk · cheese · meat · eggs"
    ],
    dialog: [
      { who: "Maya", en: "The cow gives us milk.", ar: "البقرة تعطينا اللبن." },
      { who: "Hana", en: "I like milk!", ar: "أحب اللبن!" },
      { who: "Maya", en: "We make cheese from milk.", ar: "نصنع الجبن من اللبن." },
      { who: "Hana", en: "I like cheese, too.", ar: "أحب الجبن أيضًا." },
      { who: "Maya", en: "The cow gives us meat.", ar: "البقرة تعطينا اللحم." },
      { who: "Hana", en: "And the chicken gives us eggs.", ar: "والدجاجة تعطينا البيض." },
      { who: "Maya", en: "Eggs, milk and cheese!", ar: "بيض ولبن وجبن!" },
      { who: "Hana", en: "Thank you, farm!", ar: "شكرًا لكِ يا مزرعة!" }
    ],
    vocab: [
      { w: "milk", syl: ["milk"], ar: "لبن", art: "milk" },
      { w: "cheese", syl: ["cheese"], ar: "جبن", art: "cheese" },
      { w: "meat", syl: ["meat"], ar: "لحم", art: "meat" },
      { w: "eggs", syl: ["eggs"], ar: "بيض", art: "eggs" }
    ],
    phrases: [
      { en: "The cow gives us milk.", ar: "البقرة تعطينا اللبن." },
      { en: "The chicken gives us eggs.", ar: "الدجاجة تعطينا البيض." },
      { en: "I like cheese.", ar: "أحب الجبن." }
    ],
    video: [
      { art: "milk", cap: "This is milk.", ar: "هذا لبن.",
        say: [{ t: "This is milk.", lang: "en", rate: .85 }, { t: "هذا لبن", lang: "ar" }], hold: 4400 },
      { art: "cheese", cap: "This is cheese.", ar: "هذا جبن.",
        say: [{ t: "This is cheese.", lang: "en", rate: .85 }, { t: "هذا جبن", lang: "ar" }], hold: 4400 },
      { art: "meat", cap: "This is meat.", ar: "هذا لحم.",
        say: [{ t: "This is meat.", lang: "en", rate: .85 }, { t: "هذا لحم", lang: "ar" }], hold: 4400 },
      { art: "eggs", cap: "These are eggs.", ar: "هذه بيضات.",
        say: [{ t: "These are eggs.", lang: "en", rate: .85 }, { t: "هذه بيضات", lang: "ar" }], hold: 4600 },
      { art: "cow", cap: "The cow gives us milk.", ar: "البقرة تعطينا اللبن.",
        say: [{ t: "The cow gives us milk.", lang: "en", rate: .85 }, { t: "البقرة تعطينا اللبن", lang: "ar" }], hold: 5200 },
      { art: "cheese", cap: "We make cheese from milk.", ar: "نصنع الجبن من اللبن.",
        say: [{ t: "We make cheese from milk.", lang: "en", rate: .85 }, { t: "نصنع الجبن من اللبن", lang: "ar" }], hold: 5200 },
      { art: "chicken", cap: "The chicken gives us eggs.", ar: "الدجاجة تعطينا البيض.",
        say: [{ t: "The chicken gives us eggs.", lang: "en", rate: .85 }, { t: "الدجاجة تعطينا البيض", lang: "ar" }], hold: 5200 },
      { art: "farm", cap: "Thank you, farm!", ar: "شكرًا لكِ يا مزرعة!",
        say: [{ t: "Thank you, farm!", lang: "en", rate: .85 }, { t: "شكرًا لكِ يا مزرعة", lang: "ar" }], hold: 4600 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "milk", say: "milk", options: ["milk", "cheese"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "eggs", say: "eggs", options: ["meat", "eggs"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "cheese", label: "cheese", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "meat", label: "milk", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "milk", w: "milk" }, { art: "cheese", w: "cheese" }, { art: "eggs", w: "eggs" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "milk", word: "milk", idx: 0 },
      { type: "word", prompt: "اختر الكلمة", art: "meat", options: ["meat", "cheese"], ans: 0 },
      { type: "reply", say: "What does the cow give us?", prompt: "اسمع السؤال واختر الإجابة", options: ["The cow gives us milk.", "The duck is small.", "Goodbye!"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The cow gives us milk." }
    ]
  },

  /* ======================= UNIT 6 · LESSON 1 ======================= */
  u6l1: {
    id: "u6l1", unit: 6, n: 1, kind: "talk", color: "blue",
    en: "Welcome to the Jungle", ar: "مرحبًا بالغابة", icon: "jungle",
    goals: [
      "أسمّي حيوانات الغابة بالإنجليزية.",
      "أعدّ وأصف: I can see 2 lions. · A tiger has 4 legs.",
      "أعرف معاني: jungle · lion · tiger · monkey · elephant · giraffe · snake"
    ],
    dialog: [
      { who: "Omar", en: "Look! What's this?", ar: "انظر! ما هذا؟" },
      { who: "Leila", en: "It's a lion!", ar: "إنه أسد!" },
      { who: "Omar", en: "How many lions can you see?", ar: "كم أسدًا ترين؟" },
      { who: "Leila", en: "I can see 2 lions!", ar: "أرى أسدين!" },
      { who: "Omar", en: "How many legs does a tiger have?", ar: "كم ساقًا للنمر؟" },
      { who: "Leila", en: "A tiger has 4 legs.", ar: "للنمر أربع أرجل." },
      { who: "Omar", en: "Where is the monkey?", ar: "أين القرد؟" },
      { who: "Leila", en: "The monkey is in the tree!", ar: "القرد في الشجرة!" },
      { who: "Omar", en: "I see an elephant and a giraffe too!", ar: "أرى فيلًا وزرافة أيضًا!" },
      { who: "Leila", en: "And look! There is a snake on the ground!", ar: "وانظر! هناك ثعبان على الأرض!" },
      { who: "Both", en: "We love the jungle!", ar: "نحب الغابة!" }
    ],
    vocab: [
      { w: "jungle", syl: ["jun", "gle"], ar: "غابة", art: "jungle" },
      { w: "lion", syl: ["li", "on"], ar: "أسد", art: "lion" },
      { w: "tiger", syl: ["ti", "ger"], ar: "نمر", art: "tiger" },
      { w: "monkey", syl: ["mon", "key"], ar: "قرد", art: "monkey" },
      { w: "elephant", syl: ["el", "e", "phant"], ar: "فيل", art: "elephant" },
      { w: "giraffe", syl: ["gi", "raffe"], ar: "زرافة", art: "giraffe" },
      { w: "snake", syl: ["snake"], ar: "ثعبان", art: "snake" }
    ],
    phrases: [
      { en: "I can see 2 lions.", ar: "أرى أسدين." },
      { en: "A tiger has 4 legs.", ar: "للنمر أربع أرجل." },
      { en: "The monkey is in the tree.", ar: "القرد في الشجرة." }
    ],
    video: [
      { art: "jungle", cap: "Welcome to the jungle!", ar: "مرحبًا بالغابة!",
        say: [{ t: "Welcome to the jungle!", lang: "en", rate: .85 }, { t: "مرحبًا بالغابة", lang: "ar" }], hold: 4800 },
      { art: "lion", cap: "This is a lion.", ar: "هذا أسد.",
        say: [{ t: "This is a lion.", lang: "en", rate: .85 }, { t: "هذا أسد", lang: "ar" }], hold: 4600 },
      { art: "lion", cap: "I can see 2 lions.", ar: "أرى أسدين.",
        say: [{ t: "I can see two lions.", lang: "en", rate: .85 }, { t: "أرى أسدين", lang: "ar" }], hold: 4800 },
      { art: "tiger", cap: "A tiger has 4 legs.", ar: "للنمر أربع أرجل.",
        say: [{ t: "A tiger has four legs.", lang: "en", rate: .85 }, { t: "للنمر أربع أرجل", lang: "ar" }], hold: 5000 },
      { art: "monkey", cap: "Where is the monkey?", ar: "أين القرد؟",
        say: [{ t: "Where is the monkey?", lang: "en", rate: .85 }, { t: "أين القرد", lang: "ar" }], hold: 4800 },
      { art: "tree", cap: "The monkey is in the tree.", ar: "القرد في الشجرة.",
        say: [{ t: "The monkey is in the tree.", lang: "en", rate: .85 }, { t: "القرد في الشجرة", lang: "ar" }], hold: 5000 },
      { art: "elephant", cap: "I see an elephant and a giraffe.", ar: "أرى فيلًا وزرافة.",
        say: [{ t: "I see an elephant and a giraffe.", lang: "en", rate: .85 }, { t: "أرى فيلًا وزرافة", lang: "ar" }], hold: 5400 },
      { art: "snake", cap: "A snake is on the ground!", ar: "ثعبان على الأرض!",
        say: [{ t: "A snake is on the ground!", lang: "en", rate: .85 }, { t: "ثعبان على الأرض", lang: "ar" }], hold: 4800 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "lion", say: "lion", options: ["lion", "monkey"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "monkey", say: "monkey", options: ["tiger", "monkey"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "giraffe", label: "giraffe", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "snake", label: "monkey", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "lion", w: "lion" }, { art: "tiger", w: "tiger" }, { art: "giraffe", w: "giraffe" } ] },
      { type: "word", prompt: "اختر الكلمة", art: "elephant", options: ["elephant", "snake"], ans: 0 },
      { type: "count", prompt: "عُدّ القردة واختر الرقم", art: "monkey", n: 3 },
      { type: "reply", say: "How many legs does a tiger have?", prompt: "اسمع السؤال واختر الإجابة", options: ["A tiger has 4 legs.", "A tiger has 2 legs.", "Goodbye!"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The monkey is in the tree." }
    ]
  },

  /* ======================= UNIT 6 · LESSON 2 ======================= */
  u6l2: {
    id: "u6l2", unit: 6, n: 2, kind: "phonics", color: "mint",
    en: "Phonics · Bb & Ll", ar: "الصوتيات · حرفا Bb و Ll", icon: "letterB",
    letter: { up: "B", low: "b", sound: "/b/" },
    goals: [
      "أسمع صوت Bb في أول الكلمة.",
      "أسمع صوت Ll في أول الكلمة.",
      "أقرأ: ball · bird · banana · bike · lamp · lemon · leaf · lunch"
    ],
    vocab: [
      { w: "ball", syl: ["ball"], ar: "كرة", art: "ball" },
      { w: "bird", syl: ["bird"], ar: "عصفور", art: "bird" },
      { w: "banana", syl: ["ba", "na", "na"], ar: "موزة", art: "banana" },
      { w: "bike", syl: ["bike"], ar: "دراجة", art: "bike" },
      { w: "lamp", syl: ["lamp"], ar: "مصباح", art: "lamp" },
      { w: "lemon", syl: ["le", "mon"], ar: "ليمون", art: "lemon" },
      { w: "leaf", syl: ["leaf"], ar: "ورقة شجر", art: "leaf" },
      { w: "lunch", syl: ["lunch"], ar: "غداء", art: "lunch" }
    ],
    phrases: [
      { en: "Ball starts with Bb.", ar: "كلمة ball تبدأ بحرف Bb." },
      { en: "Lamp starts with Ll.", ar: "كلمة lamp تبدأ بحرف Ll." },
      { en: "The boy has a ball.", ar: "الولد عنده كرة." }
    ],
    video: [
      { art: "letterB", cap: "This is letter Bb.", ar: "هذا حرف Bb.",
        say: [{ t: "This is letter B.", lang: "en", rate: .8 }, { t: "هذا حرف B", lang: "ar" }], hold: 4400 },
      { art: "ball", cap: "Ball starts with Bb.", ar: "كرة تبدأ بحرف Bb.",
        say: [{ t: "Ball starts with B.", lang: "en", rate: .85 }, { t: "كرة تبدأ بحرف B", lang: "ar" }], hold: 4800 },
      { art: "banana", cap: "Banana starts with Bb.", ar: "موزة تبدأ بحرف Bb.",
        say: [{ t: "Banana starts with B.", lang: "en", rate: .85 }, { t: "موزة تبدأ بحرف B", lang: "ar" }], hold: 5000 },
      { art: "bike", cap: "Bike starts with Bb.", ar: "دراجة تبدأ بحرف Bb.",
        say: [{ t: "Bike starts with B.", lang: "en", rate: .85 }, { t: "دراجة تبدأ بحرف B", lang: "ar" }], hold: 4800 },
      { art: "letterL", cap: "This is letter Ll.", ar: "هذا حرف Ll.",
        say: [{ t: "This is letter L.", lang: "en", rate: .8 }, { t: "هذا حرف L", lang: "ar" }], hold: 4400 },
      { art: "lamp", cap: "Lamp starts with Ll.", ar: "مصباح يبدأ بحرف Ll.",
        say: [{ t: "Lamp starts with L.", lang: "en", rate: .85 }, { t: "مصباح يبدأ بحرف L", lang: "ar" }], hold: 4800 },
      { art: "lemon", cap: "Lemon starts with Ll.", ar: "ليمون يبدأ بحرف Ll.",
        say: [{ t: "Lemon starts with L.", lang: "en", rate: .85 }, { t: "ليمون يبدأ بحرف L", lang: "ar" }], hold: 4800 },
      { art: "leaf", cap: "Leaf starts with Ll.", ar: "ورقة الشجر تبدأ بحرف Ll.",
        say: [{ t: "Leaf starts with L.", lang: "en", rate: .85 }, { t: "ورقة الشجر تبدأ بحرف L", lang: "ar" }], hold: 5000 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "ball", say: "ball", options: ["ball", "lamp"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "lamp", say: "lamp", options: ["lemon", "lamp"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "bird", label: "bird", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "lemon", label: "lamp", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "ball", w: "ball" }, { art: "bike", w: "bike" }, { art: "leaf", w: "leaf" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "banana", word: "banana", idx: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "lunch", word: "lunch", idx: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Bb؟", options: ["bird", "leaf"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The boy has a ball." }
    ]
  },

  /* ======================= UNIT 6 · LESSON 3 ======================= */
  u6l3: {
    id: "u6l3", unit: 6, n: 3, kind: "talk", color: "sun",
    en: "My Pets", ar: "حيواناتي الأليفة", icon: "dog",
    goals: [
      "أسأل: Where is the dog?",
      "أجيب بـ in · on · under.",
      "أعرف معاني: dog · cat · bird · turtle · cage · couch"
    ],
    dialog: [
      { who: "Ali", en: "Look! The cat is on my leg!", ar: "انظر! القطة على ساقي!" },
      { who: "Hana", en: "Where is the dog?", ar: "أين الكلب؟" },
      { who: "Ali", en: "The dog is on the couch.", ar: "الكلب على الأريكة." },
      { who: "Hana", en: "What about the bird?", ar: "وماذا عن العصفور؟" },
      { who: "Ali", en: "The bird is in the cage.", ar: "العصفور في القفص." },
      { who: "Hana", en: "And the turtle?", ar: "والسلحفاة؟" },
      { who: "Ali", en: "Hmm… The turtle is under the table!", ar: "همم… السلحفاة تحت الطاولة!" },
      { who: "Hana", en: "I love pets!", ar: "أحب الحيوانات الأليفة!" },
      { who: "Ali", en: "Me too!", ar: "وأنا أيضًا!" }
    ],
    vocab: [
      { w: "dog", syl: ["dog"], ar: "كلب", art: "dog" },
      { w: "cat", syl: ["cat"], ar: "قطة", art: "cat" },
      { w: "bird", syl: ["bird"], ar: "عصفور", art: "bird" },
      { w: "turtle", syl: ["tur", "tle"], ar: "سلحفاة", art: "turtle" },
      { w: "cage", syl: ["cage"], ar: "قفص", art: "cage" },
      { w: "couch", syl: ["couch"], ar: "أريكة", art: "couch" }
    ],
    phrases: [
      { en: "Where is the dog?", ar: "أين الكلب؟" },
      { en: "The dog is on the couch.", ar: "الكلب على الأريكة." },
      { en: "The cat is under the chair.", ar: "القطة تحت الكرسي." },
      { en: "The bird is in the cage.", ar: "العصفور في القفص." }
    ],
    video: [
      { art: "dog", cap: "This is my dog.", ar: "هذا كلبي.",
        say: [{ t: "This is my dog.", lang: "en", rate: .85 }, { t: "هذا كلبي", lang: "ar" }], hold: 4400 },
      { art: "couch", cap: "The dog is on the couch.", ar: "الكلب على الأريكة.",
        say: [{ t: "The dog is on the couch.", lang: "en", rate: .85 }, { t: "الكلب على الأريكة", lang: "ar" }], hold: 5000 },
      { art: "prepOn", cap: "The cat is on the box.", ar: "القطة على الصندوق.",
        say: [{ t: "The cat is on the box.", lang: "en", rate: .85 }, { t: "القطة على الصندوق", lang: "ar" }], hold: 4800 },
      { art: "prepIn", cap: "The cat is in the box.", ar: "القطة في الصندوق.",
        say: [{ t: "The cat is in the box.", lang: "en", rate: .85 }, { t: "القطة في الصندوق", lang: "ar" }], hold: 4800 },
      { art: "prepUnder", cap: "The cat is under the table.", ar: "القطة تحت الطاولة.",
        say: [{ t: "The cat is under the table.", lang: "en", rate: .85 }, { t: "القطة تحت الطاولة", lang: "ar" }], hold: 5000 },
      { art: "cage", cap: "The bird is in the cage.", ar: "العصفور في القفص.",
        say: [{ t: "The bird is in the cage.", lang: "en", rate: .85 }, { t: "العصفور في القفص", lang: "ar" }], hold: 5000 },
      { art: "turtle", cap: "The turtle is under the table!", ar: "السلحفاة تحت الطاولة!",
        say: [{ t: "The turtle is under the table!", lang: "en", rate: .85 }, { t: "السلحفاة تحت الطاولة", lang: "ar" }], hold: 5200 },
      { art: "cat", cap: "I love pets!", ar: "أحب الحيوانات الأليفة!",
        say: [{ t: "I love pets!", lang: "en", rate: .85 }, { t: "أحب الحيوانات الأليفة", lang: "ar" }], hold: 4400 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "dog", say: "dog", options: ["dog", "cat"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "turtle", say: "turtle", options: ["bird", "turtle"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "cage", label: "cage", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "couch", label: "cat", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "dog", w: "dog" }, { art: "cat", w: "cat" }, { art: "turtle", w: "turtle" } ] },
      { type: "word", prompt: "أين القطة؟ اختر الكلمة", art: "prepOn", options: ["on", "under"], ans: 0 },
      { type: "word", prompt: "أين القطة؟ اختر الكلمة", art: "prepIn", options: ["in", "on"], ans: 0 },
      { type: "reply", say: "Where is the bird?", prompt: "اسمع السؤال واختر الإجابة", options: ["The bird is in the cage.", "The dog is on the couch.", "Goodbye!"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The dog is on the couch." }
    ]
  },

  /* ======================= UNIT 6 · LESSON 4 ======================= */
  u6l4: {
    id: "u6l4", unit: 6, n: 4, kind: "phonics", color: "coral",
    en: "Phonics · Uu & Jj", ar: "الصوتيات · حرفا Uu و Jj", icon: "letterU",
    letter: { up: "U", low: "u", sound: "/ʌ/" },
    goals: [
      "أسمع صوت Uu في أول الكلمة.",
      "أسمع صوت Jj في أول الكلمة.",
      "أقرأ: up · unlock · umbrella · under · jam · jacket · jar · jellyfish"
    ],
    vocab: [
      { w: "up", syl: ["up"], ar: "أعلى", art: "up" },
      { w: "unlock", syl: ["un", "lock"], ar: "يفتح", art: "unlock" },
      { w: "umbrella", syl: ["um", "brel", "la"], ar: "مظلة", art: "umbrella" },
      { w: "jam", syl: ["jam"], ar: "مربى", art: "jam" },
      { w: "jacket", syl: ["jack", "et"], ar: "جاكيت", art: "jacket" },
      { w: "jar", syl: ["jar"], ar: "برطمان", art: "jar" },
      { w: "jellyfish", syl: ["jel", "ly", "fish"], ar: "قنديل بحر", art: "jellyfish" },
      { w: "jeans", syl: ["jeans"], ar: "بنطال جينز", art: "jeans" }
    ],
    phrases: [
      { en: "Up starts with Uu.", ar: "كلمة up تبدأ بحرف Uu." },
      { en: "Jam starts with Jj.", ar: "كلمة jam تبدأ بحرف Jj." },
      { en: "The jam is in the jar.", ar: "المربى في البرطمان." }
    ],
    video: [
      { art: "letterU", cap: "This is letter Uu.", ar: "هذا حرف Uu.",
        say: [{ t: "This is letter U.", lang: "en", rate: .8 }, { t: "هذا حرف U", lang: "ar" }], hold: 4400 },
      { art: "up", cap: "Up starts with Uu.", ar: "أعلى تبدأ بحرف Uu.",
        say: [{ t: "Up starts with U.", lang: "en", rate: .85 }, { t: "أعلى تبدأ بحرف U", lang: "ar" }], hold: 4600 },
      { art: "unlock", cap: "Unlock starts with Uu.", ar: "يفتح تبدأ بحرف Uu.",
        say: [{ t: "Unlock starts with U.", lang: "en", rate: .85 }, { t: "يفتح تبدأ بحرف U", lang: "ar" }], hold: 5000 },
      { art: "umbrella", cap: "Umbrella starts with Uu.", ar: "مظلة تبدأ بحرف Uu.",
        say: [{ t: "Umbrella starts with U.", lang: "en", rate: .85 }, { t: "مظلة تبدأ بحرف U", lang: "ar" }], hold: 5200 },
      { art: "letterJ", cap: "This is letter Jj.", ar: "هذا حرف Jj.",
        say: [{ t: "This is letter J.", lang: "en", rate: .8 }, { t: "هذا حرف J", lang: "ar" }], hold: 4400 },
      { art: "jam", cap: "Jam starts with Jj.", ar: "مربى تبدأ بحرف Jj.",
        say: [{ t: "Jam starts with J.", lang: "en", rate: .85 }, { t: "مربى تبدأ بحرف J", lang: "ar" }], hold: 4800 },
      { art: "jacket", cap: "Jacket starts with Jj.", ar: "جاكيت تبدأ بحرف Jj.",
        say: [{ t: "Jacket starts with J.", lang: "en", rate: .85 }, { t: "جاكيت تبدأ بحرف J", lang: "ar" }], hold: 5000 },
      { art: "jar", cap: "The jam is in the jar.", ar: "المربى في البرطمان.",
        say: [{ t: "The jam is in the jar.", lang: "en", rate: .85 }, { t: "المربى في البرطمان", lang: "ar" }], hold: 5000 }
    ],
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "umbrella", say: "umbrella", options: ["umbrella", "jam"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "jar", say: "jar", options: ["jacket", "jar"], ans: 1 },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "unlock", label: "unlock", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "jellyfish", label: "jam", ans: false },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "umbrella", w: "umbrella" }, { art: "jam", w: "jam" }, { art: "jar", w: "jar" } ] },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "jacket", word: "jacket", idx: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "jeans", word: "jeans", idx: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Jj؟", options: ["jam", "up"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The jam is in the jar." }
    ]
  },

};


/* ---------- Unit 1 test (the guide's Sample Test 1, rebuilt) ---------- */
const UNITTESTS = {
  1: {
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
},

  2: {
    id: "u2test", unit: 2, n: 5, isTest: true,
    en: "Unit 2 Test", ar: "اختبار الوحدة الثانية",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "butterfly", say: "butterfly", options: ["butterfly", "bird"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "grass", say: "grass", options: ["flower", "grass"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "star", say: "star", options: ["spoon", "star"], ans: 1 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "sky", w: "sky" }, { art: "flower", w: "flower" }, { art: "apple", w: "apple" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "snake", label: "snake", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "colorGreen", label: "blue", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "triangle", label: "triangle", ans: true },
      { type: "word", prompt: "اختر اسم الشكل", art: "square", options: ["circle", "square"], ans: 1 },
      { type: "word", prompt: "اختر اسم الشكل", art: "rectangle", options: ["rectangle", "triangle"], ans: 0 },
      { type: "count", prompt: "عُدّ النجوم واختر الرقم", art: "star", n: 5 },
      { type: "count", prompt: "عُدّ المربعات واختر الرقم", art: "square", n: 4 },
      { type: "count", prompt: "عُدّ النملات واختر الرقم", art: "ant", n: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "bird", word: "bird", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "grass", word: "grass", idx: 3 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Ss؟", options: ["sun", "apple"], ans: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The sky is blue." }
    ]
  },

  3: {
    id: "u3test", unit: 3, n: 5, isTest: true,
    en: "Unit 3 Test", ar: "اختبار الوحدة الثالثة",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "father", say: "father", options: ["father", "brother"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "horse", say: "horse", options: ["hair", "horse"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "grandmother", say: "grandmother", options: ["grandmother", "grandfather"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "mother", w: "mother" }, { art: "hat", w: "hat" }, { art: "dog", w: "dog" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "sister", label: "sister", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "pizza", label: "panda", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "drum", label: "drum", ans: true },
      { type: "count", prompt: "عُدّ التفاحات واختر الرقم", art: "apple", n: 4 },
      { type: "count", prompt: "عُدّ العصافير واختر الرقم", art: "bird", n: 2 },
      { type: "count", prompt: "عُدّ الزهور واختر الرقم", art: "flower", n: 5 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "father", word: "father", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "pizza", word: "pizza", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "horse", word: "horse", idx: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Pp؟", options: ["panda", "net"], ans: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Dd؟", options: ["hair", "drum"], ans: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "This is my family." }
    ]
  },

  4: {
    id: "u4test", unit: 4, n: 5, isTest: true,
    en: "Unit 4 Test", ar: "اختبار الوحدة الرابعة",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "head", say: "head", options: ["head", "hand"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "rabbit", say: "rabbit", options: ["rocket", "rabbit"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "hand", say: "hand", options: ["hand", "foot"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "eyes", w: "eyes" }, { art: "kite", w: "kite" }, { art: "leg", w: "leg" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "mouth", label: "mouth", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "king", label: "kite", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "see", label: "see", ans: true },
      { type: "word", prompt: "اختر الكلمة", art: "rocket", options: ["rocket", "rabbit"], ans: 0 },
      { type: "word", prompt: "اختر الكلمة", art: "kitchen", options: ["kite", "kitchen"], ans: 1 },
      { type: "word", prompt: "اختر الكلمة", art: "hear", options: ["hear", "smell"], ans: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "head", word: "head", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "hand", word: "hand", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "foot", word: "foot", idx: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Rr؟", options: ["rabbit", "kite"], ans: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Kk؟", options: ["red", "king"], ans: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "I can see with my eyes." }
    ]
  },

  5: {
    id: "u5test", unit: 5, n: 5, isTest: true,
    en: "Unit 5 Test", ar: "اختبار الوحدة الخامسة",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "cow", say: "cow", options: ["cow", "horse"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "elephant", say: "elephant", options: ["elbow", "elephant"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "milk", say: "milk", options: ["milk", "meat"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "duck", w: "duck" }, { art: "cake", w: "cake" }, { art: "cheese", w: "cheese" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "chicken", label: "chicken", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "cat", label: "cup", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "farm", label: "farm", ans: true },
      { type: "count", prompt: "عُدّ الأحصنة واختر الرقم", art: "horse", n: 6 },
      { type: "count", prompt: "عُدّ البطات واختر الرقم", art: "duck", n: 9 },
      { type: "count", prompt: "عُدّ البقرات واختر الرقم", art: "cow", n: 10 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "duck", word: "duck", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "cake", word: "cake", idx: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "milk", word: "milk", idx: 3 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Ee؟", options: ["elephant", "cat"], ans: 0 },
      { type: "letter", prompt: "أي كلمة تبدأ بحرف Cc؟", options: ["egg", "cup"], ans: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The cow gives us milk." }
    ]
  },

  /* ---------- Unit 6 test (the guide's Sample Test 6, rebuilt) ---------- */
  6: {
    id: "u6test", unit: 6, n: 5, isTest: true,
    en: "Unit 6 Test", ar: "اختبار الوحدة السادسة",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "bird", say: "bird", options: ["bike", "bird"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "up", say: "up", options: ["unlock", "up"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "lamp", say: "lamp", options: ["lemon", "lamp"], ans: 1 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "giraffe", w: "giraffe" }, { art: "lemon", w: "lemon" }, { art: "lion", w: "lion" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "boy", label: "boy", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "leaf", label: "lion", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "cage", label: "cage", ans: true },
      { type: "count", prompt: "عُدّ السلاحف واختر الرقم", art: "turtle", n: 6 },
      { type: "count", prompt: "عُدّ الكرات واختر الرقم", art: "ball", n: 6 },
      { type: "count", prompt: "عُدّ القطط واختر الرقم", art: "cat", n: 10 },
      { type: "count", prompt: "عُدّ العصافير واختر الرقم", art: "bird", n: 7 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "umbrella", word: "umbrella", idx: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "jellyfish", word: "jellyfish", idx: 4 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "banana", word: "banana", idx: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "tiger", word: "tiger", idx: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Where is the monkey?" }
    ]
  },

};

