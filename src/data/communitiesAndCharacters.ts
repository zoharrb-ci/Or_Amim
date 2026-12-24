import type {
  CommunityId,
  CommunityProfile,
  FabricOfLightStone,
  HoshenHosenCharacterCard,
  LocalizedText,
  TourProposal,
} from '../types';

/**
 * 7 Living Communities seated in the non-hierarchical circle of "היכל העדות" (Hall of Communities),
 * grounded directly in hoshen-hosen-hall-of-communities.pdf and GAME_SPEC_ADDENDUM.md.
 */
export const HALL_COMMUNITIES: CommunityProfile[] = [
  {
    id: 'judaism',
    accentColorHex: '#D4A843',
    name: {
      he: 'יהדות',
      ar: 'اليهودية',
      en: 'Judaism',
    },
    representativeTitle: {
      he: 'נציג מסורת בית המקדש והחושן',
      ar: 'ممثل تقليد الهيكل وصدرية الأحجار',
      en: 'Representative of The Temple & Choshen Tradition',
    },
    representativeId: 'rep_judaism',
    attireAndTraits: {
      he: 'אריג בהיר, גווני אבן וחול, עמידה זקופה ומתונה',
      ar: 'نسيج فاتح بألوان الحجر والرمل، وقفة معتدلة وهادئة',
      en: 'Light woven linen, Jerusalem stone & sand tones, poised and calm bearing',
    },
    musicCue: {
      he: 'פיוט שקט, שופר עמום ומיתר',
      ar: 'ترنيمة هادئة وشوفار خافت ووتر',
      en: 'Quiet piyyut, muted shofar & soft strings',
    },
    openingQuote: {
      he: 'החושן אינו מחזיר אותנו לאחור כדי לסגור דלתות — הוא מזכיר שכל אבן נחוצה כדי להחזיק את השלם.',
      ar: 'صدرية الأحجار لا تعيدنا للوراء لإغلاق الأبواب — بل تذكّرنا بأن كل حجر ضروري لصون الكل.',
      en: 'The breastplate does not pull us backward to close doors — it reminds us every stone is needed to hold the whole.',
    },
    values: [
      { he: 'זיכרון וערבות הדדית', ar: 'الذاكرة والتكافل المتبادل', en: 'Memory & Mutual Responsibility' },
      { he: 'הקשבה לריבוי קולות', ar: 'الإصغاء لتعدد الأصوات', en: 'Listening to Multiple Voices' },
      { he: 'שלום וכבוד האדם', ar: 'السلام وكرامة الإنسان', en: 'Peace & Human Dignity' },
    ],
    boundariesNote: {
      he: 'איסור טענת בלעדיות המוחקת את קיומם או זיכרונם של אחרים במרחב המשותף.',
      ar: 'الامتناع عن ادعاءات الحصرية التي تلغي وجود أو ذاكرة الآخرين في الفضاء المشترك.',
      en: 'Avoiding exclusivity claims that erase the presence or memory of others in the shared space.',
    },
    redLineRule: {
      he: 'מבוסס על מקורות מסורתיים והקשר חינוכי־השוואתי ללא טענה מחקרית למבנה קיים.',
      ar: 'مستند إلى مصادر تقليدية وسياق تربوي مقارن دون ادعاء أثري لبناء قائم.',
      en: 'Grounded in traditional sources and comparative educational context without archaeological claims of an existing structure.',
    },
    hospitalityFood: {
      he: 'חלה, שמן זית ומטבלים',
      ar: 'خبز الحلة وزيت الزيتون والمقبلات',
      en: 'Challah bread, olive oil & dips',
    },
    tourProposal: {
      id: 'tour_judaism_jerusalem',
      siteName: {
        he: 'הרובע היהודי ורחבת הכותל המערבי, ירושלים',
        ar: 'الحي اليهودي وساحة حائط البراق، القدس',
        en: 'Jewish Quarter & Western Wall Plaza, Jerusalem',
      },
      region: { he: 'ירושלים', ar: 'القدس', en: 'Jerusalem' },
      durationMinutes: 75,
      accessibilityNote: {
        he: 'מסלול מונגש בחלקו עם מעליות ברובע ובמרכז המבקרים; יש לתאם מראש לקבוצות.',
        ar: 'مسار مهيأ جزئياً بالمصاعد؛ يُنصح بالتنسيق المسبق للمجموعات.',
        en: 'Partially step-free with elevators in the visitor center; advance group coordination recommended.',
      },
      requiresVerification: true,
      etiquetteRules: [
        { he: 'לבוש מכבד ושמירה על שקט באזורי תפילה', ar: 'لباس محتشم وهدوء في مناطق الصلاة', en: 'Respectful attire and quiet demeanor in prayer zones' },
        { he: 'התבוננות בשכבות הזיכרון ובשילוב בין עתיק לחדש', ar: 'تأمل طبقات الذاكرة والالتقاء بين القديم والحديث', en: 'Observing layers of memory and old-meets-new architecture' },
      ],
      reflectionPrompt: {
        he: 'איזו שכבת זיכרון ברובע מעוררת בך תחושת אחריות כלפי שכנים בני מסורות אחרות?',
        ar: 'أي طبقة من الذاكرة تثير لديك شعوراً بالمسؤولية تجاه الجيران من تقاليد أخرى؟',
        en: 'Which layer of memory inspires responsibility toward neighbors of other traditions?',
      },
    },
  },
  {
    id: 'islam',
    accentColorHex: '#2E8B8B',
    name: {
      he: 'אסלאם',
      ar: 'الإسلام',
      en: 'Islam',
    },
    representativeTitle: {
      he: 'נציגת מסורת כיפת הסלע ואמנות הכתב',
      ar: 'ممثلة تقليد قبة الصخرة والخط العربي',
      en: 'Representative of Dome of the Rock & Calligraphy',
    },
    representativeId: 'rep_islam',
    attireAndTraits: {
      he: 'טורקיז וזהב מאופק, קווים וצורות מדויקות וצעיף רך',
      ar: 'فيروزي وذهبي هادئ، خطوط هندسية ووشاح ناعم',
      en: 'Turquoise & muted gold, geometric lines & soft scarf',
    },
    musicCue: {
      he: 'עוד רך, חליל ניי ומקצב איטי',
      ar: 'عود ناعم وناي وإيقاع بطيء',
      en: 'Soft oud, ney flute & gentle tempo',
    },
    openingQuote: {
      he: 'במעגל מתומן אין פינה שנדחקת החוצה; הסדר האמיתי מתחיל בהכנסת אורחים ובמילה מכבדת.',
      ar: 'في الدائرة المثمّنة لا زاوية تُدفع للخارج؛ النظام الحقيقي يبدأ بكرم الضيافة والكلمة الطيبة.',
      en: 'In an octagonal circle no corner is pushed aside; true order begins with hospitality and a respectful word.',
    },
    values: [
      { he: 'רחמים וחסד', ar: 'الرحمة والإحسان', en: 'Mercy & Compassion' },
      { he: 'איזון צורות ואור', ar: 'التناغم الهندسي والنور', en: 'Geometric Harmony & Light' },
      { he: 'הכנסת אורחים וכבוד האדם', ar: 'كرم الضيافة وكرامة الإنسان', en: 'Hospitality & Human Dignity' },
    ],
    boundariesNote: {
      he: 'מניעת דעות קדומות והקפדה על שפה מדויקת ומכבדת כלפי האמונה והמרחב המקודש.',
      ar: 'تجنب الصور النمطية والحرص على لغة دقيقة ومحترمة تجاه الإيمان والمكان المقدس.',
      en: 'Preventing stereotypes and maintaining accurate, respectful language toward faith and sacred spaces.',
    },
    redLineRule: {
      he: 'היכרות אדריכלית ותרבותית מכבדת ללא הכללות או דעות קדומות.',
      ar: 'معرفة معمارية وثقافية محترمة دون تعميمات أو صور نمطية.',
      en: 'Respectful architectural and cultural literacy free of generalizations or stereotypes.',
    },
    hospitalityFood: {
      he: 'תמרים, קפה מתובל ומאפים',
      ar: 'تمر وقهوة متبّلة ومعجنات',
      en: 'Dates, spiced coffee & pastries',
    },
    tourProposal: {
      id: 'tour_islam_jerusalem',
      siteName: {
        he: 'רחבת אל־חרם אל־שריף (כללי ביקור חיצוני — פנים המבנים למתפללים בלבד)',
        ar: 'ساحة الحرم الشريف (زيارة خارجية — داخل القبة للمصلين فقط)',
        en: 'Haram al-Sharif Esplanade (external visit rules; interiors for worshippers)',
      },
      region: { he: 'ירושלים', ar: 'القدس', en: 'Jerusalem' },
      durationMinutes: 75,
      accessibilityNote: {
        he: 'המוזיאון מונגש במלואו; לרחבת העיר העתיקה יש לוודא שעות ביקור ומסלול נגיש מראש.',
        ar: 'المتحف مهيأ بالكامل؛ يُنصح بالتحقق من ساعات الزيارة والمسار المهيأ مسبقاً.',
        en: 'Museum is fully accessible; verify visiting hours and step-free access for Old City plazas in advance.',
      },
      requiresVerification: true,
      etiquetteRules: [
        { he: 'לבוש צנוע וכבוד למתפללים במרחב הציבורי', ar: 'لباس محتشم واحترام للمصلين في الفضاء العام', en: 'Modest dress and respect for worshippers in public spaces' },
        { he: 'קריאת איזון שווה, אמנות הכתב ואדריכלות אור', ar: 'قراءة التناظر والخط العربي وعمارة النور', en: 'Observing symmetry, calligraphy, and architecture of light' },
      ],
      reflectionPrompt: {
        he: 'כיצד דפוס צורות מאוזן מזכיר לנו מקום שווה לכל קהילה בעיר?',
        ar: 'كيف يذكّرنا النمط الهندسي المتوازن بمكان متساوٍ لكل مجتمع في المدينة؟',
        en: 'How does a balanced geometric pattern remind us of equal footing for every community?',
      },
    },
  },
  {
    id: 'christianity',
    accentColorHex: '#8C4A5A',
    name: {
      he: 'נצרות',
      ar: 'المسيحية',
      en: 'Christianity',
    },
    representativeTitle: {
      he: 'נציג מסורת כנסיית הקבר והקהילות המזרחיות',
      ar: 'ممثل تقليد كنيسة القيامة والكنائس الشرقية',
      en: 'Representative of Holy Sepulchre & Eastern Communities',
    },
    representativeId: 'rep_christianity',
    attireAndTraits: {
      he: 'ארגמן כהה וכותנה טבעית, תנועה שקטה ופתוחה',
      ar: 'أرجواني داكن وقطن طبيعي، حركة هادئة ومنفتحة',
      en: 'Deep burgundy & natural cotton, calm and open presence',
    },
    musicCue: {
      he: 'פעמון רחוק, מקהלה מהדהדת ועוגב עדין',
      ar: 'جرس بعيد وجوقة صوتية وأرغن لطيف',
      en: 'Distant bell, acoustic choir & gentle organ',
    },
    openingQuote: {
      he: 'תחת קורת גג אחת פועמות שעות וקהילות שונות; החמלה היא השפה שמחברת ביניהן.',
      ar: 'تحت سقف واحد تنبض ساعات وطوائف متعددة؛ الرحمة هي اللغة التي تصل بينها.',
      en: 'Under one roof, diverse hours and communities beat together; compassion is the language uniting them.',
    },
    values: [
      { he: 'חמלה ותקווה משותפת', ar: 'الرحمة والرجاء المشترك', en: 'Compassion & Shared Hope' },
      { he: 'ריבוי קהילות תחת קורת גג אחת', ar: 'تعدد الطوائف تحت سقف واحد', en: 'Many Communities Under One Roof' },
      { he: 'אור משותף והתחדשות', ar: 'النور المشترك والتجدد', en: 'Shared Light & Renewal' },
    ],
    boundariesNote: {
      he: 'הכרה בריבוי הזרמים והקהילות בנצרות (מזרחיים, קתולים, ארמנים, קופטים ועוד) ללא אחידות כפויה.',
      ar: 'الاعتراف بتعدد الطوائف المسيحية (أرثوذكس، كاثوليك، أرمن، أقباط وغيرها) دون اختزال.',
      en: 'Honoring the diversity of Christian denominations (Orthodox, Catholic, Armenian, Coptic, and more) without flattening them.',
    },
    redLineRule: {
      he: 'הצגת ריבוי העדות והזרמים במרחב הבין־עדתי בירושלים בכבוד ובדיוק.',
      ar: 'عرض تعدد الطوائف في الفضاء المشترك بالقدس باحترام ودقة.',
      en: 'Presenting Jerusalem’s intercommunal Christian diversity with respect and accuracy.',
    },
    hospitalityFood: {
      he: 'לחם, יין/מיץ ענבים ושמן',
      ar: 'خبز وعصير عنب وزيت',
      en: 'Bread, grape juice/wine & olive oil',
    },
    tourProposal: {
      id: 'tour_christianity_jerusalem',
      siteName: {
        he: 'כנסיית הקבר והרובע הנוצרי / הרובע הארמני',
        ar: 'كنيسة القيامة والحي المسيحي / الحي الأرمني',
        en: 'Church of the Holy Sepulchre & Christian / Armenian Quarters',
      },
      region: { he: 'ירושלים', ar: 'القدس', en: 'Jerusalem' },
      durationMinutes: 75,
      accessibilityNote: {
        he: 'רחובות אבן עתיקים עם מדרגות בחלק מהמעברים; יש לתכנן מסלול מונגש משער יפו.',
        ar: 'شوارع حجرية قديمة فيها درجات؛ يُنصح بالتخطيط لمسار مهيأ من باب الخليل.',
        en: 'Historic stone lanes include stairs in sections; plan step-free approach via Jaffa Gate.',
      },
      requiresVerification: true,
      etiquetteRules: [
        { he: 'שמירה על שקט, כיסוי כתפיים וכבוד לטקסים פעילים', ar: 'الحفاظ على الهدوء ولباس محتشم واحترام الطقوس الجارية', en: 'Quiet speech, covered shoulders, and respect for active liturgies' },
        { he: 'הבחנה בין זרמים, פסיפסים ואור הנרות', ar: 'ملاحظة تنوع الطوائف والفسيفساء ونور الشموع', en: 'Noticing diverse traditions, mosaics, and candlelight' },
      ],
      reflectionPrompt: {
        he: 'כיצד מצליחות קהילות שונות לחלוק את אותו מרחב בעזרת כללים מוסכמים והקשבה?',
        ar: 'كيف تنجح طوائف مختلفة في تقاسم المكان نفسه عبر قواعد متفق عليها وإصغاء؟',
        en: 'How do distinct communities share the same hall through agreed norms and listening?',
      },
    },
  },
  {
    id: 'druze',
    accentColorHex: '#4E7A5B',
    name: {
      he: 'העדה הדרוזית',
      ar: 'الطائفة الدرزية',
      en: 'Druze Community',
    },
    representativeTitle: {
      he: 'מארח הדיוואן ומקאם נבי שועייב',
      ar: 'مضيف الديوان ومقام النبي شعيب',
      en: 'Host of the Diwan & Maqam Nabi Shu’ayb',
    },
    representativeId: 'rep_druze',
    attireAndTraits: {
      he: 'לבוש מסורתי מכובד, איפוק ואדיבות',
      ar: 'لباس تقليدي وقور، رزانة ولطف',
      en: 'Dignified traditional attire, restraint & graciousness',
    },
    musicCue: {
      he: 'רבאבה וצליל מעיינות גליליים',
      ar: 'ربابة وخرير ينابيع الجليل',
      en: 'Rababa strings & Galilean spring waters',
    },
    openingQuote: {
      he: 'כבוד האורח והשמירה על סודיות מקודשת אינם סותרים — הם שני צדדים של אמון עמוק.',
      ar: 'إكرام الضيف وحفظ الخصوصية الدينية لا يتعارضان — بل هما وجهان لثقة عميقة.',
      en: 'Honoring the guest and guarding sacred privacy do not conflict — they are two sides of deep trust.',
    },
    values: [
      { he: 'אירוח, ברית וערבות הדדית', ar: 'الضيافة والميثاق والتكافل', en: 'Hospitality, Covenant & Solidarity' },
      { he: 'כיבוד המילה והאמת', ar: 'صدق اللسان واحترام الكلمة', en: 'Truthfulness & Honoring One’s Word' },
      { he: 'כבוד גבולות ופרטיות דתית', ar: 'احترام الحدود والخصوصية الدينية', en: 'Respecting Religious Boundaries & Privacy' },
    ],
    boundariesNote: {
      he: 'ביקור מכבד מחייב לבוש צנוע, שקט והקפדה על הנחיות צילום, ללא חטטנות בטקסים פנימיים.',
      ar: 'تتطلب الزيارة المحترمة لباساً محتشماً وهدوءاً والتزاماً بقواعد التصوير دون تطفل على الطقوس الداخلية.',
      en: 'Respectful visits require modest dress, quiet demeanor, and photography etiquette without prying into closed rituals.',
    },
    redLineRule: {
      he: 'קו אדום: אין להציג סודות דתיים פנימיים או חידות החושפות טקסים סגורים; המוקד הוא ערכים ציבוריים של אירוח, כבוד וברית.',
      ar: 'خط أحمر: يُمنع عرض أسرار دينية داخلية أو ألغاز تكشف طقوساً مغلقة؛ التركيز على القيم العامة كالضيافة والاحترام والميثاق.',
      en: 'Red line: Never display internal religious secrets or riddles attempting to expose closed rituals; focus strictly on public values of hospitality, honor, and covenant.',
    },
    hospitalityFood: {
      he: 'פיתה על סאג׳, לבנה ושמן זית',
      ar: 'خبز الصاج واللبنة وزيت الزيتون',
      en: 'Saj flatbread, labneh & olive oil',
    },
    tourProposal: {
      id: 'tour_druze_galilee',
      siteName: {
        he: 'מקאם נבי שועייב (קרני חיטין) ומרכז מורשת דרוזי בגליל',
        ar: 'مقام النبي شعيب (قرون حطين) ومركز تراث درزي في الجليل',
        en: 'Maqam Nabi Shu’ayb (Horns of Hattin) & Druze Heritage Center in Galilee',
      },
      region: { he: 'הגליל התחתון', ar: 'الجليل الأسفل', en: 'Lower Galilee' },
      durationMinutes: 75,
      accessibilityNote: {
        he: 'הרחבה המרכזית וחלקי האירוח נגישים; יש לתאם הגעה קבוצתית מראש (במיוחד סביב אפריל).',
        ar: 'الساحة المركزية ومناطق الضيافة مهيأة؛ يُرجى تنسيق الزيارات الجماعية مسبقاً.',
        en: 'Main courtyard and hospitality areas are accessible; coordinate group visits in advance (especially around April).',
      },
      requiresVerification: true,
      etiquetteRules: [
        { he: 'לבוש צנוע וארוך, כיסוי ראש, חליצת נעליים באזורי הקודש, שקט וללא צילום הקבר', ar: 'لباس محتشم وطويل وغطاء رأس وخلع الأحذية في المواقع المقدسة وهدوء ومنع تصوير الضريح', en: 'Modest long dress, head covering, shoes off in sacred zones, quiet, and no tomb photography' },
        { he: 'הקשבה לערכי הברית, האירוח והשירות הציבורי ללא שאלות חטטניות על סוד דתי', ar: 'الإصغاء لقيم الميثاق والضيافة دون أسئلة متطفلة عن الأسرار الدينية', en: 'Listening to values of covenant and hospitality while honoring religious privacy' },
      ],
      reflectionPrompt: {
        he: 'איך כיבוד גבולות ופרטיות של קהילה אחרת מחזק דווקא את האמון והקרבה?',
        ar: 'كيف يعزز احترام حدود وخصوصية مجتمع آخر الثقة والقرب المتبادل؟',
        en: 'How does respecting another community’s privacy boundaries deepen mutual trust?',
      },
    },
  },
  {
    id: 'bedouin',
    accentColorHex: '#C27D38',
    name: {
      he: 'חברה בדואית',
      ar: 'المجتمع البدوي',
      en: 'Bedouin Community',
    },
    representativeTitle: {
      he: 'שומרת מסורת המדבר והאירוח',
      ar: 'حافظة تراث الصحراء والضيافة',
      en: 'Keeper of Desert Heritage & Hospitality',
    },
    representativeId: 'rep_bedouin',
    attireAndTraits: {
      he: 'רקמה מסורתית בגווני מדבר ואדמה',
      ar: 'تطريز تقليدي بألوان الصحراء والأرض',
      en: 'Traditional embroidery in desert ochre & earth tones',
    },
    musicCue: {
      he: 'רבאבה מדברית ומקצב תוף עדין',
      ar: 'ربابة صحراوية وإيقاع دف ناعم',
      en: 'Desert rababa & gentle frame-drum rhythm',
    },
    openingQuote: {
      he: 'במדבר האוהל נפתח לכל עובר אורח; הכנסת האורחים היא חוק של קיום.',
      ar: 'في الصحراء تُفتح الخيمة لكل عابر سبيل؛ إكرام الضيف قانون حياة.',
      en: 'In the desert, the tent opens to every traveler; hospitality is a law of survival.',
    },
    values: [
      { he: 'הכנסת אורחים בדיוואן/שיק', ar: 'كرم الضيافة في الشق والديوان', en: 'Hospitality in the Shiq / Diwan' },
      { he: 'ידע מדברי, חקלאות ושירה בעל פה', ar: 'المعرفة الصحراوية والزراعة والشعر الشفهي', en: 'Desert Wisdom, Agriculture & Oral Poetry' },
      { he: 'אחווה וכבוד למילה', ar: 'الأخوة واحترام الكلمة', en: 'Brotherhood & Honoring One’s Word' },
    ],
    boundariesNote: {
      he: 'כבוד למארחים, להקשבה לסיפורי זקני הקהילה ולהימנעות מתיאורים מיושנים ולא מדויקים.',
      ar: 'احترام المضيفين والإصغاء لحكايات الكبار وتجنب الصور النمطية.',
      en: 'Respecting hosts, listening to community elders, and avoiding reductive clichés.',
    },
    redLineRule: {
      he: 'הצגת החברה הבדואית במגוון העכשווי והמסורתי שלה בכבוד.',
      ar: 'تقديم المجتمع البدوي بتنوعه المعاصر والتقليدي باحترام.',
      en: 'Representing contemporary and traditional Bedouin life with dignity.',
    },
    hospitalityFood: {
      he: 'תה עם מרווה/נענע, קפה מר ולחם סאג׳',
      ar: 'شاي بالميرمية والنعناع وقهوة عربية وخبز صاج',
      en: 'Sage/mint tea, spiced coffee & saj bread',
    },
    tourProposal: {
      id: 'tour_bedouin_negev',
      siteName: {
        he: 'מרכז ג׳ו אלון, ליד קיבוץ להב (הנגב)',
        ar: 'مركز جو ألون قرب كيبوتس لاهف (النقب)',
        en: 'Joe Alon Center, Lahav (Negev)',
      },
      region: { he: 'הנגב', ar: 'النقب', en: 'Negev' },
      durationMinutes: 75,
      accessibilityNote: {
        he: 'מרכזי אירוח מונגשים לכיסאות גלגלים; יש לתאם מפגש מודרך מראש.',
        ar: 'مراكز الضيافة مهيأة؛ يُرجى تنسيق الزيارة الموجهة مسبقاً.',
        en: 'Visitor hospitality centers are wheelchair accessible; book guided visits in advance.',
      },
      requiresVerification: true,
      etiquetteRules: [
        { he: 'כיבוד כללי האירוח באוהל ובדיוואן והקשבה לשירה בעל פה', ar: 'احترام آداب الضيافة والإصغاء للشعر الشفهي', en: 'Observing tent hospitality customs and listening to oral poetry' },
      ],
      reflectionPrompt: {
        he: 'מה משמעותה של הכנסת אורחים פתוחה בעיר ובכיתה שלנו היום?',
        ar: 'ما معنى الضيافة المفتوحة في مدينتنا وصفنا اليوم؟',
        en: 'What does open-hearted hospitality look like in our city and classroom today?',
      },
    },
  },
  {
    id: 'circassian',
    accentColorHex: '#3B6E8C',
    name: {
      he: 'העדה הצ׳רקסית',
      ar: 'المجتمع الشركسي',
      en: 'Circassian Community',
    },
    representativeTitle: {
      he: 'שומר ה״חאבזה״ והשפה האדיגית',
      ar: 'حارس «الأديغة خابزة» واللغة الشركسية',
      en: 'Keeper of Adyghe Khabze & Circassian Language',
    },
    representativeId: 'rep_circassian',
    attireAndTraits: {
      he: 'קווים מסורתיים כהים ובהירים, יציבה מכובדת',
      ar: 'خطوط تقليدية داكنة وفاتحة، وقفة وقورة',
      en: 'Classic dark & light traditional lines, dignified posture',
    },
    musicCue: {
      he: 'אקורדיון, כלי נשיפה קווקזי ומקצב מחול',
      ar: 'أكورديون وآلة نفخ قوقازية وإيقاع رقص تراثي',
      en: 'Accordion, Caucasian wind melody & graceful dance pulse',
    },
    openingQuote: {
      he: 'החאבזה מלמדת איפוק, כבוד למילה ואחווה — גם כשיש מחלוקת.',
      ar: 'تعلّم الخابزة ضبط النفس واحترام الكلمة والأخوة — حتى عند الاختلاف.',
      en: 'Khabze teaches restraint, honoring one’s word, and kinship — even amidst disagreement.',
    },
    values: [
      { he: 'ה״חאבזה״ — כללי כבוד, מוסר ואיפוק', ar: '«الخابزة» — مدونة أخلاقية للاحترام وضبط النفس', en: 'Khabze — Ethical Code of Honor & Restraint' },
      { he: 'שימור השפה האדיגית והמורשת', ar: 'الحفاظ على اللغة الأديغية والتراث', en: 'Preserving the Adyghe Language & Heritage' },
      { he: 'אירוח, מחול וכבוד לקשישים', ar: 'الضيافة والرقص التراثي واحترام الكبار', en: 'Hospitality, Dance & Reverence for Elders' },
    ],
    boundariesNote: {
      he: 'כבוד למסורת המקומית בכפרים כפר כמא וריחאניה ולהבחנה התרבותית הייחודית.',
      ar: 'احترام التقاليد المحلية في كفر كما والريحانية والخصوصية الثقافية الفريدة.',
      en: 'Respecting local traditions in Kfar Kama and Rehaniya and their distinct cultural heritage.',
    },
    redLineRule: {
      he: 'שימור זהות ושפה נדירה ללא טשטוש או בלבול עם קבוצות אחרות.',
      ar: 'صون الهوية واللغة النادرة دون خلطها بمجموعات أخرى.',
      en: 'Honoring a rare language and identity without conflating it with other groups.',
    },
    hospitalityFood: {
      he: 'גבינה צ׳רקסית ומאפי חלוז׳ מסורתיים',
      ar: 'الجبنة الشركسية ومعجنات الحلوظ التقليدية',
      en: 'Circassian cheese & traditional haluj pastries',
    },
    tourProposal: {
      id: 'tour_circassian_galilee',
      siteName: {
        he: 'המרכז למורשת הצ׳רקסית (בית שאמי, כפר כמא — 1903)',
        ar: 'مركز التراث الشركسي (بيت شامي، كفر كما — 1903)',
        en: 'Circassian Heritage Center (Beit Shami, Kfar Kama — 1903)',
      },
      region: { he: 'הגליל התחתון', ar: 'الجليل الأسفل', en: 'Lower Galilee' },
      durationMinutes: 75,
      accessibilityNote: {
        he: 'פתוח שלישי–שבת 10:00–17:00 (סגור בימי ראשון); יש לוודא שעות פתיחה עדכניות לפני ההגעה.',
        ar: 'مفتوح الثلاثاء–السبت 10:00–17:00 (مغلق الأحد)؛ يُنصح بالتحقق من الساعات قبل الزيارة.',
        en: 'Open Tue–Sat 10:00–17:00 (closed Sun); verify current hours before visiting.',
      },
      requiresVerification: true,
      etiquetteRules: [
        { he: 'כיבוד המרחב הכפרי והקשבה לסיפורי השפה האדיגית והחאבזה', ar: 'احترام الفضاء القروي والإصغاء لقصص اللغة والخابزة', en: 'Respecting village neighborhoods and listening to Adyghe heritage stories' },
      ],
      reflectionPrompt: {
        he: 'איזה עיקרון מתוך כללי האיפוק והכבוד למילה („חאבזה”) תרצו לאמץ בשיח הכיתתי?',
        ar: 'أي مبدأ من مدونة ضبط النفس واحترام الكلمة تودون اعتماده في حواركم؟',
        en: 'Which principle of restraint and honoring one’s word would you bring into group dialogue?',
      },
    },
  },
  {
    id: 'bahai',
    accentColorHex: '#6A6E9E',
    name: {
      he: 'הדת הבהאית',
      ar: 'الديانة البهائية',
      en: 'Bahá’í Faith',
    },
    representativeTitle: {
      he: 'אדריכל/ית הגנים והאחדות',
      ar: 'مهندس/ة الحدائق والوحدة',
      en: 'Architect of Gardens & Unity',
    },
    representativeId: 'rep_bahai',
    attireAndTraits: {
      he: 'בהיר, נקי ומאופק, תנועה רגועה',
      ar: 'فاتح ونقي وهادئ، حركة متزنة',
      en: 'Light, clean and serene attire, tranquil composure',
    },
    musicCue: {
      he: 'מיתרים משתלבים וצליל פעמון עדין',
      ar: 'أوتار متناغمة وصوت جرس لطيف',
      en: 'Harmonic strings & delicate chime',
    },
    openingQuote: {
      he: 'אחדות האנושות אינה מחיקת הגוונים — היא גן שבו כל פרח שומר על צורתו.',
      ar: 'وحدة الإنسانية لا تعني محو الألوان — بل هي حديقة يحافظ فيها كل زهر على شكله.',
      en: 'The unity of humanity does not erase colors — it is a garden where every flower keeps its form.',
    },
    values: [
      { he: 'אחדות האנושות בתוך גיוון', ar: 'وحدة الإنسانية في التنوع', en: 'Unity of Humanity in Diversity' },
      { he: 'שוויון מגדרי וחיפוש אמת', ar: 'المساواة بين الجنسين والبحث عن الحقيقة', en: 'Gender Equality & Search for Truth' },
      { he: 'שקט, איזון שווה ואדריכלות גנים', ar: 'السكينة والتناظر وعمارة الحدائق', en: 'Serenity, Symmetry & Garden Craft' },
    ],
    boundariesNote: {
      he: 'שמירה על שקט, צניעות בלבוש וכבוד לאתרים המקודשים והגנים בחיפה ובעכו.',
      ar: 'الحفاظ على الهدوء واللباس المحتشم واحترام الأماكن المقدسة والحدائق في حيفا وعكا.',
      en: 'Maintaining silence, modest dress, and reverence in the sacred gardens of Haifa and Acre.',
    },
    redLineRule: {
      he: 'הימנעות מהפיכת המרחב השקט לרעשני; התבוננות שקטה ביופי ובהשתלבות.',
      ar: 'تجنب الضوضاء في المساحات الهادئة والتأمل بوقار في الجمال والتناغم.',
      en: 'Preserving stillness and quiet reflection in sacred garden spaces.',
    },
    hospitalityFood: {
      he: 'תה פרחוני, מים צוננים ופירות עונתיים',
      ar: 'شاي بالأزهار ومياه باردة وفواكه موسمية',
      en: 'Floral tea, cool water & seasonal fruit',
    },
    tourProposal: {
      id: 'tour_bahai_haifa_acre',
      siteName: {
        he: 'הגנים הבהאיים ומקדש הבאב (חיפה) ואל־בהג׳ה (עכו)',
        ar: 'الحدائق البهائية ومقام الباب (حيفا) والبهجة (عكا)',
        en: 'Bahá’í Gardens & Shrine of the Báb (Haifa) & Al-Bahji (Acre)',
      },
      region: { he: 'חיפה ועכו', ar: 'حيفا وعكا', en: 'Haifa & Acre' },
      durationMinutes: 75,
      accessibilityNote: {
        he: 'הטיילת הראשית וגני בהג׳י מונגשים; הטרסות המדורגות בחיפה כוללות מדרגות רבות.',
        ar: 'الممشى الرئيسي وحدائق البهجة مهيأة؛ المدرجات في حيفا تحتوي على درجات كثيرة.',
        en: 'Main promenade and Bahjí Gardens are accessible; stepped Haifa terraces involve stairs.',
      },
      requiresVerification: true,
      etiquetteRules: [
        { he: 'לבוש מכבד (כתפיים וברכיים מכוסות), שקט ואין להכניס מזון לגנים', ar: 'لباس محتشم وهدوء ومنع إدخال الطعام إلى الحدائق', en: 'Modest attire, quiet voices, and no food inside the gardens' },
        { he: 'התבוננות באיזון שווה, שקט וצורות מדויקות', ar: 'التأمل في التناظر والسكينة والهندسة', en: 'Contemplating symmetry, stillness, and garden geometry' },
      ],
      reflectionPrompt: {
        he: 'אילו „פרחים שונים” בקבוצה שלנו הופכים את הגן המשותף ליפה וחזק יותר?',
        ar: 'أي «أزهار مختلفة» في مجموعتنا تجعل الحديقة المشتركة أجمل وأقوى؟',
        en: 'Which different “flowers” in our group make the shared garden stronger and richer?',
      },
    },
  },
];

