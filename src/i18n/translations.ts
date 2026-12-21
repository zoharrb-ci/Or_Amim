import type {
  CameraMode,
  LanguageCode,
  LightingMode,
  LocalizedText,
  TextDirection,
  ThreeFaithsStation,
  UnityTokenId,
} from '../types';

export const LANGUAGE_DIRECTION: Record<LanguageCode, TextDirection> = {
  he: 'rtl',
  ar: 'rtl',
  en: 'ltr',
};

export const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  he: 'עברית',
  ar: 'العربية',
  en: 'English',
};

export const UI_TRANSLATIONS = {
  appTitle: {
    he: 'אור עמים: אריג האור וארבעת המוקדים',
    ar: 'نور الأمم: نسيج النور والمحطات الأربع',
    en: 'Light of Nations: Fabric of Light & Four Sanctuaries',
  },
  appShortTitle: {
    he: 'אור עמים',
    ar: 'نور الأمم',
    en: 'Light of Nations',
  },
  appSubtitle: {
    he: 'הכרת המסורת בחיבור ערכי, מאחד ודיאלוגי — באמצעות למידה מעוגנת גוף בקצב שלכם',
    ar: 'التعرّف على التراث عبر القيم الجامعة والحوار — بتعلّم جسدي هادئ بوتيرتكم',
    en: 'Discovering heritage through unifying, dialogic values — anchored in embodied learning',
  },
  ageTierLabel: {
    he: 'שכבת גיל',
    ar: 'الفئة العمرية',
    en: 'Age Tier',
  },
  languageLabel: {
    he: 'שפה',
    ar: 'اللغة',
    en: 'Language',
  },
  juniorMode: {
    he: 'צעירים (7–11)',
    ar: 'صغار (7–11)',
    en: 'Junior (7–11)',
  },
  explorerMode: {
    he: 'נוער ומבוגרים (12+)',
    ar: 'شباب وبالغون (12+)',
    en: 'Explorer (12+)',
  },
  openIntegrationGate: {
    he: 'פתיחת שער האחדות (אריג האור)',
    ar: 'فتح بوابة الوحدة (نسيج النور)',
    en: 'Open Shared Unity Gate (Fabric of Light)',
  },
  lockedGateHint: {
    he: 'השלימו לפחות 3 מוקדים (ועברו בדיקת כבוד) כדי לפתוח את שער האחדות',
    ar: 'أكملوا 3 محطات على الأقل (مع فحص الاحترام) لفتح بوابة الوحدة',
    en: 'Complete at least 3 stations (with RespectCheck) to unlock the Unity Gate',
  },
  journalSave: {
    he: 'שמירה ביומן המשותף',
    ar: 'حفظ في دفتر التأمل المشترك',
    en: 'Save to Shared Journal',
  },
  startJourney: {
    he: 'בואו נתחיל את המסע',
    ar: 'لنبدأ الرحلة',
    en: 'Start the Journey',
  },
  returnToWorld: {
    he: 'חזרה אל העולם התלת־ממדי',
    ar: 'العودة إلى العالم ثلاثي الأبعاد',
    en: 'Return to 3D World',
  },
  backToWelcome: {
    he: 'להתחלה',
    ar: 'البداية',
    en: 'Home',
  },
  guide: {
    he: 'מדריך',
    ar: 'الدليل',
    en: 'Guide',
  },
  femaleAvatar: {
    he: 'דמות נשית',
    ar: 'شخصية أنثى',
    en: 'Female Avatar',
  },
  maleAvatar: {
    he: 'דמות גברית',
    ar: 'شخصية ذكر',
    en: 'Male Avatar',
  },
  keysCollected: {
    he: 'מפתחות',
    ar: 'المفاتيح',
    en: 'Keys',
  },
  gateReady: {
    he: 'שער האחדות פתוח',
    ar: 'بوابة الوحدة مفتوحة',
    en: 'Unity Gate Open',
  },
  followGuide: {
    he: 'עקבו אחרי המדריך',
    ar: 'اتبع المرشد',
    en: 'Follow Guide',
  },
  followShort: {
    he: 'עקבו',
    ar: 'اتبع',
    en: 'Follow',
  },
  openGateShort: {
    he: 'שער האחדות',
    ar: 'بوابة الوحدة',
    en: 'Unity Gate',
  },
  mapTitle: {
    he: 'מפת ארבעת המוקדים והניווט',
    ar: 'خريطة المحطات الأربع والتنقل',
    en: 'Four Stations Navigation Map',
  },
  mapButton: {
    he: 'מפה',
    ar: 'الخريطة',
    en: 'Map',
  },
  hallButton: {
    he: 'היכל העדות',
    ar: 'قاعة الطوائف',
    en: 'Hall of Communities',
  },
  charactersButton: {
    he: 'דמויות (40)',
    ar: 'شخصيات (40)',
    en: 'Figures (40)',
  },
  dialogueButton: {
    he: 'שיח',
    ar: 'حوار',
    en: 'Dialogue',
  },
  galleryButton: {
    he: 'מקורות',
    ar: 'مصادر',
    en: 'Sources',
  },
  journalButton: {
    he: 'יומן',
    ar: 'اليومية',
    en: 'Journal',
  },
  adminButton: {
    he: 'מדדים',
    ar: 'إحصاءات',
    en: 'Insights',
  },
  reducedMotionLabel: {
    he: 'הפחתת תנועה',
    ar: 'تقليل الحركة',
    en: 'Reduced Motion',
  },
  hideDock: {
    he: 'הסתר סרגל',
    ar: 'إخفاء الشريط',
    en: 'Hide Dock',
  },
  showDock: {
    he: 'הצג סרגל',
    ar: 'إظهار الشريط',
    en: 'Show Dock',
  },
  completedStatus: {
    he: 'הושלם',
    ar: 'مكتمل',
    en: 'Completed',
  },
  pendingStatus: {
    he: 'ממתין',
    ar: 'قيد الانتظار',
    en: 'Pending',
  },
  unlockedStatus: {
    he: 'פתוח',
    ar: 'مفتوح',
    en: 'Unlocked',
  },
  lockedStatus: {
    he: 'נעול',
    ar: 'مغلق',
    en: 'Locked',
  },
  goToStation: {
    he: 'מעבר למוקד',
    ar: 'الانتقال إلى المحطة',
    en: 'Go to Station',
  },
  framingStory: {
    he: 'מסך פתיחה',
    ar: 'شاشة البداية',
    en: 'Intro Screen',
  },
  close: {
    he: 'סגירה',
    ar: 'إغلاق',
    en: 'Close',
  },
  printPdf: {
    he: 'הדפסה / PDF',
    ar: 'طباعة / PDF',
    en: 'Print / PDF',
  },
  copyAll: {
    he: 'העתקת טקסט',
    ar: 'نسخ النص',
    en: 'Copy Text',
  },
  journalTitle: {
    he: 'יומן הרפלקציה המשותף',
    ar: 'دفتر التأمل المشترك',
    en: 'Shared Reflection Journal',
  },
  journalEmpty: {
    he: 'אין עדיין רפלקציות שמורות. היכנסו לאחד מארבעת המוקדים ושמרו משפט או תובנה של אחדות.',
    ar: 'لا توجد تأملات محفوظة بعد. ادخلوا إحدى المحطات الأربع واحفظوا جملة أو فكرة للوحدة.',
    en: 'No reflections saved yet. Visit one of the four stations and record a unity insight.',
  },
  allFilter: {
    he: 'הכול',
    ar: 'الكل',
    en: 'All',
  },
  resetCamera: {
    he: 'איפוס זווית',
    ar: 'إعادة الزاوية',
    en: 'Reset View',
  },
} satisfies Record<string, LocalizedText>;

