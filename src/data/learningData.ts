/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LetterItem, NumberItem, ColorItem, ShapeItem, QuizQuestion } from '../types';

// ==========================================
// 1. مركز التكوين ومسارات الوسائط المتعددة (Assets Paths Container)
// ==========================================
// تم تجميع جميع مسارات الصور، الأصوات، والفيديوهات هنا لتسهيل تعديلها لاحقاً في فيجوال ستوديو
export const MULTIMEDIA_ASSETS = {
  // المؤثرات الصوتية (يمكن استبدال هذه الروابط بملفات mp3 محلية في مجلد public)
  soundEffects: {
    click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-84.wav', // صوت نقرة خفيف
    success: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-84.wav', // صوت إجابة صحيحة (Tada/Cheer)
    fail: 'https://assets.mixkit.co/active_storage/sfx/2572/2572-84.wav', // صوت محاولة أخرى (Buzzer/Wrong)
    sparkle: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-84.wav', // صوت بريق حركي دافئ
    starReveal: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-84.wav',
  },
  // فيديوهات اليوتيوب التعليمية للأطفال (روابط تضمين Embed آمنة وممتازة)
  videoTutorials: {
    // فيديو أغنية الحروف العربية التفاعلية للأطفال
    arabicLetters: 'https://www.youtube.com/embed/JFF_NK90pys',
    // فيديو تعلم الأرقام العربية البسيطة للأطفال مع النطق
    numbersSong: 'https://www.youtube.com/embed/jZEfFe9qrxE'
  },
  // الصور والشخصيات التوجيهية
  avatars: {
    // شخصية كرتونية مساعدة للترحيب بالطفل
    welcomeRobot: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&auto=format&fit=crop&q=80', // روبوت كرتوني مبهج
    happyKid: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400&auto=format&fit=crop&q=80', // طفل مبتسم للتعلم
  }
};

