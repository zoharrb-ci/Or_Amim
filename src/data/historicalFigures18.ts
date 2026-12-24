import type { LocalizedText } from '../types';
import type { PlaceId, UniversalIdeaId } from './contentMatrixTypes';

export type HistoricalReligion = 'judaism' | 'christianity' | 'islam';
export type HistoricalEra = 'antiquity' | 'middle_ages' | 'modern';

export type HistoricalHeadwear =
  | 'turban'
  | 'scarf'
  | 'mitre'
  | 'white_kufiya'
  | 'hood'
  | 'armenian_hood'
  | 'tallit_cap'
  | 'kufi_cap'
  | 'headwrap';

export type HistoricalProp =
  | 'lantern'
  | 'scroll'
  | 'staff'
  | 'tray'
  | 'tablets'
  | 'book'
  | 'candle'
  | 'cross_staff'
  | 'none';

export interface HistoricalFigureVisual {
  robeHex: number;
  accentHex: number;
  skinHex: number;
  headwear: HistoricalHeadwear;
  prop: HistoricalProp;
  /** Strictly 'symbolic_light' when religious norms avoid depicting a human likeness (e.g., Prophet Muhammad). */
  representationKind: 'figure' | 'symbolic_light';
  sanctuaryPlaceId: PlaceId;
  /** Optional garment/symbol visual summary tag shown on cards. */
  visualBadge: LocalizedText;
}

export interface HistoricalFigure18 {
  id: string;
  religion: HistoricalReligion;
  era: HistoricalEra;
  eraLabel: LocalizedText;
  period: LocalizedText;
  accentColorHex: string;
  name: LocalizedText;
  role: LocalizedText;
  centralIdeas: LocalizedText;
  symbols: LocalizedText;
  periodAttire: LocalizedText;
  dialogueQuestion: LocalizedText;
  ethicalNote: LocalizedText;
  universalIdeaIds: UniversalIdeaId[];
  visual: HistoricalFigureVisual;
}

export interface HistoricalUniversalTheme {
  id: 'reason_and_questions' | 'attire_and_symbols' | 'shared_good_life';
  accentHex: string;
  title: LocalizedText;
  body: LocalizedText;
}

export const HISTORICAL_ERA_META: Record<
  HistoricalEra,
  { id: HistoricalEra; label: LocalizedText; description: LocalizedText; colorHex: string }
> = {
  antiquity: {
    id: 'antiquity',
    label: {
      he: 'העת העתיקה ויסודות האמונה',
      ar: 'العصور القديمة وأسس الإيمان',
      en: 'Antiquity & Foundations of Faith',
    },
    description: {
      he: 'בתקופה זו נולדו ספרי הקודש, הסיפורים הגדולים והמנהגים הראשונים של שלוש הדתות.',
      ar: 'في هذه الحقبة وُلدت الكتب المقدسة والقصص الكبرى والتقاليد الأولى للديانات الثلاث.',
      en: 'Sacred texts, foundational stories, and early practices of all three faiths took shape.',
    },
    colorHex: '#f59e0b',
  },
  middle_ages: {
    id: 'middle_ages',
    label: {
      he: 'ימי הביניים: אמונה, שכל ומדע',
      ar: 'العصور الوسطى: الإيمان والعقل والعلم',
      en: 'Middle Ages: Faith, Reason & Science',
    },
    description: {
      he: 'חכמים משלוש הדתות שוחחו ושאלו כיצד השכל והמדע מחזקים את האמונה.',
      ar: 'تحاور علماء الديانات الثلاث حول كيفية دعم العقل والعلم للإيمان.',
      en: 'Thinkers across all three faiths explored how reason and science deepen faith.',
    },
    colorHex: '#38bdf8',
  },
  modern: {
    id: 'modern',
    label: {
      he: 'העת החדשה: קהילה ושלום',
      ar: 'العصر الحديث: المجتمع والسلام',
      en: 'Modern Era: Community & Peace',
    },
    description: {
      he: 'מהמאה ה־18 ועד היום: מפגשים בין קהילות, סובלנות ושאלות של חיים משותפים.',
      ar: 'من القرن الثامن عشر حتى اليوم: لقاءات بين المجتمعات وتسامح وحياة مشتركة.',
      en: 'From the 18th century to today: intercommunal meetings, tolerance, and shared life.',
    },
    colorHex: '#10b981',
  },
};

export const HISTORICAL_UNIVERSAL_THEMES: HistoricalUniversalTheme[] = [
  {
    id: 'reason_and_questions',
    accentHex: '#38bdf8',
    title: {
      he: 'שימוש בשכל ובשאלות',
      ar: 'استخدام العقل والأسئلة',
      en: 'Reason & Asking Questions',
    },
    body: {
      he: 'מחז"ל ועד הרמב"ם, מאלברטוס מגנוס ותומאס אקווינס ועד אבן רושד — חכמים רבים האמינו שלשאול שאלות ולחקור את המדע עוזר לאמונה ולא הורס אותה.',
      ar: 'من حكماء التلمود وميمونيدس، إلى ألبرتوس ماغنوس وتوما الأكويني وابن رشد — آمن كثير من العلماء بأن طرح الأسئلة والبحث العلمي يقوّيان الإيمان ولا يضرّانه.',
      en: 'From Talmudic sages and Maimonides to Albertus Magnus, Thomas Aquinas, and Ibn Rushd, many scholars held that asking questions and studying science support faith rather than weaken it.',
    },
  },
  {
    id: 'attire_and_symbols',
    accentHex: '#d4a843',
    title: {
      he: 'הלבוש והסמלים כשפה שקטה',
      ar: 'اللباس والرموز كلغة هادئة',
      en: 'Attire & Symbols as a Quiet Language',
    },
    body: {
      he: 'בין אם זו טלית לבנה, כובע מחודד ארמני או טבעת חקוקה — הבגדים והסמלים מספרים את הסיפור של הקהילה ומזכירים ערכים של צניעות, טהרה וכבוד.',
      ar: 'سواء كان شال صلاة أبيض أو قلنسوة أرمنية مدببة أو خاتماً منقوشاً — تروي الملابس والرموز حكاية المجتمع وتذكّر بقيم التواضع والطهارة والاحترام.',
      en: 'Whether a white prayer shawl, a pointed Armenian hood, or an engraved ring, garments and symbols tell a community’s story and recall modesty, purity, and respect.',
    },
  },
  {
    id: 'shared_good_life',
    accentHex: '#10b981',
    title: {
      he: 'שאיפה לחיים טובים יחד',
      ar: 'السعي إلى حياة طيبة معاً',
      en: 'Striving for a Good Shared Life',
    },
    body: {
      he: 'מהדרשות על חמלה ואהבת הזולת ועד גישות השלום ו"דרך האמצע" בעת החדשה — הדמויות המרכזיות מדגישות שהאמונה נמדדת ביחס המכבד כלפי כל אדם.',
      ar: 'من الدعوة إلى الرحمة ومحبة الآخرين إلى مسارات السلام و«الطريق الوسط» في العصر الحديث — تؤكد هذه الشخصيات أن الإيمان يُقاس باحترام كل إنسان.',
      en: 'From teachings on compassion and love of neighbor to modern paths of peace and moderation, these figures teach that faith is measured by respectful treatment of every person.',
    },
  },
];

/**
 * 18 Key Historical Figures across Judaism, Christianity, and Islam
 * (2 figures per religion × 3 eras: Antiquity, Middle Ages, Modern Era),
 * faithfully aligned with the attached curriculum document for grades 6–9.
 */