export const TOKEN_LABELS: Record<UnityTokenId, LocalizedText> = {
  stone_of_unity: {
    he: 'אבן האחדות',
    ar: 'حجر الوحدة',
    en: 'Stone of Unity',
  },
  dome_of_light: {
    he: 'כיפת האור',
    ar: 'قبة النور',
    en: 'Dome of Light',
  },
  candle_of_hope: {
    he: 'נר התקווה',
    ar: 'شمعة الرجاء',
    en: 'Candle of Hope',
  },
  stone_of_covenant: {
    he: 'אבן הברית',
    ar: 'حجر الميثاق',
    en: 'Stone of Covenant',
  },
};

export const CAMERA_LABELS_I18N: Record<CameraMode, LocalizedText> = {
  0: { he: 'גוף שלישי', ar: 'منظور ثالث', en: 'Third Person' },
  1: { he: 'מבט ראשון', ar: 'منظور أول', en: 'First Person' },
  2: { he: 'מבט על', ar: 'منظور علوي', en: 'Top View' },
};

export const LIGHTING_LABELS_I18N: Record<LightingMode, LocalizedText> = {
  0: { he: 'אור יום', ar: 'ضوء النهار', en: 'Daylight' },
  1: { he: 'שקיעה', ar: 'الغروب', en: 'Sunset' },
  2: { he: 'לילה', ar: 'الليل', en: 'Night' },
  3: { he: 'שחר', ar: 'الفجر', en: 'Dawn' },
};