// ==========================================
// 2. الحروف العربية التفاعلية ومثال لكل حرف
// ==========================================
export const LETTERS_DATA: LetterItem[] = [
  {
    id: 'l1',
    letter: 'أ',
    word: 'أرْنَب',
    image: '🐇',
    voiceText: 'ألف.. أرنب.. ألِف أرنبٌ يقفز ويلعب',
    color: 'bg-rose-100 hover:bg-rose-200',
    borderColor: 'border-rose-400',
    textColor: 'text-rose-600',
    exampleSentence: 'الأرنب الصغير يحب أكل الجزر اللذيذ'
  },
  {
    id: 'l2',
    letter: 'ب',
    word: 'بَطَّة',
    image: '🦆',
    voiceText: 'باء.. بطة.. باء بطة تسبح في الماء',
    color: 'bg-amber-100 hover:bg-amber-200',
    borderColor: 'border-amber-400',
    textColor: 'text-amber-600',
    exampleSentence: 'البطة الصفراء تسبح في البحيرة بسعادة'
  },
  {
    id: 'l3',
    letter: 'ت',
    word: 'تُفَّاحَة',
    image: '🍎',
    voiceText: 'تاء.. تفاحة.. تاء تفاحة حمراء لذيذة',
    color: 'bg-emerald-100 hover:bg-emerald-200',
    borderColor: 'border-emerald-400',
    textColor: 'text-emerald-600',
    exampleSentence: 'آكل تفاحاً طازجاً كل يوم لأكون قوياً'
  },
  {
    id: 'l4',
    letter: 'ث',
    word: 'ثَعْلَب',
    image: '🦊',
    voiceText: 'ثاء.. ثعلب.. ثاء ثعلب ذكي ولطيف',
    color: 'bg-orange-100 hover:bg-orange-200',
    borderColor: 'border-orange-400',
    textColor: 'text-orange-600',
    exampleSentence: 'الثعلب الذكي يبحث عن طعامه في الغابة'
  },
  {
    id: 'l5',
    letter: 'ج',
    word: 'جَمَل',
    image: '🐪',
    voiceText: 'جيم.. جمل.. جيم جمل سفينة الصحراء',
    color: 'bg-yellow-100 hover:bg-yellow-200',
    borderColor: 'border-yellow-400',
    textColor: 'text-yellow-600',
    exampleSentence: 'الجمل يعيش في الصحراء الواسعة ويتحمل العطش'
  },
  {
    id: 'l6',
    letter: 'ح',
    word: 'حِصَان',
    image: '🐎',
    voiceText: 'حاء.. حصان.. حاء حصان سريع يجري في السهول',
    color: 'bg-sky-100 hover:bg-sky-200',
    borderColor: 'border-sky-400',
    textColor: 'text-sky-600',
    exampleSentence: 'الحصان العربي سريع جداً ويحب الحقول الخضراء'
  },
  {
    id: 'l7',
    letter: 'خ',
    word: 'خَرُوف',
    image: '🐑',
    voiceText: 'خاء.. خروف.. خاء خروف يمشي في المزرعة',
    color: 'bg-violet-100 hover:bg-violet-200',
    borderColor: 'border-violet-400',
    textColor: 'text-violet-600',
    exampleSentence: 'الخروف يمتلك صوفاً دافئاً وجميلاً'
  },
  {
    id: 'l8',
    letter: 'د',
    word: 'دُلْفِين',
    image: '🐬',
    voiceText: 'دال.. دلفين.. دال دلفين لطيف يحب الأطفال',
    color: 'bg-cyan-100 hover:bg-cyan-200',
    borderColor: 'border-cyan-400',
    textColor: 'text-cyan-600',
    exampleSentence: 'الدلفين الذكي يسبح في المحيط ويقفز عالياً'
  },
  {
    id: 'l9',
    letter: 'ر',
    word: 'رُمَّان',
    image: '🍎',
    voiceText: 'راء.. رمان.. راء رمانة مليئة بالحبات الحمراء',
    color: 'bg-pink-100 hover:bg-pink-200',
    borderColor: 'border-pink-400',
    textColor: 'text-pink-600',
    exampleSentence: 'الرمان فاكهة مفيدة وطعمها حلو وحامض'
  },
  {
    id: 'l10',
    letter: 'ز',
    word: 'زَرَافَة',
    image: '🦒',
    voiceText: 'زاي.. زرافة.. زاي زرافة رقبتها طويلة جداً',
    color: 'bg-amber-100 hover:bg-amber-200',
    borderColor: 'border-amber-400',
    textColor: 'text-amber-700',
    exampleSentence: 'الزرافة تأكل الأوراق من قمم الأشجار العالية'
  },
  {
    id: 'l11',
    letter: 'س',
    word: 'سَمَكَة',
    image: '🐟',
    voiceText: 'سين.. سمكة.. سين سمكة ملونة تسبح بمهارة',
    color: 'bg-blue-100 hover:bg-blue-200',
    borderColor: 'border-blue-400',
    textColor: 'text-blue-600',
    exampleSentence: 'السمكة تتنفس تحت الماء وجمالها يزين البحار'
  },
  {
    id: 'l12',
    letter: 'ش',
    word: 'شَمْس',
    image: '☀️',
    voiceText: 'شين.. شمس.. شين شمس تشرق بالدفء والضوء',
    color: 'bg-orange-100 hover:bg-orange-200',
    borderColor: 'border-orange-300',
    textColor: 'text-orange-500',
    exampleSentence: 'الشمس تشرق صباحاً لتنير لنا الدنيا اللطيفة'
  },
  {
    id: 'l13',
    letter: 'ص',
    word: 'صَقْر',
    image: '🦅',
    voiceText: 'صاد.. صقر.. صاد صقر يطير عالياً في السماء بقوة',
    color: 'bg-indigo-100 hover:bg-indigo-200',
    borderColor: 'border-indigo-400',
    textColor: 'text-indigo-600',
    exampleSentence: 'الصقر طائر قوي ذو نظر ثاقب يطير فوق الجبال'
  },
  {
    id: 'l14',
    letter: 'ط',
    word: 'طَائِرَة',
    image: '✈️',
    voiceText: 'طاء.. طائرة.. طاء طائرة تسافر وتحلق في الفضاء',
    color: 'bg-teal-100 hover:bg-teal-200',
    borderColor: 'border-teal-400',
    textColor: 'text-teal-600',
    exampleSentence: 'طارت الطائرة البيضاء عالياً بين السحب الجميلة'
  },
  {
    id: 'l15',
    letter: 'ع',
    word: 'عُصْفُور',
    image: '🐦',
    voiceText: 'عين.. عصفور.. عين عصفور يغرد بصوت عذب',
    color: 'bg-lime-100 hover:bg-lime-200',
    borderColor: 'border-lime-400',
    textColor: 'text-lime-600',
    exampleSentence: 'يقف العصفور الصغير على غصن الشجرة ويغرد بنشاط'
  },
  {
    id: 'l16',
    letter: 'ف',
    word: 'فِيل',
    image: '🐘',
    voiceText: 'فاء.. فيل.. فاء فيل ضخم خرطومه طويل',
    color: 'bg-slate-100 hover:bg-slate-200',
    borderColor: 'border-slate-400',
    textColor: 'text-slate-600',
    exampleSentence: 'الفيل اللطيف يحب اللعب بالماء ويرش أصدقاءه'
  },
  {
    id: 'l17',
    letter: 'ق',
    word: 'قِرْد',
    image: '🐒',
    voiceText: 'قاف.. قرد.. قاف قرد ذكي يحب الموز السكري',
    color: 'bg-amber-100 hover:bg-amber-200',
    borderColor: 'border-amber-400',
    textColor: 'text-amber-800',
    exampleSentence: 'القرد الشقي يتسلق الأشجار بخفة ومرح كبير'
  },
  {
    id: 'l18',
    letter: 'م',
    word: 'مَوْز',
    image: '🍌',
    voiceText: 'ميم.. موز.. ميم موز حلو وطبيعي ومغذي',
    color: 'bg-yellow-50 hover:bg-yellow-150',
    borderColor: 'border-yellow-300',
    textColor: 'text-yellow-600',
    exampleSentence: 'الموز طعام شهي يعطينا الطاقة والقوة لنلعب'
  },
  {
    id: 'l19',
    letter: 'ن',
    word: 'نِمْر',
    image: '🐯',
    voiceText: 'نون.. نمر.. نون نمر سريع يركض في الغابة الساحرة',
    color: 'bg-orange-50 hover:bg-orange-100',
    borderColor: 'border-orange-400',
    textColor: 'text-orange-700',
    exampleSentence: 'النمر ذو فراء مخطط جميل وهو سريع جداً في الحقول'
  },
  {
    id: 'l20',
    letter: 'هـ',
    word: 'هِلَال',
    image: '🌙',
    voiceText: 'هاء.. هلال.. هاء هلال يزين سماء الليل الصافية',
    color: 'bg-indigo-50 hover:bg-indigo-100',
    borderColor: 'border-indigo-300',
    textColor: 'text-indigo-500',
    exampleSentence: 'نرى الهلال الجميل في بداية الشهر الهجري في السماء'
  },
  {
    id: 'l21',
    letter: 'و',
    word: 'وَرْدَة',
    image: '🌹',
    voiceText: 'واو.. وردة.. واو وردة تفوح بالرائحة الذكية',
    color: 'bg-red-50 hover:bg-red-100',
    borderColor: 'border-red-300',
    textColor: 'text-red-500',
    exampleSentence: 'الوردة الحمراء تتفتح في حديقتنا ونسقيها بالماء'
  },
  {
    id: 'l22',
    letter: 'ي',
    word: 'يَد',
    image: '✋',
    voiceText: 'ياء.. يد.. ياء يد أكتب بها وأرسم بها أحلامي',
    color: 'bg-purple-100 hover:bg-purple-200',
    borderColor: 'border-purple-300',
    textColor: 'text-purple-600',
    exampleSentence: 'أغسل يدي بالماء والصابون لتظل نظيفة وخالية من الجراثيم'
  }
];

