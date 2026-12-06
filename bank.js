/* ============================================================
   التقييمات — the question bank
   Built from the revision guide's general sample tests (7 to 21).
   Every picture is ours; every question is in our own design.
   ============================================================ */

const BANK = {
  en: "Assessments", ar: "التقييمات",
  note: "أسئلة المراجعة العامة · كل تدريب مثل اختبار صغير",
  groups: [
  {
    id: "b7", n: 7, en: "Sample Test 7", ar: "تدريب 7", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 7",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "nurse", say: "nurse", options: ["nail", "nurse"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "ink", say: "ink", options: ["ink", "insect"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "jacket", say: "jacket", options: ["jacket", "jar"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "key", w: "key" }, { art: "father", w: "father" }, { art: "butterfly", w: "butterfly" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "mouse", label: "mouse", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "door", label: "gloves", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "triangle", label: "triangle", ans: true },
      { type: "count", prompt: "عُدّ المربعات واختر الرقم", art: "square", n: 5 },
      { type: "count", prompt: "عُدّ المراوح واختر الرقم", art: "fan", n: 2 },
      { type: "count", prompt: "عُدّ النجمة واختر الرقم", art: "star", n: 10 },
      { type: "count", prompt: "عُدّ الملاعق واختر الرقم", art: "spoon", n: 7 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "door", word: "door", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "elbow", word: "elbow", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "teacher", word: "teacher", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "colorBlue", word: "blue", idx: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "This is my mother." }
    ]
  }
  ,{
    id: "b8", n: 8, en: "Sample Test 8", ar: "تدريب 8", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 8",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "potato", say: "potato", options: ["pizza", "potato"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "fork", say: "fork", options: ["fork", "fan"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "king", say: "king", options: ["king", "kite"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "spider", w: "spider" }, { art: "standUp", w: "stand up" }, { art: "tongue", w: "tongue" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "cow", label: "cow", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "tiger", label: "horse", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "brother", label: "brother", ans: true },
      { type: "count", prompt: "عُدّ الأشجار واختر الرقم", art: "tree", n: 1 },
      { type: "count", prompt: "عُدّ العصافير واختر الرقم", art: "bird", n: 6 },
      { type: "count", prompt: "عُدّ الأولاد واختر الرقم", art: "boy", n: 3 },
      { type: "count", prompt: "عُدّ التفاحات واختر الرقم", art: "apple", n: 7 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "rocket", word: "rocket", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "touch", word: "touch", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "bag", word: "bag", idx: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "carrot", word: "carrot", idx: 2 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The elephant is big." }
    ]
  }
  ,{
    id: "b9", n: 9, en: "Sample Test 9", ar: "تدريب 9", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 9",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "grapes", say: "grapes", options: ["goat", "grapes"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "panda", say: "panda", options: ["panda", "pizza"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "leaf", say: "leaf", options: ["leaf", "lemon"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "hat", w: "hat" }, { art: "turtle", w: "turtle" }, { art: "arm", w: "arm" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "toes", label: "toes", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "hair", label: "nose", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "fish", label: "fish", ans: true },
      { type: "count", prompt: "عُدّ العصافير واختر الرقم", art: "bird", n: 4 },
      { type: "count", prompt: "عُدّ الأقلام واختر الرقم", art: "pencil", n: 6 },
      { type: "count", prompt: "عُدّ السيارات واختر الرقم", art: "car", n: 6 },
      { type: "count", prompt: "عُدّ الأُذُنَين واختر الرقم", art: "ears", n: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "cake", word: "cake", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "boy", word: "boy", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "garden", word: "garden", idx: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "rectangle", word: "rectangle", idx: 3 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "There are 3 bees." }
    ]
  }
  ,{
    id: "b10", n: 10, en: "Sample Test 10", ar: "تدريب 10", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 10",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "table", say: "table", options: ["tree", "table"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "neck", say: "neck", options: ["neck", "nose"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "cup", say: "cup", options: ["cup", "cat"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "elephant", w: "elephant" }, { art: "sky", w: "sky" }, { art: "colorYellow", w: "yellow" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "axe", label: "axe", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "egg", label: "fish", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "giraffe", label: "giraffe", ans: true },
      { type: "count", prompt: "عُدّ القَدَمَين واختر الرقم", art: "foot", n: 2 },
      { type: "count", prompt: "عُدّ الفراشات واختر الرقم", art: "butterfly", n: 7 },
      { type: "count", prompt: "عُدّ البقرات واختر الرقم", art: "cow", n: 4 },
      { type: "count", prompt: "عُدّ الأقلام واختر الرقم", art: "pencil", n: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "board", word: "board", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "count9", word: "nine", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "mango", word: "mango", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "octopus", word: "octopus", idx: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The grass is green." }
    ]
  }
  ,{
    id: "b11", n: 11, en: "Sample Test 11", ar: "تدريب 11", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 11",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "up", say: "up", options: ["up", "under"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "gloves", say: "gloves", options: ["gloves", "guitar"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "spoon", say: "spoon", options: ["spider", "spoon"], ans: 1 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "family", w: "family" }, { art: "colorRed", w: "red" }, { art: "triangle", w: "triangle" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "play", label: "play", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "jacket", label: "jeans", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "count8", label: "eight", ans: true },
      { type: "count", prompt: "عُدّ الأسهم واختر الرقم", art: "arrow", n: 6 },
      { type: "count", prompt: "عُدّ الدوائر الحمراء واختر الرقم", art: "colorRed", n: 3 },
      { type: "count", prompt: "عُدّ البقرات واختر الرقم", art: "cow", n: 6 },
      { type: "count", prompt: "عُدّ الزرافات واختر الرقم", art: "giraffe", n: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "duck", word: "duck", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "eggplant", word: "eggplant", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "grandmother", word: "grandmother", idx: 5 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "pencil", word: "pencil", idx: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Open your book." }
    ]
  }
  ,{
    id: "b12", n: 12, en: "Sample Test 12", ar: "تدريب 12", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 12",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "monkey", say: "monkey", options: ["monkey", "mouse"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "tomato", say: "tomato", options: ["tiger", "tomato"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "arrow", say: "arrow", options: ["arrow", "axe"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "flower", w: "flower" }, { art: "pizza", w: "pizza" }, { art: "fox", w: "fox" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "ant", label: "big", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "lion", label: "snake", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "chair", label: "chair", ans: true },
      { type: "count", prompt: "عُدّ الزهور واختر الرقم", art: "flower", n: 10 },
      { type: "count", prompt: "عُدّ المربعات واختر الرقم", art: "square", n: 3 },
      { type: "count", prompt: "عُدّ الكتب واختر الرقم", art: "book", n: 6 },
      { type: "count", prompt: "عُدّ التفاحات واختر الرقم", art: "apple", n: 6 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "colorGreen", word: "green", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "butterfly", word: "butterfly", idx: 5 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "kite", word: "kite", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "eyes", word: "eye", idx: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "We love the jungle!" }
    ]
  }
  ,{
    id: "b13", n: 13, en: "Sample Test 13", ar: "تدريب 13", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 13",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "banana", say: "banana", options: ["boy", "banana"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "jam", say: "jam", options: ["jam", "jeans"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "ostrich", say: "ostrich", options: ["ostrich", "olive"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "horse", w: "horse" }, { art: "doll", w: "doll" }, { art: "sister", w: "sister" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "square", label: "circle", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "sun", label: "moon", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "umbrella", label: "umbrella", ans: true },
      { type: "count", prompt: "عُدّ الطيور واختر الرقم", art: "bird", n: 5 },
      { type: "count", prompt: "عُدّ الأشجار واختر الرقم", art: "tree", n: 3 },
      { type: "count", prompt: "عُدّ الأرانب واختر الرقم", art: "rabbit", n: 8 },
      { type: "count", prompt: "عُدّ النمرَين واختر الرقم", art: "tiger", n: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "friends", word: "friends", idx: 4 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "robot", word: "robot", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "mouth", word: "mouth", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "lunch", word: "lunch", idx: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "I have 2 ears." }
    ]
  }
  ,{
    id: "b14", n: 14, en: "Sample Test 14", ar: "تدريب 14", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 14",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "drum", say: "drum", options: ["door", "drum"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "ring", say: "ring", options: ["ring", "rocket"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "car", say: "car", options: ["car", "cat"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "spider", w: "spider" }, { art: "hand", w: "hands" }, { art: "octopus", w: "octopus" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "cage", label: "cage", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "board", label: "couch", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "sitDown", label: "sit down", ans: true },
      { type: "count", prompt: "عُدّ الدعاسيق واختر الرقم", art: "ladybug", n: 4 },
      { type: "count", prompt: "عُدّ المسامير واختر الرقم", art: "nail", n: 8 },
      { type: "count", prompt: "عُدّ الأشجار واختر الرقم", art: "tree", n: 10 },
      { type: "count", prompt: "عُدّ المفتاحَين واختر الرقم", art: "key", n: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "carrot", word: "carrot", idx: 5 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "foot", word: "feet", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "house", word: "house", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "colorYellow", word: "yellow", idx: 4 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "They are my parents." }
    ]
  }
  ,{
    id: "b15", n: 15, en: "Sample Test 15", ar: "تدريب 15", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 15",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "ill", say: "ill", options: ["ink", "ill"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "pencil", say: "pencil", options: ["parrot", "pencil"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "dog", say: "dog", options: ["dog", "duck"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "giraffe", w: "giraffe" }, { art: "brother", w: "brother" }, { art: "frog", w: "frog" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "girl", label: "girl", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "rabbit", label: "turtle", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "sky", label: "sky", ans: true },
      { type: "count", prompt: "عُدّ التفاحات واختر الرقم", art: "apple", n: 8 },
      { type: "count", prompt: "عُدّ القطة واختر الرقم", art: "cat", n: 1 },
      { type: "count", prompt: "عُدّ الأشجار واختر الرقم", art: "tree", n: 10 },
      { type: "count", prompt: "عُدّ الأكواب واختر الرقم", art: "cup", n: 4 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "tongue", word: "tongue", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "hello", word: "hello", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "colorBlue", word: "blue", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "snake", word: "snake", idx: 0 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "This is an ant." }
    ]
  }
  ,{
    id: "b16", n: 16, en: "Sample Test 16", ar: "تدريب 16", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 16",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "bird", say: "bird", options: ["bird", "ball"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "jellyfish", say: "jellyfish", options: ["jellyfish", "jar"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "nail", say: "nail", options: ["nail", "neck"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "rectangle", w: "rectangle" }, { art: "hair", w: "hair" }, { art: "teacher", w: "teacher" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "ears", label: "mouth", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "hat", label: "hat", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "tiger", label: "elephant", ans: false },
      { type: "count", prompt: "عُدّ القرود واختر الرقم", art: "monkey", n: 3 },
      { type: "count", prompt: "عُدّ الأشجار واختر الرقم", art: "tree", n: 7 },
      { type: "count", prompt: "عُدّ النجوم واختر الرقم", art: "star", n: 5 },
      { type: "count", prompt: "عُدّ السيارات واختر الرقم", art: "car", n: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "desk", word: "desk", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "smell", word: "smell", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "chicken", word: "chicken", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "leaf", word: "leaf", idx: 3 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Where is the dog ?" }
    ]
  }
  ,{
    id: "b17", n: 17, en: "Sample Test 17", ar: "تدريب 17", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 17",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "ant", say: "ant", options: ["ant", "apple"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "octopus", say: "octopus", options: ["ostrich", "octopus"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "rabbit", say: "rabbit", options: ["rabbit", "robot"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "triangle", w: "triangle" }, { art: "chair", w: "chair" }, { art: "elephant", w: "elephant" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "grapes", label: "grapes", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "mouth", label: "ear", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "panda", label: "parrot", ans: false },
      { type: "count", prompt: "عُدّ الأشجار واختر الرقم", art: "tree", n: 4 },
      { type: "count", prompt: "عُدّ النجوم واختر الرقم", art: "star", n: 8 },
      { type: "count", prompt: "عُدّ الزهرتَين واختر الرقم", art: "flower", n: 2 },
      { type: "count", prompt: "عُدّ التفاحات واختر الرقم", art: "apple", n: 5 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "horse", word: "horse", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "hand", word: "hand", idx: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "pencil", word: "pencil", idx: 4 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "grandmother", word: "grandmother", idx: 5 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Open your book." }
    ]
  }
  ,{
    id: "b18", n: 18, en: "Sample Test 18", ar: "تدريب 18", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 18",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "teacher", say: "teacher", options: ["tree", "teacher"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "spider", say: "spider", options: ["spoon", "spider"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "nail", say: "nail", options: ["nail", "nurse"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "butterfly", w: "butterfly" }, { art: "board", w: "board" }, { art: "house", w: "house" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "father", label: "mother", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "shakeHands", label: "shake hands", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "turtle", label: "cat", ans: false },
      { type: "count", prompt: "عُدّ الكلاب واختر الرقم", art: "dog", n: 7 },
      { type: "count", prompt: "عُدّ الطاولات واختر الرقم", art: "table", n: 3 },
      { type: "count", prompt: "عُدّ المربعات واختر الرقم", art: "square", n: 5 },
      { type: "count", prompt: "عُدّ الكرة واختر الرقم", art: "ball", n: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "snake", word: "snake", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "cow", word: "cow", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "colorYellow", word: "yellow", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "grass", word: "grass", idx: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "The flower is red." }
    ]
  }
  ,{
    id: "b19", n: 19, en: "Sample Test 19", ar: "تدريب 19", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 19",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "insect", say: "insect", options: ["insect", "ink"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "axe", say: "axe", options: ["arrow", "axe"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "bike", say: "bike", options: ["bike", "bird"], ans: 0 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "lunch", w: "lunch" }, { art: "monkey", w: "monkey" }, { art: "hair", w: "hair" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "count8", label: "seven", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "nose", label: "nose", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "colorBlue", label: "blue", ans: true },
      { type: "count", prompt: "عُدّ النجمة واختر الرقم", art: "star", n: 1 },
      { type: "count", prompt: "عُدّ الموز واختر الرقم", art: "banana", n: 6 },
      { type: "count", prompt: "عُدّ الفراشات واختر الرقم", art: "butterfly", n: 4 },
      { type: "count", prompt: "عُدّ الطيور واختر الرقم", art: "bird", n: 6 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "jellyfish", word: "jellyfish", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "square", word: "square", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "nurse", word: "nurse", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "play", word: "play", idx: 3 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "What's your name ?" }
    ]
  }
  ,{
    id: "b20", n: 20, en: "Sample Test 20", ar: "تدريب 20", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 20",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "gloves", say: "gloves", options: ["guitar", "gloves"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "doll", say: "doll", options: ["doll", "duck"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "sun", say: "sun", options: ["snake", "sun"], ans: 1 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "sitDown", w: "sit down" }, { art: "drum", w: "drum" }, { art: "taste", w: "taste" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "elbow", label: "elbow", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "olives", label: "apples", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "giraffe", label: "giraffe", ans: true },
      { type: "count", prompt: "عُدّ الأُذُنَين واختر الرقم", art: "ears", n: 2 },
      { type: "count", prompt: "عُدّ الخيول واختر الرقم", art: "horse", n: 8 },
      { type: "count", prompt: "عُدّ القطة واختر الرقم", art: "cat", n: 10 },
      { type: "count", prompt: "عُدّ الأقلام واختر الرقم", art: "pencil", n: 4 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "pizza", word: "pizza", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "apple", word: "apple", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "rectangle", word: "rectangle", idx: 2 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "door", word: "door", idx: 3 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "Where is the monkey ?" }
    ]
  }
  ,{
    id: "b21", n: 21, en: "Sample Test 21", ar: "تدريب 21", unit: 0, back: "#/bank",
    kicker: "التقييمات · تدريب 21",
    quiz: [
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "frog", say: "frog", options: ["frog", "fork"], ans: 0 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "king", say: "king", options: ["kite", "king"], ans: 1 },
      { type: "listenWord", prompt: "اسمع واختر الكلمة التي تسمعها", pic: "eggplant", say: "eggplant", options: ["egg", "eggplant"], ans: 1 },
      { type: "match", prompt: "صِل الكلمة بالصورة", pairs: [
          { art: "grandmother", w: "grandmother" }, { art: "key", w: "key" }, { art: "chicken", w: "chicken" } ] },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "cake", label: "cake", ans: true },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "goat", label: "cow", ans: false },
      { type: "tf", prompt: "هل الصورة تطابق الكلمة؟", art: "colorRed", label: "red", ans: true },
      { type: "count", prompt: "عُدّ القطارَين واختر الرقم", art: "train", n: 2 },
      { type: "count", prompt: "عُدّ النجوم واختر الرقم", art: "star", n: 7 },
      { type: "count", prompt: "عُدّ الطيور واختر الرقم", art: "bird", n: 4 },
      { type: "count", prompt: "عُدّ الضفادع واختر الرقم", art: "frog", n: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "kitchen", word: "kitchen", idx: 0 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "monkey", word: "monkey", idx: 3 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "fan", word: "fan", idx: 1 },
      { type: "missing", prompt: "اكتب الحرف الناقص", art: "eyes", word: "eye", idx: 1 },
      { type: "copy", prompt: "اكتب الجملة بإصبعك", sentence: "I have 1 mouth." }
    ]
  }
  ]
};
