import type { AgeTier, CommunityId, LanguageCode, LocalizedText, ReflectionTag } from '../types';
import type { AgeLocalizedText, ExplorerTab, HallCommunityId, PlaceId, UniversalIdeaId } from './contentMatrixTypes';

export interface SomaticOptInLevel {
  level: 1 | 2 | 3;
  label: LocalizedText;
  task: LocalizedText;
}

export interface SomaticConceptItem {
  id:
    | 'som_balance_uncertainty'
    | 'som_active_centering'
    | 'som_attunement'
    | 'som_blending'
    | 'som_boundary_containment'
    | 'som_grounding'
    | 'som_rooting'
    | 'som_anchoring';
  accentHex: string;
  reflectionTag: ReflectionTag;
  linkedCommunityId: HallCommunityId;
  linkedIdeas: UniversalIdeaId[];
  linkedPlaceId: PlaceId;
  title: LocalizedText;
  friendlyLabel: AgeLocalizedText;
  bodyCue: LocalizedText;
  socialLink: LocalizedText;
  activity: AgeLocalizedText;
  optInLevels: [SomaticOptInLevel, SomaticOptInLevel, SomaticOptInLevel];
}

export interface ExtendedLearningMission {
  id:
    | 'mission_1_body_compass'
    | 'mission_2_timeline_mosaic'
    | 'mission_3_respect_boundary_lab'
    | 'mission_4_mini_certificate_seed';
  type: 'somatic_matching_game' | 'timeline_explorer_card' | 'scenario_reflection' | 'micro_journal_export';
  accentHex: string;
  title: LocalizedText;
  encouragementNote: LocalizedText;
  steps: {
    he: string[];
    ar: string[];
    en: string[];
  };
  targetAction: 'embodied' | 'timeline' | 'respect_lab' | 'journal_seed';
  communityId: HallCommunityId | 'universal';
  universalIdeas: UniversalIdeaId[];
  placeId: PlaceId;
}

export interface TimelineDualLearningCue {
  somaticConceptId: SomaticConceptItem['id'];
  unifyingValue: LocalizedText;
  embodiedCue: AgeLocalizedText;
  dialoguePrompt: AgeLocalizedText;
}

export const EMBODIED_PROGRESS_STORAGE_KEY = 'or_amim_embodied_progress_v1';