// ==========================================
// 3. الأرقام من 1 إلى 10 والتفاصيل التفاعلية
// ==========================================
export const NUMBERS_DATA: NumberItem[] = [
  {
    id: 'n1',
    numberValue: 1,
    arabicNumeral: '١',
    word: 'وَاحِد',
    voiceText: 'واحد.. رقم واحد.. نجمة واحدة تلمع',
    color: 'bg-red-100 hover:bg-red-200',
    textColor: 'text-red-600'
  },
  {
    id: 'n2',
    numberValue: 2,
    arabicNumeral: '٢',
    word: 'اِثْنَان',
    voiceText: 'اثنان.. رقم اثنان.. نجمتان لطيفتان',
    color: 'bg-orange-100 hover:bg-orange-200',
    textColor: 'text-orange-600'
  },
  {
    id: 'n3',
    numberValue: 3,
    arabicNumeral: '٣',
    word: 'ثَلَاثَة',
    voiceText: 'ثلاثة.. رقم ثلاثة.. ثلاث نجمات مضيئة',
    color: 'bg-yellow-105 bg-amber-100 hover:bg-amber-200',
    textColor: 'text-amber-600'
  },
  {
    id: 'n4',
    numberValue: 4,
    arabicNumeral: '٤',
    word: 'أَرْبَعَة',
    voiceText: 'أربعة.. رقم أربعة.. أربع نجمات رائعة',
    color: 'bg-emerald-100 hover:bg-emerald-200',
    textColor: 'text-emerald-600'
  },
  {
    id: 'n5',
    numberValue: 5,
    arabicNumeral: '٥',
    word: 'خَمْسَة',
    voiceText: 'خمسة.. رقم خمسة.. خمس نجمات ذهبية',
    color: 'bg-teal-100 hover:bg-teal-200',
    textColor: 'text-teal-600'
  },
  {
    id: 'n6',
    numberValue: 6,
    arabicNumeral: '٦',
    word: 'سِتَّة',
    voiceText: 'ستة.. رقم ستة.. ست نجمات جميلة',
    color: 'bg-sky-100 hover:bg-sky-200',
    textColor: 'text-sky-600'
  },
  {
    id: 'n7',
    numberValue: 7,
    arabicNumeral: '٧',
    word: 'سَبْعَة',
    voiceText: 'سبعة.. رقم سبعة.. سبع نجمات سعيدة',
    color: 'bg-blue-105 bg-indigo-100 hover:bg-indigo-200',
    textColor: 'text-indigo-600'
  },
  {
    id: 'n8',
    numberValue: 8,
    arabicNumeral: '٨',
    word: 'ثَمَانِيَة',
    voiceText: 'ثمانية.. رقم ثمانية.. ثماني نجمات ساطعة',
    color: 'bg-purple-105 bg-purple-100 hover:bg-purple-200',
    textColor: 'text-purple-600'
  },
  {
    id: 'n9',
    numberValue: 9,
    arabicNumeral: '٩',
    word: 'تِسْعَة',
    voiceText: 'تسعة.. رقم تسعة.. تسعة نجمات متلألئة',
    color: 'bg-pink-100 hover:bg-pink-200',
    textColor: 'text-pink-600'
  },
  {
    id: 'n10',
    numberValue: 10,
    arabicNumeral: '١٠',
    word: 'عَشَرَة',
    voiceText: 'عشرة.. رقم عشرة.. عشرة نجمات براقة ممتازة',
    color: 'bg-violet-100 hover:bg-violet-200',
    textColor: 'text-violet-600'
  }
];

