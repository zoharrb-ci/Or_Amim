import type { CommunityId, LanguageCode, StationId } from '../types';

export interface HeritageSiteLink {
  id: string;
  url: string;
  shortLabel: Record<LanguageCode, string>;
  sourceName: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  sourceLang: 'en' | 'ar' | 'he';
  visibility: 'public';
}

export const HERITAGE_LINKS: Record<string, HeritageSiteLink> = {
  unesco_jerusalem: {
    id: 'unesco_jerusalem',
    url: 'https://whc.unesco.org/en/list/148/',
    shortLabel: {
      he: 'UNESCO: העיר העתיקה בירושלים',
      ar: 'اليونسكو: البلدة القديمة في القدس',
      en: 'UNESCO: Old City of Jerusalem',
    },
    sourceName: {
      he: 'UNESCO World Heritage Centre — Old City of Jerusalem',
      ar: 'مركز التراث العالمي لليونسكو — البلدة القديمة في القدس',
      en: 'UNESCO World Heritage Centre — Old City of Jerusalem',
    },
    description: {
      he: 'תיעוד מורשת עולמית, הקשר היסטורי ואדריכלי רב־דתי.',
      ar: 'توثيق تراث عالمي وسياق تاريخي ومعماري متعدد الأديان.',
      en: 'World Heritage documentation with historical and multi-faith architectural context.',
    },
    sourceLang: 'en',
    visibility: 'public',
  },
  britannica_holy_sepulchre: {
    id: 'britannica_holy_sepulchre',
    url: 'https://www.britannica.com/place/Holy-Sepulchre',
    shortLabel: {
      he: 'Britannica: כנסיית הקבר',
      ar: 'بريتانيكا: كنيسة القيامة',
      en: 'Britannica: Holy Sepulchre',
    },
    sourceName: {
      he: 'Encyclopaedia Britannica — Church of the Holy Sepulchre',
      ar: 'موسوعة بريتانيكا — كنيسة القيامة',
      en: 'Encyclopaedia Britannica — Church of the Holy Sepulchre',
    },
    description: {
      he: 'סקירה אנציקלופדית על הרוטונדה, העדות והמסורת.',
      ar: 'نظرة موسوعية حول الروتندا والطوائف والتقاليد.',
      en: 'Encyclopedic overview of the rotunda, Christian communities, and tradition.',
    },
    sourceLang: 'en',
    visibility: 'public',
  },
  britannica_dome_of_the_rock: {
    id: 'britannica_dome_of_the_rock',
    url: 'https://www.britannica.com/topic/Dome-of-the-Rock',
    shortLabel: {
      he: 'Britannica: כיפת הסלע',
      ar: 'بريتانيكا: قبة الصخرة',
      en: 'Britannica: Dome of the Rock',
    },
    sourceName: {
      he: 'Encyclopaedia Britannica — Dome of the Rock',
      ar: 'موسوعة بريتانيكا — قبة الصخرة',
      en: 'Encyclopaedia Britannica — Dome of the Rock',
    },
    description: {
      he: 'רקע אדריכלי והיסטורי על המבנה המתומן והעיטורים.',
      ar: 'خلفية معمارية وتاريخية حول المبنى المثمّن والزخارف.',
      en: 'Architectural and historical background on the octagonal shrine and mosaics.',
    },
    sourceLang: 'en',
    visibility: 'public',
  },
  gan_bahai: {
    id: 'gan_bahai',
    url: 'https://ganbahai.org.il/',
    shortLabel: {
      he: 'גני הבהאים (אתר רשמי)',
      ar: 'الحدائق البهائية (الموقع الرسمي)',
      en: 'Gan Bahai Official',
    },
    sourceName: {
      he: 'Bahá’í World Centre — Holy Places & Gardens',
      ar: 'المركز البهائي العالمي — الأماكن المقدسة والحدائق',
      en: 'Bahá’í World Centre — Holy Places & Gardens',
    },
    description: {
      he: 'מידע רשמי על תצפיות, שעות ביקור וערכי המרכז הבהאי בחיפה ועכו.',
      ar: 'معلومات رسمية حول الإطلالات وساعات الزيارة وقيم المركز البهائي في حيفا وعكا.',
      en: 'Official visitor information, viewpoints, hours, and heritage of the Bahá’í gardens in Haifa and Acre.',
    },
    sourceLang: 'en',
    visibility: 'public',
  },
  chckk_official: {
    id: 'chckk_official',
    url: 'https://chckk.org.il/english/',
    shortLabel: {
      he: 'CHCKK: המרכז למורשת הצ׳רקסית',
      ar: 'CHCKK: مركز التراث الشركسي',
      en: 'CHCKK Official',
    },
    sourceName: {
      he: 'המרכז למורשת הצ׳רקסית בכפר כמא (CHCKK)',
      ar: 'مركز التراث الشركسي في كفر كما (CHCKK)',
      en: 'Circassian Heritage Center — Kfar Kama (CHCKK)',
    },
    description: {
      he: 'תכנים ציבוריים על היסטוריה, שפה אדיגית, קוד כבוד ואורחות חיים.',
      ar: 'محتوى عام حول التاريخ واللغة الأديغية وقواعد الاحترام ونمط الحياة.',
      en: 'Public heritage resources on history, Adyghe language, code of respect, and daily life.',
    },
    sourceLang: 'en',
    visibility: 'public',
  },
  shimur_circassian: {
    id: 'shimur_circassian',
    url: 'https://www.shimur.org/sites/circassian-heritage-center-kfar-kama/?lang=en',
    shortLabel: {
      he: 'Shimur: מרכז המורשת הצ׳רקסית',
      ar: 'شيمور: مركز التراث الشركسي',
      en: 'Shimur: Circassian Center',
    },
    sourceName: {
      he: 'המועצה לשימור אתרי מורשת בישראל — כפר כמא',
      ar: 'مجلس حفظ مواقع التراث — كفر كما',
      en: 'Society for Preservation of Israel Heritage Sites — Kfar Kama',
    },
    description: {
      he: 'אינדקס מוסדי לביקורים וחינוך מורשת.',
      ar: 'دليل مؤسسي للزيارات والتربية التراثية.',
      en: 'Institutional heritage preservation index for visits and education.',
    },
    sourceLang: 'en',
    visibility: 'public',
  },
  shimur_bedouin: {
    id: 'shimur_bedouin',
    url: 'https://shimur.org/sites/bedouin-heritage-in-the-negev/',
    shortLabel: {
      he: 'Shimur: מורשת הבדואים בנגב',
      ar: 'شيمور: التراث البدوي في النقب',
      en: 'Shimur: Bedouin Heritage',
    },
    sourceName: {
      he: 'המועצה לשימור אתרי מורשת — בית אשל / הנגב',
      ar: 'مجلس حفظ مواقع التراث — التراث البدوي في النقب',
      en: 'Society for Preservation of Israel Heritage Sites — Bedouin Heritage',
    },
    description: {
      he: 'תיעוד מוסדי של מורשת האירוח והחיים בנגב.',
      ar: 'توثيق مؤسسي لتراث الضيافة والحياة في النقب.',
      en: 'Institutional documentation of hospitality heritage and life in the Negev.',
    },
    sourceLang: 'en',
    visibility: 'public',
  },
  inpa_mount_gerizim: {
    id: 'inpa_mount_gerizim',
    url: 'https://en.parks.org.il/reserve-park/mount-gerizim/',
    shortLabel: {
      he: 'INPA: גן לאומי הר גריזים',
      ar: 'سلطة الطبيعة والحدائق: جبل جرزيم',
      en: 'INPA: Mount Gerizim',
    },
    sourceName: {
      he: 'רשות הטבע והגנים — הר גריזים',
      ar: 'سلطة الطبيعة والحدائق — جبل جرزيم',
      en: 'Israel Nature and Parks Authority — Mount Gerizim',
    },
    description: {
      he: 'מידע רשמי על האתר, שעות ביקור והקשר קהילתי.',
      ar: 'معلومات رسمية عن الموقع وساعات الزيارة والسياق المجتمعي.',
      en: 'Official site information, visiting hours, and Samaritan community context.',
    },
    sourceLang: 'en',
    visibility: 'public',
  },
  unesco_mount_gerizim: {
    id: 'unesco_mount_gerizim',
    url: 'https://whc.unesco.org/en/tentativelists/5706/',
    shortLabel: {
      he: 'UNESCO: הר גריזים והשומרונים',
      ar: 'اليونسكو: جبل جرزيم والسامريون',
      en: 'UNESCO: Mount Gerizim',
    },
    sourceName: {
      he: 'UNESCO Tentative List — Mount Gerizim',
      ar: 'القائمة التمهيدية لليونسكو — جبل جرزيم',
      en: 'UNESCO Tentative List — Mount Gerizim',
    },
    description: {
      he: 'תיאור היסטורי־תרבותי רחב של הקהילה השומרונית והאתר.',
      ar: 'وصف تاريخي وثقافي واسع للطائفة السامرية والموقع.',
      en: 'Broad historical and cultural profile of Mount Gerizim and the Samaritan heritage.',
    },
    sourceLang: 'en',
    visibility: 'public',
  },
};