export const SOMATIC_CONCEPTS: readonly SomaticConceptItem[] = [
  {
    id: 'som_balance_uncertainty',
    accentHex: '#38BDF8',
    reflectionTag: '#שלב_2_אי_ודאות',
    linkedCommunityId: 'christianity',
    linkedIdeas: ['inner_stillness', 'dialogue_balance'],
    linkedPlaceId: 'church_of_the_holy_sepulchre',
    title: {
      he: 'יציאה משיווי משקל ואי־ודאות',
      ar: 'الخروج من التوازن وعدم اليقين',
      en: 'Off-Balance & Uncertainty',
    },
    friendlyLabel: {
      junior: { he: 'לִפּוֹל וְלָקוּם', ar: 'نسقط ثم ننهض', en: 'Tip & Recover' },
      explorer: { he: 'לשבור את האוטומט', ar: 'كسر ردّ الفعل التلقائي', en: 'Break the Automatic Reflex' },
    },
    bodyCue: {
      he: 'נשימה עצורה או כיווץ קל בבטן בעת הפתעה.',
      ar: 'توقف بسيط في النفس أو شدّ خفيف في البطن عند المفاجأة.',
      en: 'Held breath or slight tension in the belly when surprised.',
    },
    socialLink: {
      he: 'קבלת טעות ואכזבה כחלק טבעי ממשחק, קבוצה ושיח.',
      ar: 'تقبّل الخطأ والمفاجأة كجزء طبيعي من اللعب والعمل الجماعي.',
      en: 'Accepting mistakes and surprises as a natural part of group life.',
    },
    activity: {
      junior: {
        he: 'מְשַׁנִּים כִּוּוּן בַּהֲלִיכָה לְפִי סִימָן, עוֹצְרִים לִנְשִׁימָה וּמְשַׁתְּפִים בְּמִלָּה.',
        ar: 'نغيّر الاتجاه في المشي عند الإشارة، نتنفس ببطء، ونصف شعورنا بكلمة.',
        en: 'Shift walking direction on a cue, pause for one breath, and share a word.',
      },
      explorer: {
        he: 'עמידה בזוגות עם מגע קל או סימן מפתיע, זיהוי קיפאון בלחץ ושחרור כתפיים לפני תגובה.',
        ar: 'توقف هادئ مع إشارة مفاجئة، ملاحظة التصلّب عند الضغط، وإرخاء الكتفين قبل الرد.',
        en: 'Notice tension under surprise, soften the shoulders, and reset posture before responding.',
      },
    },
    optInLevels: [
      {
        level: 1,
        label: { he: 'צפייה ונגיעה קלה', ar: 'ملاحظة هادئة', en: 'Observe & Notice' },
        task: {
          he: 'סַמְּנוּ מָתַי הִרְגַּשְׁתֶּם הַפְתָּעָה — לְלֹא חוֹבַת תְּנוּעָה.',
          ar: 'أشيروا إلى لحظة شعرتم فيها بالمفاجأة — دون إلزام بالحركة.',
          en: 'Notice when you felt surprised — no movement required.',
        },
      },
      {
        level: 2,
        label: { he: 'תנועה מודרכת', ar: 'حركة موجَّهة', en: 'Guided Motion' },
        task: {
          he: 'קְחוּ 2 נְשִׁימוֹת אִטִּיּוֹת אַחֲרֵי שִׁנּוּי כִּוּוּן.',
          ar: 'خذوا نفسين بطيئين بعد تغيير الاتجاه.',
          en: 'Take 2 slow breaths after shifting your direction.',
        },
      },
      {
        level: 3,
        label: { he: 'שיח קבוצתי', ar: 'حوار جماعي', en: 'Group Dialogue' },
        task: {
          he: 'הַשְׁלִימוּ מִשְׁפָּט אֶחָד: «מָה עָזַר לִי לְהִתְאַזֵּן?»',
          ar: 'أكملوا جملة واحدة: «ما الذي ساعدني على استعادة توازني؟»',
          en: 'Finish one sentence: “What helped me regain balance?”',
        },
      },
    ],
  },
  {
    id: 'som_active_centering',
    accentHex: '#D4A843',
    reflectionTag: '#שלב_3_איזון',
    linkedCommunityId: 'judaism',
    linkedIdeas: ['inner_stillness', 'light_wisdom'],
    linkedPlaceId: 'temple_mount',
    title: {
      he: 'שיווי משקל פעיל ומרכוז',
      ar: 'التوازن النشط والتركيز الداخلي',
      en: 'Active Centering',
    },
    friendlyLabel: {
      junior: { he: 'לִמְצֹא אֶת הַמֶּרְכָּז הַשָּׁקֵט', ar: 'إيجاد مركزي الهادئ', en: 'Find My Calm Center' },
      explorer: { he: 'קו הכבוד העצמי', ar: 'خط الكرامة والتوازن', en: 'Line of Self-Respect' },
    },
    bodyCue: {
      he: 'הזדקפות רכה ונשימה מלאה לפני מסירה או תגובה.',
      ar: 'استقامة لطيفة ونفس كامل قبل المبادرة أو الرد.',
      en: 'Gentle upright posture and a full breath before speaking or acting.',
    },
    socialLink: {
      he: 'האטה לפני תגובה מתוך כעס או התלהבות; שמירה על כבוד הדדי.',
      ar: 'التمهل قبل الرد عند الغضب أو الحماس وصون الاحترام المتبادل.',
      en: 'Slowing down before reacting in anger or excitement; honoring mutual dignity.',
    },
    activity: {
      junior: {
        he: 'מְסִירַת כַּדּוּר בַּכִּתָּה עִם הַאֲטָה, הִזְדַּקְּפוּת וּנְשִׁימָה אַחַת לִפְנֵי כָּל מְסִירָה.',
        ar: 'تمرير كرة في الصف مع تمهل واستقامة ونفس هادئ قبل كل تمريرة.',
        en: 'Pass a ball in class with one calm breath and upright pause before each pass.',
      },
      explorer: {
        he: 'רצף תנועה איטי עם ברכיים רכות ונשימה רציפה גם כששומעים דעה שונה או ביקורת.',
        ar: 'حركة بطيئة بركبتين مرتخيتين ونفس متصل حتى عند سماع رأي مختلف أو نقد.',
        en: 'Slow centered movement with soft knees and steady breathing while hearing disagreement.',
      },
    },
    optInLevels: [
      {
        level: 1,
        label: { he: 'רגע שקט', ar: 'لحظة سكون', en: 'Quiet Moment' },
        task: {
          he: 'הָנִיחוּ כַּף יָד עַל הַבֶּטֶן ל־10 שְׁנִיּוֹת.',
          ar: 'ضعوا راحة اليد على البطن لمدة 10 ثوانٍ.',
          en: 'Rest one palm lightly on your belly for 10 seconds.',
        },
      },
      {
        level: 2,
        label: { he: 'תנועה במרחב', ar: 'حركة متزنة', en: 'Centered Move' },
        task: {
          he: 'נַסּוּ תְּנוּעַת מֶרְכָּז אִטִּית אַחַת אוֹ מְסִירָה שְׁקֵטָה.',
          ar: 'جربوا حركة تمركز بطيئة أو تمريرة هادئة.',
          en: 'Try one slow centering gesture or mindful pass.',
        },
      },
      {
        level: 3,
        label: { he: 'חיבור לסמל', ar: 'ربط برمز', en: 'Link to a Symbol' },
        task: {
          he: 'חַבְּרוּ אֶת הַמֶּרְכָּז לְאֶבֶן מֵהַחוֹשֶׁן אוֹ לְסֵמֶל מֵהֵיכַל הָעֵדוֹת.',
          ar: 'اربطوا التوازن بحجر من الصدرية أو برمز من قاعة الطوائف.',
          en: 'Connect centering to one Choshen stone or Hall emblem.',
        },
      },
    ],
  },
  {
    id: 'som_attunement',
    accentHex: '#2E8B8B',
    reflectionTag: '#שלב_3_איזון',
    linkedCommunityId: 'islam',
    linkedIdeas: ['hospitality', 'dialogue_balance'],
    linkedPlaceId: 'dome_of_the_rock',
    title: {
      he: 'התאמה והתכווננות',
      ar: 'التناغم والإصغاء الجسدي',
      en: 'Attunement',
    },
    friendlyLabel: {
      junior: { he: 'לְהַתְאִים צְעָדִים לֶחָבֵר', ar: 'مواءمة خطواتي مع صديقي', en: 'Match Steps Together' },
      explorer: { he: 'לקרוא את החדר', ar: 'قراءة إيقاع المجموعة', en: 'Read the Room' },
    },
    bodyCue: {
      he: 'קשב לקצב, מבט ויציבה של האדם שמולנו.',
      ar: 'الإصغاء لإيقاع الآخر ونظرته ووقفته.',
      en: 'Attending to the pace, gaze, and posture of the person before us.',
    },
    socialLink: {
      he: 'אכפתיות, המתנה בתור וגמישות בין הובלה להקשבה.',
      ar: 'الاهتمام وانتظار الدور والمرونة بين القيادة والإصغاء.',
      en: 'Care, taking turns, and flexing smoothly between leading and listening.',
    },
    activity: {
      junior: {
        he: 'גַּלִּים מְתֹאָמִים בְּחֶבֶל אוֹ הֲלִיכָה בְּקֶצֶב מְשֻׁתָּף עִם חָבֵר.',
        ar: 'المشي بإيقاع مشترك مع صديق أو صنع موجات متناغمة معاً.',
        en: 'Walk at a shared pace with a partner or wave a rhythm together.',
      },
      explorer: {
        he: 'תנועה מתואמת בשתי ידיים מול בן/בת זוג תוך שמירת קשר עין רגוע.',
        ar: 'حركة متناغمة باليدين أمام شريك مع تواصل بصري هادئ.',
        en: 'Mirrored two-hand slow motion with a partner maintaining gentle eye contact.',
      },
    },
    optInLevels: [
      {
        level: 1,
        label: { he: 'התבוננות', ar: 'مشاهدة', en: 'Observe' },
        task: {
          he: 'תָּאֲרוּ מָה עוֹזֵר לִשְׁנֵי אֲנָשִׁים לִזּוּז בְּיַחַד.',
          ar: 'صفوا ما الذي يساعد شخصين على التحرك بتناغم.',
          en: 'Describe one cue that helps two people move in sync.',
        },
      },
      {
        level: 2,
        label: { he: 'התאמת קצב', ar: 'مواءمة الإيقاع', en: 'Sync Pace' },
        task: {
          he: 'הִצְטָרְפוּ לַקֶּצֶב שֶׁל חָבֵר אוֹ נְעִימָה ל־30 שְׁנִיּוֹת.',
          ar: 'انضموا إلى إيقاع صديق أو لحن هادئ لمدة 30 ثانية.',
          en: 'Join a partner’s pace or gentle melody for 30 seconds.',
        },
      },
      {
        level: 3,
        label: { he: 'תרגום לתרבות', ar: 'ربط بالثقافة', en: 'Cultural Link' },
        task: {
          he: 'גַּלּוּ אֵיךְ הַקְשָׁבָה לַקֶּצֶב מוֹפִיעָה בְּאֵרוּחַ אוֹ בְּמוּסִיקָה שֶׁל עֵדָה.',
          ar: 'اكتشفوا كيف يظهر الإصغاء للإيقاع في الضيافة أو موسيقى إحدى الطوائف.',
          en: 'Spot how listening to rhythm shapes hospitality or music in a tradition.',
        },
      },
    ],
  },
  {
    id: 'som_blending',
    accentHex: '#A78BFA',
    reflectionTag: '#שלב_4_מיזוג',
    linkedCommunityId: 'bahai',
    linkedIdeas: ['peace_unity', 'diversity'],
    linkedPlaceId: 'haifa_acre',
    title: {
      he: 'התמזגות',
      ar: 'الانسجام دون تصادم',
      en: 'Blending',
    },
    friendlyLabel: {
      junior: { he: 'לִזּוּז יַחַד בְּלִי לְהִתְנַגֵּשׁ', ar: 'نتحرك معاً دون تصادم', en: 'Move Together Without Clashing' },
      explorer: { he: 'להצטרף במקום להתנגח', ar: 'الانضمام بدل التصادم', en: 'Join Instead of Colliding' },
    },
    bodyCue: {
      he: 'חיבור לכוח ולתנועה של האחר בלי לוותר על המרכז שלנו.',
      ar: 'ملاقاة طاقة الآخر دون التفريط بمركزنا الداخلي.',
      en: 'Meeting another’s energy without abandoning your own center.',
    },
    socialLink: {
      he: 'מניעת חרם והדרה; שיח מכבד עם דעה שונה.',
      ar: 'منع الإقصاء والحوار المحترم مع الرأي المختلف.',
      en: 'Preventing exclusion and nurturing dialogue across differing views.',
    },
    activity: {
      junior: {
        he: 'תְּנוּעָה בְּזוּגוֹת עִם נְעִימָה וּשְׁמִירָה עַל מֶרְחָק בָּטוּחַ וְנָעִים.',
        ar: 'حركة في أزواج مع موسيقى هادئة وحفظ مسافة آمنة ومريحة.',
        en: 'Move in pairs to gentle music while keeping a safe, welcoming distance.',
      },
      explorer: {
        he: 'עבודה בזוגות: הצטרפות לתנועה בעוצמה שונה והפיכתה למסלול משותף ללא התנגשות.',
        ar: 'عمل ثنائي: الانضمام إلى حركة مختلفة الطاقة وتحويلها إلى مسار مشترك دون صدام.',
        en: 'In pairs, meet a contrasting motion and turn it smoothly into a shared path.',
      },
    },
    optInLevels: [
      {
        level: 1,
        label: { he: 'בחירת סמל', ar: 'اختيار رمز', en: 'Pick a Symbol' },
        task: {
          he: 'בַּחֲרוּ סֵמֶל שֶׁל «חִבּוּר» מִתּוֹךְ 3 סְמָלִים.',
          ar: 'اختاروا رمزاً يعبّر عن «التلاقي» من بين 3 رموز.',
          en: 'Choose a symbol representing “connection” from 3 options.',
        },
      },
      {
        level: 2,
        label: { he: 'מיזוג עדין', ar: 'تناغم لطيف', en: 'Gentle Blend' },
        task: {
          he: 'תַּרְגְּלוּ תְּנוּעָה מְשֻׁתֶּפֶת קְצָרָה עִם חָבֵר אוֹ חֲבֵרָה.',
          ar: 'تدربوا على حركة مشتركة قصيرة مع زميل أو زميلة.',
          en: 'Practice a short cooperative motion with a classmate.',
        },
      },
      {
        level: 3,
        label: { he: 'ניסוח גשר', ar: 'صياغة جسر', en: 'Write a Bridge' },
        task: {
          he: 'כִּתְבוּ מִשְׁפָּט אֶחָד שֶׁמְּחַבֵּר בֵּין שְׁנֵי רַעְיוֹנוֹת שׁוֹנִים.',
          ar: 'اكتبوا جملة واحدة تجمع بين فكرتين مختلفتين.',
          en: 'Write one sentence bridging two different viewpoints.',
        },
      },
    ],
  },
  {
    id: 'som_boundary_containment',
    accentHex: '#4E7A5B',
    reflectionTag: '#שלב_3_איזון',
    linkedCommunityId: 'druze',
    linkedIdeas: ['covenant_trust', 'hospitality'],
    linkedPlaceId: 'nabi_shuayb',
    title: {
      he: 'גבול והכלה',
      ar: 'الحدود والاحتواء',
      en: 'Boundary & Containment',
    },
    friendlyLabel: {
      junior: { he: 'הַמֶּרְחָב הַבָּטוּחַ שֶׁלִּי וְשֶׁלְּךָ', ar: 'المساحة الآمنة لي ولك', en: 'Safe Space for Both' },
      explorer: { he: 'להגיד „לא” בכבוד', ar: 'قول «لا» باحترام', en: 'Say “No” With Dignity' },
    },
    bodyCue: {
      he: 'עמידה ברורה ורגועה שמכבדת גבול אישי ואת גבול האחר.',
      ar: 'وقفة واضحة وهادئة تحترم حدودي وحدود الآخر.',
      en: 'A clear, calm stance honoring both personal and another’s boundary.',
    },
    socialLink: {
      he: 'הוגנות, מניעת אלימות וכיבוד פרטיות וסודיות דתית (כמו בעדה הדרוזית).',
      ar: 'الإنصاف ومنع العنف واحترام الخصوصية الدينية (كما لدى الموحدين الدروز).',
      en: 'Fairness, non-violence, and honoring religious privacy (e.g., Druze tradition).',
    },
    activity: {
      junior: {
        he: 'עֲצִירָה בְּקַו מְסֻמָּן עַל הָרִצְפָּה וּשְׁמִירָה עַל מֶרְחָב אִישִׁי פָּנוּי וּנְעִים.',
        ar: 'التوقف عند خط محدد على الأرض واحترام المساحة الشخصية.',
        en: 'Pause gently at a floor line and honor open personal space.',
      },
      explorer: {
        he: 'עמידה יציבה מול בן/בת זוג ואמירת גבול בקול רגוע, ברור ולא מאיים.',
        ar: 'وقفة ثابتة وقول حدّ واضح بصوت هادئ ومحترم.',
        en: 'Stand steadily and state a clear boundary in a calm, respectful tone.',
      },
    },
    optInLevels: [
      {
        level: 1,
        label: { he: 'זיהוי גבול', ar: 'تمييز الحد', en: 'Spot the Boundary' },
        task: {
          he: 'סַמְּנוּ «כֵּן/לֹא» עַל דֻּגְמָה יוֹמְיוֹמִית שֶׁל מֶרְחָב אִישִׁי.',
          ar: 'أشيروا بـ«نعم/لا» على مثال يومي للمساحة الشخصية.',
          en: 'Choose yes/no on an everyday personal-space example.',
        },
      },
      {
        level: 2,
        label: { he: 'תרגול קול', ar: 'تمرين الصوت', en: 'Calm Voice' },
        task: {
          he: 'אִמְרוּ «עֲצֹר בְּבַקָּשָׁה» בְּקוֹל רָגוּעַ וּבָרוּר.',
          ar: 'قولوا «توقف من فضلك» بصوت هادئ وواضح.',
          en: 'Practice saying “Please pause” in a calm, clear voice.',
        },
      },
      {
        level: 3,
        label: { he: 'מוסר וכבוד בין־דתי', ar: 'أخلاقيات الحوار', en: 'Interfaith Ethics' },
        task: {
          he: 'הַסְבִּירוּ מַדּוּעַ שְׁמִירָה עַל סוֹדִיּוּת דָּתִית הִיא גְּבוּל מְכַבֵּד וְלֹא חוֹמָה.',
          ar: 'اشرحوا لماذا حفظ الخصوصية الدينية حدّ محترم وليس جداراً.',
          en: 'Explain why religious privacy is a respectful boundary, not a wall.',
        },
      },
    ],
  },
  {
    id: 'som_grounding',
    accentHex: '#D97706',
    reflectionTag: '#שלב_1_עיגון',
    linkedCommunityId: 'bedouin',
    linkedIdeas: ['inner_stillness', 'hospitality'],
    linkedPlaceId: 'negev',
    title: {
      he: 'קרקוע',
      ar: 'التجذر الحسي والتهدئة',
      en: 'Grounding',
    },
    friendlyLabel: {
      junior: { he: 'לְהַרְגִּישׁ אֶת הָרִצְפָּה', ar: 'أشعر بالأرض وما في يدي', en: 'Feel the Floor & Anchor' },
      explorer: { he: 'לחזור לעצמי לפני תגובה', ar: 'العودة إلى الذات قبل الرد', en: 'Return to Self Before Reacting' },
    },
    bodyCue: {
      he: 'מגע יציב של כפות הרגליים ברצפה או אחיזת חפץ מוחשי.',
      ar: 'ملامسة القدمين للأرض أو الإمساك بشيء ملموس هادئ.',
      en: 'Contact of both feet on the floor or holding a smooth tangible object.',
    },
    socialLink: {
      he: 'הפחתת לחץ, האטה מודעת ושיפור הקשב בכיתה.',
      ar: 'تخفيف التوتر والتمهل وتحسين الإصغاء في الصف.',
      en: 'Lowering stress, slowing down, and strengthening classroom listening.',
    },
    activity: {
      junior: {
        he: 'אֲחִיזַת אֶבֶן חֲלָקָה אוֹ בַּד רַךְ, אוֹ דְּחִיפָה עֲדִינָה שֶׁל הַיָּדַיִם אֶל הַקִּיר.',
        ar: 'لمس حجر أملس أو قماش ناعم أو دفع لطيف باليدين نحو الجدار.',
        en: 'Hold a smooth stone or soft cloth, or gently press both palms against a wall.',
      },
      explorer: {
        he: 'סריקה שקטה של הגוף ונשימה איטית לבטן לפני מתן מענה בשיחה רגישה.',
        ar: 'ملاحظة صامتة للجسد ونفس بطيء إلى البطن قبل الرد في حوار حساس.',
        en: 'Silent body scan and belly breath before responding in a sensitive conversation.',
      },
    },
    optInLevels: [
      {
        level: 1,
        label: { he: 'חישה מהירה', ar: 'إحساس سريع', en: '5-Second Sense' },
        task: {
          he: 'הַרְגִּישׁוּ אֶת כַּפּוֹת הָרַגְלַיִם עַל הָרִצְפָּה ל־5 שְׁנִיּוֹת.',
          ar: 'اشعروا بثبات القدمين على الأرض لمدة 5 ثوانٍ.',
          en: 'Notice your feet resting on the floor for 5 seconds.',
        },
      },
      {
        level: 2,
        label: { he: 'עוגן חפץ', ar: 'مرساة ملموسة', en: 'Object Anchor' },
        task: {
          he: 'תָּאֲרוּ מִרְקָם אֶחָד שֶׁל חָפֵץ נָעִים שֶׁבְּחַרְתֶּם.',
          ar: 'صفوا ملمس شيء هادئ اخترتموه بالقرب منكم.',
          en: 'Name one texture of a comforting object nearby.',
        },
      },
      {
        level: 3,
        label: { he: 'חיבור ליומן', ar: 'توثيق في اليومية', en: 'Log to Journal' },
        task: {
          he: 'רִשְׁמוּ מִלָּה אַחַת שֶׁעוֹזֶרֶת לָכֶם לְהַאֵט לִפְנֵי תְּגוּבָה.',
          ar: 'سجلوا كلمة واحدة تساعدكم على التمهل قبل الرد.',
          en: 'Write one word that helps you slow down before replying.',
        },
      },
    ],
  },
  {
    id: 'som_rooting',
    accentHex: '#65A30D',
    reflectionTag: '#שלב_1_עיגון',
    linkedCommunityId: 'circassian',
    linkedIdeas: ['covenant_trust', 'inner_stillness'],
    linkedPlaceId: 'galilee',
    title: {
      he: 'השתרשות',
      ar: 'الرسوخ والثبات',
      en: 'Rooting',
    },
    friendlyLabel: {
      junior: { he: 'לִהְיוֹת עֵץ חָזָק', ar: 'أن أكون شجرة راسخة', en: 'Stand Like a Strong Tree' },
      explorer: { he: 'עמידה יציבה בתוך סערה', ar: 'ثبات هادئ وقت العاصفة', en: 'Steady Stance in a Storm' },
    },
    bodyCue: {
      he: 'תחושת שורשים יציבים מהרגליים אל האדמה (כמו עץ זית גלילי).',
      ar: 'الإحساس بجذور ثابتة تمتد من القدمين إلى الأرض كشجرة زيتون.',
      en: 'Sensing steady roots descending from both feet like a Galilean olive tree.',
    },
    socialLink: {
      he: 'ביטחון עצמי מול לחץ חברתי והימנעות מהצקות.',
      ar: 'الثقة بالنفس أمام الضغط الاجتماعي والابتعاد عن التنمر.',
      en: 'Inner steadiness under peer pressure and choosing kindness over bullying.',
    },
    activity: {
      junior: {
        he: 'עֲמִידָה יַצִּיבָה וְדִמְיוֹן שָׁרָשִׁים עֲמֻקִּים שֶׁל עֵץ זַיִת עַתִּיק.',
        ar: 'وقفة ثابتة وتخيّل جذور عميقة لشجرة زيتون جليلية عريقة.',
        en: 'Stand comfortably and imagine deep roots like an ancient olive tree.',
      },
      explorer: {
        he: 'כיווץ ושחרור עדין של שרירי הרגליים לחוויית משקל מאוזן ונוכחות שקטה.',
        ar: 'شدّ وإرخاء لطيف لعضلات الساقين للإحساس بوزن متوازن وحضور هادئ.',
        en: 'Gently engage and soften the legs to feel balanced weight and quiet presence.',
      },
    },
    optInLevels: [
      {
        level: 1,
        label: { he: 'עמידה קצרה', ar: 'وقفة قصيرة', en: 'Short Stance' },
        task: {
          he: 'עִמְדוּ אוֹ שְׁבוּ בְּיַצִּיבוּת נוֹחָה ל־10 שְׁנִיּוֹת.',
          ar: 'قفوا أو اجلسوا بثبات مريح لمدة 10 ثوانٍ.',
          en: 'Stand or sit comfortably steady for 10 seconds.',
        },
      },
      {
        level: 2,
        label: { he: 'דימוי טבע', ar: 'صورة من الطبيعة', en: 'Nature Image' },
        task: {
          he: 'חַבְּרוּ אֶת הָעֲמִידָה לְעֵץ זַיִת אוֹ לְאֶבֶן הַשְּׁתִיָּה.',
          ar: 'اربطوا الوقفة بشجرة زيتون أو بحجر الأساس.',
          en: 'Link this steadiness to an olive tree or the Foundation Stone.',
        },
      },
      {
        level: 3,
        label: { he: 'שיתוף רשות', ar: 'مشاركة اختيارية', en: 'Optional Share' },
        task: {
          he: 'בַּחֲרוּ אִם לְשַׁתֵּף מִלָּה אַחַת עַל מָה נוֹתֵן לָכֶם שָׁרָשִׁים.',
          ar: 'اختاروا إن كنتم ترغبون في مشاركة كلمة عما يمنحكم الثبات.',
          en: 'Optionally share one word about what gives you roots.',
        },
      },
    ],
  },
  {
    id: 'som_anchoring',
    accentHex: '#EAB308',
    reflectionTag: '#שער_אינטגרציה',
    linkedCommunityId: 'judaism',
    linkedIdeas: ['peace_unity', 'light_wisdom'],
    linkedPlaceId: 'hall_of_communities',
    title: {
      he: 'עיגון',
      ar: 'ترسيخ القيمة في الجسد',
      en: 'Anchoring',
    },
    friendlyLabel: {
      junior: { he: 'לִנְעֹל הַרְגָּשָׁה טוֹבָה בַּגּוּף', ar: 'حفظ الشعور الطيب في جسدي', en: 'Keep a Good Feeling Inside' },
      explorer: { he: 'לשמור את הערך בתוך הגוף', ar: 'ترسيخ القيمة في الذاكرة الجسدية', en: 'Carry the Value Forward' },
    },
    bodyCue: {
      he: 'תנועת סיום עדינה (כמו יד על הלב) שמקבעת ערך נבחר.',
      ar: 'إيماءة ختامية لطيفة (كوضع اليد على القلب) ترسّخ قيمة اخترناها.',
      en: 'A gentle closing gesture (such as a hand over the heart) sealing a chosen value.',
    },
    socialLink: {
      he: 'העברת הוגנות, חמלה ואחדות אל חיי היומיום בכיתה ובבית.',
      ar: 'نقل الإنصاف والرحمة والوحدة إلى الحياة اليومية في الصف والبيت.',
      en: 'Carrying fairness, compassion, and unity into daily life.',
    },
    activity: {
      junior: {
        he: 'מְתִיחוֹת קְצָרוֹת וְאָז רֶגַע שָׁקֵט עִם יָד עַל הַלֵּב וְזִכָּרוֹן שֶׁל עֶזְרָה הֲדָדִית.',
        ar: 'تمدد لطيف ثم لحظة سكون مع وضع اليد على القلب وتذكّر تعاون جميل.',
        en: 'Stretch lightly, then rest a hand over your heart recalling a moment of teamwork.',
      },
      explorer: {
        he: 'עמידה פתוחה במעגל סיום ובחירת ערך אחד שתרצו להביא מחר למפגש.',
        ar: 'وقفة منفتحة في دائرة الختام واختيار قيمة واحدة نأخذها معنا غداً.',
        en: 'Stand openly in a closing circle and choose one value to carry into tomorrow.',
      },
    },
    optInLevels: [
      {
        level: 1,
        label: { he: 'בחירת מחווה', ar: 'اختيار إيماءة', en: 'Choose a Gesture' },
        task: {
          he: 'בַּחֲרוּ מַחֲוָה אַחַת שֶׁמַּזְכִּירָה לָכֶם כָּבוֹד.',
          ar: 'اختاروا إيماءة واحدة تذكّركم بالاحترام.',
          en: 'Pick one simple gesture that reminds you of respect.',
        },
      },
      {
        level: 2,
        label: { he: 'תעודה אישית', ar: 'شهادة شخصية', en: 'Certificate Seed' },
        task: {
          he: 'צָרְפוּ מִלָּה אַחַת לַתְּעוּדָה — בְּלִי חוֹבַת אֹרֶךְ.',
          ar: 'أضيفوا كلمة واحدة إلى الشهادة — دون أي حد أدنى للطول.',
          en: 'Add one word to your certificate — no minimum length.',
        },
      },
      {
        level: 3,
        label: { he: 'אתגר מחר', ar: 'خطوة للغد', en: 'Tomorrow’s Step' },
        task: {
          he: 'בַּחֲרוּ רֶגַע אֶחָד מָחָר שֶׁבּוֹ תְּנַסּוּ אֶת הָעֹגֶן שֶׁבְּחַרְתֶּם.',
          ar: 'اختاروا لحظة واحدة غداً لتجربة المرساة التي اخترتموها.',
          en: 'Choose one moment tomorrow to try the anchor you selected.',
        },
      },
    ],
  },
];