// ==========================================
// 4. الألوف والألوان الأساسية المبهجة
// ==========================================
export const COLORS_DATA: ColorItem[] = [
  {
    id: 'c1',
    name: 'أحمر',
    hex: '#EF4444',
    voiceText: 'اللون الأحمر.. لون مبهج مثل الفراولة الناضجة والتفاح اللذيذ',
    colorClass: 'bg-red-500',
    textColor: 'text-red-500',
    exampleObject: 'تفاحة حمراء',
    emoji: '🍎'
  },
  {
    id: 'c2',
    name: 'أزرق',
    hex: '#3B82F6',
    voiceText: 'اللون الأزرق.. هادئ وجميل مثل سماء الصيف الصافية ومياه البحر العميقة',
    colorClass: 'bg-blue-500',
    textColor: 'text-blue-500',
    exampleObject: 'بحر واسع وسماء صافية',
    emoji: '🐳'
  },
  {
    id: 'c3',
    name: 'أصفر',
    hex: '#EAB308',
    voiceText: 'اللون الأصفر.. ساطع كشعاع الشمس الذهبي والموز اللذيذ والكتكوت الصغير',
    colorClass: 'bg-yellow-500',
    textColor: 'text-yellow-600',
    exampleObject: 'شمس دافئة وليمون حامض',
    emoji: '☀️'
  },
  {
    id: 'c4',
    name: 'أخضر',
    hex: '#22C55E',
    voiceText: 'اللون الأخضر.. لون الحياة والمزارع والأشجار المورقة والعنب الحلو',
    colorClass: 'bg-emerald-550 bg-green-500',
    textColor: 'text-green-650 text-emerald-600',
    exampleObject: 'شجرة خضراء وورقة نبات',
    emoji: '🌳'
  },
  {
    id: 'c5',
    name: 'برتقالي',
    hex: '#F97316',
    voiceText: 'اللون البرتقالي.. منشط وجميل مثل ثمرة البرتقال المليئة بالفيتامينات وحيوان النمر السريع',
    colorClass: 'bg-orange-500',
    textColor: 'text-orange-500',
    exampleObject: 'برتقالة مفيدة وجزرة مقرمشة',
    emoji: '🍊'
  },
  {
    id: 'c6',
    name: 'بنفسجي',
    hex: '#A855F7',
    voiceText: 'اللون البنفسجي.. لون الإبداع والأناقة كـ الأزهار الفواحة والعنب الناضج',
    colorClass: 'bg-purple-500',
    textColor: 'text-purple-500',
    exampleObject: 'عنب بنفسجي حلو وأزهار جميلة',
    emoji: '🍇'
  },
  {
    id: 'c7',
    name: 'وردي',
    hex: '#EC4899',
    voiceText: 'اللون الوردي.. لون لطيف وهادئ كالحلويات اللذيذة وأزهار طيور الفلامنجو الوردية',
    colorClass: 'bg-pink-500',
    textColor: 'text-pink-500',
    exampleObject: 'وردة وردية عطرة وحلوى الخطمي',
    emoji: '🌸'
  }
];