export const FUTURE_EXPANSION_COMMUNITIES: Array<{
  id: CommunityId;
  name: LocalizedText;
  note: LocalizedText;
}> = [
  {
    id: 'samaritans',
    name: { he: 'שומרונים', ar: 'السامريون', en: 'Samaritans' },
    note: { he: 'הר גריזים וחולון — שמירת תורה עתיקה ושיח בין־קהילתי', ar: 'جبل جرزيم وحولون — تراث قديم وحوار مجتمعي', en: 'Mount Gerizim & Holon — ancient heritage & community dialogue' },
  },
  {
    id: 'ahmadiyya',
    name: { he: 'אחמדים', ar: 'الجماعة الأحمدية', en: 'Ahmadiyya' },
    note: { he: 'שכונת כבאביר בחיפה — „אהבה לכולם, שנאה לאף אחד”', ar: 'حي الكبابير في حيفا — «المحبة للجميع ولا كراهية لأحد»', en: 'Kababir, Haifa — “Love for all, hatred for none”' },
  },
  {
    id: 'armenians',
    name: { he: 'ארמנים', ar: 'الأرمن', en: 'Armenians' },
    note: { he: 'הרובע הארמני בירושלים — קרמיקה, כתבי יד וקהילה עתיקה', ar: 'الحي الأرمني في القدس — الخزف والمخطوطات ومجتمع عريق', en: 'Armenian Quarter, Jerusalem — ceramics, manuscripts & heritage' },
  },
  {
    id: 'karaites',
    name: { he: 'קראים', ar: 'القراؤون', en: 'Karaites' },
    note: { he: 'מסורת מקראית ייחודית ושיח יהודי מגוון', ar: 'تقليد كتابي فريد وحوار ثقافي متنوع', en: 'Distinct scriptural tradition & intra-community diversity' },
  },
];