export const WELCOME_CARDS_I18N: Array<{
  id: string;
  kicker: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
}> = [
  {
    id: 'dual_purpose',
    kicker: {
      he: 'מטרת למידה כפולה · מסורת ולמידה בגוף',
      ar: 'هدف مزدوج · التراث والتعلّم الجسدي',
      en: 'Dual Learning Goal · Heritage & Body',
    },
    title: {
      he: 'מכירים את המסורת, חשים אותה דרך הגוף',
      ar: 'نتعرّف إلى التراث ونعيشه عبر الجسد',
      en: 'Know the Tradition, Feel It Through the Body',
    },
    body: {
      he: 'ב„אור עמים” לומדים בשני מסלולים יחד: היכרות מכבדת עם מסורות, דמויות ומקומות קדושים בחיבור לערך מאחד ודיאלוגי — ולמידה מעוגנת גוף (האטה, קרקוע, התאמה וגבולות) בקצב אישי וללא לחץ.',
      ar: 'في «نور الأمم» نتعلّم بمسارين معاً: التعرّف المحترم على التقاليد والشخصيات والأماكن المقدسة بربطها بالقيم الجامعة — وتعلّم متجذّر في الجسد (تمهل، تجذّر، تناغم، وحدود) دون ضغط.',
      en: 'In Light of Nations two paths weave together: discovering traditions, figures, and sacred sites through unifying values — paired with gentle embodied learning (slowing down, grounding, attunement, boundaries) at your own pace.',
    },
  },
  {
    id: 'respect_and_mosaic',
    kicker: {
      he: '4 מוקדים · היכל העדות · פסיפס 10 קהילות',
      ar: '4 محطات · قاعة الطوائف · 10 مجتمعات',
      en: '4 Sanctuaries · Hall · 10-Community Mosaic',
    },
    title: {
      he: 'גלילת זמן מאוחדת וגבולות של כבוד',
      ar: 'لفافة زمنية موحّدة وحدود احترام',
      en: 'Unified Scroll of Time & Respectful Boundaries',
    },
    body: {
      he: 'סביב היכל העדות עומדים 4 מוקדים (בית המקדש, כיפת הסלע, כנסיית הקבר ומקאם נבי שועייב), ובגלילת הזמן החדשה מופיעות 10 קהילות. בכל מפגש נשמר כבוד לפרטיות דתית (ובמיוחד בעדה הדרוזית) — אין חובה להשלים הכול, כל צעד נספר.',
      ar: 'حول قاعة الطوائف أربع محطات رئيسية، وتعرض لفافة الزمن الجديدة عشر جماعات وتقاليد مع حفظ الخصوصية الدينية (ولا سيما لدى الموحّدين الدروز). لا يوجد إجبار على الإكمال — كل خطوة تُحتسب.',
      en: 'Four sanctuaries surround the Hall of Communities, and the rebuilt timeline mosaic weaves 10 communities together. Religious privacy (especially Druze) is fully honored. Nothing is forced — every step you choose counts.',
    },
  },
  {
    id: 'embodied_levels',
    kicker: {
      he: 'תרגול מדורג לבחירה · 3 רמות ללא פסילות',
      ar: 'تدرّج اختياري · 3 مستويات دون أخطاء',
      en: 'Graduated Opt-In · 3 Levels, No Penalties',
    },
    title: {
      he: 'מצפן הגוף, יומן אישי ותעודת שגריר/ת',
      ar: 'بوصلة الجسد واليومية وشهادة السفير',
      en: 'Body Compass, Journal & Certificate',
    },
    body: {
      he: 'בחלון המאוחד מחכות לכם 8 מיומנויות גוף (רמות 1–3 לבחירה), 4 משימות למידה, מקורות, דמויות וכרטיסי שיח. בסוף המסע תוכלו לשמור זרע של משפט אחד או מילה אחת ולהדפיס תעודת „אור עמים”.',
      ar: 'تجدون في المركز الموحّد 8 مفاهيم جسدية (مستويات 1–3 اختيارية)، 4 مهام تعلّم، مصادر، شخصيات، وبطاقات حوار. وفي الختام يمكن حفظ كلمة واحدة أو جملة وطباعة شهادة «نور الأمم».',
      en: 'Inside the unified hub await 8 somatic concepts (opt-in levels 1–3), 4 learning missions, sources, figures, and dialogue cards. Save even one word or sentence to print your Light of Nations certificate.',
    },
  },
];