// ==========================================
// 5. الأشكال الهندسية وخصائصها المبسطة
// ==========================================
export const SHAPES_DATA: ShapeItem[] = [
  {
    id: 's1',
    name: 'دائرة',
    description: 'الدائرة هي شكل دائري ومنحنٍ رائع، ليس لها أي زوايا أو خطوط مستقيمة! تشبه عجلات السيارة الكبيرة وقرص الشمس والبيتزا الساخنة.',
    voiceText: 'دائرة.. شكل منحنٍ ليس له زوايا أبداً',
    color: 'bg-rose-100 hover:bg-rose-200 border-rose-400',
    textColor: 'text-rose-600',
    svgType: 'circle'
  },
  {
    id: 's2',
    name: 'مربع',
    description: 'المربع شكل هندسي رائع وله أربعة أضلاع متساوية تماماً في الطول، وله أربع زوايا قائمة! يشبه النوافذ الجميلة، وصندوق الهدايا الذي تحبه.',
    voiceText: 'مربع.. له أربعة أضلاع متساوية وأربع زوايا',
    color: 'bg-teal-100 hover:bg-teal-200 border-teal-400',
    textColor: 'text-teal-600',
    svgType: 'square'
  },
  {
    id: 's3',
    name: 'مثلث',
    description: 'المثلث هو شكل رائع ومميز، يمتلك ثلاثة أضلاع وثلاث زوايا فقط! يشبه شريحة الجبن اللذيذة، وقطع البطيخ الصيفية، وسقف الكوخ الصغير.',
    voiceText: 'مثلث.. يتميز بثلاثة أضلاع وثلاث زوايا قوية',
    color: 'bg-amber-100 hover:bg-amber-200 border-amber-400',
    textColor: 'text-amber-600',
    svgType: 'triangle'
  },
  {
    id: 's4',
    name: 'مستطيل',
    description: 'المستطيل يشبه المربع ولكن ضلعين متقابلين فيه طويلان والآخرين قصيران، وله 4 أضلاع! يشبه الباب الخشبي لمنزلك، والشاشة التي تشاهد عليها ألعابك.',
    voiceText: 'مستطيل.. له أربعة أضلاع، كل ضلعين متقابلين متساويان',
    color: 'bg-sky-100 hover:bg-sky-200 border-sky-400',
    textColor: 'text-sky-600',
    svgType: 'rectangle'
  },
  {
    id: 's5',
    name: 'نجمة',
    description: 'النجمة شكل ساطع وبراق للغاية يحتوي على خمسة رؤوس تلمع في السماء العالية! مثل النجمات التي تظهر ليلاً ومثل وسام التميز الذي تستحقه لإجاباتك الذكية.',
    voiceText: 'نجمة عريضة متلألئة في السماء لتكافئك',
    color: 'bg-violet-100 hover:bg-violet-200 border-violet-400',
    textColor: 'text-violet-600',
    svgType: 'star'
  }
];