export const ALL_HERITAGE_LINKS: HeritageSiteLink[] = [
  HERITAGE_LINKS.unesco_jerusalem,
  HERITAGE_LINKS.britannica_holy_sepulchre,
  HERITAGE_LINKS.britannica_dome_of_the_rock,
  HERITAGE_LINKS.gan_bahai,
  HERITAGE_LINKS.chckk_official,
  HERITAGE_LINKS.shimur_circassian,
  HERITAGE_LINKS.shimur_bedouin,
  HERITAGE_LINKS.inpa_mount_gerizim,
  HERITAGE_LINKS.unesco_mount_gerizim,
];

export const HERITAGE_LINKS_BY_STATION: Record<StationId, HeritageSiteLink[]> = {
  temple_mount: [HERITAGE_LINKS.unesco_jerusalem],
  dome_of_the_rock: [HERITAGE_LINKS.britannica_dome_of_the_rock, HERITAGE_LINKS.unesco_jerusalem],
  church_of_the_holy_sepulchre: [
    HERITAGE_LINKS.britannica_holy_sepulchre,
    HERITAGE_LINKS.unesco_jerusalem,
  ],
  // Ethical boundary: Maqam Nabi Shu'ayb relies strictly on public-educational project materials
  // and local community guidance rather than external closed religious interpretations.
  nabi_shuayb_covenant: [],
};