export const HISTORICAL_FIGURES_18: HistoricalFigure18[] = [
  // ════════════════════════════════════════════════════════════════
  // 1. ANTIQUITY (6 figures: 2 Judaism, 2 Christianity, 2 Islam)
  // ════════════════════════════════════════════════════════════════
  {
    id: 'h18_moses',
    religion: 'judaism',
    era: 'antiquity',
    eraLabel: HISTORICAL_ERA_META.antiquity.label,
    period: { he: 'תקופת המקרא', ar: 'العصر التوراتي', en: 'Biblical Period' },
    accentColorHex: '#D4A843',
    name: { he: 'משה רבנו', ar: 'النبي موسى', en: 'Moses' },
    role: {
      he: 'מנהיג ונביא מקבל התורה',
      ar: 'قائد ونبي متلقّي التوراة',
      en: 'Leader & Prophet of the Torah',
    },
    centralIdeas: {
      he: 'המנהיג והנביא שקיבל את התורה. לימד את האמונה באל אחד, את קיום המצוות ואת הברית המיוחדת בין האלוהים לעם ישראל.',
      ar: 'القائد والنبي الذي تلقّى التوراة. علّم الإيمان بإله واحد، والالتزام بالوصايا، والعهد مع شعب إسرائيل.',
      en: 'The leader and prophet who received the Torah, teaching belief in one God, ethical commandments, and covenant.',
    },
    symbols: {
      he: 'לוחות הברית, ספר התורה ומנורת שבעת הקנים.',
      ar: 'لوحا العهد، سفر التوراة، والمنورة ذات الفروع السبعة.',
      en: 'The Tablets of the Covenant, Torah scroll, and seven-branched menorah.',
    },
    periodAttire: {
      he: 'במקורות לא מתואר לבושו האישי של משה, אך לבוש הקודש המקראי של הכהנים כלל כתונת פשתן לבנה, אבנט צבעוני ומצנפת. הכהן הגדול לבש גם מעיל תכלת, חושן זהב עם 12 אבנים טובות וציץ זהב על המצח.',
      ar: 'لا تصف المصادر لباس موسى الشخصي، بينما شمل لباس الكهنة التوراتي ثوب كتان أبيض وحزاماً ملوناً وعمامة، ولدى الكاهن الأعظم رداء أزرق وصدرية ذات 12 حجراً.',
      en: 'Sources do not detail Moses’s personal clothing; biblical priestly dress included white linen, a woven sash, and turban, while the High Priest wore a blue robe and 12-stone breastplate.',
    },
    dialogueQuestion: {
      he: 'איזה כלל מתוך עשרת הדיברות עוזר בעיניך במיוחד לחיים רגועים והוגנים בכיתה?',
      ar: 'أي مبدأ من الوصايا يساعد برأيك على حياة عادلة وهادئة في الصف؟',
      en: 'Which guiding rule helps most in keeping a classroom fair and calm?',
    },
    ethicalNote: {
      he: 'הצגת לבוש כהונה מקראי לצורך הקשר תרבותי — תוך ציון שבמקורות אין תיאור אישי של לבוש משה.',
      ar: 'عرض لباس الكهنة كسياق تاريخي مع التنويه بأن المصادر لا تصف لباس موسى الشخصي.',
      en: 'Priestly attire provides historical context while noting sources do not describe Moses’s personal clothing.',
    },
    universalIdeaIds: ['covenant_trust', 'light_wisdom'],
    visual: {
      robeHex: 0xf4f1ea,
      accentHex: 0x1d4e89,
      skinHex: 0xdfb183,
      headwear: 'headwrap',
      prop: 'tablets',
      representationKind: 'figure',
      sanctuaryPlaceId: 'temple_mount',
      visualBadge: { he: 'לוחות הברית · פשתן לבן ותכלת', ar: 'لوحا العهد · كتان أبيض وأزرق', en: 'Tablets · Linen & Blue' },
    },
  },
  {
    id: 'h18_chazal',
    religion: 'judaism',
    era: 'antiquity',
    eraLabel: HISTORICAL_ERA_META.antiquity.label,
    period: { he: 'המאות הראשונות לספירה', ar: 'القرون الميلادية الأولى', en: 'Early Centuries CE' },
    accentColorHex: '#D4A843',
    name: {
      he: 'חכמי התלמוד והמדרש (חז"ל)',
      ar: 'حكماء التلمود والمدراش (حزال)',
      en: 'Talmudic & Midrashic Sages (Chazal)',
    },
    role: {
      he: 'מעצבי „תרבות השאלה” ותיקון עולם',
      ar: 'رواد «ثقافة السؤال» وإصلاح العالم',
      en: 'Shapers of the Culture of Questioning',
    },
    centralIdeas: {
      he: 'עיצבו את "תרבות השאלה": הם עודדו תלמידים לשאול שאלות, להתווכח בכבוד ולחפש אמת. הם הדגישו את ערכי התשובה, הפיוס בין אדם לחברו ו"תיקון עולם".',
      ar: 'أسّسوا «ثقافة السؤال»: شجّعوا الطلاب على طرح الأسئلة والنقاش باحترام والبحث عن الحقيقة، وأبرزوا التسامح والمصالحة وإصلاح العالم.',
      en: 'They shaped a culture of respectful questioning, honest debate, reconciliation between people, and repairing the world (Tikkun Olam).',
    },
    symbols: {
      he: 'מגילות וספרי לימוד, שופר ותפילין (קופסאות עור שחורות עם רצועות, שנמצאו כבר במאה ה־1 במצדה).',
      ar: 'مخطوطات وكتب دراسة، شوفار، وتفيلين (عُثر عليها في القرن الأول في مسادا).',
      en: 'Study scrolls and books, shofar, and tefillin (found as early as the 1st century CE at Masada).',
    },
    periodAttire: {
      he: 'בגדי לבן (שסימלו טהרה וניקיון, כמו אצל בנות ירושלים בתקופת חז"ל) ועטיפת טלית בתפילה.',
      ar: 'ثياب بيضاء ترمز إلى الطهارة والنقاء، وشال الصلاة (الطاليت) أثناء الصلاة.',
      en: 'White garments symbolizing purity, paired with a prayer shawl (tallit) during prayer.',
    },
    dialogueQuestion: {
      he: 'איזו שאלה ששאלת פעם עזרה לך להבין רעיון חשוב יותר לעומק?',
      ar: 'أي سؤال طرحته يوماً ساعدك على فهم فكرة مهمة بعمق أكبر؟',
      en: 'What question once helped you understand an important idea more deeply?',
    },
    ethicalNote: {
      he: 'ייצוג מכבד של חכמי הדורות כקהילה הלומדת יחד מתוך מחלוקת לשם שמיים.',
      ar: 'تمثيل محترم لجماعة من الحكماء يتعلمون معاً بالحوار المحترم.',
      en: 'Honoring generations of sages who treated respectful disagreement as a path to truth.',
    },
    universalIdeaIds: ['dialogue_balance', 'light_wisdom'],
    visual: {
      robeHex: 0xf1ece1,
      accentHex: 0xd4a843,
      skinHex: 0xe3b892,
      headwear: 'tallit_cap',
      prop: 'scroll',
      representationKind: 'figure',
      sanctuaryPlaceId: 'temple_mount',
      visualBadge: { he: 'מגילה ושופר · טלית לבנה', ar: 'مخطوطة وشوفار · طاليت أبيض', en: 'Scroll · White Tallit' },
    },
  },
  {
    id: 'h18_jesus',
    religion: 'christianity',
    era: 'antiquity',
    eraLabel: HISTORICAL_ERA_META.antiquity.label,
    period: { he: 'המאה ה־1 לספירה', ar: 'القرن الأول الميلادي', en: '1st Century CE' },
    accentColorHex: '#8C4A5A',
    name: { he: 'ישוע המשיח (ישו)', ar: 'يسوع المسيح', en: 'Jesus of Nazareth' },
    role: {
      he: 'מורה חמלה, סליחה ושלום',
      ar: 'معلم الرحمة والمغفرة والسلام',
      en: 'Teacher of Compassion, Forgiveness & Peace',
    },
    centralIdeas: {
      he: 'לימד על אהבת הזולת, חמלה ללא תנאי, סליחה ושלום. לפי האמונה הנוצרית, הוא בן האלוהים שמת על הצלב וקם לתחייה כדי להביא גאולה וחסד לאנושות.',
      ar: 'علّم محبة الآخرين والرحمة والمغفرة والسلام. وفي الإيمان المسيحي هو ابن الله الذي صُلب وقام حاملاً الخلاص والنعمة للبشرية.',
      en: 'Taught love of neighbor, unconditional compassion, forgiveness, and peace. In Christian faith, he brought grace and redemption to humanity.',
    },
    symbols: {
      he: 'הצלב, הדג (סמל סודי של הנוצרים הראשונים), היונה עם עלה הזית, ולחם וגביע הקודש.',
      ar: 'الصليب، السمكة (رمز المسيحيين الأوائل)، الحمامة وغصن الزيتون، والخبز وكأس القربان.',
      en: 'The cross, fish (early Christian emblem), dove with olive branch, and bread and chalice.',
    },
    periodAttire: {
      he: 'בפסיפסים ובציורים בכנסיית הקבר הוא מתואר צלוב או עטוף בתכריכים (בגדי קבורה לבנים) לאחר הורדתו מהצלב; לבושו היומיומי אינו מפורט במקורות.',
      ar: 'في فسيفساء كنيسة القيامة يُصوّر بلفائف كفن بيضاء؛ أما لباسه اليومي فغير مفصّل في المصادر.',
      en: 'In Church of the Holy Sepulchre mosaics he is shown in white linen shrouds; daily attire is not detailed in early sources.',
    },
    dialogueQuestion: {
      he: 'למה סליחה לחבר שטעה יכולה לפעמים להיות מעשה אמיץ יותר מלהחזיר?',
      ar: 'لماذا قد تكون المسامحة أحياناً أشجع من رد الإساءة؟',
      en: 'Why can forgiving someone who made a mistake take more courage than getting even?',
    },
    ethicalNote: {
      he: 'תיאור רגיש ומכבד לפי האמונה הנוצרית, ללא פירוט לבוש יומיומי שאין לו מקור.',
      ar: 'عرض محترم وفق التراث المسيحي دون إضافة تفاصيل لباس غير موثّقة.',
      en: 'Presented respectfully within Christian tradition without inventing unrecorded daily dress.',
    },
    universalIdeaIds: ['peace_unity', 'hospitality'],
    visual: {
      robeHex: 0xf4f1ea,
      accentHex: 0x8c4a5a,
      skinHex: 0xe3b892,
      headwear: 'scarf',
      prop: 'candle',
      representationKind: 'figure',
      sanctuaryPlaceId: 'church_of_the_holy_sepulchre',
      visualBadge: { he: 'צלב, יונה ודג · בגד לבן', ar: 'صليب وحمامة وسمكة · ثوب أبيض', en: 'Cross, Dove & Fish' },
    },
  },
  {
    id: 'h18_peter',
    religion: 'christianity',
    era: 'antiquity',
    eraLabel: HISTORICAL_ERA_META.antiquity.label,
    period: { he: 'המאה ה־1 לספירה', ar: 'القرن الأول الميلادي', en: '1st Century CE' },
    accentColorHex: '#8C4A5A',
    name: {
      he: 'פטרוס הקדוש (שמעון כיפא)',
      ar: 'القديس بطرس (سمعان الصفا)',
      en: 'Saint Peter (Simon Peter)',
    },
    role: {
      he: 'בכיר 12 התלמידים ודייג בכנרת',
      ar: 'كبير التلاميذ الاثني عشر وصياد الجليل',
      en: 'Foremost Apostle & Fisherman of Galilee',
    },
    centralIdeas: {
      he: 'בכיר 12 התלמידים של ישוע. בתחילה היה דייג בכנרת, ובהמשך הפיץ את האמונה גם בקרב לא־יהודים והפך לפי המסורת לבישוף הראשון של רומא ולאפיפיור הראשון.',
      ar: 'كبير تلاميذ يسوع الاثني عشر. بدأ صياداً في بحيرة طبريا، ثم نشر الرسالة بين غير اليهود، ويُعد في التقليد أول أسقف لروما.',
      en: 'Foremost of Jesus’s twelve apostles. Starting as a fisherman on the Sea of Galilee, he spread the message widely and is honored in tradition as Rome’s first bishop.',
    },
    symbols: {
      he: 'הדג והעוגן (סמלי הדייגים והנצרות הקדומה) וסימן הצלב.',
      ar: 'السمكة والمرساة (رموز الصيادين والمسيحية المبكرة) والصليب.',
      en: 'The fish and anchor (emblems of fishermen and early Christianity) and the cross.',
    },
    periodAttire: {
      he: 'במקורות מתוארים כוהני הדת הנוצרים כלובשי גלימות ארוכות (בחיי היום־יום ובטקסים), אך לבושו האישי המדויק של פטרוס אינו מפורט.',
      ar: 'تصف المصادر رجال الدين المسيحيين بأردية طويلة، دون تفصيل لباس بطرس الشخصي.',
      en: 'Sources depict early clergy in long robes, though Peter’s exact personal attire is not specified.',
    },
    dialogueQuestion: {
      he: 'איך מרגיש מישהו פשוט (כמו דייג) כשמבקשים ממנו להוביל קבוצה גדולה?',
      ar: 'كيف يشعر شخص بسيط كالصياد عندما يُطلب منه قيادة جماعة كبيرة؟',
      en: 'How might an everyday worker like a fisherman feel when asked to lead a growing community?',
    },
    ethicalNote: {
      he: 'ייצוג מכבד של דמות מרכזית במסורת הנוצרית הקדומה.',
      ar: 'تمثيل محترم لشخصية محورية في المسيحية المبكرة.',
      en: 'Respectful portrayal grounded in early Christian history.',
    },
    universalIdeaIds: ['covenant_trust', 'hospitality'],
    visual: {
      robeHex: 0x5f3943,
      accentHex: 0xd4a843,
      skinHex: 0xdcb088,
      headwear: 'headwrap',
      prop: 'cross_staff',
      representationKind: 'figure',
      sanctuaryPlaceId: 'church_of_the_holy_sepulchre',
      visualBadge: { he: 'דג, עוגן ומטה · גלימה ארוכה', ar: 'سمكة ومرساة · رداء طويل', en: 'Fish, Anchor & Staff' },
    },
  },
  {
    id: 'h18_muhammad',
    religion: 'islam',
    era: 'antiquity',
    eraLabel: HISTORICAL_ERA_META.antiquity.label,
    period: { he: 'המאות ה־6–7 לספירה', ar: 'القرنان 6–7 الميلاديان', en: '6th–7th Centuries CE' },
    accentColorHex: '#2E8B8B',
    name: { he: 'הנביא מוחמד', ar: 'النبي محمد', en: 'Prophet Muhammad' },
    role: {
      he: 'הנביא האחרון באסלאם ומקבל הקוראן',
      ar: 'خاتم الأنبياء ومتلقّي القرآن',
      en: 'Final Prophet in Islam',
    },
    centralIdeas: {
      he: 'הנביא האחרון באסלאם, שקיבל את הקוראן במשך 23 שנים. לימד אמונה באל אחד יחיד ללא שותפים, ואת חמשת עמודי האסלאם (עדות אמונה, תפילה, צדקה, צום ועלייה לרגל).',
      ar: 'خاتم الأنبياء في الإسلام، نزل عليه القرآن على مدى 23 عاماً. علّم التوحيد وأركان الإسلام الخمسة (الشهادة والصلاة والزكاة والصوم والحج).',
      en: 'Islam’s final prophet, who received the Quran over 23 years. He taught strict monotheism and the Five Pillars: faith, prayer, charity, fasting, and pilgrimage.',
    },
    symbols: {
      he: 'ספר הקוראן, הסהר, מסגד אל־אקצא וכיפת הסלע. לפי המסורת, על גבו היה "חותם הנבואה" והוא רכב בלילה על הסוסה הפלאית אל־בוראק לירושלים.',
      ar: 'القرآن الكريم، الهلال، المسجد الأقصى وقبة الصخرة، وذكرى الإسراء إلى القدس.',
      en: 'The Quran, crescent, Al-Aqsa Mosque, and Dome of the Rock; tradition recalls the Night Journey to Jerusalem.',
    },
    periodAttire: {
      he: 'לבושו האישי אינו מפורט במקורות; בעלייה לרגל באסלאם נהוג ללבוש שתי יריעות בד לבנות ופשוטות ללא תפרים. מתוך כבוד למסורת האסלאמית, הדמות מוצגת באור סמלי בלבד ללא איור פנים או גוף.',
      ar: 'لا يُرسم النبي محمد احتراماً للتقليد الإسلامي؛ يُمثَّل بنور ورمز الهلال فقط، وفي الحج يُلبس إحرام أبيض بسيط.',
      en: 'Personal clothing is not detailed in early sources; pilgrims wear two simple white unstitched cloths. Out of respect for Islamic tradition, no face or human figure is depicted—only symbolic light and crescent.',
    },
    dialogueQuestion: {
      he: 'כיצד מעשה של צדקה ועזרה לחלשים מחבר בין קהילות ודתות שונות?',
      ar: 'كيف يقرّب فعل الصدقة ومساعدة المحتاجين بين المجتمعات المختلفة؟',
      en: 'How does practicing charity and caring for neighbors unite different communities?',
    },
    ethicalNote: {
      he: 'גבול של כבוד: ללא ציור פנים או דמות אנושית, בהתאם למסורת האסלאמית — ייצוג באור סמלי, אמנות הכתב וסהר בלבד.',
      ar: 'قاعدة احترام: لا يوجد تصوير للوجه أو الجسد وفق التقاليد الإسلامية — التمثيل برمز النور والهلال فقط.',
      en: 'Respect boundary: No human face or portrait is depicted, honoring Islamic tradition—represented solely by symbolic light and crescent.',
    },
    universalIdeaIds: ['light_wisdom', 'hospitality'],
    visual: {
      robeHex: 0xf4f1ea,
      accentHex: 0xd4a843,
      skinHex: 0xd4a843,
      headwear: 'white_kufiya',
      prop: 'lantern',
      representationKind: 'symbolic_light',
      sanctuaryPlaceId: 'dome_of_the_rock',
      visualBadge: { he: 'סמל אור וסהר (ללא דמות)', ar: 'رمز نور وهلال (بلا تجسيد)', en: 'Symbolic Light & Crescent' },
    },
  },
  {
    id: 'h18_abd_al_malik',
    religion: 'islam',
    era: 'antiquity',
    eraLabel: HISTORICAL_ERA_META.antiquity.label,
    period: { he: 'סוף המאה ה־7 לספירה (687–691)', ar: 'أواخر القرن 7 م (687–691)', en: 'Late 7th c. CE (687–691)' },
    accentColorHex: '#2E8B8B',
    name: {
      he: 'הח׳ליף עבד אל־מלכ בן מרואן',
      ar: 'الخليفة عبد الملك بن مروان',
      en: 'Caliph Abd al-Malik ibn Marwan',
    },
    role: {
      he: 'השליט האומיי שבנה את כיפת הסלע',
      ar: 'الحاكم الأموي باني قبة الصخرة',
      en: 'Umayyad Builder of the Dome of the Rock',
    },
    centralIdeas: {
      he: 'השליט האומיי שבנה את כיפת הסלע בירושלים (בשנים 687–691). הוא ביקש להבליט את הקשר של האסלאם לאבן השתייה ולמסורת הנביאים הקדומים.',
      ar: 'الخليفة الأموي الذي بنى قبة الصخرة في القدس (687–691 م)، مبرزاً ارتباط الإسلام بالصخرة المشرفة وإرث الأنبياء السابقين.',
      en: 'The Umayyad caliph who commissioned the Dome of the Rock in Jerusalem (687–691 CE), highlighting Islamic ties to the sacred rock and earlier prophets.',
    },
    symbols: {
      he: 'כיפת הסלע המוזהבת בהר הבית, מחראב (הגומחה המראה את כיוון התפילה) ומאזני הצדק של יום הדין.',
      ar: 'قبة الصخرة المذهّبة، المحراب، وميزان العدل.',
      en: 'The gilded Dome of the Rock, prayer niche (mihrab), and scales of justice.',
    },
    periodAttire: {
      he: 'במקורות מתוארות עבודות הבנייה והפאר האדריכלי שלו, אך לבושו האישי אינו מתואר במפורש.',
      ar: 'تصف المصادر مشاريعه المعمارية البديعة، لكنها لا تفصّل ملابسه الشخصية.',
      en: 'Sources highlight his architectural patronage rather than detailing his personal garments.',
    },
    dialogueQuestion: {
      he: 'איזה ערך מרכזי משתקף כשמבנה מיוחד נבנה מתוך שאיפה לצדק, אור והדר?',
      ar: 'ما القيمة التي تظهر حين يُبنى معلم عظيم بروح العدل والنور والجمال؟',
      en: 'What value shines through when a landmark is built around symmetry, justice, and light?',
    },
    ethicalNote: {
      he: 'דגש על אדריכלות, אמנות הכתב והקשר מכבד מן העבר בירושלים.',
      ar: 'التركيز على العمارة والخط العربي والسياق التاريخي باحترام.',
      en: 'Focuses on architecture, calligraphy, and respectful Jerusalem context.',
    },
    universalIdeaIds: ['light_wisdom', 'inner_stillness'],
    visual: {
      robeHex: 0x1e6f73,
      accentHex: 0xd4a843,
      skinHex: 0xd5a47d,
      headwear: 'turban',
      prop: 'scroll',
      representationKind: 'figure',
      sanctuaryPlaceId: 'dome_of_the_rock',
      visualBadge: { he: 'מגילת תכנון · טורקיז וזהב', ar: 'مخطط بناء · فيروزي وذهبي', en: 'Scroll · Turquoise & Gold' },
    },
  },

  // ════════════════════════════════════════════════════════════════
  // 2. MIDDLE AGES (6 figures: 2 Judaism, 2 Christianity, 2 Islam)
  // ════════════════════════════════════════════════════════════════
  {
    id: 'h18_saadia_gaon',
    religion: 'judaism',
    era: 'middle_ages',
    eraLabel: HISTORICAL_ERA_META.middle_ages.label,
    period: { he: 'המאה ה־10', ar: 'القرن العاشر', en: '10th Century' },
    accentColorHex: '#D4A843',
    name: {
      he: 'רב סעדיה גאון (רס"ג)',
      ar: 'سعيد الفيومي (رب سعاديا غاؤون)',
      en: 'Saadia Gaon (RaSaG)',
    },
    role: {
      he: 'חלוץ המחשבה והשילוב עם ההיגיון',
      ar: 'رائد الفكر والجمع بين الإيمان والعقل',
      en: 'Pioneer of Jewish Philosophy & Reason',
    },
    centralIdeas: {
      he: 'מהחלוצים שחיברו ספרות מחשבה מסודרת ביהדות. הוא בחן שאלות אמונה בעזרת ההיגיון הבריא והמדע, והגן על המסורת היהודית בוויכוחים רעיוניים.',
      ar: 'من أوائل من وضعوا فكراً منظماً في اليهودية، إذ درس أسئلة الإيمان بالعقل والمنطق والعلم.',
      en: 'A pioneer of systematic Jewish thought who examined questions of faith using reason, common sense, and science.',
    },
    symbols: {
      he: 'ספרי מחשבה והגות ("אמונות ודעות"), ספר תורה וקלף כתיבה.',
      ar: 'كتب الفكر والفلسفة («الأمانات والاعتقادات»)، التوراة، ورق الكتابة.',
      en: 'Philosophical works (“Beliefs and Opinions”), Torah scroll, and parchment.',
    },
    periodAttire: {
      he: 'במקורות לא מתואר לבושו האישי; במסורת היהודית בתפילה נהוג להתעטף בטלית ולחבוש כיסוי ראש.',
      ar: 'لا تصف المصادر لباسه الشخصي؛ جرت العادة على ارتداء شال الصلاة وغطاء الرأس.',
      en: 'Sources do not detail his personal dress; traditional Jewish prayer attire includes a tallit and head covering.',
    },
    dialogueQuestion: {
      he: 'האם חשיבה מדעית ושאלות הגיוניות יכולים לחיות בשלום יחד עם מסורת?',
      ar: 'هل يمكن للتفكير العلمي والمنطقي أن ينسجم مع التقاليد؟',
      en: 'How can scientific questioning live side by side with cherished traditions?',
    },
    ethicalNote: {
      he: 'לבוש תפילה ולימוד מסורתי עם שקיפות לגבי חסרונו של תיאור אישי במקורות.',
      ar: 'تمثيل لباس الدراسة التقليدي مع توضيح عدم تفصيل لباسه الشخصي.',
      en: 'Reflects scholarly prayer attire while noting lack of personal dress descriptions.',
    },
    universalIdeaIds: ['light_wisdom', 'dialogue_balance'],
    visual: {
      robeHex: 0xede6d6,
      accentHex: 0xb4832b,
      skinHex: 0xdfb183,
      headwear: 'tallit_cap',
      prop: 'book',
      representationKind: 'figure',
      sanctuaryPlaceId: 'temple_mount',
      visualBadge: { he: 'ספר הגות · טלית וכיסוי ראש', ar: 'كتاب فكر · طاليت', en: 'Book · Tallit & Cap' },
    },
  },
  {
    id: 'h18_maimonides',
    religion: 'judaism',
    era: 'middle_ages',
    eraLabel: HISTORICAL_ERA_META.middle_ages.label,
    period: { he: 'המאה ה־12', ar: 'القرن الثاني عشر', en: '12th Century' },
    accentColorHex: '#D4A843',
    name: {
      he: 'הרמב"ם (רבי משה בן מימון)',
      ar: 'موسى بن ميمون (الرمبام)',
      en: 'Maimonides (Rambam)',
    },
    role: {
      he: 'פילוסוף, רופא ופוסק הלכה',
      ar: 'فيلسوف وطبيب وفقيه',
      en: 'Philosopher, Physician & Legal Scholar',
    },
    centralIdeas: {
      he: 'פילוסוף, רופא ופוסק הלכה ענק. לימד שאין סתירה בין התורה למדע, דחה אמונות תפלות, ניסח את עיקרי האמונה היהודית והסביר שקדושת מקום נקבעת על פי חוקי ההלכה.',
      ar: 'فيلسوف وطبيب وفقيه عظيم. علّم أن لا تناقض بين التوراة والعلم، ورفض الخرافات.',
      en: 'A renowned philosopher, physician, and scholar who taught there is no contradiction between Torah and science and rejected superstition.',
    },
    symbols: {
      he: 'ספרי ההלכה וההגות ("משנה תורה", "מורה נבוכים") ונושאי קדושת הר הבית.',
      ar: 'كتبه الشهيرة («مشناه توراه»، «دلالة الحائرين»).',
      en: 'His classic works (“Mishneh Torah”, “Guide for the Perplexed”) and teachings on sacred law.',
    },
    periodAttire: {
      he: 'במקורות לא מתואר לבושו האישי של הרמב"ם; הלבוש המסורתי היהודי לתפילה כולל טלית וכיסוי ראש.',
      ar: 'لا تصف المصادر ملابسه الشخصية بدقة؛ يُمثّل بلباس الدراسة التقليدي مع طاليت.',
      en: 'His exact personal clothing is not detailed in sources; traditional Jewish prayer attire includes a tallit and head covering.',
    },
    dialogueQuestion: {
      he: 'מדוע רופא ופילוסוף כמו הרמב"ם הדגיש לבדוק דברים בהיגיון לפני שמאמינים לשמועות?',
      ar: 'لماذا شدد طبيب وفيلسوف مثل ابن ميمون على التحقق بالعقل قبل تصديق الإشاعات؟',
      en: 'Why did a physician and thinker like Maimonides encourage checking facts with reason before believing rumors?',
    },
    ethicalNote: {
      he: 'מדגיש חוכמה, בריאות וחשיבה ביקורתית ומכבדת.',
      ar: 'يبرز الحكمة والصحة والتفكير النقدي المحترم.',
      en: 'Highlights wisdom, healing, and thoughtful inquiry.',
    },
    universalIdeaIds: ['light_wisdom', 'dialogue_balance'],
    visual: {
      robeHex: 0xf4efe3,
      accentHex: 0x1d4e89,
      skinHex: 0xdfb183,
      headwear: 'turban',
      prop: 'book',
      representationKind: 'figure',
      sanctuaryPlaceId: 'temple_mount',
      visualBadge: { he: 'ספרי מדע והלכה · גלימה בהירה', ar: 'كتب فكر وطب · رداء فاتح', en: 'Books · Scholar Robe' },
    },
  },
  {
    id: 'h18_albertus_magnus',
    religion: 'christianity',
    era: 'middle_ages',
    eraLabel: HISTORICAL_ERA_META.middle_ages.label,
    period: { he: 'המאה ה־13', ar: 'القرن الثالث عشر', en: '13th Century' },
    accentColorHex: '#8C4A5A',
    name: {
      he: 'אלברטוס מגנוס',
      ar: 'ألبرتوس ماغنوس',
      en: 'Albertus Magnus',
    },
    role: {
      he: 'מלומד והוגה שחיבר שכל ואמונה',
      ar: 'عالم ومفكر ربط بين العقل والإيمان',
      en: 'Scholar Uniting Logic, Science & Faith',
    },
    centralIdeas: {
      he: 'מלומד והוגה נוצרי חשוב באירופה. כאשר כתבי ההגות הערביים של אבן רושד תורגמו ללטינית, הוא עמד בראש המלומדים שחיברו בין השכל וההיגיון לבין האמונה הנוצרית.',
      ar: 'مفكر مسيحي أوروبي بارز، استفاد من ترجمات ابن رشد ليربط بين المنطق والعلم والإيمان المسيحي.',
      en: 'A leading European scholar who drew on Latin translations of Ibn Rushd’s Arabic works to unite logic, nature study, and Christian faith.',
    },
    symbols: {
      he: 'ספרים וכתבי יד של הגות, והצלב הנוצרי.',
      ar: 'الكتب والمخطوطات الفلسفية والصليب المسيحي.',
      en: 'Philosophical manuscripts, books, and the Christian cross.',
    },
    periodAttire: {
      he: 'במקורות מתוארים כוהני הדת והנזירים הקתולים כלובשי גלימות ארוכות וצנועות; לבושו האישי המדויק אינו מפורט.',
      ar: 'تصف المصادر الرهبان والكهنة الكاثوليك بأردية طويلة ومحتشمة، دون تفصيل لباسه الشخصي.',
      en: 'Catholic scholars and friars are described in long modest robes; his exact personal garment is not detailed.',
    },
    dialogueQuestion: {
      he: 'מה קורה כשאנשים מתרבויות שונות מתרגמים זה את ספריו של זה ולומדים יחד?',
      ar: 'ماذا يحدث عندما تترجم ثقافات مختلفة كتب بعضها وتتعلم معاً؟',
      en: 'What good things happen when different cultures translate and study each other’s books?',
    },
    ethicalNote: {
      he: 'מדגיש גשר של ידע ותרגום בין העולם הערבי־אסלאמי לאירופה הנוצרית.',
      ar: 'يبرز جسر المعرفة والترجمة بين الثقافات.',
      en: 'Highlights the cross-cultural bridge of translation and scholarship.',
    },
    universalIdeaIds: ['light_wisdom', 'diversity'],
    visual: {
      robeHex: 0x3f3734,
      accentHex: 0xe6e0d4,
      skinHex: 0xe6c3a4,
      headwear: 'hood',
      prop: 'book',
      representationKind: 'figure',
      sanctuaryPlaceId: 'church_of_the_holy_sepulchre',
      visualBadge: { he: 'כתבי יד · גלימת נזיר צנועה', ar: 'مخطوطات · رداء راهب', en: 'Manuscript · Modest Habit' },
    },
  },
  {
    id: 'h18_thomas_aquinas',
    religion: 'christianity',
    era: 'middle_ages',
    eraLabel: HISTORICAL_ERA_META.middle_ages.label,
    period: { he: 'המאה ה־13', ar: 'القرن الثالث عشر', en: '13th Century' },
    accentColorHex: '#8C4A5A',
    name: {
      he: 'תומאס אקווינס',
      ar: 'توما الأكويني',
      en: 'Thomas Aquinas',
    },
    role: {
      he: 'הוגה ומורה בבתי המדרש הגבוהים',
      ar: 'فيلسوف ومعلم جامعات العصور الوسطى',
      en: 'Medieval Philosopher & Educator',
    },
    centralIdeas: {
      he: 'תלמידו של אלברטוס מגנוס ומגדולי ההוגים של הנצרות. הוא פיתח את שיטת הלימוד והמחשבה בבתי הלימוד הגבוהים של ימי הביניים, וחיבר בין תורת אריסטו לתורת האמונה הנוצרית.',
      ar: 'تلميذ ألبرتوس ماغنوس ومن أعظم فلاسفة المسيحية؛ طوّر أساليب الدراسة الجامعية وجمع بين فكر أرسطو والإيمان.',
      en: 'Student of Albertus Magnus who shaped medieval university debate by bridging Aristotle’s philosophy with Christian theology.',
    },
    symbols: {
      he: 'ספרי תורת האמונה וההגות, צלב ונרות כנסייה.',
      ar: 'كتب الفلسفة والإيمان، الصليب، وشموع الكنيسة.',
      en: 'Books of philosophy and theology, cross, and church candles.',
    },
    periodAttire: {
      he: 'בדומה לכוהני הדת הקתולים המתוארים במקורות, נהג ללבוש גלימת כמורה/נזירות מסורתית; פרטים אישיים נוספים אינם מופיעים במקורות.',
      ar: 'مثل الرهبان الكاثوليك، ارتدى رداء الرهبنة التقليدي المحتشم.',
      en: 'Wore a traditional monastic scholar’s robe; no extra personal dress details appear in primary accounts.',
    },
    dialogueQuestion: {
      he: 'איך מומלץ לכתוב דעה שמכבדת גם את הצד השני לפני שמציעים את התשובה שלנו?',
      ar: 'كيف نصوغ رأياً يحترم وجهة نظر الطرف الآخر قبل عرض إجابتنا؟',
      en: 'Why does explaining another person’s view fairly make a discussion stronger?',
    },
    ethicalNote: {
      he: 'ממחיש שיטת לימוד הוגנת המציגה בכבוד שאלות ודעות שונות.',
      ar: 'يبرز أسلوب التعلم العادل الذي يعرض الآراء المختلفة باحترام.',
      en: 'Models fair inquiry that listens seriously to competing arguments.',
    },
    universalIdeaIds: ['dialogue_balance', 'light_wisdom'],
    visual: {
      robeHex: 0xebe6db,
      accentHex: 0x2c2430,
      skinHex: 0xe6c3a4,
      headwear: 'hood',
      prop: 'candle',
      representationKind: 'figure',
      sanctuaryPlaceId: 'church_of_the_holy_sepulchre',
      visualBadge: { he: 'ספר ונר · גלימת לימוד', ar: 'كتاب وشمعة · رداء تقليدي', en: 'Book & Candle · Habit' },
    },
  },
  {
    id: 'h18_al_ghazali',
    religion: 'islam',
    era: 'middle_ages',
    eraLabel: HISTORICAL_ERA_META.middle_ages.label,
    period: { he: 'המאות ה־11–12', ar: 'القرنان 11–12', en: '11th–12th Centuries' },
    accentColorHex: '#2E8B8B',
    name: {
      he: 'אבו חאמד אל־ע׳זאלי',
      ar: 'أبو حامد الغزالي',
      en: 'Abu Hamid al-Ghazali',
    },
    role: {
      he: 'חכם דת, מורה ומחבר חיבור בירושלים',
      ar: 'عالم دين ومفكر أقام فترة في القدس',
      en: 'Scholar Uniting Law, Heart & Inner Reflection',
    },
    centralIdeas: {
      he: 'חכם דת מפורסם שגר תקופה מסוימת בירושלים. הוא חיבר בין חוקי ההלכה לבין הרגש והפנימיות הרוחנית, וקבע שמטרת ההלכה היא לשמור על חיי האדם, שכלו, משפחתו ורכושו.',
      ar: 'عالم دين شهير عاش فترة في القدس. جمع بين الفقه والروحانية، ورأى أن مقاصد الشريعة تحفظ النفس والعقل والأسرة والمال.',
      en: 'Celebrated scholar who lived for a time in Jerusalem, uniting religious law with inner feeling and teaching that law exists to protect life, mind, family, and property.',
    },
    symbols: {
      he: 'ספרי הלכה ומחשבה, שטיח תפילה (היוצר מקום נקי לתפילה בכל מקום) ומסגד.',
      ar: 'كتب الفقه والفكر، سجادة الصلاة، والمسجد.',
      en: 'Books of law and reflection, prayer rug, and mosque.',
    },
    periodAttire: {
      he: 'במקורות מתואר הלבוש האסלאמי המסורתי כחלוק וגלימה ארוכה וצנועה (ג׳לביה ועבאיה) וכיסוי ראש; לבושו האישי אינו מתואר.',
      ar: 'يصف التراث اللباس الإسلامي التقليدي كثوب طويل وعباءة محتشمة وغطاء رأس.',
      en: 'Traditional Islamic scholarly dress is described as a long modest robe, outer cloak, and head covering.',
    },
    dialogueQuestion: {
      he: 'למה חשוב שלצד כללים וחוקים נשים לב גם להרגשה הפנימית ולכוונה טובה?',
      ar: 'لماذا من المهم أن ننتبه إلى النية الطيبة والمشاعر إلى جانب القواعد؟',
      en: 'Why do kind intentions and inner reflection matter alongside good rules?',
    },
    ethicalNote: {
      he: 'קישור מכבד לשהותו בירושלים ולעקרון שמירת כבוד האדם וחייו.',
      ar: 'إشارة محترمة لإقامته في القدس ومبدأ حفظ كرامة الإنسان.',
      en: 'Respectful link to Jerusalem and protecting human dignity and life.',
    },
    universalIdeaIds: ['inner_stillness', 'covenant_trust'],
    visual: {
      robeHex: 0x255d66,
      accentHex: 0xe6dfd1,
      skinHex: 0xd5a47d,
      headwear: 'turban',
      prop: 'book',
      representationKind: 'figure',
      sanctuaryPlaceId: 'dome_of_the_rock',
      visualBadge: { he: 'ספר הלכה · גלימה וכיסוי ראש', ar: 'كتاب فكر · جلابية وعمامة', en: 'Book · Scholar Robe' },
    },
  },
  {
    id: 'h18_ibn_rushd',
    religion: 'islam',
    era: 'middle_ages',
    eraLabel: HISTORICAL_ERA_META.middle_ages.label,
    period: { he: 'המאה ה־12, ספרד', ar: 'القرن الثاني عشر، الأندلس', en: '12th Century, Andalusia' },
    accentColorHex: '#2E8B8B',
    name: {
      he: 'אבן רושד (אוורואס)',
      ar: 'ابن رشد',
      en: 'Ibn Rushd (Averroes)',
    },
    role: {
      he: 'הוגה ומגן המדע וההיגיון',
      ar: 'فيلسوف ومدافع عن العلم والمنطق',
      en: 'Philosopher & Champion of Science & Logic',
    },
    centralIdeas: {
      he: 'הפרשן הגדול ביותר של כתבי אריסטו בעולם הערבי. הוא הגן על חשיבות המדע וההיגיון מול הביקורת של אל־ע׳זאלי, וספריו השפיעו עמוקות גם על חכמים יהודים ונוצרים.',
      ar: 'أكبر شارح لأعمال أرسطو في العالم العربي؛ دافع عن قيمة العلم والمنطق وأثّر في علماء اليهودية والمسيحية.',
      en: 'The great Arabic commentator on Aristotle who championed science and logic and deeply influenced Jewish and Christian scholars across Europe.',
    },
    symbols: {
      he: 'כתבי יד מדעיים ושל הגות ("הפרשן הגדול") וסמלי האסלאם (סהר וכוכב).',
      ar: 'المخطوطات العلمية والفلسفية («الشارح الأكبر») والهلال والنجمة.',
      en: 'Scientific and philosophical manuscripts (“The Great Commentator”) and crescent emblem.',
    },
    periodAttire: {
      he: 'במקורות לא מתואר לבושו האישי המדויק; בחברות האסלאם המסורתיות נהוג לבוש צנוע של גלימות וכיסוי ראש.',
      ar: 'لا تصف المصادر لباسه الشخصي بدقة؛ ساد اللباس المحتشم مع عباءة وغطاء رأس.',
      en: 'Exact personal dress is not recorded; scholars wore modest robes and head coverings.',
    },
    dialogueQuestion: {
      he: 'כיצד רעיון שמופיע בספר של מלומד אחד יכול לעזור לחכמים בני דתות אחרות?',
      ar: 'كيف يمكن لفكرة عالم واحد أن تفيد علماء من ديانات أخرى؟',
      en: 'How can one thinker’s insight spark discovery among scholars of other faiths?',
    },
    ethicalNote: {
      he: 'דוגמה בולטת להשפעה הדדית של ידע בין אסלאם, יהדות ונצרות.',
      ar: 'مثال بارز لتبادل المعرفة بين الإسلام واليهودية والمسيحية.',
      en: 'Exemplifies shared intellectual heritage across Islam, Judaism, and Christianity.',
    },
    universalIdeaIds: ['light_wisdom', 'dialogue_balance'],
    visual: {
      robeHex: 0x1a5f64,
      accentHex: 0xd4a843,
      skinHex: 0xd2a179,
      headwear: 'turban',
      prop: 'scroll',
      representationKind: 'figure',
      sanctuaryPlaceId: 'dome_of_the_rock',
      visualBadge: { he: 'כתבי יד · גלימת מלומד', ar: 'مخطوطات · رداء عالم', en: 'Scroll · Scholar Cloak' },
    },
  },

  // ════════════════════════════════════════════════════════════════
  // 3. MODERN ERA (6 figures: 2 Judaism, 2 Christianity, 2 Islam)
  // ════════════════════════════════════════════════════════════════
  {
    id: 'h18_besht',
    religion: 'judaism',
    era: 'modern',
    eraLabel: HISTORICAL_ERA_META.modern.label,
    period: { he: 'המאה ה־18', ar: 'القرن الثامن عشر', en: '18th Century' },
    accentColorHex: '#D4A843',
    name: {
      he: 'הבעל שם טוב (הבעש"ט)',
      ar: 'بعل شيم طوف (مؤسس الحسيدية)',
      en: 'Baal Shem Tov (Besht)',
    },
    role: {
      he: 'מייסד תנועת החסידות',
      ar: 'مؤسس الحركة الحسيدية',
      en: 'Founder of Hasidism',
    },
    centralIdeas: {
      he: 'מייסד תנועת החסידות במזרח אירופה. הוא לימד שכל אדם יכול להתקרב לאלוהים דרך שמחה, תפילה מהלב ואהבת הזולת — ולא רק דרך לימוד למדני קשה.',
      ar: 'مؤسس الحركة الحسيدية في شرق أوروبا. علّم أن كل إنسان يستطيع التقرب إلى الله بالفرح والصلاة الصادقة ومحبة الآخرين.',
      en: 'Founder of the Hasidic movement in Eastern Europe, teaching that everyone can draw close to God through joy, heartfelt prayer, and love of others.',
    },
    symbols: {
      he: 'ספר תורה, ניגון ותפילה חיה.',
      ar: 'سفر التوراة، اللحن الروحي، والصلاة الحية.',
      en: 'Torah scroll, wordless melody (niggun), and heartfelt prayer.',
    },
    periodAttire: {
      he: 'המקורות מציינים כי החסידות הפכה מוכרת גם בסגנון לבוש קהילתי, אך מדגישים שהיא בראש ובראשונה תנועת התחדשות פנימית; לבושו האישי אינו מתואר במקורות.',
      ar: 'تذكر المصادر أن الحركة ركزت أولاً على التجديد الداخلي، ولا تفصّل ملابسه الشخصية.',
      en: 'Sources note Hasidism became known for communal dress codes yet emphasize it began as inner spiritual renewal; his personal attire is unrecorded.',
    },
    dialogueQuestion: {
      he: 'איך מנגינה פשוטה או שמחה משותפת מחברות בין אנשים שונים?',
      ar: 'كيف يجمع لحن بسيط أو فرح مشترك بين أشخاص مختلفين؟',
      en: 'How can a simple melody or shared moment of joy bring different people closer?',
    },
    ethicalNote: {
      he: 'דגש על לב פתוח, שמחה ואהבת כל אדם.',
      ar: 'التركيز على القلب المنفتح والفرح ومحبة الإنسان.',
      en: 'Emphasizes heartfelt warmth, joy, and dignity for every person.',
    },
    universalIdeaIds: ['inner_stillness', 'hospitality'],
    visual: {
      robeHex: 0x2c3445,
      accentHex: 0xd4a843,
      skinHex: 0xe3b892,
      headwear: 'tallit_cap',
      prop: 'scroll',
      representationKind: 'figure',
      sanctuaryPlaceId: 'temple_mount',
      visualBadge: { he: 'ספר תורה וניגון', ar: 'توراة ولحن روحي', en: 'Torah Scroll & Melody' },
    },
  },
  {
    id: 'h18_rav_kook',
    religion: 'judaism',
    era: 'modern',
    eraLabel: HISTORICAL_ERA_META.modern.label,
    period: { he: 'סוף המאה ה־19 – ראשית המאה ה־20', ar: 'أواخر القرن 19 – مطلع القرن 20', en: 'Late 19th – Early 20th c.' },
    accentColorHex: '#D4A843',
    name: {
      he: 'הרב אברהם יצחק הכהן קוק (הראי"ה קוק)',
      ar: 'الحاخام أبراهام إسحاق كوك',
      en: 'Rabbi Abraham Isaac Kook (RaAYaH)',
    },
    role: {
      he: 'הוגה של השתלבות, מדע ואמנות',
      ar: 'مفكر الانسجام بين التراث والعلم والفن',
      en: 'Thinker of Harmony, Science & Art',
    },
    centralIdeas: {
      he: 'מהוגי הדעות הגדולים של הציונות הדתית. הוא ראה את העולם כולו כשלם ומשתלב יחד, חיבר בין תורה למדע ולאמנות, ולימד שקדושת הר הבית מחייבת כיום יראה ואיפוק.',
      ar: 'رأى العالم كوحدة متناغمة، وربط بين التوراة والعلم والفن، وعلّم أن قدسية المكان تتطلب الاحترام وضبط النفس.',
      en: 'Viewed the world as a harmonious whole, connected Torah with science and art, and taught that sacred spaces call for awe and restraint.',
    },
    symbols: {
      he: 'כתבי ההגות ("אורות הקודש"), טלית ותפילין.',
      ar: 'كتاباته الفكرية («أنوار القدس»)، الطاليت، والتفيلين.',
      en: 'Philosophical writings (“Orot HaKodesh”), tallit, and tefillin.',
    },
    periodAttire: {
      he: 'לבוש רבני מסורתי הכולל טלית וכיסוי ראש בעת התפילה (תלמידיו ובני ביתו מוזכרים במקורות עם טלית ותפילין).',
      ar: 'لباس حاخامي تقليدي يشمل الطاليت وغطاء الرأس أثناء الصلاة.',
      en: 'Traditional rabbinic attire with prayer shawl (tallit) and head covering during prayer.',
    },
    dialogueQuestion: {
      he: 'איך אמנות, שירה או מדע יכולים לעזור לנו לראות טוב ויופי בעולם?',
      ar: 'كيف يمكن للفن والشعر والعلم أن تساعدنا على رؤية الخير والجمال في العالم؟',
      en: 'How can art, music, and science help us notice goodness and harmony in the world?',
    },
    ethicalNote: {
      he: 'מדגיש גישת שלום, איפוק, ענווה וכבוד עמוק במרחב המקודש.',
      ar: 'يبرز السلام وضبط النفس والاحترام العميق في الأماكن المقدسة.',
      en: 'Emphasizes restraint, reverence, and respect in sacred shared places.',
    },
    universalIdeaIds: ['peace_unity', 'light_wisdom'],
    visual: {
      robeHex: 0x334155,
      accentHex: 0xf4f1ea,
      skinHex: 0xe6c3a4,
      headwear: 'tallit_cap',
      prop: 'book',
      representationKind: 'figure',
      sanctuaryPlaceId: 'temple_mount',
      visualBadge: { he: 'כתבי הגות · טלית ותפילין', ar: 'كتب فكر · طاليت', en: 'Books · Tallit & Cap' },
    },
  },
  {
    id: 'h18_pope',
    religion: 'christianity',
    era: 'modern',
    eraLabel: HISTORICAL_ERA_META.modern.label,
    period: { he: 'העת החדשה והווה', ar: 'العصر الحديث والحاضر', en: 'Modern Era & Present' },
    accentColorHex: '#8C4A5A',
    name: { he: 'האפיפיור', ar: 'البابا', en: 'The Pope' },
    role: {
      he: 'המנהיג העולמי של הכנסייה הקתולית',
      ar: 'الزعيم الروحي العالمي للكنيسة الكاثوليكية',
      en: 'Global Leader of the Catholic Church',
    },
    centralIdeas: {
      he: 'ראש הכנסייה הקתולית, היושב בוותיקן על כסאו של פטרוס הקדוש. מוביל תפילות, טקסים ויוזמות של שיח מכבד, חסד ושלום בין עמים ודתות.',
      ar: 'رئيس الكنيسة الكاثوليكية في الفاتيكان، يقود الصلوات ومبادرات الحوار والرحمة والسلام بين الشعوب والأديان.',
      en: 'Head of the Catholic Church in the Vatican, leading prayers, ceremonies, and initiatives for interfaith dialogue, charity, and peace.',
    },
    symbols: {
      he: 'הצלב, לחם וגביע הקודש, קטורת, נרות ופעמונים.',
      ar: 'الصليب، الخبز وكأس القربان، البخور، الشموع، والأجراس.',
      en: 'The cross, bread and chalice, incense, candles, and bells.',
    },
    periodAttire: {
      he: 'לפי המקורות, כוהני הדת הקתולים לובשים גלימות ארוכות וצבעוניות, שצבען משתנה לפי האירוע (חג, שמחה או אבל).',
      ar: 'يرتدي رجال الدين الكاثوليك أردية طويلة تتغيّر ألوانها بحسب المناسبة الدينية.',
      en: 'Catholic clergy wear long ceremonial vestments whose colors shift with liturgical seasons and occasions.',
    },
    dialogueQuestion: {
      he: 'איזה תפקיד יכול להיות למנהיגים דתיים בעידוד שיחה של שלום בין עמים?',
      ar: 'أي دور يمكن أن يؤديه القادة الدينيون في تشجيع الحوار والسلام بين الشعوب؟',
      en: 'How can spiritual leaders encourage peaceful dialogue among different peoples?',
    },
    ethicalNote: {
      he: 'הכרה ביוזמות בין־דתיות ובריבוי הצבעים והסמלים הטקסיים.',
      ar: 'تقدير مبادرات الحوار بين الأديان وتنوع الرموز الطقسية.',
      en: 'Recognizes interfaith initiatives and diverse ceremonial vestments.',
    },
    universalIdeaIds: ['peace_unity', 'dialogue_balance'],
    visual: {
      robeHex: 0xf8f6f0,
      accentHex: 0xd4a843,
      skinHex: 0xe6c3a4,
      headwear: 'mitre',
      prop: 'cross_staff',
      representationKind: 'figure',
      sanctuaryPlaceId: 'church_of_the_holy_sepulchre',
      visualBadge: { he: 'מצנפת ומטה · גלימה טקסית', ar: 'تاج وعصا · رداء احتفالي', en: 'Mitre & Staff · Vestments' },
    },
  },
  {
    id: 'h18_eastern_armenian_clergy',
    religion: 'christianity',
    era: 'modern',
    eraLabel: HISTORICAL_ERA_META.modern.label,
    period: { he: 'המאה ה־19 עד היום', ar: 'من القرن 19 حتى اليوم', en: '19th Century to Present' },
    accentColorHex: '#8C4A5A',
    name: {
      he: 'כוהני הדת המזרחיים והארמנים בירושלים',
      ar: 'رجال الدين الشرقيون والأرمن في القدس',
      en: 'Eastern & Armenian Clergy in Jerusalem',
    },
    role: {
      he: 'שומרי מסורות עתיקות והסדרי השיתוף הקבועים',
      ar: 'حفظة التقاليد العريقة وترتيبات الوضع القائم',
      en: 'Keepers of Ancient Traditions & Status Quo',
    },
    centralIdeas: {
      he: 'שומרים על מסורות עתיקות בכנסיית הקבר (כמו טקס "שבת האור") ופועלים לפי הסדרי שמירת הסדר הקיים — הסכם שמחלק בכבוד את הזמנים והמקומות בין העדות הנוצריות.',
      ar: 'يحفظون التقاليد العريقة في كنيسة القيامة (مثل سبت النور) ويعملون وفق ترتيبات «الوضع القائم» التي تنظّم الأوقات والأماكن باحترام بين الطوائف.',
      en: 'Preserve ancient liturgies in the Church of the Holy Sepulchre (such as Holy Fire) and uphold the Status Quo—a shared agreement dividing times and spaces respectfully.',
    },
    symbols: {
      he: 'נר תקווה (האש הקדושה) ולוחות עץ ("נאקוס") שעליהם מקישים לפני התפילה במקום פעמונים.',
      ar: 'شمعة الأمل (النار المقدسة) وألواح خشبية («ناقوس») يُقرع عليها قبل الصلاة.',
      en: 'Candle of hope (Holy Fire) and wooden sounding boards (naqous) struck before prayer.',
    },
    periodAttire: {
      he: 'לפי המקורות, כוהני הדת האורתודוקסים לובשים בגדי פאר בטקסים, ואת כוהני הדת הארמנים מזהים בקלות לפי הכובע המחודד המזכיר את פסגת הר אררט.',
      ar: 'يرتدي الأرثوذكس أزياء احتفالية مزخرفة، بينما يُعرَف الأرمن بغطاء الرأس المدبب الذي يرمز إلى قمة جبل أرارات.',
      en: 'Orthodox clergy wear ornate ceremonial vestments, while Armenian clergy are distinctively recognized by their pointed hood echoing Mount Ararat.',
    },
    dialogueQuestion: {
      he: 'איזה רעיון טוב אפשר ללמוד מהסכם שמחלק זמנים ומקומות בהגינות בין קבוצות שונות?',
      ar: 'ما الفكرة التي نتعلمها من اتفاق يقسّم الأوقات والأماكن بعدل بين جماعات مختلفة؟',
      en: 'What fair-sharing lesson can we learn from agreements dividing spaces and times peacefully?',
    },
    ethicalNote: {
      he: 'מדגיש את ריבוי העדות הנוצריות בירושלים ואת הכובע הארמני המחודד כהשראה מאררט.',
      ar: 'يبرز تنوع الطوائف المسيحية في القدس وغطاء الرأس الأرمني المميز.',
      en: 'Honors Christian diversity in Jerusalem, including the pointed Armenian hood inspired by Mount Ararat.',
    },
    universalIdeaIds: ['diversity', 'covenant_trust'],
    visual: {
      robeHex: 0x262129,
      accentHex: 0x8c4a5a,
      skinHex: 0xe0b794,
      headwear: 'armenian_hood',
      prop: 'candle',
      representationKind: 'figure',
      sanctuaryPlaceId: 'church_of_the_holy_sepulchre',
      visualBadge: { he: 'כובע מחודד ארמני · נר תקווה', ar: 'قلنسوة أرمنية مدببة · شمعة', en: 'Pointed Armenian Hood · Candle' },
    },
  },
  {
    id: 'h18_mirza_ghulam_ahmad',
    religion: 'islam',
    era: 'modern',
    eraLabel: HISTORICAL_ERA_META.modern.label,
    period: { he: 'סוף המאה ה־19', ar: 'أواخر القرن التاسع عشر', en: 'Late 19th Century' },
    accentColorHex: '#2E8B8B',
    name: {
      he: 'מירזא ע׳ולאם אחמד',
      ar: 'ميرزا غلام أحمد',
      en: 'Mirza Ghulam Ahmad',
    },
    role: {
      he: 'מייסד העדה האסלאמית האחמדית (כבביר, חיפה)',
      ar: 'مؤسس الجماعة الإسلامية الأحمدية (الكبابير، حيفا)',
      en: 'Founder of the Ahmadiyya Muslim Community',
    },
    centralIdeas: {
      he: 'מייסד העדה האסלאמית האחמדית (שהמרכז שלה במזרח התיכון נמצא בשכונת כבביר בחיפה). הוא הציג את האסלאם כדת הפונה לכלל האנושות ושוחרת שלום, תחת הסיסמה: "אהבה לכל, שנאה לאיש".',
      ar: 'مؤسس الجماعة الإسلامية الأحمدية التي يقع مركزها بالشرق الأوسط في الكبابير بحيفا، ورفع شعار: «المحبة للجميع ولا كراهية لأحد».',
      en: 'Founder of the Ahmadiyya Muslim Community (centered in Kababir, Haifa), presenting Islam as a universal faith of peace under the motto “Love for all, hatred for none.”',
    },
    symbols: {
      he: 'טבעת העדה (חקוקה בפסוק מהקוראן להגנה), דגל שחור־לבן עם סהר, ושני הצריחים הגבוהים של מסגד מחמוד בחיפה.',
      ar: 'خاتم الجماعة المنقوش، العلم الأبيض والأسود مع الهلال، ومئذنتا مسجد محمود في حيفا.',
      en: 'Community engraved ring, black-and-white crescent flag, and the twin minarets of Mahmood Mosque in Haifa.',
    },
    periodAttire: {
      he: 'במקורות מתואר שימור המנהגים והלבוש המוסלמי הצנוע (כגון גלימה וכיסוי ראש); לבושו האישי של אחמד אינו מפורט.',
      ar: 'يصف التراث الحفاظ على اللباس الإسلامي المحتشم (عباءة وغطاء رأس).',
      en: 'Tradition highlights modest Muslim attire (robe and head covering); personal dress details are not emphasized.',
    },
    dialogueQuestion: {
      he: 'מה אומר לנו המשפט „אהבה לכל, שנאה לאיש” ביומיום שלנו בבית הספר?',
      ar: 'ماذا يعني لنا شعار «المحبة للجميع ولا كراهية لأحد» في حياتنا المدرسية؟',
      en: 'What does “Love for all, hatred for none” look like during an ordinary day at school?',
    },
    ethicalNote: {
      he: 'שילוב קהילה שכנה בחיפה מתוך כבוד ושפת שלום.',
      ar: 'عرض مجتمع جارٍ في حيفا باحترام ولغة سلام.',
      en: 'Includes the neighboring Haifa community with respect and peaceful framing.',
    },
    universalIdeaIds: ['peace_unity', 'hospitality'],
    visual: {
      robeHex: 0xf1f5f9,
      accentHex: 0x1e293b,
      skinHex: 0xcf9f78,
      headwear: 'turban',
      prop: 'book',
      representationKind: 'figure',
      sanctuaryPlaceId: 'dome_of_the_rock',
      visualBadge: { he: 'דגל שחור־לבן וסהר · טורבן', ar: 'علم أبيض وأسود · عمامة', en: 'Crescent Flag · Turban' },
    },
  },
  {
    id: 'h18_wasatiyya_qaradawi',
    religion: 'islam',
    era: 'modern',
    eraLabel: HISTORICAL_ERA_META.modern.label,
    period: { he: 'המאות ה־20–21', ar: 'القرنان 20–21', en: '20th–21st Centuries' },
    accentColorHex: '#2E8B8B',
    name: {
      he: 'חכמי זרם ה"וסטיה" ויוסף אל־קרדאווי',
      ar: 'علماء تيار «الوسطية» ويوسف القرضاوي',
      en: 'Wasatiyya Scholars & Yusuf al-Qaradawi',
    },
    role: {
      he: 'מקדמי „דרך האמצע” וזכויות אדם',
      ar: 'دعاة «طريق الوسط» وحقوق الإنسان',
      en: 'Advocates of the Balanced Middle Path',
    },
    centralIdeas: {
      he: 'הוגים בני זמננו המקדמים "דרך אמצע" מתונה. הם מלמדים כיצד לשמור על הלכות האסלאם מתוך כבוד לזכויות אדם, התייעצות הדדית וחיים משותפים גם במדינות שבהן המוסלמים הם מיעוט.',
      ar: 'مفكرون معاصرون يدعون إلى «الوسطية» والتوازن، وكيفية الجمع بين الالتزام الديني واحترام حقوق الإنسان والتشاور والعيش المشترك.',
      en: 'Modern thinkers promoting a balanced “middle path” (Wasatiyya) uniting religious observance with human rights, mutual consultation, and shared life—even where Muslims are a minority.',
    },
    symbols: {
      he: 'מסגד ומנארת (צריח הקריאה לתפילה), סהר וקוראן.',
      ar: 'المسجد والمئذنة والهلال والقرآن الكريم.',
      en: 'Mosque and minaret, crescent, and Quran.',
    },
    periodAttire: {
      he: 'במקורות מתואר כי צעירים ואנשי דת מוסלמים מאמצים לבוש אסלאמי מסורתי צנוע ("אל־זי אל־אסלאמי"), כיפות לבנות וזקנים.',
      ar: 'يرتدي كثير من الشباب وعلماء الدين لباساً إسلامياً تقليدياً محتشماً وقلنسوة بيضاء.',
      en: 'Sources note modest traditional Islamic attire (“al-ziyy al-Islami”), white skullcaps (kufi), and beards.',
    },
    dialogueQuestion: {
      he: 'מה היתרון של „דרך אמצע” שמאזנת בין מסורת קבועה לבין חיים במדינה מגוונת?',
      ar: 'ما فائدة «طريق الوسط» الذي يوازن بين التمسك بالتراث والعيش في مجتمع متنوع؟',
      en: 'Why can choosing a balanced “middle path” help people stay rooted while living well in a diverse society?',
    },
    ethicalNote: {
      he: 'הקשר אזרחי וחינוכי של התייעצות, מתינות וכבוד למיעוטים.',
      ar: 'سياق مدني وتربوي للاعتدال والتشاور واحترام الأقليات.',
      en: 'Framed educationally around moderation, consultation, and civic coexistence.',
    },
    universalIdeaIds: ['dialogue_balance', 'peace_unity'],
    visual: {
      robeHex: 0x334155,
      accentHex: 0xf8fafc,
      skinHex: 0xd5a47d,
      headwear: 'kufi_cap',
      prop: 'book',
      representationKind: 'figure',
      sanctuaryPlaceId: 'dome_of_the_rock',
      visualBadge: { he: 'כיפה לבנה · קוראן וצריח', ar: 'قلنسوة بيضاء · قرآن ومئذنة', en: 'White Cap · Book' },
    },
  },
];

export function getHistoricalFigureById(id: string): HistoricalFigure18 | undefined {
  return HISTORICAL_FIGURES_18.find((f) => f.id === id);
}