function getCommunityTour(communityId: CommunityId): TourProposal {
  const found = HALL_COMMUNITIES.find((c) => c.id === communityId);
  return found ? found.tourProposal : HALL_COMMUNITIES[0].tourProposal;
}

function getCommunityRedLine(communityId: CommunityId): LocalizedText {
  const found = HALL_COMMUNITIES.find((c) => c.id === communityId);
  return found ? found.redLineRule : HALL_COMMUNITIES[0].redLineRule;
}

function getCommunityMusic(communityId: CommunityId): LocalizedText {
  const found = HALL_COMMUNITIES.find((c) => c.id === communityId);
  return found ? found.musicCue : HALL_COMMUNITIES[0].musicCue;
}

function makeCharacter(params: {
  id: string;
  communityId: 'christianity' | 'islam' | 'druze';
  representationType: 'historical' | 'archetype';
  ageTierRange?: 'junior_7_11' | 'explorer_12_plus' | 'all_ages';
  names: LocalizedText;
  roleInGame: LocalizedText;
  learningFocus: LocalizedText;
  attireAndTraits: LocalizedText;
  opening: LocalizedText;
}): HoshenHosenCharacterCard {
  const {
    id,
    communityId,
    representationType,
    ageTierRange = 'all_ages',
    names,
    roleInGame,
    learningFocus,
    attireAndTraits,
    opening,
  } = params;

  return {
    id,
    communityId,
    representationType,
    ageTierRange,
    voiceProfile: `${communityId}_${representationType}`,
    names,
    roleInGame,
    learningFocus,
    attireAndTraits,
    musicCue: getCommunityMusic(communityId),
    redLineRule: getCommunityRedLine(communityId),
    dialogueTree: {
      opening,
      juniorPrompt: {
        he: `מה הדבר הכי חשוב שלמדנו מ${names.he} על הקשבה ושותפות?`,
        ar: `ما أهم شيء تعلمناه من ${names.ar} عن الإصغاء والشراكة؟`,
        en: `What is the key lesson we learn from ${names.en} about listening and partnership?`,
      },
      explorerPrompt: {
        he: `כיצד ${learningFocus.he} יכול/ה לחזק חוסן קהילתי וגבולות של כבוד הדדי?`,
        ar: `كيف يمكن لـ«${learningFocus.ar}» تعزيز الصمود المجتمعي والاحترام المتبادل؟`,
        en: `How can “${learningFocus.en}” strengthen community resilience and boundaries of mutual respect?`,
      },
      responses: [
        {
          he: 'להקשיב בסקרנות מבלי למחוק זהויות שונות.',
          ar: 'الإصغاء بفضول دون محو الهويات المختلفة.',
          en: 'Listening with curiosity without erasing distinct identities.',
        },
        {
          he: 'לחלוק אור, אחריות וכבוד הדדי במרחב המשותף.',
          ar: 'تقاسم النور والمسؤولية والاحترام المتبادل في الفضاء المشترك.',
          en: 'Sharing light, responsibility, and mutual respect in the common space.',
        },
      ],
    },
    tourProposal: getCommunityTour(communityId),
  };
}