export const THREE_FAITHS_STATIONS: ThreeFaithsStation[] = [
  {
    id: 'temple_mount',
    order: 1,
    tradition: 'judaism',
    unityToken: 'stone_of_unity',
    coordinates3D: [0, 0, -30],
    interactionRadiusM: 5.5,
    accentColorHex: '#D4A843',
    title: {
      he: 'בית המקדש (הר הבית)',
      ar: 'الهيكل / جبل الهيكل',
      en: 'The Temple (Mount Moriah)',
    },
    subtitle: {
      he: 'אבני החושן וערבות הדדית',
      ar: 'أحجار الصدر والتكافل',
      en: 'Breastplate Stones & Mutual Responsibility',
    },
    narrative: {
      he: 'במסורת היהודית נתפס המקום כמרכז של זיכרון, כוונה ושאיפה לשלום — מקום שבו אבנים שונות מצטרפות יחד לחושן אחד.',
      ar: 'في التراث اليهودي يُنظر إلى المكان كمركز للذاكرة والنية والسعي للسلام، حيث تتكامل أحجار مختلفة في لوحة واحدة.',
      en: 'In Jewish tradition, the site embodies memory, intention, and peace — diverse stones joined into one breastplate.',
    },
    unityQuote: {
      he: 'אבן אחת אינה בונה מקדש; החיבור ביניהן יוצר משכן.',
      ar: 'حجر واحد لا يبني بيتاً؛ التلاقي بينها يصنع سكينة.',
      en: 'A single stone does not build a sanctuary; their connection creates a home.',
    },
    sourceNote: {
      he: 'מבוסס על מקורות מסורתיים והקשר חינוכי־השוואתי (ללא טענה ארכיאולוגית למבנה קיים).',
      ar: 'مستند إلى مصادر تقليدية وسياق تربوي مقارن.',
      en: 'Grounded in traditional sources and comparative educational context.',
    },
    companionRole: {
      he: 'שומר הזיכרון',
      ar: 'حارس الذاكرة',
      en: 'Keeper of Memory',
    },
    companionAttire: {
      he: 'גווני אבן ואריג בהיר',
      ar: 'ألوان الحجر ونسيج فاتح',
      en: 'Stone tones & light woven linen',
    },
    musicCueLabel: {
      he: 'פיוט שקט, שופר עמום ומיתר',
      ar: 'ترنيمة هادئة وشوفار خافت ووتر',
      en: 'Quiet piyyut, muted shofar & strings',
    },
    hospitalityFood: {
      he: 'חלה, שמן זית ומטבלים',
      ar: 'خبز الحلة وزيت الزيتون والمقبلات',
      en: 'Challah, olive oil & dips',
    },
    ethicalBoundary: {
      he: 'איסור טענת בלעדיות',
      ar: 'الامتناع عن ادعاءات الحصرية',
      en: 'No exclusivity claims',
    },
    redLineRule: {
      he: 'זיכרון ללא חומה: מכבדים את העוגן המסורתי בלי לשלול את הזיכרון של קהילות אחרות.',
      ar: 'ذاكرة بلا جدار: نحترم الجذور التقليدية دون إلغاء ذاكرة المجتمعات الأخرى.',
      en: 'Memory without walls: honoring traditional roots without negating other communities’ memory.',
    },
    challenges: {
      junior: {
        prompt: {
          he: 'איזו אבן מחזקת הכי טוב את המרחב המשותף?',
          ar: 'أي حجر يعزز الفضاء المشترك بأفضل صورة؟',
          en: 'Which stone best strengthens the shared space?',
        },
        hint: {
          he: 'חפשו ערך שמזמין את כולם פנימה.',
          ar: 'ابحثوا عن قيمة تدعو الجميع للدخول.',
          en: 'Look for a value that welcomes everyone in.',
        },
        options: [
          {
            id: 'listening',
            label: { he: 'הקשבה', ar: 'الإصغاء', en: 'Listening' },
            isUnityAligned: true,
            feedback: {
              he: 'נכון — הקשבה פותחת דלת.',
              ar: 'صحيح — الإصغاء يفتح الباب.',
              en: 'Right — listening opens the door.',
            },
          },
          {
            id: 'exclusion',
            label: { he: 'הדרה', ar: 'الإقصاء', en: 'Exclusion' },
            isUnityAligned: false,
            feedback: {
              he: 'נסו שוב — איזה ערך מחבר בין אנשים?',
              ar: 'حاولوا مجدداً — ما القيمة التي تصل الناس؟',
              en: 'Try again — which value connects people?',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איזו מילה טובה תרצו להוסיף ללוח המשותף?',
          ar: 'ما الكلمة الطيبة التي تودون إضافتها للوحة المشتركة؟',
          en: 'What kind word would you add to the shared board?',
        },
      },
      explorer: {
        prompt: {
          he: 'כיצד ניתן להפוך זיכרון היסטורי עמוק למשאב של חוסן קהילתי?',
          ar: 'كيف نحول الذاكرة التاريخية العميقة إلى مورد للصمود المجتمعي؟',
          en: 'How can deep historical memory become a resource for community resilience?',
        },
        hint: {
          he: 'הבחינו בין זיכרון שמנציח פחד לזיכרון שמטפח אחריות.',
          ar: 'ميّزوا بين ذاكرة تكرّس الخوف وذاكرة ترعى المسؤولية.',
          en: 'Distinguish memory that freezes fear from memory that fosters responsibility.',
        },
        options: [
          {
            id: 'shared_stewardship',
            label: {
              he: 'שמירה על זיכרון תוך פתיחות לדיאלוג',
              ar: 'حفظ الذاكرة مع الانفتاح على الحوار',
              en: 'Preserving memory while staying open to dialogue',
            },
            isUnityAligned: true,
            feedback: {
              he: 'מדויק — עוגן זהות יציב מאפשר מפגש בטוח.',
              ar: 'دقيق — مرساة الهوية الراسخة تتيح لقاءً آمناً.',
              en: 'Well put — a steady identity anchor enables safe encounter.',
            },
          },
          {
            id: 'zero_sum',
            label: {
              he: 'צמצום המרחב לקול אחד בלבד',
              ar: 'حصر المكان بصوت واحد فقط',
              en: 'Reducing the space to a single voice',
            },
            isUnityAligned: false,
            feedback: {
              he: 'קול יחיד מצמצם את היכולת לבנות אמון מתמשך.',
              ar: 'الصوت الواحد يقلّص القدرة على بناء ثقة مستدامة.',
              en: 'A single voice narrows the capacity for lasting trust.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איזה מתח בין שייכות לפתיחות פגשתם היום?',
          ar: 'أي توتر بين الانتماء والانفتاح واجهتموه اليوم؟',
          en: 'What tension between belonging and openness did you notice today?',
        },
      },
    },
  },
  {
    id: 'dome_of_the_rock',
    order: 2,
    tradition: 'islam',
    unityToken: 'dome_of_light',
    coordinates3D: [-30, 0, 0],
    interactionRadiusM: 5.5,
    accentColorHex: '#2E8B8B',
    title: {
      he: 'כיפת הסלע',
      ar: 'قبة الصخرة',
      en: 'Dome of the Rock',
    },
    subtitle: {
      he: 'גאומטריה, אור ורחמים',
      ar: 'الهندسة والنور والرحمة',
      en: 'Geometry, Light & Mercy',
    },
    narrative: {
      he: 'המבנה המתומן והכיפה המוזהבת מדגישים הרמוניה גאומטרית, הכנסת אורחים וכתובות המזכירות חסד וסובלנות.',
      ar: 'يبرز البناء المثمّن والقبة الذهبية تناغماً هندسياً وكرم ضيافة ونقوشاً تذكّر بالرحمة والتسامح.',
      en: 'The octagonal plan and golden dome highlight geometric harmony, hospitality, and inscriptions of mercy.',
    },
    unityQuote: {
      he: 'במעגל של אור וסימטריה אין פינה שמודרת מן המבט.',
      ar: 'في دائرة النور والتناظر لا زاوية تُستبعد من النظر.',
      en: 'In a circle of light and symmetry, no corner is left outside the gaze.',
    },
    sourceNote: {
      he: 'מבוסס על היכרות אדריכלית ותרבותית עם אתרי ירושלים.',
      ar: 'مستند إلى معرفة معمارية وثقافية بمعالم القدس.',
      en: 'Grounded in architectural and cultural literacy of Jerusalem landmarks.',
    },
    companionRole: {
      he: 'אדריכלית האור',
      ar: 'مهندسة النور',
      en: 'Architect of Light',
    },
    companionAttire: {
      he: 'טורקיז וזהב מאופק',
      ar: 'فيروزي وذهبي هادئ',
      en: 'Turquoise & muted gold',
    },
    musicCueLabel: {
      he: 'עוד רך, חליל ניי ומקצב איטי',
      ar: 'عود ناعم وناي وإيقاع بطيء',
      en: 'Soft oud, ney flute & slow rhythm',
    },
    hospitalityFood: {
      he: 'תמרים, קפה מתובל ומאפים',
      ar: 'تمر وقهوة متبّلة ومعجنات',
      en: 'Dates, spiced coffee & pastries',
    },
    ethicalBoundary: {
      he: 'מניעת סטריאוטיפים',
      ar: 'تجنب الصور النمطية',
      en: 'Preventing stereotypes',
    },
    redLineRule: {
      he: 'סדר וחסד מזמינים: הימנעות מהכללות וסטריאוטיפים והתמקדות באמנות, אור והכנסת אורחים.',
      ar: 'النظام والرحمة يدعوان الجميع: الابتعاد عن الصور النمطية والتركيز على الفن والنور والضيافة.',
      en: 'Welcoming order and mercy: avoiding generalizations and highlighting craft, light, and hospitality.',
    },
    challenges: {
      junior: {
        prompt: {
          he: 'מה עוזר לדפוס גאומטרי להישאר מאוזן?',
          ar: 'ما الذي يساعد النمط الهندسي على البقاء متوازناً؟',
          en: 'What helps a geometric pattern stay balanced?',
        },
        hint: {
          he: 'חשבו על סיבוב שווה לכל הכיוונים.',
          ar: 'فكروا في دوران متساوٍ في جميع الاتجاهات.',
          en: 'Think about equal rotation in every direction.',
        },
        options: [
          {
            id: 'symmetry',
            label: { he: 'סימטריה והרמוניה', ar: 'التناظر والانسجام', en: 'Symmetry & harmony' },
            isUnityAligned: true,
            feedback: {
              he: 'מעולה — כל צלע תומכת באחרת.',
              ar: 'ممتاز — كل ضلع يسند الآخر.',
              en: 'Great — every side supports the next.',
            },
          },
          {
            id: 'imbalance',
            label: { he: 'שבירת כל הקווים', ar: 'كسر جميع الخطوط', en: 'Breaking every line' },
            isUnityAligned: false,
            feedback: {
              he: 'נסו שוב — חפשו את מה שמחזיק את הצורה.',
              ar: 'حاولوا مجدداً — ابحثوا عما يحفظ الشكل.',
              en: 'Try again — look for what holds the form.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איזו תכונה טובה של חבר או חברה תרצו להאיר?',
          ar: 'أي صفة جميلة لصديق أو صديقة تودون إضاءتها؟',
          en: 'What positive trait of a friend would you illuminate?',
        },
      },
      explorer: {
        prompt: {
          he: 'מהי המשמעות החינוכית של סף משותף המכבד מסורות שונות?',
          ar: 'ما المعنى التربوي لعتبة مشتركة تحترم التقاليد المختلفة؟',
          en: 'What is the educational meaning of a shared threshold that honors diverse traditions?',
        },
        hint: {
          he: 'התמקדו ביכולת לשהות במורכבות בלי למחוק הבדלים.',
          ar: 'ركّزوا على القدرة على احتمال التعقيد دون محو الاختلافات.',
          en: 'Focus on holding complexity without erasing differences.',
        },
        options: [
          {
            id: 'plural_reverence',
            label: {
              he: 'כבוד הדדי למורכבות היסטורית',
              ar: 'الاحترام المتبادل للتعقيد التاريخي',
              en: 'Mutual respect for historical complexity',
            },
            isUnityAligned: true,
            feedback: {
              he: 'נכון — הכרה בעומק מאפשרת שיח מכבד.',
              ar: 'صحيح — الاعتراف بالعمق يتيح حواراً محترماً.',
              en: 'Right — acknowledging depth enables respectful dialogue.',
            },
          },
          {
            id: 'erasure',
            label: {
              he: 'התעלמות מזהויות קיימות',
              ar: 'تجاهل الهويات القائمة',
              en: 'Ignoring existing identities',
            },
            isUnityAligned: false,
            feedback: {
              he: 'התעלמות אינה מייצרת אחדות בת־קיימא.',
              ar: 'التجاهل لا يصنع وحدة مستدامة.',
              en: 'Erasure does not create sustainable unity.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איזה גשר של כבוד אפשר לבנות בין קהילות בסביבה שלנו?',
          ar: 'أي جسر من الاحترام يمكن بناؤه بين المجتمعات في محيطنا؟',
          en: 'What bridge of respect can be built among communities around us?',
        },
      },
    },
  },
  {
    id: 'church_of_the_holy_sepulchre',
    order: 3,
    tradition: 'christianity',
    unityToken: 'candle_of_hope',
    coordinates3D: [30, 0, 0],
    interactionRadiusM: 5.5,
    accentColorHex: '#8C4A5A',
    title: {
      he: 'כנסיית הקבר',
      ar: 'كنيسة القيامة',
      en: 'Church of the Holy Sepulchre',
    },
    subtitle: {
      he: 'אור משותף, חמלה ותקווה',
      ar: 'نور مشترك ورحمة ورجاء',
      en: 'Shared Light, Compassion & Hope',
    },
    narrative: {
      he: 'בלב הרובע הנוצרי מתקיימות זו לצד זו קהילות רבות תחת קורת גג אחת, ומדגישות חמלה, שותפות גורל והתחדשות.',
      ar: 'في قلب الحي المسيحي تتجاور طوائف عديدة تحت سقف واحد، مؤكدة الرحمة والمصير المشترك والتجدد.',
      en: 'In the heart of the Christian Quarter, many communities gather under one roof, emphasizing compassion and renewal.',
    },
    unityQuote: {
      he: 'כאשר נרות שונים מאירים באותו אולם, החושך נסוג מפני כולם.',
      ar: 'حين تضيء شموع مختلفة في القاعة نفسها، ينحسر الظلام عن الجميع.',
      en: 'When different candles illuminate the same hall, darkness recedes for all.',
    },
    sourceNote: {
      he: 'מבוסס על היכרות היסטורית־תרבותית עם המרחב הבין־עדתי בירושלים.',
      ar: 'مستند إلى معرفة تاريخية وثقافية بالفضاء الطائفي في القدس.',
      en: 'Grounded in historical and cultural literacy of Jerusalem’s intercommunal space.',
    },
    companionRole: {
      he: 'שומרת הנרות',
      ar: 'حارسة الشموع',
      en: 'Keeper of the Candles',
    },
    companionAttire: {
      he: 'ארגמן וכותנה טבעית',
      ar: 'أرجواني وقطن طبيعي',
      en: 'Burgundy & natural cotton',
    },
    musicCueLabel: {
      he: 'פעמון רחוק, מקהלה ועוגב עדין',
      ar: 'جرس بعيد وجوقة وأرغن لطيف',
      en: 'Distant bell, choir & gentle organ',
    },
    hospitalityFood: {
      he: 'לחם, יין/מיץ ענבים ושמן',
      ar: 'خبز وعصير عنب وزيت',
      en: 'Bread, grape juice/wine & oil',
    },
    ethicalBoundary: {
      he: 'ריבוי זרמים בנצרות',
      ar: 'تعدد الطوائف المسيحية',
      en: 'Diversity of Christian traditions',
    },
    redLineRule: {
      he: 'הפיכת שבר לאור משותף: כיבוד ריבוי העדות והזרמים החולקים את המרחב בכבוד הדדי.',
      ar: 'تحويل الكسر إلى نور مشترك: احترام تنوع الطوائف التي تتقاسم المكان.',
      en: 'Turning fracture into shared light: honoring the many denominations sharing the hall.',
    },
    challenges: {
      junior: {
        prompt: {
          he: 'מה קורה כשמוסיפים עוד אור לחדר חשוך?',
          ar: 'ماذا يحدث عندما نضيف نوراً آخر إلى غرفة مظلمة؟',
          en: 'What happens when another light joins a dark room?',
        },
        hint: {
          he: 'האור לא מתחרה — הוא מצטרף.',
          ar: 'النور لا يتنافس — بل ينضم.',
          en: 'Light does not compete — it joins.',
        },
        options: [
          {
            id: 'more_light',
            label: {
              he: 'החדר מואר יותר לכולם',
              ar: 'تصبح الغرفة أضاء للجميع',
              en: 'The room is brighter for all',
            },
            isUnityAligned: true,
            feedback: {
              he: 'נכון — אור משותף מחזק את כולם.',
              ar: 'صحيح — النور المشترك يقوّي الجميع.',
              en: 'Right — shared light strengthens everyone.',
            },
          },
          {
            id: 'less_space',
            label: { he: 'האור נגמר', ar: 'ينفد النور', en: 'Light runs out' },
            isUnityAligned: false,
            feedback: {
              he: 'נסו שוב — חלוקת אור מגדילה את המרחב.',
              ar: 'حاولوا مجدداً — تقاسم النور يوسّع الفضاء.',
              en: 'Try again — sharing light expands the space.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איזו פעולה קטנה של עזרה תעשו השבוע?',
          ar: 'ما العمل الصغير للمساعدة الذي ستقومون به هذا الأسبوع؟',
          en: 'What small act of help will you do this week?',
        },
      },
      explorer: {
        prompt: {
          he: 'מה נדרש כדי לקיים שותפות מתמשכת בין מסורות בעלות זיכרון רגיש?',
          ar: 'ما المطلوب للحفاظ على شراكة مستدامة بين تقاليد ذات ذاكرة حساسة؟',
          en: 'What is required to sustain partnership among traditions with sensitive memory?',
        },
        hint: {
          he: 'מנגנונים מוסכמים, הקשבה עמוקה וכבוד הדדי.',
          ar: 'آليات متفق عليها وإصغاء عميق واحترام متبادل.',
          en: 'Agreed norms, deep listening, and mutual respect.',
        },
        options: [
          {
            id: 'covenant_of_respect',
            label: {
              he: 'מנגנוני אמון, הקשבה וכיבוד גבולות',
              ar: 'آليات ثقة وإصغاء واحترام للحدود',
              en: 'Norms of trust, listening, and respect for boundaries',
            },
            isUnityAligned: true,
            feedback: {
              he: 'מדויק — חוסן משותף נשען על אמון וגבולות ברורים.',
              ar: 'دقيق — الصمود المشترك يقوم على الثقة وحدود واضحة.',
              en: 'Accurate — shared resilience rests on trust and clear boundaries.',
            },
          },
          {
            id: 'monopoly',
            label: {
              he: 'השתלטות על המרחב הציבורי',
              ar: 'الاستحواذ على الفضاء العام',
              en: 'Claiming monopoly over the shared space',
            },
            isUnityAligned: false,
            feedback: {
              he: 'בלעדיות מחלישה את החוסן הקבוצתי לאורך זמן.',
              ar: 'الاحتكار يضعف الصمود الجماعي على المدى الطويل.',
              en: 'Exclusivity weakens collective resilience over time.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איזה עיקרון משותף הייתם כותבים באמנת שלום עירונית?',
          ar: 'أي مبدأ مشترك ستكتبون في ميثاق سلام للمدينة؟',
          en: 'What shared principle would you write in a civic peace charter?',
        },
      },
    },
  },
  {
    id: 'nabi_shuayb_covenant',
    order: 4,
    tradition: 'druze',
    unityToken: 'stone_of_covenant',
    coordinates3D: [0, 0, 30],
    interactionRadiusM: 6.0,
    accentColorHex: '#4E7A5B',
    title: {
      he: 'מקאם נבי שועייב (העדה הדרוזית)',
      ar: 'مقام النبي شعيب (الطائفة الدرزية)',
      en: 'Maqam Nabi Shu’ayb (Druze)',
    },
    subtitle: {
      he: 'חוכמה, אירוח, ברית וכיבוד גבולות',
      ar: 'الحكمة والضيافة والميثاق واحترام الحدود',
      en: 'Wisdom, Hospitality, Covenant & Respecting Boundaries',
    },
    narrative: {
      he: 'מקאם נבי שועייב (המזוהה במסורת עם יתרו) סמוך לקרני חיטין בגליל התחתון הוא עוגן של זהות, חוכמה וברית, ומוקד התכנסות שנתית באפריל. הכניסה למרחב מבוססת על צניעות, שקט ואירוח נדיב.',
      ar: 'مقام النبي شعيب قرب قرون حطين في الجليل الأسفل هو مرساة للهوية والحكمة والميثاق ومركز الزيارة السنوية في نيسان، حيث يجتمع الوقار والهدوء وكرم الضيافة.',
      en: 'Maqam Nabi Shu’ayb near the Horns of Hattin in the Lower Galilee is an anchor of identity, wisdom, and covenant, welcoming annual pilgrimage in April with dignity, stillness, and generous hospitality.',
    },
    unityQuote: {
      he: 'כבוד האורח והשמירה על סודיות מקודשת אינם סותרים — הם שני צדדים של אמון עמוק.',
      ar: 'إكرام الضيف وحفظ الخصوصية الدينية لا يتعارضان — بل هما وجهان لثقة عميقة.',
      en: 'Honoring the guest and guarding sacred privacy do not conflict — they are two sides of deep trust.',
    },
    sourceNote: {
      he: 'מבוסס על ערכים ציבוריים של אירוח, ברית וכבוד הדדי בגליל (תוך שמירה מלאה על סודיות דתית).',
      ar: 'مستند إلى القيم العامة للضيافة والميثاق والاحترام المتبادل (مع احترام كامل للخصوصية الدينية).',
      en: 'Grounded in public Galilean values of hospitality, covenant, and mutual honor while fully respecting religious privacy.',
    },
    companionRole: {
      he: 'מארח הדיוואן',
      ar: 'مضيف الديوان',
      en: 'Host of the Diwan',
    },
    companionAttire: {
      he: 'לבוש מסורתי מכובד וצנוע',
      ar: 'لباس تقليدي وقور ومحتشم',
      en: 'Dignified traditional modest attire',
    },
    musicCueLabel: {
      he: 'רבאבה וצליל מעיינות גליליים',
      ar: 'ربابة وخرير ينابيع الجليل',
      en: 'Rababa & Galilean springs',
    },
    hospitalityFood: {
      he: 'פיתה על סאג׳, לבנה ושמן זית',
      ar: 'خبز الصاج واللبنة وزيت الزيتون',
      en: 'Saj flatbread, labneh & olive oil',
    },
    ethicalBoundary: {
      he: 'כיבוד סודיות וגבולות',
      ar: 'احترام الخصوصية والحدود',
      en: 'Respecting confidentiality & boundaries',
    },
    redLineRule: {
      he: 'קו אדום: אין להציג סודות דתיים פנימיים או חידות החושפות טקסים סגורים; המוקד הוא ערכים ציבוריים של אירוח, ברית ושירות.',
      ar: 'خط أحمر: لا تُعرض أسرار دينية داخلية أو ألغاز تكشف طقوساً مغلقة؛ التركيز على القيم العامة كالضيافة والميثاق والخدمة.',
      en: 'Red line: Never display internal religious secrets or riddles attempting to expose closed rituals; focus on public values of hospitality, covenant, and service.',
    },
    challenges: {
      junior: {
        prompt: {
          he: 'מה הופך אורח בדיוואן ובאתר קדוש לאורח מכבד באמת?',
          ar: 'ما الذي يجعل الضيف في الديوان والمقام ضيفاً محترماً حقاً؟',
          en: 'What makes a visitor in the Diwan and sacred shrine a truly respectful guest?',
        },
        hint: {
          he: 'חשבו על הקשבה, צניעות וכיבוד כללי המקום.',
          ar: 'فكروا في الإصغاء والتواضع واحترام قواعد المكان.',
          en: 'Think about listening, modesty, and honoring the host’s guidelines.',
        },
        options: [
          {
            id: 'respect_host_rules',
            label: {
              he: 'הקשבה, לבוש צנוע וכיבוד כללי המארח',
              ar: 'الإصغاء واللباس المحتشم واحترام قواعد المضيف',
              en: 'Listening, modest dress, and honoring the host’s rules',
            },
            isUnityAligned: true,
            feedback: {
              he: 'נכון — כבוד לכללי הבית בונה אמון וברית אמיתית.',
              ar: 'صحيح — احترام آداب المكان يبني ثقة وميثاقاً حقيقياً.',
              en: 'Right — honoring the host’s customs builds genuine trust and covenant.',
            },
          },
          {
            id: 'ignore_boundaries',
            label: {
              he: 'התעלמות מכללי השקט והפרטיות',
              ar: 'تجاهل قواعد الهدوء والخصوصية',
              en: 'Ignoring quiet and privacy rules',
            },
            isUnityAligned: false,
            feedback: {
              he: 'נסו שוב — איך מראים כבוד כשאנו אורחים?',
              ar: 'حاولوا مجدداً — كيف نظهر الاحترام عندما نكون ضيوفاً؟',
              en: 'Try again — how do we show respect as guests?',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איך תראו כבוד ואדיבות כשאתם מתארחים אצל משפחה או קהילה אחרת?',
          ar: 'كيف تُظهرون الاحترام واللطف عندما تكونون ضيوفاً لدى أسرة أو مجتمع آخر؟',
          en: 'How will you show courtesy and respect when visiting another family or community?',
        },
      },
      explorer: {
        prompt: {
          he: 'מדוע כיבוד זכותה של קהילה לשמור על סודיות דתית פנימית הוא תנאי לדיאלוג כן?',
          ar: 'لماذا يُعد احترام حق المجتمع في حفظ خصوصيته الدينية شرطاً لحوار صادق؟',
          en: 'Why is respecting a community’s right to religious confidentiality essential for authentic dialogue?',
        },
        hint: {
          he: 'אמון בין קהילות נבנה כשכל צד בטוח שגבולותיו מכובדים ללא חטטנות.',
          ar: 'تُبنى الثقة بين المجتمعات حين يطمئن كل طرف إلى احترام حدوده دون تطفل.',
          en: 'Intercommunal trust grows when every side knows its boundaries are honored without intrusion.',
        },
        options: [
          {
            id: 'trust_through_boundaries',
            label: {
              he: 'כי גבולות ברורים מאפשרים אמון, אירוח ושיתוף בערכים ציבוריים',
              ar: 'لأن الحدود الواضحة تتيح الثقة والضيافة وتقاسم القيم العامة',
              en: 'Because clear boundaries enable trust, hospitality, and shared civic values',
            },
            isUnityAligned: true,
            feedback: {
              he: 'מדויק — שמירה על גבולות פרטיות היא ביטוי עמוק של כבוד ואחווה.',
              ar: 'دقيق — صون الخصوصية تعبير عميق عن الاحترام والأخوة.',
              en: 'Well said — guarding privacy boundaries is a deep expression of honor and kinship.',
            },
          },
          {
            id: 'demand_disclosure',
            label: {
              he: 'כי כל קהילה חייבת לחשוף את כל טקסיה הסגורים',
              ar: 'لأن كل مجتمع يجب أن يكشف جميع طقوسه المغلقة',
              en: 'Because every community must disclose all closed rituals',
            },
            isUnityAligned: false,
            feedback: {
              he: 'חטטנות פוגעת באמון; דיאלוג אמיתי מתקיים מתוך כבוד לגבולות.',
              ar: 'التطفل يضر بالثقة؛ الحوار الصادق يقوم على احترام الحدود.',
              en: 'Prying harms trust; genuine dialogue thrives when boundaries are respected.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איזו הבנה חדשה לקחתם על הקשר בין כבוד לגבולות לבין שותפות גורל?',
          ar: 'ما الفهم الجديد الذي اكتسبتموه حول العلاقة بين احترام الحدود والمصير المشترك؟',
          en: 'What new insight did you gain about the link between honoring boundaries and shared destiny?',
        },
      },
    },
  },
];