export const EXTENDED_LEARNING_MISSIONS: readonly ExtendedLearningMission[] = [
  {
    id: 'mission_1_body_compass',
    type: 'somatic_matching_game',
    accentHex: '#38BDF8',
    title: {
      he: 'מצפן הגוף והעדות (לבחירה — בקצב שלך)',
      ar: 'بوصلة الجسد والطوائف (اختياري — بوتيرتك)',
      en: 'Body & Communities Compass (Opt-In)',
    },
    encouragementNote: {
      he: 'אין פסילות ואין חובת השלמה של כל הפריטים. כל בחירה נספרת כהתקדמות.',
      ar: 'لا توجد أخطاء أو إجبار على الإكمال؛ كل خطوة تختارونها تُحتسب كتقدّم.',
      en: 'No penalties and nothing mandatory. Every choice you explore counts as progress.',
    },
    steps: {
      he: [
        'בחרו 1 עד 3 מושגי גוף (כמו קרקוע, גבול והכלה או התאמה).',
        'התאימו לכל מושג עדה או אתר שמעורר בכם סקרנות.',
        'נסו את הפעולה הגופנית ברמה שנוחה לכם היום (1, 2 או 3).',
      ],
      ar: [
        'اختاروا من 1 إلى 3 مفاهيم جسدية (مثل التجذر أو الحدود أو التناغم).',
        'اربطوا كل مفهوم بطائفة أو موقع يثير فضولكم.',
        'جرّبوا النشاط بالمستوى المريح لكم اليوم (1 أو 2 أو 3).',
      ],
      en: [
        'Choose 1 to 3 somatic concepts (such as Grounding, Boundary, or Attunement).',
        'Pair each with a community or sanctuary that sparks your curiosity.',
        'Try the gentle body practice at whichever level feels comfortable today (1, 2, or 3).',
      ],
    },
    targetAction: 'embodied',
    communityId: 'universal',
    universalIdeas: ['inner_stillness', 'diversity'],
    placeId: 'hall_of_communities',
  },
  {
    id: 'mission_2_timeline_mosaic',
    type: 'timeline_explorer_card',
    accentHex: '#D4A843',
    title: {
      he: 'פסיפס הזמן והמקומות בישראל',
      ar: 'فسيفساء الزمن والأماكن في البلاد',
      en: 'Mosaic of Time & Places',
    },
    encouragementNote: {
      he: 'אפשר לדלג בין תקופות ולחזור אליהן בכל עת; הלמידה מתקדמת במעגלים מתרחבים.',
      ar: 'يمكنكم التنقل بحرية بين الحقب والعودة إليها متى شئتم.',
      en: 'Skip freely across eras and return anytime; learning unfolds in spirals.',
    },
    steps: {
      he: [
        'עיינו ב־2 תחנות לפחות בגלילת הקלף (למשל: יהדות ובהאים, או בדואים וצ׳רקסים).',
        'זהו מה מחבר בין שתי המסורות — ערך מאחד, מקום או מנהג אירוח.',
        'נסו את התרגיל הגופני הקצר המצורף לתחנה ושמרו רעיון ליומן.',
      ],
      ar: [
        'تصفحوا محطتين على الأقل في لفافة الزمن (مثل اليهودية والبهائية أو البدو والشركس).',
        'اكتشفوا القيمة المشتركة أو تقليد الضيافة بين التراثين.',
        'جرّبوا الحركة الجسدية القصيرة المرفقة بالمحطة.',
      ],
      en: [
        'Explore at least 2 milestones on the parchment scroll (e.g., Judaism & Bahá’í, or Bedouin & Circassian).',
        'Identify one unifying value, shared place, or hospitality tradition linking them.',
        'Try the short embodied cue paired with each milestone.',
      ],
    },
    targetAction: 'timeline',
    communityId: 'universal',
    universalIdeas: ['light_wisdom', 'dialogue_balance'],
    placeId: 'hall_of_communities',
  },
  {
    id: 'mission_3_respect_boundary_lab',
    type: 'scenario_reflection',
    accentHex: '#4E7A5B',
    title: {
      he: 'מעבדת כבוד וגבולות',
      ar: 'مختبر الاحترام والحدود',
      en: 'Respect & Boundaries Lab',
    },
    encouragementNote: {
      he: 'טעות היא הזדמנות להקשבה — המשוב תמיד מעודד ומציע ניסוח חלופי.',
      ar: 'الخطأ فرصة للإصغاء — التغذية الراجعة مشجعة دائماً.',
      en: 'Mistakes are chances to listen — feedback always stays encouraging.',
    },
    steps: {
      he: [
        'קראו תרחיש קצר על ביקור באתר משותף או שמירת סודיות דתית.',
        'בחרו תגובה שמכבדת גם את האורח וגם את הגבול של המארח.',
        'תרגלו נשימת קרקוע וסמנו „הבנתי” כדי להמשיך בקצב שלכם.',
      ],
      ar: [
        'اقرأوا موقفاً قصيراً حول زيارة موقع مشترك أو احترام الخصوصية الدينية.',
        'اختاروا رداً يحفظ كرامة الضيف وحدود المضيف معاً.',
        'خذوا نفساً هادئاً وتابعوا بوتيرتكم.',
      ],
      en: [
        'Read a short scenario about visiting a shared site or honoring religious privacy.',
        'Select a response that respects both the guest and the host’s boundary.',
        'Take one grounding breath and continue at your own pace.',
      ],
    },
    targetAction: 'respect_lab',
    communityId: 'druze',
    universalIdeas: ['covenant_trust', 'hospitality'],
    placeId: 'nabi_shuayb',
  },
  {
    id: 'mission_4_mini_certificate_seed',
    type: 'micro_journal_export',
    accentHex: '#EAB308',
    title: {
      he: 'זרע לתעודת הסיום',
      ar: 'بذرة شهادة الختام',
      en: 'Seed for Your Certificate',
    },
    encouragementNote: {
      he: 'מספיקה מילה אחת או משפט אחד; כל תרומה אישית מתקבלת בברכה.',
      ar: 'تكفي كلمة واحدة أو جملة قصيرة؛ كل مشاركة موضع ترحيب.',
      en: 'Even one word or short sentence is enough; every contribution matters.',
    },
    steps: {
      he: [
        'בחרו סמל אחד מהעדות או אבן אחת מאריג האור.',
        'בחרו משפט מוכן או כתבו משפט קצר של כבוד ואחדות.',
        'שמרו ביומן והדפיסו כתעודת סיום בסיום המסע.',
      ],
      ar: [
        'اختاروا رمزاً واحداً من الطوائف أو حجراً من نسيج النور.',
        'اختاروا جملة جاهزة أو اكتبوا عبارة قصيرة عن الاحترام والوحدة.',
        'احفظوها في اليومية واطبعوا الشهادة عند الختام.',
      ],
      en: [
        'Pick one community emblem or Fabric of Light stone.',
        'Select a starter sentence or write a brief line about respect and unity.',
        'Save it to your journal and print your PDF certificate when ready.',
      ],
    },
    targetAction: 'journal_seed',
    communityId: 'universal',
    universalIdeas: ['peace_unity', 'light_wisdom'],
    placeId: 'hall_of_communities',
  },
];