export const HERITAGE_LINKS_BY_COMMUNITY: Partial<Record<CommunityId, HeritageSiteLink[]>> = {
  judaism: [HERITAGE_LINKS.unesco_jerusalem],
  islam: [HERITAGE_LINKS.britannica_dome_of_the_rock, HERITAGE_LINKS.unesco_jerusalem],
  christianity: [HERITAGE_LINKS.britannica_holy_sepulchre, HERITAGE_LINKS.unesco_jerusalem],
  druze: [],
  bedouin: [HERITAGE_LINKS.shimur_bedouin],
  circassian: [HERITAGE_LINKS.chckk_official, HERITAGE_LINKS.shimur_circassian],
  bahai: [HERITAGE_LINKS.gan_bahai],
  samaritans: [HERITAGE_LINKS.inpa_mount_gerizim, HERITAGE_LINKS.unesco_mount_gerizim],
};

export const DRUZE_PUBLIC_ONLY_SOURCE_NOTE: Record<LanguageCode, string> = {
  he: 'מקאם נבי שועייב (העדה הדרוזית): מקורות הביקור כאן מסתמכים על חומרים ציבוריים־חינוכיים של הפרויקט והנחיות הקהילה המקומית בלבד — ללא קישורים לפרשנות דתית סגורה.',
  ar: 'مقام النبي شعيب (الطائفة الدرزية): تعتمد المصادر هنا على مواد المشروع العامة والتربوية وإرشادات المجتمع المحلي فقط، دون روابط لتفسيرات دينية خاصة.',
  en: 'Maqam Nabi Shu’ayb (Druze community): references rely strictly on public-educational project materials and local community guidance — no links to closed religious interpretations.',
};