/**
 * All 30 Compendium Characters (10 Christianity, 10 Islam, 10 Druze)
 * strictly aligned with hoshen-hosen-characters-and-communities-compendium.pdf.
 */
export const COMPENDIUM_CHARACTERS: HoshenHosenCharacterCard[] = [
  // === 10 Characters — Christianity & Church of the Holy Sepulchre ===
  makeCharacter({
    id: 'chr_helena',
    communityId: 'christianity',
    representationType: 'historical',
    names: { he: 'הלנה הקדושה', ar: 'القديسة هيلانة', en: 'Saint Helena' },
    roleInGame: { he: 'חוקרת זיכרון ומסעות', ar: 'باحثة الذاكرة والرحلات', en: 'Explorer of Memory & Journeys' },
    learningFocus: { he: 'חיבור בין סיפור העבר, אדריכלות ושימור', ar: 'الربط بين التاريخ والعمارة والحفاظ على التراث', en: 'Connecting history, architecture & preservation' },
    attireAndTraits: { he: 'גלימת מסע ארגמנית וצעיף פשתן בהיר', ar: 'رداء سفر أرجواني ووشاح كتان فاتح', en: 'Burgundy travel cloak & light linen scarf' },
    opening: { he: 'מסע ארוך לימד אותי שאבן שמתגלה בזהירות מחברת דורות שלמים.', ar: 'علّمتني الرحلات أن الحجر الذي يُصان بعناية يصل بين أجيال كاملة.', en: 'Long journeys taught me that a stone preserved with care connects whole generations.' },
  }),
  makeCharacter({
    id: 'chr_patriarch',
    communityId: 'christianity',
    representationType: 'archetype',
    names: { he: 'הפטריארך תיאופילוס', ar: 'البطريرك', en: 'Patriarch Guide' },
    roleInGame: { he: 'שומר סף באולם העגול', ar: 'حارس العتبة في الروتوندا', en: 'Rotunda Threshold Keeper' },
    learningFocus: { he: 'ריבוי קהילות תחת קורת גג אחת', ar: 'تعدد الطوائف تحت سقف واحد', en: 'Multiple communities under one roof' },
    attireAndTraits: { he: 'גלימה כהה מכובדת ומטה עץ מגולף', ar: 'رداء داكن وقور وعصا خشبية منقوشة', en: 'Dignified dark robe & carved wooden staff' },
    opening: { he: 'באולם העגול לומדים שהסדר והשקט מאפשרים לכל עדה להתפלל בשלום.', ar: 'في الروتوندا نتعلم أن النظام والهدوء يتيحان لكل طائفة أن تصلي بسلام.', en: 'In the Rotunda we learn that order and stillness allow every community to pray in peace.' },
  }),
  makeCharacter({
    id: 'chr_mary',
    communityId: 'christianity',
    representationType: 'historical',
    names: { he: 'מרים', ar: 'مريم العذراء', en: 'Mary' },
    roleInGame: { he: 'דמות חמלה ונוכחות', ar: 'رمز الرحمة والحضور', en: 'Figure of Compassion & Presence' },
    learningFocus: { he: 'הקשבה ללא שיפוט ופגיעות אנושית', ar: 'الإصغاء دون حكم والرفق الإنساني', en: 'Listening without judgment & human tenderness' },
    attireAndTraits: { he: 'בד כותנה טבעית בגוון כחול־אפור שקט', ar: 'قطن طبيعي بلون أزرق هادئ', en: 'Natural cotton in serene muted blue' },
    opening: { he: 'לפעמים המתנה הגדולה ביותר לחבר כואב היא פשוט לשבת לצידו ולהקשיב.', ar: 'أحياناً تكون أجمل هدية لصديق متألم أن نجلس بجانبه ونصغي.', en: 'Sometimes the greatest gift to someone hurting is simply sitting beside them and listening.' },
  }),
  makeCharacter({
    id: 'chr_john_baptist',
    communityId: 'christianity',
    representationType: 'historical',
    names: { he: 'יוחנן המטביל', ar: 'يوحنا المعمدان', en: 'John the Baptist' },
    roleInGame: { he: 'מורה דרך של התחדשות', ar: 'مرشد للتجدد', en: 'Guide of Renewal' },
    learningFocus: { he: 'שינוי כיוון ואחריות מוסרית', ar: 'تغيير المسار والمسؤولية الأخلاقية', en: 'Turning anew & moral responsibility' },
    attireAndTraits: { he: 'גלימת צמר פשוטה מאזור המדבר והירדן', ar: 'رداء صوفي بسيط من بيئة النهر والصحراء', en: 'Simple desert wool tunic of the Jordan valley' },
    opening: { he: 'התחדשות אמיתית מתחילה בצעד קטן של אחריות כלפי מי שעומד מולך.', ar: 'يبدأ التجدد الحقيقي بخطوة صغيرة من المسؤولية تجاه من يقف أمامك.', en: 'True renewal begins with one small step of responsibility toward the person before you.' },
  }),
  makeCharacter({
    id: 'chr_francis',
    communityId: 'christianity',
    representationType: 'historical',
    names: { he: 'פרנציסקוס מאסיזי', ar: 'فرنسيس الأسيزي', en: 'Francis of Assisi' },
    roleInGame: { he: 'שליח שלום וטבע', ar: 'رسول السلام والطبيعة', en: 'Messenger of Peace & Nature' },
    learningFocus: { he: 'ענווה, שותפות עם הבריאה ואחווה', ar: 'التواضع والشراكة مع الطبيعة والأخوة', en: 'Humility, kinship with nature & fraternity' },
    attireAndTraits: { he: 'גלימה חומה פשוטה וחבל קשור במותניים', ar: 'رداء بني بسيط وحبل مربوط على الخصر', en: 'Simple brown robe tied with a woven cord' },
    opening: { he: 'עשה אותנו כלי של שלום — במקום שיש ריב, נביא הקשבה ואחווה.', ar: 'لنجعل أنفسنا أداة سلام — حيث يوجد خلاف نزرع الإصغاء والأخوة.', en: 'Make us instruments of peace — wherever strife appears, let us bring listening.' },
  }),
  makeCharacter({
    id: 'chr_candle_keeper',
    communityId: 'christianity',
    representationType: 'archetype',
    names: { he: 'נזיר שומר הנרות', ar: 'حارس الشموع', en: 'Candle Keeper' },
    roleInGame: { he: 'אחראי על האור המשותף', ar: 'المسؤول عن النور المشترك', en: 'Steward of the Shared Light' },
    learningFocus: { he: 'שיתוף משאבים ואי־תחרות', ar: 'تقاسم الموارد وعدم التنافس', en: 'Sharing resources without zero-sum rivalry' },
    attireAndTraits: { he: 'שרוולי כותנה כהים ופנס נחושת חם', ar: 'رداء داكن وفانوس نحاسي دافئ', en: 'Dark cotton robe & warm brass lantern' },
    opening: { he: 'נר אחד המדליק נר אחר אינו מאבד מאורו — החדר רק נעשה בהיר יותר.', ar: 'الشمعة التي تضيء أخرى لا تفقد نورها — بل تزداد القاعة إشراقاً.', en: 'A candle lighting another loses nothing of its flame — the whole hall grows brighter.' },
  }),
  makeCharacter({
    id: 'chr_mosaic_artisan',
    communityId: 'christianity',
    representationType: 'archetype',
    names: { he: 'אמן פסיפס ירושלמי', ar: 'فنان الفسيفساء', en: 'Mosaic Artisan' },
    roleInGame: { he: 'בונה תמונה משברי אבן', ar: 'يبني لوحة من قطع الحجر', en: 'Builds Wholeness from Stone Fragments' },
    learningFocus: { he: 'עבודת צוות והפיכת שבר לשלם', ar: 'العمل الجماعي وتحويل الشظايا إلى لوحة متكاملة', en: 'Teamwork & transforming fragments into wholeness' },
    attireAndTraits: { he: 'סינר פשתן ואבני צבע קטנות בידו', ar: 'مئزر كتان وقطع حجرية ملونة', en: 'Linen workshop apron & colored stone tesserae' },
    opening: { he: 'כל שבר אבן קטן מוצא משמעות כשהוא מונח לצד אבנים אחרות בסבלנות.', ar: 'كل قطعة حجر صغيرة تجد معناها حين توضع بصبر إلى جانب غيرها.', en: 'Each small stone fragment finds meaning when patiently placed beside others.' },
  }),
  makeCharacter({
    id: 'chr_bell_choir',
    communityId: 'christianity',
    representationType: 'archetype',
    names: { he: 'מקהלת הפעמונים', ar: 'جوقة الأجراس', en: 'Bell Choir' },
    roleInGame: { he: 'קול קהילתי של זמן', ar: 'صوت جماعي للزمن', en: 'Communal Voice of Time' },
    learningFocus: { he: 'תזמון, הקשבה הדדית והשתלבות', ar: 'التوقيت والإصغاء المتبادل والتناغم', en: 'Timing, mutual listening & harmony' },
    attireAndTraits: { he: 'גלימות ארגמן ושמנת עם פעמוני ברונזה', ar: 'أردية أرجوانية وكريمية وأجراس برونزية', en: 'Burgundy & cream choir robes with bronze bells' },
    opening: { he: 'השתלבות נעימה נוצרת כשיודעים מתי לצלצל ומתי להשאיר שקט לקול הבא.', ar: 'يولد التناغم حين نعرف متى نرِنّ ومتى نترك صمتاً للصوت التالي.', en: 'Harmony arises when we know when to chime and when to leave room for the next voice.' },
  }),
  makeCharacter({
    id: 'chr_young_pilgrim',
    communityId: 'christianity',
    representationType: 'archetype',
    ageTierRange: 'junior_7_11',
    names: { he: 'עולה רגל צעיר/ה', ar: 'حاج شاب', en: 'Young Pilgrim' },
    roleInGame: { he: 'הזדהות לגילאי 7–11', ar: 'شخصية قريبة للأعمار 7–11', en: 'Peer Companion for Ages 7–11' },
    learningFocus: { he: 'סקרנות, שאלות פתוחות ופליאה', ar: 'الفضول والأسئلة المفتوحة والدهشة', en: 'Curiosity, open questions & wonder' },
    attireAndTraits: { he: 'תיק בד קטן, מחברת ציור וחיוך סקרן', ar: 'حقيبة قماش صغيرة ودفتر رسم وابتسامة فضولية', en: 'Small canvas satchel, sketchbook & curious smile' },
    opening: { he: 'כששואלים שאלה מנומסת במקום לנחש, מגלים סיפורים מדהימים!', ar: 'عندما نسأل سؤالاً مهذباً بدلاً من التخمين، نكتشف قصصاً رائعة!', en: 'When we ask a kind question instead of guessing, we discover wonderful stories!' },
  }),
  makeCharacter({
    id: 'chr_translator',
    communityId: 'christianity',
    representationType: 'archetype',
    names: { he: 'מתרגמת כתבי יד', ar: 'مترجمة المخطوطات', en: 'Manuscript Translator' },
    roleInGame: { he: 'גשר בין שפות ומסורות', ar: 'جسر بين اللغات والتقاليد', en: 'Bridge Between Languages & Traditions' },
    learningFocus: { he: 'תרגום מכבד ושמירה על משמעות', ar: 'الترجمة المحترمة وحفظ المعنى', en: 'Respectful translation & preserving nuance' },
    attireAndTraits: { he: 'מגילת קלף, עט קנה ומשקפי קריאה', ar: 'مخطوطة ورقية وقلم قصب ونظارة قراءة', en: 'Parchment scroll, reed pen & reading spectacles' },
    opening: { he: 'מילה שמתורגמת בכבוד פותחת לבבות בין עברית, ערבית ואנגלית.', ar: 'الكلمة المترجمة باحترام تفتح القلوب بين العربية والعبرية والإنجليزية.', en: 'A word translated with care opens hearts across Hebrew, Arabic, and English.' },
  }),

  // === 10 Characters — Islam & Jerusalem Space ===
  makeCharacter({
    id: 'isl_ibn_al_haytham',
    communityId: 'islam',
    representationType: 'historical',
    names: { he: 'אבן אל־היית׳ם', ar: 'ابن الهيثم', en: 'Ibn al-Haytham' },
    roleInGame: { he: 'חוקר האור והראייה', ar: 'باحث النور والبصريات', en: 'Scholar of Light & Optics' },
    learningFocus: { he: 'התבוננות מדעית ואור', ar: 'التأمل العلمي والنور', en: 'Scientific observation & light' },
    attireAndTraits: { he: 'גלימת מלומד בגווני טורקיז ומחוגה פליז', ar: 'رداء عالم بلون فيروزي وبركار نحاسي', en: 'Scholar’s turquoise cloak & brass compass' },
    opening: { he: 'האור מגיע אל העין מכל כיוון; כדי להבין אמת צריך להתבונן בסבלנות ובדיוק.', ar: 'يصل النور إلى العين من كل اتجاه؛ ولفهم الحقيقة نحتاج إلى التأمل والدقة.', en: 'Light enters the eye from every angle; understanding truth asks for patient, careful observation.' },
  }),
  makeCharacter({
    id: 'isl_rabia',
    communityId: 'islam',
    representationType: 'historical',
    names: { he: 'ראבעה אל־עדוויה', ar: 'رابعة العدوية', en: 'Rabi’a al-Adawiyya' },
    roleInGame: { he: 'מורה רוחנית של אהבה', ar: 'معلمة روحية للمحبة', en: 'Spiritual Teacher of Love' },
    learningFocus: { he: 'פנימיות, ענווה וטוהר כוונה', ar: 'العمق الداخلي والتواضع وصفاء النية', en: 'Inner stillness, humility & purity of intent' },
    attireAndTraits: { he: 'צעיף בהיר פשוט ונוכחות שלווה', ar: 'وشاح فاتح بسيط وحضور هادئ', en: 'Simple light shawl & tranquil presence' },
    opening: { he: 'כשכוונת הלב נקייה מגאווה, כל מפגש הופך למתנה של חסד.', ar: 'حين تصفو نية القلب من الكبر، يصبح كل لقاء هدية من الرحمة.', en: 'When the heart’s intention is clear of pride, every encounter becomes a gift of mercy.' },
  }),
  makeCharacter({
    id: 'isl_calligrapher',
    communityId: 'islam',
    representationType: 'archetype',
    names: { he: 'אמן הכתב של הכיפה', ar: 'خطاط القبة', en: 'Dome Calligrapher' },
    roleInGame: { he: 'מעצב כתובות של חסד', ar: 'مصمم نقوش الرحمة', en: 'Designer of Inscriptions of Mercy' },
    learningFocus: { he: 'משמעת, קצב ויופי מכבד', ar: 'الانضباط والإيقاع والجمال المحترم', en: 'Discipline, rhythm & respectful aesthetics' },
    attireAndTraits: { he: 'טורקיז וזהב מאופק, קולמוס ודיו זהב', ar: 'فيروزي وذهبي هادئ وقلم خط وحبر ذهبي', en: 'Turquoise & muted gold, reed pen & inkwell' },
    opening: { he: 'כל אות נכתבת בנשימה רגועה — כך גם המילים שאנו בוחרים לומר לאחרים.', ar: 'كل حرف يُكتب بنفسٍ هادئ — وكذلك الكلمات التي نختارها للآخرين.', en: 'Every letter is drawn on a steady breath — just like the words we choose for one another.' },
  }),
  makeCharacter({
    id: 'isl_hospitality_keeper',
    communityId: 'islam',
    representationType: 'archetype',
    names: { he: 'שומר הסף והאירוח', ar: 'مضيف العتبة', en: 'Hospitality Keeper' },
    roleInGame: { he: 'מארח עולי רגל', ar: 'مضيف الزوار', en: 'Host to Visitors & Pilgrims' },
    learningFocus: { he: 'הכנסת אורחים וכבוד האדם', ar: 'كرم الضيافة وكرامة الإنسان', en: 'Hospitality & human dignity' },
    attireAndTraits: { he: 'מגש פליז עם תמרים וקפה מתובל', ar: 'صينية نحاسية بالتمر والقهوة المتبلة', en: 'Brass tray with dates & spiced coffee' },
    opening: { he: 'אהלן וסהלן — מי שמקבל אורח בחיוך בונה גשר עוד לפני שנאמרה מילה.', ar: 'أهلاً وسهلاً — من يستقبل الضيف بابتسامة يبني جسراً قبل أن يبدأ الكلام.', en: 'Welcome — greeting a guest with warmth builds a bridge before a single word is spoken.' },
  }),
  makeCharacter({
    id: 'isl_geometry_scholar',
    communityId: 'islam',
    representationType: 'archetype',
    names: { he: 'חוקרת צורות ואדריכלות אסלאמית', ar: 'باحثة الهندسة', en: 'Islamic Geometry Scholar' },
    roleInGame: { he: 'מפרקת דפוסים מתומנים', ar: 'تحلل الأنماط المثمّنة', en: 'Unpacks Octagonal Patterns' },
    learningFocus: { he: 'איזון שווה, יציבות וחיבור', ar: 'التناظر والتوازن والترابط', en: 'Symmetry, balance & connection' },
    attireAndTraits: { he: 'צעיף טורקיז מעודן ולוחות שרטוט', ar: 'وشاح فيروزي لطيف وألواح رسم هندسي', en: 'Delicate turquoise scarf & drafting boards' },
    opening: { he: 'במתומן ובכוכב אין קו בודד — כל זווית תומכת בחברתה.', ar: 'في المثمن والنجمة لا خط وحيد — كل زاوية تسند أختها.', en: 'In an octagon and star no line stands alone — every angle supports its neighbor.' },
  }),
  makeCharacter({
    id: 'isl_storyteller',
    communityId: 'islam',
    representationType: 'archetype',
    names: { he: 'מספרת סיפורי דרך', ar: 'راوية الحكايات', en: 'Wayfarer Storyteller' },
    roleInGame: { he: 'משמרת זיכרון שבעל פה', ar: 'حافظة الذاكرة الشفهية', en: 'Keeper of Oral Memory' },
    learningFocus: { he: 'הזדהות והבנה דרך סיפור משותף', ar: 'التعاطف عبر الحكاية المشتركة', en: 'Empathy through shared storytelling' },
    attireAndTraits: { he: 'גלימת משי רך בגווני חול וטורקיז', ar: 'رداء ناعم بألوان الرمل والفيروز', en: 'Soft sand & turquoise woven shawl' },
    opening: { he: 'כששומעים את הסיפור של השכן, הפחד הופך להיכרות.', ar: 'عندما نسمع حكاية الجار، يتحول الخوف إلى معرفة.', en: 'When we hear a neighbor’s story, unfamiliarity turns into understanding.' },
  }),
  makeCharacter({
    id: 'isl_al_razi',
    communityId: 'islam',
    representationType: 'historical',
    names: { he: 'א־ראזי / רופא הקהילה', ar: 'الرازي', en: 'Al-Razi' },
    roleInGame: { he: 'חלוץ רפואה ומוסר', ar: 'رائد الطب والأخلاق', en: 'Pioneer of Medicine & Ethics' },
    learningFocus: { he: 'חמלה מעשית ואחריות ציבורית', ar: 'الرحمة العملية والمسؤولية العامة', en: 'Practical compassion & public care' },
    attireAndTraits: { he: 'גלימת רופא מסורתית ותיק עשבי מרפא', ar: 'رداء طبيب تقليدي وحقيبة أعشاب طبية', en: 'Traditional physician robe & herbal apothecary satchel' },
    opening: { he: 'רפואה טובה מטפלת בכל אדם בשווה — עני כעשיר, קרוב כזר.', ar: 'الطب الحقيقي يعالج كل إنسان بالتساوي — القريب والغريب معاً.', en: 'Good medicine cares for every human equally — neighbor and stranger alike.' },
  }),
  makeCharacter({
    id: 'isl_dawn_caller',
    communityId: 'islam',
    representationType: 'archetype',
    names: { he: 'מואזין השחר', ar: 'صوت الفجر', en: 'Dawn Caller' },
    roleInGame: { he: 'מסמן מעבר בין לילה ליום', ar: 'يعلن الانتقال من الليل إلى النهار', en: 'Marks the Turning from Night to Dawn' },
    learningFocus: { he: 'תקווה, התחדשות וסדר יומי', ar: 'الأمل والتجدد وتنظيم اليوم', en: 'Hope, renewal & daily rhythm' },
    attireAndTraits: { he: 'לבוש בהיר של שחר ועמידה שלווה', ar: 'لباس فجر فاتح ووقفة هادئة', en: 'Dawn-toned light garment & calm bearing' },
    opening: { he: 'כל בוקר חדש מזכיר לנו שניתן לפתוח דף נקי של שלום.', ar: 'كل صباح جديد يذكرنا بأننا نستطيع فتح صفحة نقية من السلام.', en: 'Every new dawn reminds us we can begin a clean page of peace.' },
  }),
  makeCharacter({
    id: 'isl_olive_gardener',
    communityId: 'islam',
    representationType: 'archetype',
    names: { he: 'גנן חצר הזיתים', ar: 'حارس الزيتون', en: 'Olive Courtyard Gardener' },
    roleInGame: { he: 'שומר עצים עתיקים', ar: 'يرعى الأشجار العريقة', en: 'Caretaker of Ancient Trees' },
    learningFocus: { he: 'קיימות, סבלנות ודורות הבאים', ar: 'الاستدامة والصبر والأجيال القادمة', en: 'Sustainability, patience & future generations' },
    attireAndTraits: { he: 'בגדי גינון פשוטים וענף זית רענן', ar: 'ملابس بستنة بسيطة وغصن زيتون أخضر', en: 'Simple gardener linen & fresh olive branch' },
    opening: { he: 'עץ זית צומח לאט ומאכיל דורות רבים — כך גם אמון בין קהילות.', ar: 'تنمو شجرة الزيتون ببطء وتطعم أجيالاً كثيرة — وكذلك الثقة بين المجتمعات.', en: 'An olive tree grows slowly and nourishes generations — just like trust between communities.' },
  }),
  makeCharacter({
    id: 'isl_curious_student',
    communityId: 'islam',
    representationType: 'archetype',
    ageTierRange: 'junior_7_11',
    names: { he: 'תלמיד/ה סקרן/ית', ar: 'طالب فضولي', en: 'Curious Student' },
    roleInGame: { he: 'דמות הזדהות לחידות', ar: 'شخصية مرافقة للألغاز', en: 'Riddle Companion for Young Learners' },
    learningFocus: { he: 'שיתוף פעולה ופתרון בעיות יחד', ar: 'التعاون وحل المشكلات معاً', en: 'Collaboration & solving problems together' },
    attireAndTraits: { he: 'תיק ספרים ומחברת ציורי כוכבים', ar: 'حقيبة كتب ودفتر رسوم هندسية', en: 'Book satchel & geometric star notebook' },
    opening: { he: 'כשחושבים ביחד על חידה, כל אחד רואה רמז שהשני פספס!', ar: 'عندما نفكر معاً في اللغز، يرى كل واحد تلميحاً لم ينتبه له الآخر!', en: 'When we solve a riddle together, everyone spots a clue someone else missed!' },
  }),

  // === 10 Characters — Druze Community & Maqam Nabi Shu'ayb ===
  makeCharacter({
    id: 'drz_nabi_shuayb',
    communityId: 'druze',
    representationType: 'historical',
    names: { he: 'נבי שועייב (יתרו)', ar: 'النبي شعيب', en: 'Nabi Shu’ayb' },
    roleInGame: { he: 'דמות מופת של חוכמה', ar: 'قدوة في الحكمة والمشورة', en: 'Exemplar of Wisdom & Counsel' },
    learningFocus: { he: 'עצה טובה, אחריות ציבורית וברית', ar: 'المشورة الطيبة والمسؤولية العامة والميثاق', en: 'Wise counsel, public responsibility & covenant' },
    attireAndTraits: { he: 'לבוש מסורתי מכובד וצנוע באור גלילי', ar: 'لباس تقليدي وقور ومتواضع', en: 'Dignified traditional attire in Galilean light' },
    opening: { he: 'המנהיגות הנבונה חולקת אחריות ומקשיבה לעצה טובה בדרך של צדק ושלום.', ar: 'القيادة الحكيمة تتقاسم المسؤولية وتصغي للمشورة الصادقة في طريق العدل والسلام.', en: 'Wise leadership shares responsibility and listens to sound counsel on the path of justice and peace.' },
  }),
  makeCharacter({
    id: 'drz_sheikh_amin_tarif',
    communityId: 'druze',
    representationType: 'historical',
    names: { he: 'השייח׳ אמין טריף', ar: 'الشيخ أمين طريف', en: 'Sheikh Amin Tarif' },
    roleInGame: { he: 'מנהיג רוחני מופתי', ar: 'قائد روحي جليل', en: 'Revered Spiritual Leader' },
    learningFocus: { he: 'פיוס, כבוד הדדי ואירוח', ar: 'المصالحة والاحترام المتبادل والضيافة', en: 'Reconciliation, mutual respect & hospitality' },
    attireAndTraits: { he: 'ענווה, לבוש דרוזי מסורתי מכובד', ar: 'تواضع ولباس درزي تقليدي وقور', en: 'Humility & dignified traditional Druze attire' },
    opening: { he: 'הפיוס והכבוד ההדדי הם העוגן השומר על שלום הבית והשכנים.', ar: 'المصالحة والاحترام المتبادل هما المرساة التي تحفظ سلام البيت والجيران.', en: 'Reconciliation and mutual honor are the anchor that safeguards home and neighbors.' },
  }),
  makeCharacter({
    id: 'drz_tradition_keeper',
    communityId: 'druze',
    representationType: 'archetype',
    names: { he: 'שומרת המסורת והמילה', ar: 'حافظة التراث', en: 'Keeper of Tradition & Word' },
    roleInGame: { he: 'מעבירה ערכי כבוד ומשפחה', ar: 'تنقل قيم الاحترام والأسرة', en: 'Transmits Values of Honor & Family' },
    learningFocus: { he: 'רציפות תרבותית וחינוך לערכים', ar: 'الاستمرارية الثقافية والتربية على القيم', en: 'Cultural continuity & character education' },
    attireAndTraits: { he: 'כיסוי ראש לבן מסורתי וגלימה צנועה', ar: 'غطاء رأس أبيض تقليدي وثوب محتشم', en: 'Traditional white headscarf & modest robe' },
    opening: { he: 'כבוד המילה והאמת עוברים מדור לדור דרך דוגמה אישית בבית.', ar: 'ينتقل احترام الكلمة والصدق من جيل إلى جيل عبر القدوة الحسنة.', en: 'Honoring one’s word and truthfulness pass from generation to generation by example.' },
  }),
  makeCharacter({
    id: 'drz_diwan_host',
    communityId: 'druze',
    representationType: 'archetype',
    names: { he: 'מארח הדיוואן / המצפה', ar: 'مضيف المضافة', en: 'Host of the Diwan' },
    roleInGame: { he: 'מוביל שיח קהילתי', ar: 'يرعى الحوار المجتمعي', en: 'Facilitator of Community Dialogue' },
    learningFocus: { he: 'הקשבה, כבוד למילה ופשרה בונה', ar: 'الإصغاء واحترام الكلمة والصلح البنّاء', en: 'Listening, honoring words & constructive accord' },
    attireAndTraits: { he: 'לבוש מסורתי מכובד וקנקן קפה חם', ar: 'لباس تقليدي وقور وإبريق قهوة ساخن', en: 'Dignified traditional attire & warm coffee pot' },
    opening: { he: 'בדיוואן יושבים יחד, מארחים ברוחב לב, ומכבדים גם את מה שנותר פרטי ומקודש.', ar: 'في المضافة نجلس معاً، نكرم الضيف بسخاء، ونحترم ما يبقى خاصاً ومقدساً.', en: 'In the Diwan we gather generously, honoring both open hospitality and sacred privacy.' },
  }),
  makeCharacter({
    id: 'drz_guardian_solidarity',
    communityId: 'druze',
    representationType: 'archetype',
    names: { he: 'לוחם/ת חוסן וערבות', ar: 'حارس الأمان', en: 'Guardian of Resilience & Solidarity' },
    roleInGame: { he: 'סמל לשותפות גורל', ar: 'رمز للمصير المشترك', en: 'Symbol of Shared Destiny' },
    learningFocus: { he: 'אומץ לב, נאמנות ואחווה', ar: 'الشجاعة والوفاء والأخوة', en: 'Courage, loyalty & solidarity' },
    attireAndTraits: { he: 'מעיל אבן־ירוק פשוט ועמידה זקופה', ar: 'سترة بلون الحجر والأخضر ووقفة ثابتة', en: 'Stone-and-sage cloak & steady stance' },
    opening: { he: 'חוסן אמיתי הוא לעמוד לצד החבר בשעת קושי ולשמור על כבודו.', ar: 'الصمود الحقيقي هو الوقوف بجانب الصديق في الشدة وصون كرامته.', en: 'True resilience means standing beside a neighbor in hardship and protecting their dignity.' },
  }),
  makeCharacter({
    id: 'drz_embroidery_artist',
    communityId: 'druze',
    representationType: 'archetype',
    names: { he: 'אמנית רקמה גלילית', ar: 'فنانة التطريز', en: 'Galilean Embroidery Artist' },
    roleInGame: { he: 'שוזרת דפוסים מסורתיים', ar: 'تنسج الأنماط التراثية', en: 'Weaves Traditional Patterns' },
    learningFocus: { he: 'סבלנות, דיוק וזיכרון חזותי', ar: 'الصبر والدقة والذاكرة البصرية', en: 'Patience, precision & visual memory' },
    attireAndTraits: { he: 'חוטי משי בגווני אבן, ירוק וצהוב עדין', ar: 'خيوط حرير بألوان الحجر والأخضر', en: 'Silk threads in stone, sage & warm gold' },
    opening: { he: 'תפר אחד אחר תפר — כך נארג בד חזק שמחזיק שנים.', ar: 'غرزة تلو غرزة — هكذا يُنسج قماش متين يدوم سنوات.', en: 'Stitch by stitch — that is how a strong fabric is woven to endure.' },
  }),
  makeCharacter({
    id: 'drz_springs_researcher',
    communityId: 'druze',
    representationType: 'archetype',
    names: { he: 'חוקר מעיינות הכרמל והגליל', ar: 'باحث الينابيع', en: 'Galilee & Carmel Springs Researcher' },
    roleInGame: { he: 'שומר מים ונוף מקומי', ar: 'يحفظ المياه والطبيعة المحلية', en: 'Steward of Waters & Local Landscape' },
    learningFocus: { he: 'אחריות סביבתית וקהילתית', ar: 'المسؤولية البيئية والمجتمعية', en: 'Environmental & communal stewardship' },
    attireAndTraits: { he: 'מפת שטח, פנקס תצפיות וכובע שמש', ar: 'خريطة ميدانية ودفتر ملاحظات', en: 'Field map, observation journal & sun hat' },
    opening: { he: 'המעיין בגליל משקה את כל הכפרים סביבו — שמירה על הטבע היא ברית משותפת.', ar: 'الينبوع في الجليل يروي كل القرى حوله — حماية الطبيعة ميثاق مشترك.', en: 'A Galilean spring nourishes every village around it — caring for nature is a shared covenant.' },
  }),
  makeCharacter({
    id: 'drz_bilingual_teacher',
    communityId: 'druze',
    representationType: 'archetype',
    names: { he: 'מורה לערבית ועברית', ar: 'معلم اللغات', en: 'Arabic & Hebrew Teacher' },
    roleInGame: { he: 'מחבר בין שפות וקהילות', ar: 'يربط بين اللغات والمجتمعات', en: 'Connector of Languages & Communities' },
    learningFocus: { he: 'דו־לשוניות ככלי להבנה', ar: 'ثنائية اللغة كأداة للتفاهم', en: 'Bilingualism as a bridge for understanding' },
    attireAndTraits: { he: 'לוח כתיבה קטן וספרים בשלוש שפות', ar: 'لوح كتابة وكتب بثلاث لغات', en: 'Writing slate & trilingual books' },
    opening: { he: 'לדעת לומר „שלום”, „סלאם” ו־„Peace” בלב פתוח זו ההתחלה של כל חברות.', ar: 'أن نقول «سلام» و«شالوم» و«Peace» بقلب منفتح هي بداية كل صداقة.', en: 'Saying “Shalom”, “Salam”, and “Peace” with an open heart is the start of every friendship.' },
  }),
  makeCharacter({
    id: 'drz_galilee_youth',
    communityId: 'druze',
    representationType: 'archetype',
    ageTierRange: 'junior_7_11',
    names: { he: 'צעיר/ה מבית ג׳אן / ירכא', ar: 'شاب من المجتمع', en: 'Youth from Beit Jann / Yirka' },
    roleInGame: { he: 'הזדהות בין־דורית', ar: 'تواصل بين الأجيال', en: 'Intergenerational Peer Voice' },
    learningFocus: { he: 'גאווה בזהות ופתיחות לעולם', ar: 'الفخر بالهوية والانفتاح على العالم', en: 'Pride in identity & openness to the world' },
    attireAndTraits: { he: 'לבוש צעיר ומכבד, מצלמת נוף ותיק טיולים', ar: 'ملابس شبابية محترمة وحقيبة رحلات', en: 'Youthful respectful attire & hiking pack' },
    opening: { he: 'אפשר להיות גאים מאוד בשורשים שלנו ובו בזמן לרכוש חברים מכל קהילה.', ar: 'يمكننا أن نفخر بجذورنا وفي الوقت نفسه نكسب أصدقاء من كل مجتمع.', en: 'We can be deeply proud of our roots while making friends across every community.' },
  }),
  makeCharacter({
    id: 'drz_peace_envoy',
    communityId: 'druze',
    representationType: 'archetype',
    names: { he: 'שליח/ת השלום הבין־דתי', ar: 'رسول السلام', en: 'Interfaith Peace Envoy' },
    roleInGame: { he: 'מחבר בין התחנות במשחק', ar: 'يربط بين محطات اللعبة', en: 'Connects All Stations of the Journey' },
    learningFocus: { he: 'סובלנות, חברות ואחדות', ar: 'التسامح والصداقة والوحدة', en: 'Tolerance, friendship & unity' },
    attireAndTraits: { he: 'צעיף עם ארבעת גווני העוגנים של אריג האור', ar: 'وشاح بألوان المحطات الأربع في نسيج النور', en: 'Scarf woven with the four anchor colors of the Fabric of Light' },
    opening: { he: 'ארבע תחנות, קהילות רבות — ואבן מרכז אחת פתוחה לשיח מכבד.', ar: 'أربع محطات ومجتمعات متعددة — وحجر مركزي واحد مفتوح للحوار المحترم.', en: 'Four stations, many communities — and one open center stone for respectful dialogue.' },
  }),
];