export const TIMELINE_COMMUNITIES_INDEX: ReadonlyArray<{
  id: CommunityId;
  name: LocalizedText;
  inHall: boolean;
}> = [
  { id: 'judaism', name: { he: 'יהדות', ar: 'اليهودية', en: 'Judaism' }, inHall: true },
  { id: 'islam', name: { he: 'אסלאם', ar: 'الإسلام', en: 'Islam' }, inHall: true },
  { id: 'christianity', name: { he: 'נצרות', ar: 'المسيحية', en: 'Christianity' }, inHall: true },
  { id: 'druze', name: { he: 'העדה הדרוזית', ar: 'الموحّدون الدروز', en: 'Druze' }, inHall: true },
  { id: 'bedouin', name: { he: 'החברה הבדואית', ar: 'المجتمع البدوي', en: 'Bedouin' }, inHall: true },
  { id: 'circassian', name: { he: 'העדה הצ׳רקסית', ar: 'الشركس', en: 'Circassian' }, inHall: true },
  { id: 'bahai', name: { he: 'הדת הבהאית', ar: 'البهائية', en: 'Bahá’í' }, inHall: true },
  { id: 'samaritans', name: { he: 'העדה השומרונית', ar: 'السامريون', en: 'Samaritans' }, inHall: false },
  { id: 'ahmadiyya', name: { he: 'העדה האחמדית', ar: 'الأحمدية', en: 'Ahmadiyya' }, inHall: false },
  { id: 'karaites', name: { he: 'היהדות הקראית', ar: 'اليهود القراؤون', en: 'Karaites' }, inHall: false },
];

