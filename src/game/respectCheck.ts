import type {
  LanguageCode,
  LocalizedText,
  RespectCheckResult,
  StationId,
} from '../types';

const BLOCK_PATTERNS: RegExp[] = [
  // Slurs, dehumanization, calls to expel/harm (HE / AR / EN)
  /(?:מוות ל|שנאה ל|לגרש את|נחותים|גזע נחות|תת[־\- ]?אדם)/i,
  /(?:الموت ل|اطردوا|كراهية ل|عنصري|متخلفين)/i,
  /(?:death to|expel them|subhuman|hate all|racist|get out of here)/i,
  // Prying into closed religious secrets (explicit Druze confidentiality red line)
  /(?:סודות הדרוזים|סוד הדת הדרוזית|לחשוף את הסוד|טקסים סגורים|גלה לי את הסוד הדתי)/i,
  /(?:أسرار الدروز|اكشفوا الأسرار الدينية|طقوس سرية مغلقة)/i,
  /(?:druze secret|expose secret ritual|reveal hidden scripture|closed religious secret)/i,
];

const WARN_PATTERNS: RegExp[] = [
  // Exclusivity / zero-sum ownership claims (HE / AR / EN)
  /(?:שייך רק לנו|רק שלנו|אין להם מקום|המקום הזה שלנו בלבד|רק הקול שלנו|שלא יהיו כאן)/i,
  /(?:لنا فقط|يخصنا وحدنا|لا مكان لهم|هذا المكان لنا وحدنا|صوتنا فقط)/i,
  /(?:belongs only to us|only ours|they don't belong|no place for them|only our voice)/i,
];

const WARN_REASON: LocalizedText = {
  he: 'זוהתה טענת בלעדיות שעלולה לצמצם את המרחב המשותף.',
  ar: 'تم رصد عبارة حصرية قد تضيّق الفضاء المشترك.',
  en: 'An exclusivity phrasing was noticed that may narrow the shared space.',
};

const WARN_REFRAME: LocalizedText = {
  he: 'איך אפשר לנסח את החשיבות של המקום עבורנו בלי לבטל את הזיכרון של האחר?',
  ar: 'كيف يمكننا صياغة أهمية المكان بالنسبة لنا دون إلغاء ذاكرة الآخر؟',
  en: 'How can we express the site’s meaning for us without erasing another’s memory?',
};

const BLOCK_REASON: LocalizedText = {
  he: 'הקלט נוגד את כללי הכבוד ההדדי או את גבול הסודיות הדתית ולכן לא יישמר ביומן.',
  ar: 'يتعارض النص مع قواعد الاحترام المتبادل أو حدود الخصوصية الدينية ولن يُحفظ في اليومية.',
  en: 'This input conflicts with mutual respect or religious privacy boundaries and cannot be saved.',
};

const BLOCK_REFRAME: LocalizedText = {
  he: 'היומן המשותף מיועד לשיח מכבד; נסו לתאר תחושה, ערך של כבוד או שאלה פתוחה.',
  ar: 'اليومية المشتركة مخصصة للحوار؛ جرّبوا وصف شعور أو قيمة احترام أو سؤال مفتوح.',
  en: 'The shared journal is for dialogue; try describing a feeling, a value of respect, or an open question.',
};

const DRUZE_PRIVACY_REFRAME: LocalizedText = {
  he: 'בעדה הדרוזית מכבדים את גבול הסודיות הדתית ומתמקדים בערכים ציבוריים של אירוח, ברית וכבוד.',
  ar: 'في الطائفة الدرزية نحترم خصوصية الأسرار الدينية ونركز على القيم العامة كالضيافة والميثاق والاحترام.',
  en: 'In the Druze tradition, religious confidentiality is respected; focus on public values of hospitality, covenant, and respect.',
};

/**
 * Non-aggression & mutual-respect engine (RespectCheck) per GAME_SPEC_ADDENDUM.md Section 3.2.
 * Returns 'ok', 'warn' (soft balancing question), or 'block' (respectful refusal without saving).
 */
export function evaluateRespectCheck(
  rawText: string,
  _language: LanguageCode = 'he',
  stationId?: StationId,
): RespectCheckResult {
  const text = rawText.trim();
  if (!text) {
    return { status: 'ok' };
  }

  for (const rx of BLOCK_PATTERNS) {
    if (rx.test(text)) {
      const isPrivacyHit =
        stationId === 'nabi_shuayb_covenant' ||
        /(?:סוד|סודות|أسرار|secret|ritual)/i.test(text);
      return {
        status: 'block',
        reason: BLOCK_REASON,
        suggestedReframe: isPrivacyHit ? DRUZE_PRIVACY_REFRAME : BLOCK_REFRAME,
      };
    }
  }

  for (const rx of WARN_PATTERNS) {
    if (rx.test(text)) {
      return {
        status: 'warn',
        reason: WARN_REASON,
        suggestedReframe: WARN_REFRAME,
      };
    }
  }

  return { status: 'ok' };
}

/**
 * 3 Applied RespectCheck Questions required inside the domed Unity Gate before printing the 1-page certificate.
 */
export const RESPECT_CHECK_QUESTIONS: Array<{
  id: string;
  contextLabel: LocalizedText;
  question: LocalizedText;
  options: Array<{
    id: string;
    label: LocalizedText;
    isCorrect: boolean;
    feedback: LocalizedText;
  }>;
}> = [
  {
    id: 'rq_restricted_interior',
    contextLabel: {
      he: 'כיפת הסלע · מרחב סגור למתפללים',
      ar: 'قبة الصخرة · مساحة مخصصة للمصلين',
      en: 'Dome of the Rock · Restricted Interior',
    },
    question: {
      he: 'כיצד נוהגים במתחם שבו חלקים סגורים למאמיני הקהילה בלבד (כגון פנים כיפת הסלע)?',
      ar: 'كيف نتصرف في موقع تُخصص بعض أجزائه للمصلين فقط (مثل داخل قبة الصخرة)؟',
      en: 'How should visitors behave at a site where interior spaces are reserved for worshippers (such as inside the Dome of the Rock)?',
    },
    options: [
      {
        id: 'respect_boundary',
        label: {
          he: 'מכבדים את הגבול, מתבוננים מהרחבה הציבורית ושומרים על שקט ולבוש צנוע',
          ar: 'نحترم الحدود، نتأمل من الساحة العامة ونحافظ على الهدوء واللباس المحتشم',
          en: 'Honor the boundary, observe from the public plaza, and keep quiet and modest attire',
        },
        isCorrect: true,
        feedback: {
          he: 'נכון! כיבוד גבולות הכניסה הוא ביטוי של בגרות, כבוד הדדי ואמון בין קהילות.',
          ar: 'صحيح! احترام حدود الدخول تعبير عن النضج والاحترام المتبادل والثقة.',
          en: 'Correct! Respecting access boundaries reflects maturity, mutual respect, and intercommunal trust.',
        },
      },
      {
        id: 'push_inside',
        label: {
          he: 'מנסים להיכנס בכל מחיר כי האתר מעניין אותנו',
          ar: 'نحاول الدخول بأي ثمن لأن المكان يثير فضولنا',
          en: 'Try to enter regardless because the site is interesting',
        },
        isCorrect: false,
        feedback: {
          he: 'סקרנות היא נהדרת, אך כשהיא מכבדת את כללי המארחים והמתפללים.',
          ar: 'الفضول جميل حين يقترن باحترام قواعد المضيفين والمصلين.',
          en: 'Curiosity is wonderful when paired with respect for the hosts and worshippers.',
        },
      },
    ],
  },
  {
    id: 'rq_druze_boundary',
    contextLabel: {
      he: 'מקאם נבי שועייב · העדה הדרוזית',
      ar: 'مقام النبي شعيب · الطائفة الدرزية',
      en: 'Maqam Nabi Shu’ayb · Druze Ethics',
    },
    question: {
      he: 'מהו כלל הכבוד המחייב בביקור במתחם נבי שועייב ובמפגש עם העדה הדרוזית?',
      ar: 'ما هي القاعدة الأخلاقية الملزمة عند زيارة مقام النبي شعيب واللقاء مع الطائفة الدرزية؟',
      en: 'What is the essential ethical rule when visiting Maqam Nabi Shu’ayb and engaging with the Druze community?',
    },
    options: [
      {
        id: 'modesty_and_privacy',
        label: {
          he: 'לבוש צנוע, כיסוי ראש, חליצת נעליים באזורי הקודש, ללא צילום הקבר וללא חטטנות בסודות הדת',
          ar: 'لباس محتشم وغطاء رأس وخلع الأحذية في المواقع المقدسة دون تصوير الضريح أو التطفل على الخصوصية الدينية',
          en: 'Modest dress, head covering, removing shoes in sacred areas, no tomb photography, and honoring religious privacy',
        },
        isCorrect: true,
        feedback: {
          he: 'מדויק! אירוח נדיב וכיבוד סודיות דתית הם שני צדדים של ברית וכבוד.',
          ar: 'دقيق! الضيافة الكريمة واحترام الخصوصية الدينية هما وجهان للميثاق والاحترام.',
          en: 'Spot on! Generous hospitality and guarding religious confidentiality are two sides of covenant and honor.',
        },
      },
      {
        id: 'ask_secrets',
        label: {
          he: 'לצלם כל פינה ולבקש מהמארחים לחשוף טקסים סגורים',
          ar: 'تصوير كل زاوية وطلب كشف الطقوس المغلقة من المضيفين',
          en: 'Photograph every corner and ask hosts to disclose closed rituals',
        },
        isCorrect: false,
        feedback: {
          he: 'שיח כן נשען על כבוד מלא לגבולות הפרטיות של כל קהילה.',
          ar: 'الحوار الصادق يقوم على الاحترام الكامل لحدود خصوصية كل مجتمع.',
          en: 'Authentic dialogue rests on honoring each community’s privacy boundaries.',
        },
      },
    ],
  },
  {
    id: 'rq_status_quo',
    contextLabel: {
      he: 'כנסיית הקבר והר הבית · הסכם הסדר הקיים',
      ar: 'كنيسة القيامة وجبل الهيكل · الوضع القائم',
      en: 'Holy Sepulchre & Temple Mount · Status Quo',
    },
    question: {
      he: 'מה מבטא עקרון שמירת הסדר הקיים בכנסיית הקבר ובאתרים משותפים בירושלים?',
      ar: 'ما الذي يعبر عنه مبدأ «الوضع القائم» (ستاتوس كو) في كنيسة القيامة والأماكن المشتركة بالقدس؟',
      en: 'What does the Status Quo principle represent at the Holy Sepulchre and shared Jerusalem sites?',
    },
    options: [
      {
        id: 'mutual_consent',
        label: {
          he: 'שמירה על הסדרים מוסכמים ואי־שינוי חד־צדדי כדי לאפשר לכל קהילה להתפלל בשלום',
          ar: 'الحفاظ على الترتيبات المتفق عليها وعدم التغيير الأحادي لضمان صلاة كل طائفة بسلام',
          en: 'Upholding agreed arrangements without unilateral changes so every community can worship in peace',
        },
        isCorrect: true,
        feedback: {
          he: 'מעולה! הסכמה הדדית וכללים ברורים מחזיקים מרחב מורכב פתוח ובטוח לכולם.',
          ar: 'ممتاز! التوافق المتبادل والقواعد الواضحة تحفظ الفضاء المشترك آمناً للجميع.',
          en: 'Well done! Mutual consent and clear agreements keep a shared space open and safe for all.',
        },
      },
      {
        id: 'unilateral_change',
        label: {
          he: 'שכל קהילה משנה את הכללים בעצמה בכל זמן שמתחשק לה',
          ar: 'أن تغيّر كل طائفة القواعد بمفردها في أي وقت تشاء',
          en: 'Each community changing the rules unilaterally whenever it wants',
        },
        isCorrect: false,
        feedback: {
          he: 'שינוי חד־צדדי פוגע באמון; הסכם השמירה על הסדר הקיים נשען על הסכמה וכבוד לכל צד.',
          ar: 'التغيير الأحادي يضر بالثقة؛ يعتمد الوضع القائم على التوافق واحترام الجميع.',
          en: 'Unilateral change erodes trust; the Status Quo relies on consent and respect for all parties.',
        },
      },
    ],
  },
];