/**
 * 12 Universal Value Stones of "אריג האור / החושן המשותף"
 * for the group closing circle inside IntegrationGateModal.tsx.
 */
export const FABRIC_OF_LIGHT_STONES: FabricOfLightStone[] = [
  { id: 'stone_01_listening', index: 1, colorHex: '#D4A843', name: { he: 'אבן ההקשבה', ar: 'حجر الإصغاء', en: 'Stone of Listening' }, valueLabel: { he: 'הקשבה פתוחה', ar: 'إصغاء منفتح', en: 'Open Listening' } },
  { id: 'stone_02_hospitality', index: 2, colorHex: '#2E8B8B', name: { he: 'אבן האירוח', ar: 'حجر الضيافة', en: 'Stone of Hospitality' }, valueLabel: { he: 'הכנסת אורחים', ar: 'كرم الضيافة', en: 'Warm Welcome' } },
  { id: 'stone_03_compassion', index: 3, colorHex: '#8C4A5A', name: { he: 'אבן החמלה', ar: 'حجر الرحمة', en: 'Stone of Compassion' }, valueLabel: { he: 'חמלה ורכות', ar: 'رحمة ورأفة', en: 'Compassion' } },
  { id: 'stone_04_covenant', index: 4, colorHex: '#4E7A5B', name: { he: 'אבן הברית', ar: 'حجر الميثاق', en: 'Stone of Covenant' }, valueLabel: { he: 'כבוד למילה', ar: 'احترام الكلمة', en: 'Keeping Faith' } },
  { id: 'stone_05_humility', index: 5, colorHex: '#C27D38', name: { he: 'אבן הענווה', ar: 'حجر التواضع', en: 'Stone of Humility' }, valueLabel: { he: 'ענווה ואיפוק', ar: 'تواضع وضبط نفس', en: 'Humility' } },
  { id: 'stone_06_boundaries', index: 6, colorHex: '#3B6E8C', name: { he: 'אבן הגבולות', ar: 'حجر الحدود', en: 'Stone of Boundaries' }, valueLabel: { he: 'כיבוד פרטיות', ar: 'احترام الخصوصية', en: 'Respecting Privacy' } },
  { id: 'stone_07_memory', index: 7, colorHex: '#B8860B', name: { he: 'אבן הזיכרון', ar: 'حجر الذاكرة', en: 'Stone of Memory' }, valueLabel: { he: 'זיכרון ללא חומה', ar: 'ذاكرة بلا جدار', en: 'Memory Without Walls' } },
  { id: 'stone_08_symmetry', index: 8, colorHex: '#0F766E', name: { he: 'אבן האיזון', ar: 'حجر التوازن', en: 'Stone of Balance' }, valueLabel: { he: 'איזון והשתלבות', ar: 'توازن وتناغم', en: 'Harmony' } },
  { id: 'stone_09_hope', index: 9, colorHex: '#9D4EDD', name: { he: 'אבן התקווה', ar: 'حجر الرجاء', en: 'Stone of Hope' }, valueLabel: { he: 'אור משותף', ar: 'نور مشترك', en: 'Shared Light' } },
  { id: 'stone_10_solidarity', index: 10, colorHex: '#2F6F4E', name: { he: 'אבן הערבות', ar: 'حجر التكافل', en: 'Stone of Solidarity' }, valueLabel: { he: 'שותפות גורל', ar: 'مصير مشترك', en: 'Solidarity' } },
  { id: 'stone_11_curiosity', index: 11, colorHex: '#0284C7', name: { he: 'אבן הסקרנות', ar: 'حجر الفضول', en: 'Stone of Curiosity' }, valueLabel: { he: 'שאלה מכבדת', ar: 'سؤال محترم', en: 'Respectful Inquiry' } },
  { id: 'stone_12_peace', index: 12, colorHex: '#D97706', name: { he: 'אבן השלום', ar: 'حجر السلام', en: 'Stone of Peace' }, valueLabel: { he: 'שלום ושכנות', ar: 'سلام وجوار', en: 'Peaceful Neighboring' } },
];