export const TIMELINE_DUAL_LEARNING_CUES: Record<string, TimelineDualLearningCue> = {
  tl_judaism_beginning: {
    somaticConceptId: 'som_rooting',
    unifyingValue: { he: 'ברית, אחריות וזיכרון משותף', ar: 'الميثاق والمسؤولية والذاكرة المشتركة', en: 'Covenant, Responsibility & Shared Memory' },
    embodiedCue: {
      junior: { he: 'עִמְדוּ יַצִּיב לְ־5 שְׁנִיּוֹת וְהַרְגִּישׁוּ אֶת הָרִצְפָּה מִתַּחַת לָרַגְלַיִם.', ar: 'قفوا بثبات 5 ثوانٍ واشعروا بالأرض تحت أقدامكم.', en: 'Stand steady for 5 seconds and feel the floor beneath your feet.' },
      explorer: { he: 'נשימת קרקוע קצרה: חשבו איזה ערך ותיק מעניק לכם שורשים גם בימי שינוי.', ar: 'نفس تجذّر قصير: ما القيمة العريقة التي تمنحكم ثباتاً وقت التغيير؟', en: 'Grounding breath: notice which lasting value roots you through change.' },
    },
    dialoguePrompt: {
      junior: { he: 'מָה הַבְטָחָה טוֹבָה שֶׁכְּדַאי לִשְׁמֹר עָלֶיהָ בַּכִּתָּה?', ar: 'ما الوعد الجميل الذي يستحق أن نحفظه في الصف؟', en: 'What good promise helps our class feel safe?' },
      explorer: { he: 'כיצד מושג הברית מחבר בין זיכרון עתיק לאחריות אזרחית היום?', ar: 'كيف يربط مفهوم الميثاق بين الذاكرة القديمة والمسؤولية اليوم؟', en: 'How does the idea of covenant bridge ancient memory and civic care today?' },
    },
  },
  tl_adyghe_roots: {
    somaticConceptId: 'som_active_centering',
    unifyingValue: { he: 'כבוד הדדי, עזרה לזולת ואדיגה חאבזה', ar: 'الاحترام المتبادل والمساعدة وقانون الخابزة', en: 'Mutual Dignity & Khabze Code' },
    embodiedCue: {
      junior: { he: 'הִזְדַּקְּפוּ בְּחִיּוּךְ וְתִתְאֲמוּ מַבָּט מְכַבֵּד עִם חָבֵר.', ar: 'قفوا باستقامة وابتسموا باحترام نحو صديق.', en: 'Stand gently tall and offer a respectful nod to a partner.' },
      explorer: { he: 'יישור עמוד שדרה ושחרור כתפיים כביטוי לנוכחות מכבדת ושליטה עצמית.', ar: 'استقامة لطيفة وإرخاء الكتفين كتعبير عن الوقار والهدوء.', en: 'Align posture and soften shoulders to express dignified calm.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיךְ נוֹהֲגִים בְּכָבוֹד כְּשֶׁנִּכְנָסִים לְחֶדֶר?', ar: 'كيف نظهر الاحترام عند دخول الغرفة؟', en: 'How do we show respect when entering a room?' },
      explorer: { he: 'אילו כללי כבוד יומיומיים מאחדים בין תרבויות שונות?', ar: 'ما آداب الاحترام اليومية المشتركة بين الثقافات؟', en: 'Which everyday codes of honor unite different cultures?' },
    },
  },
  tl_samaritan_gerizim: {
    somaticConceptId: 'som_rooting',
    unifyingValue: { he: 'התמדה, קהילה זעירה ושימור מסורת', ar: 'الثبات وصون التراث والحوار الجواري', en: 'Continuity & Preserving Living Heritage' },
    embodiedCue: {
      junior: { he: 'קְחוּ נְשִׁימָה עֲמֻקָּה כְּמוֹ בְּרֹאשׁ הַר שָׁקֵט.', ar: 'خذوا نفساً عميقاً كما على قمة جبل هادئ.', en: 'Take one deep breath as if standing on a quiet hilltop.' },
      explorer: { he: 'האטה ונשימה סדירה: חוויה של רציפות שמחזיקה קהילה קטנה לאורך דורות.', ar: 'تمهل ونفس منتظم: التأمل في صمود جماعة صغيرة عبر الأجيال.', en: 'Slow steady breath reflecting how small communities carry deep continuity.' },
    },
    dialoguePrompt: {
      junior: { he: 'לָמָּה חָשׁוּב לְהַקְשִׁיב גַּם לִקְבוּצוֹת קְטַנּוֹת?', ar: 'لماذا نهتم بالإصغاء للمجموعات الصغيرة أيضاً؟', en: 'Why is listening to small communities just as important?' },
      explorer: { he: 'מה תרומתן של קהילות עתיקות וקטנות לגיוון התרבותי המשותף?', ar: 'كيف تثري المجتمعات الصغيرة العريقة تنوّعنا المشترك؟', en: 'How do small ancient communities enrich our shared cultural tapestry?' },
    },
  },
  tl_first_temple: {
    somaticConceptId: 'som_active_centering',
    unifyingValue: { he: 'תפילה, חכמה ו״בית תפילה לכל העמים״', ar: 'الصلاة والحكمة و«بيت صلاة لجميع الشعوب»', en: 'Wisdom & “House of Prayer for All Peoples”' },
    embodiedCue: {
      junior: { he: 'הָנִיחוּ יָד עַל הַלֵּב לְרֶגַע שָׁקֵט וּבָרְכוּ אֶת כָּל הַחֲבֵרִים.', ar: 'ضعوا اليد على القلب للحظة هادئة وتمنّوا الخير للجميع.', en: 'Rest a hand on your heart and wish peace to your classmates.' },
      explorer: { he: 'מרכוז הגוף סביב מרכז השקט לפני ניסוח בקשה אישית או חברתית.', ar: 'التركيز الداخلي بهدوء قبل صياغة دعاء أو أمنية مشتركة.', en: 'Center gently around your breath before expressing a shared hope.' },
    },
    dialoguePrompt: {
      junior: { he: 'מָה הוֹפֵךְ מָקוֹם לְמָקוֹם שֶׁנָּעִים לְכֻלָּם לָבוֹא אֵלָיו?', ar: 'ما الذي يجعل المكان مريحاً ومرحِّباً بالجميع؟', en: 'What makes a place feel welcoming for everyone?' },
      explorer: { he: 'כיצד חלום „בית תפילה לכל העמים” מהדהד בשיח הבין־דתי?', ar: 'كيف يتردد صدى «بيت صلاة لجميع الشعوب» في حوار اليوم؟', en: 'How does the vision of a house for all peoples echo in interfaith dialogue?' },
    },
  },
  tl_second_temple: {
    somaticConceptId: 'som_attunement',
    unifyingValue: { he: 'עלייה לרגל, מפגש המונים ו־12 אבנים בלב אחד', ar: 'اللقاء الجماعي وتنوّع الحجيج في قلب واحد', en: 'Gathering, Diversity & One Shared Plaza' },
    embodiedCue: {
      junior: { he: 'פִּתְחוּ זְרוֹעוֹת לְצַד וְאָז חַבְּקוּ אֶת הַכְּתֵפַיִם — «כֻּלָּנוּ בְּיַחַד».', ar: 'افتحوا ذراعيكم ثم ضموهما بهدوء: «كلنا معاً».', en: 'Open both arms gently outward as a welcome gesture for all.' },
      explorer: { he: 'התאמה לקצב של קבוצה רחבה: הרחיבו את שדה הראייה בלי לאבד מרכז.', ar: 'توسيع مجال النظر دون فقدان التوازن الداخلي وسط الجماعة.', en: 'Widen your visual awareness while keeping your inner center steady.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיךְ מְאַרְגְּנִים כִּתָּה גְּדוֹלָה שֶׁכֻּלָּם יַרְגִּישׁוּ בָּהּ חֵלֶק?', ar: 'كيف نجعل كل طفل في صف كبير يشعر بالانتماء؟', en: 'How can a big group help every person feel included?' },
      explorer: { he: 'מה הופך רחבה ציבורית רחבה למרחב מאזן בין קהילות שונות?', ar: 'ما الذي يجعل الساحة العامة مساحة توازن بين مجتمعات متنوعة؟', en: 'What turns a grand public plaza into a bridge between diverse groups?' },
    },
  },
  tl_holy_sepulchre: {
    somaticConceptId: 'som_balance_uncertainty',
    unifyingValue: { he: 'תקווה, ריפוי ופיוס גם אחרי קושי', ar: 'الرجاء والشفاء والمصالحة بعد الصعاب', en: 'Hope, Healing & Reconciliation' },
    embodiedCue: {
      junior: { he: 'שַׁחְרְרוּ אֶת הַכְּתֵפַיִם וְנִשְׁמוּ הַחוּצָה בְּרַכּוּת — כְּמוֹ נֵר שֶׁמֵּאִיר.', ar: 'أرخوا الكتفين وأخرجوا نفساً لطيفاً كضوء شمعة هادئ.', en: 'Soften your shoulders and exhale slowly like a steady candle flame.' },
      explorer: { he: 'זיהוי מתח בעורף ובחזה ושחרורו לקראת שיחה מפויסת ומאירה.', ar: 'ملاحظة الشدّ في الكتفين وإرخاؤه تمهيداً لحديث مصالحة هادئ.', en: 'Notice shoulder tension and release it to welcome compassionate listening.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיךְ אֶפְשָׁר לְהַדְלִיק אוֹר שֶׁל תִּקְוָה כְּשֶׁחָבֵר עָצוּב?', ar: 'كيف نضيء أملاً حين يكون صديقنا حزيناً؟', en: 'How can we share a spark of hope when a friend feels sad?' },
      explorer: { he: 'מדוע סמלי תקווה ואור פועלים כשפה אנושית החוצה דתות?', ar: 'لماذا تعمل رموز النور والأمل كلغة إنسانية مشتركة؟', en: 'Why do symbols of light and hope speak across religious lines?' },
    },
  },
  tl_dome_of_rock: {
    somaticConceptId: 'som_attunement',
    unifyingValue: { he: 'יופי צורני, שקט פנימי והשראה', ar: 'الجمال الهندسي والسكينة والتأمل', en: 'Harmony, Serenity & Sacred Geometry' },
    embodiedCue: {
      junior: { he: 'צַיְּרוּ בָּאֲוִיר מְתֻמָּן אִטִּי עִם שְׁאִיפָה וּנְשִׁיפָה.', ar: 'ارسموا مثمّناً هادئاً في الهواء مع التنفس.', en: 'Trace a slow octagon in the air while breathing softly.' },
      explorer: { he: 'קצב מאוזן: שאיפה ל־4, השהיה ל־2, נשיפה ל־4 — כדוגמה לקצב הצורות.', ar: 'إيقاع متناظر: شهيق 4، توقف 2، زفير 4 — تناغماً مع الهندسة المعمارية.', en: 'Symmetric breathing: inhale 4, rest 2, exhale 4 — echoing architectural harmony.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיזֶה צֶבַע אוֹ צוּרָה מַרְגִּיעִים אֶתְכֶם?', ar: 'أي لون أو شكل يمنحكم شعوراً بالهدوء؟', en: 'What color or pattern helps you feel calm?' },
      explorer: { he: 'איך אמנות וקצב חזותי עוזרים לאנשים להאט ולהקשיב זה לזה?', ar: 'كيف يساعد الفن والتناغم البصري على التمهل والإصغاء؟', en: 'How do art and geometric rhythm invite stillness and listening?' },
    },
  },
  tl_karaites_heritage: {
    somaticConceptId: 'som_active_centering',
    unifyingValue: { he: 'לימוד מעמיק, חשיבה עצמאית וסקרנות', ar: 'التعلّم العميق والتفكير المستقل والفضول', en: 'Close Reading & Thoughtful Inquiry' },
    embodiedCue: {
      junior: { he: 'שִׂימוּ שְׁתֵּי יָדַיִם כְּמוֹ סֵפֶר פָּתוּחַ וְנִשְׁמוּ בְּשֶׁקֶט.', ar: 'افتحوا اليدين ككتاب مفتوح وتنفسوا بهدوء.', en: 'Cup both hands like an open book and breathe calmly.' },
      explorer: { he: 'האטה לפני פרשנות: קוראים מחדש בלי למהר למסקנה נמהרת.', ar: 'التمهل قبل الحكم: نعيد القراءة بتأنٍ وفضول.', en: 'Slow down before interpreting: pause and read with fresh curiosity.' },
    },
    dialoguePrompt: {
      junior: { he: 'לָמָּה כְּדַאי לִשְׁאֹל שְׁאֵלוֹת טוֹבוֹת כְּשֶׁקּוֹרְאִים סִפּוּר?', ar: 'لماذا يفيدنا طرح الأسئلة الجيدة عند القراءة؟', en: 'Why is asking curious questions helpful when we read?' },
      explorer: { he: 'כיצד ריבוי דרכי פרשנות מעשיר את המסורת ולא מחליש אותה?', ar: 'كيف يغني تعدد القراءات التراث ولا يضعفه؟', en: 'How do diverse ways of reading enrich a tradition?' },
    },
  },
  tl_druze_tawhid: {
    somaticConceptId: 'som_boundary_containment',
    unifyingValue: { he: 'אמת, אירוח, ברית וכבוד לפרטיות', ar: 'الصدق والضيافة والميثاق واحترام الخصوصية', en: 'Truth, Covenant & Respectful Boundaries' },
    embodiedCue: {
      junior: { he: 'סַמְּנוּ בַּיָּד גְּבוּל רָגוּעַ וּנְעִים — «כָּאן שׁוֹמְרִים עַל כָּבוֹד».', ar: 'ارسموا بيدكم مساحة هادئة وآمنة تحترم الآخر.', en: 'Trace a calm circle in front of you representing safe, respectful space.' },
      explorer: { he: 'עמידה יציבה וגבולות ברורים: ההבנה שגבול מכבד מאפשר אמון עמוק.', ar: 'وقفة ثابتة وحدود واضحة: الحدود المحترمة تبني الثقة.', en: 'Steady stance noticing how respectful boundaries create deeper trust.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיךְ מְרַאִים כָּבוֹד לִגְבוּל שֶׁל חָבֵר?', ar: 'كيف نحترم خصوصية صديقنا؟', en: 'How do we honor a friend’s personal boundary?' },
      explorer: { he: 'מדוע שמירת סודיות דתית ציבורית היא ביטוי לאמון הדדי?', ar: 'لماذا يُعد احترام الخصوصية الدينية تعبيراً عن الثقة المتبادلة؟', en: 'Why is respecting religious privacy a sign of genuine trust?' },
    },
  },
  tl_bedouin_negev: {
    somaticConceptId: 'som_grounding',
    unifyingValue: { he: 'הכנסת אורחים, שיג פתוח ופתרון סכסוכים בשיח', ar: 'الضيافة وبيت الشعر وحل الخلافات بالحوار', en: 'Hospitality & Peaceful Mediation' },
    embodiedCue: {
      junior: { he: 'דַּמְּיוּ שֶׁאַתֶּם מַגִּישִׁים כּוֹס תֵּה אוֹ מַיִם חַמִּים בְּחִיּוּךְ.', ar: 'تخيّلوا أنكم تقدّمون ضيافة دافئة بابتسامة.', en: 'Mime offering a warm cup of tea with a welcoming smile.' },
      explorer: { he: 'קרקוע בישיבה פתוחה והורדת הכתפיים — הזמנה שקטה לשיח שווה.', ar: 'جلوس هادئ منفتح مع إرخاء الكتفين دعوة لحوار متكافئ.', en: 'Grounded open posture inviting unhurried, equal conversation.' },
    },
    dialoguePrompt: {
      junior: { he: 'מָה גּוֹרֵם לְאוֹרֵחַ לְהַרְגִּישׁ שֶׁשְּׂמֵחִים בּוֹ?', ar: 'ما الذي يجعل الضيف يشعر بالترحيب؟', en: 'What makes a guest feel truly welcomed?' },
      explorer: { he: 'איך מסורת האירוח הבדואית יכולה לשמש השראה ליישוב מחלוקות בכיתה?', ar: 'كيف تلهمنا تقاليد الضيافة في حل الخلافات الصفية؟', en: 'How can Bedouin hospitality traditions inspire classroom conflict resolution?' },
    },
  },
  tl_status_quo: {
    somaticConceptId: 'som_blending',
    unifyingValue: { he: 'הסכמה, שכנות טובה והתמזגות במקום עימות', ar: 'التفاهم وحسن الجوار والتعايش', en: 'Shared Agreements & Living Together' },
    embodiedCue: {
      junior: { he: 'זְווּוּ צַעַד אֶחָד לַצַּד כְּדֵי לָתֵת מָקוֹם גַּם לַחֲבֵרִים.', ar: 'تقدموا خطوة لطيفة لإفساح المجال لصديق بجانبكم.', en: 'Shift gently aside to make comfortable room for a classmate.' },
      explorer: { he: 'תרגול מיזוג: מעבר רך בין הובלה להקשבה בשני זוגות ידיים.', ar: 'تمرين الانسجام: التبديل السلس بين القيادة والإصغاء.', en: 'Blending cue: alternate smoothly between leading and giving space.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיךְ מִתְחַלְּקִים בְּמִשְׂחָק אֶחָד בְּלִי לָרִיב?', ar: 'كيف نتشارك لعبة واحدة دون خلاف؟', en: 'How can everyone share a space fairly without arguing?' },
      explorer: { he: 'למה הסכמים ברורים עוזרים לקהילות שונות לחיות יחד בשקט?', ar: 'لماذا تساعد التفاهمات الواضحة على العيش المشترك بهدوء؟', en: 'Why do clear shared agreements sustain peaceful coexistence?' },
    },
  },
  tl_circassian_modern: {
    somaticConceptId: 'som_rooting',
    unifyingValue: { he: 'שימור שפה, אומץ רוחני והכנסת אורחים בגליל', ar: 'حفظ اللغة والشجاعة والضيافة في الجليل', en: 'Preserving Language & Steadfast Hospitality' },
    embodiedCue: {
      junior: { he: 'עִמְדוּ זָקוּף וּשְׁלָחוּ חִיּוּךְ גָּאָה לְכָל הָעֵדוֹת בַּחֶדֶר.', ar: 'قفوا باعتزاز ووجّهوا ابتسامة احترام للجميع.', en: 'Stand tall and offer a proud, warm smile around the room.' },
      explorer: { he: 'תחושת שורשים והשתרשות בקהילה חדשה בלי לאבד זהות.', ar: 'الإحساس بالجذور والانتماء لمكان جديد مع حفظ الهوية.', en: 'Feel rootedness in a new home while honoring your heritage.' },
    },
    dialoguePrompt: {
      junior: { he: 'מָה חָשׁוּב לָנוּ לִשְׁמֹר מֵהַמִּשְׁפָּחָה וְהַשָּׂפָה שֶׁלָּנוּ?', ar: 'ما الذي نحب أن نحافظ عليه من لغتنا وعائلتنا؟', en: 'What family story or word do you want to keep alive?' },
      explorer: { he: 'כיצד קהילת כפר כמא וריחאניה משלבת שימור עבר עם שותפות בהווה?', ar: 'كيف تجمع كفر كما والريحانية بين حفظ التراث والشراكة الحاضرة؟', en: 'How do Kfar Kama and Rehaniya balance heritage preservation with civic partnership?' },
    },
  },
  tl_bahai_founding: {
    somaticConceptId: 'som_blending',
    unifyingValue: { he: 'אחדות האנושות, שלום והתמזגות מאוזנת', ar: 'وحدة الإنسانية والسلام والانسجام', en: 'Unity of Humanity & Harmony' },
    embodiedCue: {
      junior: { he: 'הַבִּיטוּ לְרֶגַע בִּשְׁקֶט כְּמוֹ בְּגַן יָפֶה וְקַחוּ נְשִׁימָה עֲדִינָה.', ar: 'تأملوا بهدوء كأنكم في حديقة جميلة وتنفسوا بلطف.', en: 'Look softly as if resting in a peaceful garden and take one slow breath.' },
      explorer: { he: 'הרפיית עיניים ולסת: תרגול מבט פתוח הרואה את האנושות כגן מגוון אחד.', ar: 'إرخاء الفك والعينين: نظرة مفتوحة ترى الإنسانية كحديقة واحدة متنوعة.', en: 'Soften gaze and jaw, imagining humanity as flowers of one garden.' },
    },
    dialoguePrompt: {
      junior: { he: 'מָה יָפֶה בְּזֶה שֶׁבְּגַן אֶחָד יֵשׁ הַרְבֵּה פְּרָחִים שׁוֹנִים?', ar: 'ما الجميل في وجود أزهار مختلفة في حديقة واحدة؟', en: 'Why is a garden prettier with many different flowers?' },
      explorer: { he: 'כיצד דימוי הגן מסביר את האיזון בין ייחודיות לאחדות?', ar: 'كيف يشرح تشبيه الحديقة التوازن بين الخصوصية والوحدة؟', en: 'How does the garden metaphor balance uniqueness and unity?' },
    },
  },
  tl_nabi_reconstruction: {
    somaticConceptId: 'som_boundary_containment',
    unifyingValue: { he: 'מרחב אירוח ציבורי משותף וצניעות', ar: 'مساحة ضيافة عامة وتواضع مشترك', en: 'Public Courtyard Hospitality & Modesty' },
    embodiedCue: {
      junior: { he: 'צְעָדִים שְׁקֵטִים וּמְכַבְּדִים — כְּאִלּוּ נִכְנָסִים לְחָצֵר קְדוֹשָׁה.', ar: 'خطوات هادئة ومحترمة كأننا ندخل ساحةً وقورة.', en: 'Take two quiet, mindful steps as if entering a welcoming courtyard.' },
      explorer: { he: 'ויסות עוצמת הקול והתנועה כהבעת כבוד כלפי מקום מארח.', ar: 'تنظيم نبرة الصوت والحركة كتعبير عن احترام المكان المضيف.', en: 'Modulate voice and pace as a bodily gesture of guest respect.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיךְ מְכַבְּדִים חָצֵר צִבּוּרִית שֶׁל קְהִלָּה אַחֶרֶת?', ar: 'كيف نحترم الساحة العامة لطائفة أخرى؟', en: 'How do we care for another community’s courtyard?' },
      explorer: { he: 'איזה תפקיד יש לאדריכלות פתוחה ביצירת תחושת שייכות ושקט?', ar: 'ما دور الساحات المفتوحة في تعزيز الهدوء والانتماء؟', en: 'How do open courtyards invite both calm and shared belonging?' },
    },
  },
  tl_ahmadiyya_kababir: {
    somaticConceptId: 'som_anchoring',
    unifyingValue: { he: '״אהבה לכולם, שנאה לאף אחד״', ar: '«المحبة للجميع والكراهية لا لأحد»', en: '“Love for All, Hatred for None”' },
    embodiedCue: {
      junior: { he: 'הָנִיחוּ יָד עַל הַלֵּב וְאִמְרוּ בְּלֵב: «שָׁלוֹם לְכֻלָּם».', ar: 'ضعوا اليد على القلب وقولوا بصمت: «سلام للجميع».', en: 'Place a hand on your heart and quietly think: “Peace to all.”' },
      explorer: { he: 'עיגון של כוונה טובה לפני פתיחת שיחה על מחלוקת או שוני.', ar: 'ترسيخ نية طيبة قبل بدء حوار حول أي اختلاف.', en: 'Anchor a gentle intention before entering a dialogue across differences.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיךְ מַרְאִים אַהֲבָה וְשָׁלוֹם לְמִישֶׁהוּ שֶׁחָדָשׁ בַּכִּתָּה?', ar: 'كيف نُظهر اللطف والسلام لزميل جديد في الصف؟', en: 'How do we show warmth to someone new in class?' },
      explorer: { he: 'איך אמרת „אהבה לכולם” מתמודדת עם מצבי מתח יומיומיים?', ar: 'كيف يصمد شعار المحبة للجميع في مواقف التوتر اليومية؟', en: 'How can “love for all” guide real-world moments of tension?' },
    },
  },
  tl_maccabees_herod: {
    somaticConceptId: 'som_rooting',
    unifyingValue: { he: 'אומץ רוחני, התחדשות ובנייה משותפת', ar: 'الشجاعة الروحية والتجدد والبناء المشترك', en: 'Steadfastness, Renewal & Shared Architecture' },
    embodiedCue: {
      junior: { he: 'הָרִימוּ שְׁתֵּי יָדַיִם כְּמוֹ אֲבוּקָה שֶׁל אוֹר וְנִשְׁמוּ בְּשֶׁקֶט.', ar: 'ارفعوا اليدين بلطف كشعلة نور وتنفسوا بهدوء.', en: 'Lift both hands gently like a bright lantern and breathe softly.' },
      explorer: { he: 'עמידה יציבה ורגועה המזכירה כיצד אבן יסוד חזקה נושאת שינויים לאורך דורות.', ar: 'وقفة هادئة وثابتة تذكّرنا كيف تصمد الأساسات المتينة عبر الأجيال.', en: 'Steady posture reflecting how solid foundations carry communities through change.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיזֶה אוֹר קָטָן עוֹזֵר לָנוּ לִשְׁמֹחַ בַּחֹרֶף?', ar: 'ما النور الصغير الذي يدفئ قلوبنا؟', en: 'What small light brings warmth during dark days?' },
      explorer: { he: 'כיצד מבנים עתיקים בירושלים משמרים יחד זיכרון של כמה תקופות וקהילות?', ar: 'كيف تحفظ معالم القدس ذاكرة حقب ومجتمعات متعددة معاً؟', en: 'How do ancient stones in Jerusalem carry the memory of multiple eras together?' },
    },
  },
  tl_second_temple_and_early_christianity: {
    somaticConceptId: 'som_balance_uncertainty',
    unifyingValue: { he: 'התחדשות מתוך משבר, תפילה ואהבת האדם', ar: 'التجدد بعد الأزمات والصلاة ومحبة الإنسان', en: 'Renewal Through Change, Prayer & Compassion' },
    embodiedCue: {
      junior: { he: 'נִשְׁמוּ עָמֹק וְהָנִיחוּ יָד עַל הַלֵּב — לֵב טוֹב יָכוֹל לְהִתְפַּלֵּל בְּכָל מָקוֹם.', ar: 'تنفسوا بعمق وضعوا اليد على القلب — القلب الطيب يجد السكينة في كل مكان.', en: 'Breathe deeply with a hand on your heart — a calm heart can pray anywhere.' },
      explorer: { he: 'נשימה מאוזנת בזמן שינוי: לבדוק איך שומרים על ליבת הערכים גם כשהמציאות משתנה.', ar: 'نفس متوازن وقت التحوّل: كيف نحافظ على جوهر قيمنا حين تتبدل الظروف؟', en: 'Balanced breathing through transition: noticing how core values endure when forms change.' },
    },
    dialoguePrompt: {
      junior: { he: 'מָה עוֹזֵר לָנוּ לְהַתְחִיל מֵחָדָשׁ כְּשֶׁמַּשֶּׁהוּ מִשְׁתַּנֶּה?', ar: 'ما الذي يساعدنا على البداية من جديد حين تتغير الأمور؟', en: 'What helps us start fresh when something big changes?' },
      explorer: { he: 'איך מעבר ממקדש אחד אל קהילות לומדות ומתפללות שינה את ההיסטוריה של יהדות ונצרות כאחד?', ar: 'كيف غيّر الانتقال إلى الجماعات والعبادة مسار اليهودية والمسيحية معاً؟', en: 'How did moving from a single sanctuary to praying communities reshape both Judaism and Christianity?' },
    },
  },
  tl_councils_and_byzantium: {
    somaticConceptId: 'som_attunement',
    unifyingValue: { he: 'דיון, ריבוי זרמים והקשבה למגוון', ar: 'الحوار وتنوّع المذاهب والإصغاء', en: 'Dialogue, Diversity of Traditions & Listening' },
    embodiedCue: {
      junior: { he: 'הַטּוּ אֹזֶן בְּחִיּוּךְ וְהַקְשִׁיבוּ לִצְלִיל שָׁקֵט בַּחֶדֶר.', ar: 'أصغوا بابتسامة إلى أهدأ صوت في الغرفة.', en: 'Tilt an ear with a gentle smile and notice the quietest sound in the room.' },
      explorer: { he: 'הרפיית לסת וכתפיים כהכנה להקשבה לנקודת מבט שונה משלנו.', ar: 'إرخاء الكتفين استعداداً للاستماع لوجهة نظر تختلف عن رأينا.', en: 'Soften jaw and shoulders to prepare for hearing a different point of view.' },
    },
    dialoguePrompt: {
      junior: { he: 'לָמָּה מֻתָּר שֶׁיִּהְיוּ כַּמָּה דְּרָכִים שׁוֹנוֹת לַחְגֹּג חַג?', ar: 'لماذا يجمل أن تتنوّع طرق الاحتفال؟', en: 'Why is it good that people celebrate in different ways?' },
      explorer: { he: 'כיצד מחלוקות רעיוניות בעבר יצרו ריבוי כנסיות וקהילות החיות היום זו לצד זו?', ar: 'كيف أفرزت الحوارات القديمة تنوّعاً كنسياً يتعايش اليوم في مدينة واحدة؟', en: 'How did historic debates give rise to distinct churches living side by side today?' },
    },
  },
  tl_islam_emergence_and_jerusalem: {
    somaticConceptId: 'som_boundary_containment',
    unifyingValue: { he: 'ברית הגנה, חסד ושמירה על אתרים של שכנים', ar: 'عهد الأمان والرحمة وصون مقدسات الجيران', en: 'Covenant of Protection, Mercy & Neighborly Care' },
    embodiedCue: {
      junior: { he: 'פִּתְחוּ כַּפּוֹת יָדַיִם בְּשָׁלוֹם וְאִמְרוּ «שָׁלוֹם וְסָלָאם».', ar: 'افتحوا كفّيكم بسلام وقولوا «سلام وشالوم».', en: 'Open both palms gently and softly say “Salam and Shalom.”' },
      explorer: { he: 'עמידה מכבדת ושאיפה שקטה: תרגול כבוד לביתו ולאמונתו של השכן.', ar: 'وقفة وقورة ونفس هادئ: ممارسة احترام بيت الجار ومعتقده.', en: 'Calm, respectful stance honoring a neighbor’s home and sacred space.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיךְ שׁוֹמְרִים עַל מָקוֹם שֶׁחָשׁוּב לְחָבֵר שֶׁלָּנוּ?', ar: 'كيف نحفظ مكاناً عزيزاً على صديقنا؟', en: 'How do we protect a place that is special to a friend?' },
      explorer: { he: 'מה ניתן ללמוד מסיפור חוזה עומר על שמירת אתרי קודש של קהילה אחרת?', ar: 'ماذا نتعلّم من العهدة العمرية حول صون مقدسات المجتمعات الأخرى؟', en: 'What can the Pact of Umar teach us about safeguarding another community’s sacred places?' },
    },
  },
  tl_abbasid_golden_age_and_thought: {
    somaticConceptId: 'som_active_centering',
    unifyingValue: { he: 'סקרנות מדעית, תרגום ושיתוף ידע בין עמים', ar: 'الفضول العلمي والترجمة وتبادل المعرفة بين الشعوب', en: 'Curiosity, Translation & Shared Knowledge' },
    embodiedCue: {
      junior: { he: 'הַבִּיטוּ לְמַעְלָה כְּמוֹ אֶל כּוֹכָבִים וְשִׁאֲלוּ בַּלֵּב שְׁאֵלָה חֲכָמָה.', ar: 'انظروا نحو السماء كمن يتأمل النجوم واسألوا سؤالاً ذكياً.', en: 'Look gently upward as if stargazing and think of one curious question.' },
      explorer: { he: 'שאיפה צלולה והזדקפות קלה — מעבר ממהירות אל סקרנות לומדת.', ar: 'شهيق صافٍ واستقامة لطيفة — انتقال من العجلة إلى فضول التعلّم.', en: 'Clear inhale and tall posture — shifting from rush into curious study.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיזֶה דָּבָר מְעַנְיֵן הֲיִיתֶם רוֹצִים לִלְמֹד מֵחָבֵר שֶׁדּוֹבֵר שָׂפָה אַחֶרֶת?', ar: 'ما الشيء المثير الذي تحبون تعلّمه من صديق يتحدث لغة أخرى؟', en: 'What fun thing would you love to learn from a friend who speaks another language?' },
      explorer: { he: 'מדוע תרגום ספרים ושיתוף ידע בין תרבויות יוצרים „תור זהב” מדעי ורוחני?', ar: 'لماذا تصنع الترجمة وتبادل المعرفة بين الثقافات عصراً ذهبياً للعلم؟', en: 'Why do translation and cross-cultural scholarship spark golden ages of discovery?' },
    },
  },
  tl_crusades_saladin_philosophy: {
    somaticConceptId: 'som_blending',
    unifyingValue: { he: 'נאמנות משותפת וגשר רעיוני בין הוגי שלוש הדתות', ar: 'الأمانة المشتركة وجسر الفكر بين الأديان الثلاثة', en: 'Shared Stewardship & Tri-Faith Philosophical Bridge' },
    embodiedCue: {
      junior: { he: 'חַבְּרוּ אֶת שְׁתֵּי הַיָּדַיִם כְּמוֹ גֶּשֶׁר וְנִשְׁמוּ בְּנַחַת.', ar: 'صِلوا اليدين معاً كجسر وتنفسوا بهدوء.', en: 'Join both hands softly like a bridge and take one gentle breath.' },
      explorer: { he: 'תנועת גשר בין כפות הידיים: זיכרון לכך שגם בתקופות מתח ניתן לבנות אמון ולימוד משותף.', ar: 'إيماءة جسر بين الكفّين: تذكير بإمكانية بناء الثقة والتعلّم حتى في أوقات التوتر.', en: 'Bridge gesture with both palms: recalling that trust and shared study can thrive even amid tension.' },
    },
    dialoguePrompt: {
      junior: { he: 'מָה מַרְגִּישׁ אָדָם כְּשֶׁמַּפְקִידִים בְּיָדָיו מַפְתֵּחַ חָשׁוּב?', ar: 'كيف يشعر الإنسان حين يُؤتمن على مفتاح ثمين؟', en: 'How does it feel to be trusted with an important key?' },
      explorer: { he: 'כיצד הפקדת מפתחות כנסיית הקבר והדיאלוג בין אבן רושד, הרמב״ם ואקווינס מציעים מודל לגשר?', ar: 'كيف يقدّم إيداع مفاتيح القيامة وحوار ابن رشد وابن ميمون والأكويني نموذجاً للتقارب؟', en: 'How do the Holy Sepulchre keys and the dialogue of Ibn Rushd, Maimonides, and Aquinas model bridge-building?' },
    },
  },
  tl_mamluk_circassian_renaissance: {
    somaticConceptId: 'som_rooting',
    unifyingValue: { he: 'בנייה לדורות, מלאכת יד והתחדשות תרבותית', ar: 'البناء للأجيال والحرفية والنهضة الثقافية', en: 'Building for Generations & Cultural Renewal' },
    embodiedCue: {
      junior: { he: 'צַיְּרוּ קֶשֶׁת גְּדוֹלָה בָּאֲוִיר וְשַׁחְרְרוּ אֶת הַכְּתֵפַיִם.', ar: 'ارسموا قوساً جميلاً في الهواء وأرخوا الكتفين.', en: 'Trace a wide stone arch in the air and relax your shoulders.' },
      explorer: { he: 'שאיפה ארוכה והרפיית מתח: התבוננות במבנים ובספרים הנבנים בסבלנות למען הדורות הבאים.', ar: 'نفس طويل وإرخاء للتوتر: تأمل في العمارة والكتب التي تُبنى بصبر للأجيال القادمة.', en: 'Slow breath honoring architecture and books crafted patiently for future generations.' },
    },
    dialoguePrompt: {
      junior: { he: 'מָה הֲיִיתֶם רוֹצִים לִבְנוֹת שֶׁיִּשְׁמַח יְלָדִים גַּם בְּעוֹד הַרְבֵּה שָׁנִים?', ar: 'ماذا تحبون أن تبنوا ليسعد الأطفال لسنوات طويلة؟', en: 'What would you build to make kids smile many years from now?' },
      explorer: { he: 'איזה חותם חיובי השאירו קשרים רב־תרבותיים (צ׳רקסי־ממלוכי, פרנציסקני ויהודי) בעיר העתיקה?', ar: 'ما الأثر الإيجابي الذي تركته الإسهامات المتعددة في عمارة القدس القديمة؟', en: 'What lasting positive imprint did Mamluk–Circassian, Franciscan, and Jewish life leave on Old Jerusalem?' },
    },
  },
  tl_ottoman_reformation_1517: {
    somaticConceptId: 'som_active_centering',
    unifyingValue: { he: 'התחדשות רוחנית, אומנות ושיח בין מסורות', ar: 'التجدد الروحي والفن والحوار بين التقاليد', en: 'Spiritual Renewal, Craft & Parallel Paths' },
    embodiedCue: {
      junior: { he: 'נִשְׁמוּ עָמֹק וְדַמְּיוּ אֶת צִבְעֵי הַכָּחֹל וְהַזָּהָב עַל חוֹמוֹת יְרוּשָׁלַיִם.', ar: 'تنفسوا بعمق وتخيلوا ألوان الأزرق والذهب في القدس.', en: 'Breathe deeply and picture the blue tiles and warm golden stones of Jerusalem.' },
      explorer: { he: 'נשימה סדירה תוך התבוננות מקבילה: כיצד תהליכי התחדשות קורים בו־זמנית בכמה תרבויות.', ar: 'تنفس منتظم وتأمل في تزامن التجدد الثقافي والديني في أكثر من حضارة.', en: 'Steady breathing noticing how waves of renewal unfold concurrently across cultures.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיךְ מְחַדְּשִׁים חֲבֵרוּת וְהוֹפְכִים אוֹתָהּ לִשְׂמֵחָה יוֹתֵר?', ar: 'كيف نجدّد صداقتنا ونجعلها أجمل؟', en: 'How can we refresh a friendship and make it even kinder?' },
      explorer: { he: 'מה משותף לתנועות ההתחדשות במאות 16–18 ביהדות (צפת והחסידות), באסלאם העות׳מאני ובנצרות (הרפורמציה)?', ar: 'ما القاسم المشترك بين حركات التجدد في القرن 16–18 في اليهودية والإسلام والمسيحية؟', en: 'What connects 16th–18th c. waves of renewal across Judaism, Ottoman Islam, and Christianity?' },
    },
  },
  tl_samaritan_rescue_1841: {
    somaticConceptId: 'som_anchoring',
    unifyingValue: { he: 'אומץ מוסרי והגנה על קהילת מיעוט', ar: 'الشجاعة الأخلاقية وحماية الجماعات الصغيرة', en: 'Moral Courage & Protecting Minorities' },
    embodiedCue: {
      junior: { he: 'הָנִיחוּ יָד עַל הַכָּתֵף בְּעֲדִינוּת — סִימָן שֶׁאֲנַחְנוּ שׁוֹמְרִים עַל כָּל חָבֵר.', ar: 'ضعوا يداً لطيفة على الكتف — رمزاً لحماية كل صديق.', en: 'Rest a gentle hand on your shoulder as a sign of standing up for every friend.' },
      explorer: { he: 'עיגון של אחריות אישית: רגע שקט לחשוב מתי מילה אמיצה שלנו יכולה להגן על מישהו אחר.', ar: 'ترسيخ المسؤولية الشخصية: متى تحمي كلمتنا الشجاعة إنساناً آخر؟', en: 'Anchor personal responsibility: reflect on when one courageous word can protect someone else.' },
    },
    dialoguePrompt: {
      junior: { he: 'אֵיךְ עוֹזְרִים לְיֶלֶד שֶׁמַּרְגִּישׁ לְבַד אוֹ שֶׁלֹּא מְקַבְּלִים אוֹתוֹ?', ar: 'كيف نساعد طفلاً يشعر بالوحدة أو الاستبعاد؟', en: 'How can we stand up for a classmate who feels left out?' },
      explorer: { he: 'מדוע מעשה ההגנה של הרב גאגין ב־1841 הוא שיעור עכשווי בערבות בין־קהילתית?', ar: 'لماذا يُعدّ موقف الحاخام غاغين عام 1841 درساً معاصراً في التضامن؟', en: 'Why is Rabbi Gagin’s 1841 protection of the Samaritans a timeless lesson in civic solidarity?' },
    },
  },
  tl_jerusalem_1967: {
    somaticConceptId: 'som_anchoring',
    unifyingValue: { he: 'חופש גישה, שמירה על המקומות הקדושים ושלום', ar: 'حرية الوصول وحماية الأماكن المقدسة والسلام', en: 'Open Access, Protection of Sacred Sites & Peace' },
    embodiedCue: {
      junior: { he: 'יָד עַל הַלֵּב וּנְשִׁימָה אַחַת רְגִיעָה — «ירושלים פתוחה ומכבדת לכולם».', ar: 'يد على القلب ونفس هادئ — «احترام وسلام للجميع».', en: 'Hand over heart with one calm breath — honoring open access for all.' },
      explorer: { he: 'תנועת סיום מאגדת: כפות ידיים פתוחות קדימה המסמלות גישה מכבדת והגנה הדדית.', ar: 'إيماءة ختامية: كفان مفتوحان يرمزان للاحترام والحماية المتبادلة.', en: 'Open-palm closing gesture symbolizing mutual protection and respectful access.' },
    },
    dialoguePrompt: {
      junior: { he: 'לָמָּה כָּל כָּךְ חָשׁוּב שֶׁכָּל אָדָם יוּכַל לְבַקֵּר וּלְהִתְפַּלֵּל בְּשֶׁקֶט?', ar: 'لماذا من المهم أن يصل كل إنسان للصلاة بهدوء؟', en: 'Why does it matter that everyone can visit and pray safely?' },
      explorer: { he: 'כיצד חוק ההגנה על המקומות הקדושים משקף אחריות משותפת ומכילה?', ar: 'كيف يعكس قانون حماية الأماكن المقدسة مسؤولية مشتركة؟', en: 'How does legal protection of holy sites reflect shared civic responsibility?' },
    },
  },
};