// ==========================================
// 6. أسئلة اللعبة التفاعلية (Quiz Questions)
// ==========================================
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'letter',
    questionText: 'ما هو الحرف الذي تبدأ به كلمة "أسَـد"؟',
    questionVoiceText: 'ما هو الحرف الذي تبدأ به كلمة أسد؟',
    options: ['ب', 'ت', 'أ'],
    correctAnswer: 'أ',
    visualHint: '🦁',
    visualHintType: 'emoji'
  },
  {
    id: 'q2',
    type: 'number',
    questionText: 'كم عدد النجمات التي تظهر أمامك؟ ⭐ ⭐ ⭐',
    questionVoiceText: 'كم عدد النجمات التي تظهر أمامك؟ اعد معي واحد اثنان ثلاثة',
    options: ['٢', '٣', '٥'],
    correctAnswer: '٣',
    visualHint: '⭐⭐⭐',
    visualHintType: 'text'
  },
  {
    id: 'q3',
    type: 'color',
    questionText: 'ما لون التفاحة الشهية في الصورة والحديقة؟ 🍎',
    questionVoiceText: 'ما لون التفاحة الشهية في الصورة؟',
    options: ['أزرق', 'أخضر', 'أحمر'],
    correctAnswer: 'أحمر',
    visualHint: '#EF4444',
    visualHintType: 'color'
  },
  {
    id: 'q4',
    type: 'shape',
    questionText: 'شكل هندسي دائري ومُنحنٍ، ليس له أي زوايا على الإطلاق.. ما هو؟',
    questionVoiceText: 'شكل هندسي دائري ومُنحنٍ، ليس له أي زوايا على الإطلاق.. ما هو؟',
    options: ['مربع', 'دائرة', 'مثلث'],
    correctAnswer: 'دائرة',
    visualHint: '🔴',
    visualHintType: 'emoji'
  },
  {
    id: 'q5',
    type: 'letter',
    questionText: 'أي حيوان تبدأ اسمه بحرف "بـ"؟',
    questionVoiceText: 'أي حيوان تبدأ اسمه بحرف ب؟',
    options: ['فيل 🐘', 'بطة 🦆', 'أسد 🦁'],
    correctAnswer: 'بطة 🦆',
    visualHint: '🦆',
    visualHintType: 'emoji'
  },
  {
    id: 'q6',
    type: 'number',
    questionText: 'الرقم "خمسة" يكتب باللغة العربية كالتالي.. فما هو رمزه؟',
    questionVoiceText: 'الرقم خمسة يكتب باللغة العربية كالتالي فما هو رمزه؟',
    options: ['٤', '٥', '٦'],
    correctAnswer: '٥',
    visualHint: '🖐️',
    visualHintType: 'emoji'
  },
  {
    id: 'q7',
    type: 'color',
    questionText: 'ما لون مياه الـبحار وموجاتها؟ 🌊',
    questionVoiceText: 'ما لون مياه البحار وموجاتها الجميلة؟',
    options: ['أزرق', 'أصفر', 'برتقالي'],
    correctAnswer: 'أزرق',
    visualHint: '#3B82F6',
    visualHintType: 'color'
  },
  {
    id: 'q8',
    type: 'shape',
    questionText: 'شكل صندوق الهدايا والنافذة المتساوية الأضلاع هو..',
    questionVoiceText: 'شكل صندوق الهدايا والنافذة المتساوية الأضلاع هو..',
    options: ['مثلث', 'مستطيل', 'مربع'],
    correctAnswer: 'مربع',
    visualHint: '📦',
    visualHintType: 'emoji'
  },
  {
    id: 'q9',
    type: 'letter',
    questionText: 'ما هو الحرف الذي تبدأ به كلمة "مَـوز"؟ 🍌',
    questionVoiceText: 'ما هو الحرف الذي تبدأ به كلمة موز؟',
    options: ['م', 'ن', 'ي'],
    correctAnswer: 'م',
    visualHint: '🍌',
    visualHintType: 'emoji'
  },
  {
    id: 'q10',
    type: 'number',
    questionText: 'كم عدد النجمات التي تراها هنا؟ ⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐',
    questionVoiceText: 'كم عدد النجمات التي تراها هنا؟ عد معي حتى عشرة',
    options: ['٨', '٩', '١٠'],
    correctAnswer: '١٠',
    visualHint: '⭐',
    visualHintType: 'emoji'
  }
];