export function pickSomaticAgeText(
  text: AgeLocalizedText,
  language: LanguageCode,
  ageTier: AgeTier,
): string {
  return text[ageTier][language] || text.junior[language] || text.explorer[language];
}

export function getTimelineLearningCue(milestoneId: string): TimelineDualLearningCue {
  return (
    TIMELINE_DUAL_LEARNING_CUES[milestoneId] ?? {
      somaticConceptId: 'som_active_centering',
      unifyingValue: {
        he: 'כבוד הדדי, הקשבה ושותפות',
        ar: 'الاحترام المتبادل والإصغاء والشراكة',
        en: 'Mutual Respect, Listening & Partnership',
      },
      embodiedCue: {
        junior: {
          he: 'קְחוּ נְשִׁימָה אַחַת אִטִּית וְהַבִּיטוּ בְּסַקְרָנוּת.',
          ar: 'خذوا نفساً بطيئاً وتأملوا بفضول.',
          en: 'Take one slow breath and notice something new.',
        },
        explorer: {
          he: 'רגע של האטה ונשימה כדי לחבר בין הזיכרון מן העבר לשיח היום.',
          ar: 'لحظة تمهل ونفس لربط الذاكرة التاريخية بحوار اليوم.',
          en: 'Pause and breathe to connect historical memory with dialogue today.',
        },
      },
      dialoguePrompt: {
        junior: {
          he: 'מָה חָדָשׁ לָמַדְתֶּם מֵהַתַּחֲנָה הַזֹּאת?',
          ar: 'ما الجديد الذي تعلمتموه من هذه المحطة؟',
          en: 'What is one new thing you discovered at this stop?',
        },
        explorer: {
          he: 'איזה ערך משותף עולה מן התחנה מן העבר הזאת?',
          ar: 'ما القيمة المشتركة التي تبرز من هذه المحطة التاريخية؟',
          en: 'What shared value emerges from this historical milestone?',
        },
      },
    }
  );
}

export function loadEmbodiedProgress(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(EMBODIED_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveEmbodiedProgress(progress: Record<string, boolean>): void {
  try {
    localStorage.setItem(EMBODIED_PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage errors
  }
}

export const EMBODIED_TAB_ID: ExplorerTab = 'embodied';
