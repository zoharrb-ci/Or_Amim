import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileEdit,
  Lightbulb,
  Plus,
  Save,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  BACKOFFICE_LIMITS,
  CONTENT_TYPE_LABELS,
  FIELD_SPECS_BY_TYPE,
  sanitizeBackofficeId,
  type BackofficeContentType,
  type BackofficeLanguage,
  type ContentDraft,
  type EditorialFieldMap,
  type EditorAccessState,
  type UnifiedBackofficeRecord,
} from '../../backoffice/types';
import { HALL_COMMUNITIES } from '../../data/communitiesAndCharacters';
import {
  HALL_COMMUNITY_IDS,
  PLACES_CATALOG,
  UNIVERSAL_IDEAS,
  type PlaceId,
  type UniversalIdeaId,
} from '../../data/contentMatrixTypes';
import { evaluateRespectCheck } from '../../game/respectCheck';
import type { LanguageCode } from '../../types';
import { HelpGuidanceButton } from '../HelpGuidanceButton';

interface BackOfficeContentStudioProps {
  uiLanguage: LanguageCode;
  access: EditorAccessState;
  availableLanguages: BackofficeLanguage[];
  catalogRecords: UnifiedBackofficeRecord[];
  drafts: ContentDraft[];
  busy: boolean;
  onSaveDraft: (input: {
    draftId?: string;
    targetItemId: string;
    isCustom: boolean;
    contentType: BackofficeContentType;
    languageCode: string;
    communityId: string;
    universalIdeas: UniversalIdeaId[];
    placeId: PlaceId;
    accentHex: string;
    proposedFields: EditorialFieldMap;
    changeSummary: string;
    status: 'draft' | 'pending_review';
  }) => Promise<void>;
  onPublishDirect: (input: {
    itemId: string;
    isCustom: boolean;
    contentType: BackofficeContentType;
    languageCode: string;
    communityId: string;
    universalIdeas: UniversalIdeaId[];
    placeId: PlaceId;
    accentHex: string;
    fields: EditorialFieldMap;
  }) => Promise<void>;
}

const STUDIO_COPY = {
  heading: { he: 'ספריית תכנים ועריכה דו־עמודתית', ar: 'مكتبة المحتوى والتحرير المقارن', en: 'Content Library & Side-by-Side Studio' },
  searchPlaceholder: { he: 'חיפוש לפי כותרת או מזהה...', ar: 'بحث بالعنوان أو المعرّف...', en: 'Search by title or ID...' },
  targetLang: { he: 'שפת עריכה', ar: 'لغة التحرير', en: 'Editing Language' },
  refLang: { he: 'שפת מקור לעיון', ar: 'لغة المرجع', en: 'Reference Language' },
  newItem: { he: 'פריט חדש', ar: 'عنصر جديد', en: 'New Item' },
  allComm: { he: 'כל הקהילות', ar: 'جميع الطوائف', en: 'All Communities' },
  saveDraft: { he: 'שמור טיוטה', ar: 'حفظ مسودة', en: 'Save Draft' },
  submitReview: { he: 'הגש לאישור', ar: 'إرسال للمراجعة', en: 'Submit for Review' },
  publishNow: { he: 'פרסם חי לאפליקציה', ar: 'نشر مباشر للتطبيق', en: 'Publish Live Now' },
  summaryLabel: { he: 'תיאור קצר של השינוי (לתור האישורים)', ar: 'وصف قصير للتعديل', en: 'Change Summary (for Review Queue)' },
  respectBlocked: {
    he: 'RespectCheck חסם שמירה: התוכן מכיל ניסוח הפוגע בכבוד או בפרטיות דתית (כגון גבולות העדה הדרוזית). נסחו מחדש.',
    ar: 'أوقف فحص الاحترام الحفظ: يحتوي النص على صياغة تمس الاحترام أو الخصوصية الدينية. يرجى إعادة الصياغة.',
    en: 'RespectCheck blocked saving: text contains wording that violates mutual respect or Druze public-only boundaries. Please reframe.',
  },
  respectWarn: {
    he: 'הערת RespectCheck: מומלץ לנסח בשפה מכילה ודיאלוגית יותר.',
    ar: 'ملاحظة فحص الاحترام: يُنصح بصياغة أكثر شمولاً وحواراً.',
    en: 'RespectCheck advisory: consider softer, more dialogic framing.',
  },
  backToList: { he: 'חזרה לרשימה', ar: 'العودة للقائمة', en: 'Back to List' },
  unsaved: { he: 'יש שינויים שלא נשמרו', ar: 'تغييرات غير محفوظة', en: 'Unsaved changes' },
  customBadge: { he: 'פריט מותאם', ar: 'عنصر مخصص', en: 'Custom' },
  overriddenBadge: { he: 'עודכן בענן', ar: 'محدّث سحابياً', en: 'Cloud Override' },
  builtInBadge: { he: 'מקור מובנה', ar: 'مضمّن', en: 'Built-in' },
  examplesHeading: {
    he: 'דוגמאות למילוי והדרכה לעריכת מושג',
    ar: 'أمثلة للتعبئة وإرشاد تحرير المفهوم',
    en: 'Writing Examples & Editing Guidance',
  },
  showExamples: { he: 'הצג דוגמאות', ar: 'عرض الأمثلة', en: 'Show Examples' },
  hideExamples: { he: 'הסתר דוגמאות', ar: 'إخفاء الأمثلة', en: 'Hide Examples' },
  fillFromExample: {
    he: 'מלא שדות ריקים לפי הדוגמה',
    ar: 'تعبئة الحقول الفارغة من المثال',
    en: 'Fill Empty Fields From Example',
  },
  editorGuideLink: {
    he: 'קישור להדרכת עריכה',
    ar: 'دليل التحرير والإرشاد',
    en: 'Editing Guide',
  },
  openAppGuideLink: {
    he: 'פתח מדריך מלא (תלמיד/מורה)',
    ar: 'افتح الدليل الكامل',
    en: 'Open Full App Guide',
  },
};

const EDITOR_EXAMPLES_BY_TYPE: Record<
  BackofficeContentType,
  Record<
    LanguageCode,
    {
      tip: string;
      sampleFields: Record<string, string>;
    }
  >
> = {
  concept: {
    he: {
      tip: 'כתבו בשפה בהירה וחמה לתלמידים: כותרת קצרה, משפט קצר ופשוט לגילאי 7–11, הרחבה ברורה ל־12+, רגע תרגול רגוע ושאלה מזמינה לשיחה.',
      sampleFields: {
        title: 'הקשבה בלב פתוח',
        summaryJunior: 'כשמקשיבים לחבר עד הסוף, מרגישים שמכבדים אותנו ולומדים משהו חדש.',
        summaryExplorer: 'הקשבה אקטיבית יוצרת גשר בין דעות שונות ומאפשרת להכיר מסורות אחרות מתוך סקרנות וכבוד.',
        embodiedJunior: 'עצרו לרגע, הניחו יד על הלב ונשמו נשימה אחת איטית לפני שמגיבים.',
        embodiedExplorer: 'שחררו כתפיים, קחו שלוש נשימות רגועות ושימו לב לטון הקול של האדם שמולכם.',
        reflectionPrompt: 'מתי הרגשתם שמישהו באמת הקשיב לכם, ומה עזר לכם להקשיב לאחרים?',
      },
    },
    ar: {
      tip: 'اكتبوا بلغة دافئة وواضحة للطلاب: عنوان قصير، جملة بسيطة لعمر 7–11، توسيع واضح لعمر 12+، لحظة هدوء وسؤال حواري.',
      sampleFields: {
        title: 'الإصغاء بقلب منفتح',
        summaryJunior: 'عندما نصغي لصديقنا حتى النهاية، يشعر بالاحترام ونتعلّم منه شيئاً جديداً.',
        summaryExplorer: 'الإصغاء العميق يبني جسوراً بين الآراء المختلفة ويساعدنا على فهم التقاليد الأخرى باحترام.',
        embodiedJunior: 'توقفوا لحظة، ضعوا اليد على القلب وخذوا نفساً هادئاً قبل الرد.',
        embodiedExplorer: 'أرخوا الكتفين، خذوا ثلاثة أنفاس بطيئة ولاحظوا نبرة صوت من يتحدث أمامكم.',
        reflectionPrompt: 'متى شعرتم أن أحداً أصغى إليكم حقاً، وما الذي ساعدكم على الإصغاء للآخرين؟',
      },
    },
    en: {
      tip: 'Write in warm, clear student language: a concise title, a simple sentence for ages 7–11, deeper context for 12+, a calm practice cue, and an open dialogue question.',
      sampleFields: {
        title: 'Listening With an Open Heart',
        summaryJunior: 'When we listen to a friend all the way through, they feel respected and we learn something new.',
        summaryExplorer: 'Active listening builds bridges across different perspectives and lets us meet other traditions with curiosity and care.',
        embodiedJunior: 'Pause for a moment, rest a hand on your chest, and take one slow breath before replying.',
        embodiedExplorer: 'Drop your shoulders, take three steady breaths, and notice the tone and pace of the speaker.',
        reflectionPrompt: 'When have you felt truly heard, and what helps you listen well to someone else?',
      },
    },
  },
  card: {
    he: {
      tip: 'קלף שיח טוב מציג סיטואציה יומיומית קצרה ושאלה פתוחה שמעודדת הקשבה וכבוד הדדי.',
      sampleFields: {
        title: 'מקום ליד השולחן',
        prompt: 'איך מקבלים ילד או ילדה חדשים בכיתה כדי שירגישו בבית כבר מהיום הראשון?',
        body: 'בכל המסורות קבלת אורחים מתחילה בחיוך, בהזמנה ובשאלה מתעניינת.',
      },
    },
    ar: {
      tip: 'بطاقة الحوار الجيدة تعرض موقفاً يومياً قصيراً وسؤالاً مفتوحاً يشجّع الإصغاء والاحترام.',
      sampleFields: {
        title: 'مكان على المائدة',
        prompt: 'كيف نرحّب بزميل جديد في الصف ليشعر بالانتماء منذ اليوم الأول؟',
        body: 'في كل التقاليد تبدأ الضيافة بابتسامة ودعوة صادقة وسؤال لطيف.',
      },
    },
    en: {
      tip: 'A great dialogue card pairs a relatable everyday scenario with an open question that invites empathy.',
      sampleFields: {
        title: 'A Seat at the Table',
        prompt: 'How can we welcome a new classmate so they feel at home from day one?',
        body: 'Across traditions, hospitality begins with a warm greeting, an invitation, and genuine curiosity.',
      },
    },
  },
  source: {
    he: {
      tip: 'ציינו שם מקור מדויק, הסבר קצר ומכבד והקשר תרבותי או היסטורי ברור.',
      sampleFields: {
        title: 'פסיפס גפן ורימון עתיק',
        description: 'עיטור אבן מסורתי המסמל ברכה, שפע וחיבור בין קהילות הארץ.',
      },
    },
    ar: {
      tip: 'اذكروا اسم المصدر بدقة مع وصف موجز ومحترم وسياق ثقافي أو تاريخي واضح.',
      sampleFields: {
        title: 'فسيفساء العنب والرمان القديمة',
        description: 'زخرفة حجرية تراثية ترمز إلى البركة والوفرة والترابط بين المجتمعات.',
      },
    },
    en: {
      tip: 'Provide an accurate title, concise respectful description, and clear cultural or historical context.',
      sampleFields: {
        title: 'Ancient Vine & Pomegranate Mosaic',
        description: 'Traditional stonework symbolizing blessing, abundance, and shared heritage.',
      },
    },
  },
  mission: {
    he: {
      tip: 'משימה טובה כוללת סיפור קצר, תרגול קצר וברור, ואתגר עם תשובה ברורה ללא הפחדה או פסילה.',
      sampleFields: {
        title: 'אתגר האירוח בגליל',
        description: 'גלו כיצד כוס מים או קפה של כבוד פותחת דלת לשיחה טובה.',
      },
    },
    ar: {
      tip: 'المهمة الجيدة تتضمن قصة قصيرة وتمريناً هادئاً وتحدياً واضحاً دون عقوبة.',
      sampleFields: {
        title: 'تحدي الضيافة في الجليل',
        description: 'اكتشفوا كيف يفتح كوب ماء أو فنجان قهوة باباً لحوار جميل.',
      },
    },
    en: {
      tip: 'A strong mission pairs a brief story, a calm practice, and an encouraging discovery challenge with no penalties.',
      sampleFields: {
        title: 'Galilee Hospitality Quest',
        description: 'Discover how offering a simple cup of water or coffee opens the door to dialogue.',
      },
    },
  },
  character: {
    he: {
      tip: 'הציגו את הדמות בכבוד, תארו את תפקידה ההיסטורי או הקהילתי והוסיפו משפט פתיחה מזמין לתלמידים.',
      sampleFields: {
        name: 'דמות מארחת מהקהילה',
        roleInGame: 'מספרת סיפורי אירוח ושכנות טובה',
        greeting: 'שלום וברוכים הבאים! בואו לשמוע איך מכבדים אורח ומקשיבים לסיפור שלו.',
      },
    },
    ar: {
      tip: 'قدّموا الشخصية باحترام، واذكروا دورها التاريخي أو المجتمعي مع جملة ترحيبية دافئة للطلاب.',
      sampleFields: {
        name: 'شخصية مضيفة من المجتمع',
        roleInGame: 'راوية قصص الضيافة وحسن الجوار',
        greeting: 'أهلاً وسهلاً! تعالوا نكتشف معاً كيف نكرم الضيف ونصغي إلى قصته.',
      },
    },
    en: {
      tip: 'Introduce the figure respectfully, note their historical or community role, and add a warm greeting for learners.',
      sampleFields: {
        name: 'Community Host Figure',
        roleInGame: 'Storyteller of Hospitality & Good Neighbors',
        greeting: 'Welcome! Come hear how welcoming a guest starts with listening to their story.',
      },
    },
  },
  timeline: {
    he: {
      tip: 'לשנים לפני הספירה רשמו „לפנה״ס” או ערך שלילי (למשל -516); לשנים לספירה רשמו שנה חיובית (למשל 1967 לספירה).',
      sampleFields: {
        yearLabel: '516 לפנה״ס (או -516)',
        title: 'תחנה היסטורית בציר הזמן',
        description: 'תיאור קצר וברור של האירוע והקשר שלו לחיים המשותפים.',
        unifyingValue: 'כבוד הדדי ושמירה על זיכרון משותף',
      },
    },
    ar: {
      tip: 'للسنوات قبل الميلاد اكتبوا «ق.م» أو قيمة سالبة (مثل -516)؛ وللسنوات الميلادية قيمة موجبة (مثل 1967 م).',
      sampleFields: {
        yearLabel: '516 ق.م (أو -516)',
        title: 'محطة تاريخية على الخط الزمني',
        description: 'وصف قصير وواضح للحدث وصلته بالعيش المشترك.',
        unifyingValue: 'الاحترام المتبادل وحفظ الذاكرة المشتركة',
      },
    },
    en: {
      tip: 'For BCE years include "BCE" or a negative value (e.g., -516); for CE years use ascending positive years (e.g., 1967 CE).',
      sampleFields: {
        yearLabel: '516 BCE (or -516)',
        title: 'Historical Milestone on the Scroll',
        description: 'A brief, clear description of the event and its connection to shared heritage.',
        unifyingValue: 'Mutual respect and preserving shared memory',
      },
    },
  },
};

export function BackOfficeContentStudio({
  uiLanguage,
  access,
  availableLanguages,
  catalogRecords,
  drafts,
  busy,
  onSaveDraft,
  onPublishDirect,
}: BackOfficeContentStudioProps) {
  const allowedTypes = access.allowedContentTypes;
  const editableLanguages = useMemo(
    () =>
      availableLanguages.filter(
        (l) =>
          l.enabledForEditing &&
          (access.kind === 'super_admin' || access.allowedLanguages.includes(l.code)),
      ),
    [access.allowedLanguages, access.kind, availableLanguages],
  );

  const [selectedType, setSelectedType] = useState<BackofficeContentType>(
    allowedTypes[0] ?? 'concept',
  );
  const [targetLang, setTargetLang] = useState<string>(
    editableLanguages[0]?.code ?? 'he',
  );
  const [refLang, setRefLang] = useState<LanguageCode>('he');
  const [communityFilter, setCommunityFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Active editor state
  const [editingRecord, setEditingRecord] = useState<UnifiedBackofficeRecord | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [activeDraftId, setActiveDraftId] = useState<string | undefined>(undefined);
  const [newItemSlug, setNewItemSlug] = useState('');
  const [communityId, setCommunityId] = useState<string>('judaism');
  const [placeId, setPlaceId] = useState<PlaceId>('hall_of_communities');
  const [universalIdeas, setUniversalIdeas] = useState<UniversalIdeaId[]>(['peace_unity']);
  const [accentHex, setAccentHex] = useState('#D4A843');
  const [fields, setFields] = useState<EditorialFieldMap>({});
  const [changeSummary, setChangeSummary] = useState('');
  const [dirty, setDirty] = useState(false);
  const [respectError, setRespectError] = useState<string | null>(null);
  const [respectWarn, setRespectWarn] = useState<string | null>(null);
  const [showExamples, setShowExamples] = useState(true);

  useEffect(() => {
    if (!allowedTypes.includes(selectedType) && allowedTypes.length > 0) {
      setSelectedType(allowedTypes[0]);
    }
  }, [allowedTypes, selectedType]);

  useEffect(() => {
    if (
      editableLanguages.length > 0 &&
      !editableLanguages.some((l) => l.code === targetLang)
    ) {
      setTargetLang(editableLanguages[0].code);
    }
  }, [editableLanguages, targetLang]);

  const canPublishDirect =
    access.kind === 'super_admin' ||
    (access.role === 'reviewer' &&
      access.allowedLanguages.includes(targetLang) &&
      access.allowedContentTypes.includes(selectedType));

  const canEditMetadata = access.kind === 'super_admin' || isCreatingNew;

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogRecords.filter((rec) => {
      if (rec.contentType !== selectedType) return false;
      if (communityFilter !== 'all' && rec.communityId !== communityFilter) return false;
      if (!q) return true;
      const titleCandidate =
        rec.mergedTranslations[targetLang]?.title ||
        rec.mergedTranslations[targetLang]?.name ||
        rec.mergedTranslations.he?.title ||
        rec.mergedTranslations.he?.name ||
        rec.mergedTranslations.en?.title ||
        rec.mergedTranslations.en?.name ||
        '';
      return (
        rec.itemId.toLowerCase().includes(q) ||
        titleCandidate.toLowerCase().includes(q)
      );
    });
  }, [catalogRecords, communityFilter, searchQuery, selectedType, targetLang]);

  const openEditorForRecord = (rec: UnifiedBackofficeRecord, langOverride?: string) => {
    const lang = langOverride ?? targetLang;
    const existingOwnDraft = drafts.find(
      (d) =>
        d.targetItemId === rec.itemId &&
        d.languageCode === lang &&
        d.authorId === access.uid &&
        (d.status === 'draft' || d.status === 'pending_review'),
    );

    const specs = FIELD_SPECS_BY_TYPE[rec.contentType];
    const baseMap = existingOwnDraft?.proposedFields ?? rec.mergedTranslations[lang] ?? {};
    const initial: EditorialFieldMap = {};
    for (const sp of specs) {
      initial[sp.key] = baseMap[sp.key] ?? '';
    }

    setIsCreatingNew(false);
    setEditingRecord(rec);
    setActiveDraftId(existingOwnDraft?.draftId);
    setCommunityId(rec.communityId);
    setPlaceId(rec.placeId);
    setUniversalIdeas(rec.universalIdeas.length > 0 ? [...rec.universalIdeas] : ['peace_unity']);
    setAccentHex(rec.accentHex || '#D4A843');
    setFields(initial);
    setChangeSummary(existingOwnDraft?.changeSummary ?? '');
    setDirty(false);
    setRespectError(null);
    setRespectWarn(null);
  };

  const openCreateNew = () => {
    const specs = FIELD_SPECS_BY_TYPE[selectedType];
    const blank: EditorialFieldMap = {};
    for (const sp of specs) blank[sp.key] = '';

    setIsCreatingNew(true);
    setEditingRecord(null);
    setActiveDraftId(undefined);
    setNewItemSlug(`${selectedType}_${Date.now().toString(36)}`);
    setCommunityId('judaism');
    setPlaceId('hall_of_communities');
    setUniversalIdeas(['peace_unity']);
    setAccentHex('#D4A843');
    setFields(blank);
    setChangeSummary('');
    setDirty(false);
    setRespectError(null);
    setRespectWarn(null);
  };

  const validateRespectAndFields = (): boolean => {
    setRespectError(null);
    setRespectWarn(null);

    const specs = FIELD_SPECS_BY_TYPE[editingRecord?.contentType ?? selectedType];
    const missingRequired = specs.find((sp) => sp.required && !(fields[sp.key] ?? '').trim());
    if (missingRequired) {
      setRespectError(
        `${uiLanguage === 'en' ? 'Required field missing' : 'שדה חובה חסר'}: ${missingRequired.label[uiLanguage]}`,
      );
      return false;
    }

    const combinedText = Object.values(fields).join(' ');
    const checkLang: LanguageCode =
      targetLang === 'he' || targetLang === 'ar' || targetLang === 'en' ? targetLang : 'en';
    const stationContext = communityId === 'druze' ? 'nabi_shuayb_covenant' : 'temple_mount';
    const check = evaluateRespectCheck(combinedText, checkLang, stationContext);

    if (check.status === 'block') {
      setRespectError(check.reason?.[uiLanguage] || STUDIO_COPY.respectBlocked[uiLanguage]);
      return false;
    }
    if (check.status === 'warn') {
      setRespectWarn(check.reason?.[uiLanguage] || STUDIO_COPY.respectWarn[uiLanguage]);
    }
    return true;
  };

  const handleAction = async (mode: 'draft' | 'pending_review' | 'publish') => {
    if (!validateRespectAndFields()) return;
    const itemId = isCreatingNew
      ? sanitizeBackofficeId(newItemSlug)
      : editingRecord!.itemId;
    const contentType = editingRecord?.contentType ?? selectedType;

    if (mode === 'publish') {
      await onPublishDirect({
        itemId,
        isCustom: isCreatingNew || Boolean(editingRecord?.isCustom),
        contentType,
        languageCode: targetLang,
        communityId,
        universalIdeas,
        placeId,
        accentHex,
        fields,
      });
      setDirty(false);
      setEditingRecord(null);
      setIsCreatingNew(false);
      return;
    }

    await onSaveDraft({
      draftId: activeDraftId,
      targetItemId: itemId,
      isCustom: isCreatingNew || Boolean(editingRecord?.isCustom),
      contentType,
      languageCode: targetLang,
      communityId,
      universalIdeas,
      placeId,
      accentHex,
      proposedFields: fields,
      changeSummary:
        changeSummary.trim() ||
        `${isCreatingNew ? 'New' : 'Update'} ${contentType} (${targetLang.toUpperCase()})`,
      status: mode,
    });
    setDirty(false);
    setEditingRecord(null);
    setIsCreatingNew(false);
  };

  // Side-by-side Editor View
  if (editingRecord || isCreatingNew) {
    const activeType = editingRecord?.contentType ?? selectedType;
    const specs = FIELD_SPECS_BY_TYPE[activeType];
    const refFields = editingRecord?.mergedTranslations[refLang] ?? {};
    const targetLangMeta = availableLanguages.find((l) => l.code === targetLang);
    const targetDir = targetLangMeta?.direction ?? 'ltr';
    const typeExample = EDITOR_EXAMPLES_BY_TYPE[activeType][uiLanguage];

    const handleFillEmptyFromExample = () => {
      setFields((prev) => {
        const next = { ...prev };
        for (const sp of specs) {
          if (!(next[sp.key] ?? '').trim() && typeExample.sampleFields[sp.key]) {
            next[sp.key] = typeExample.sampleFields[sp.key];
          }
        }
        return next;
      });
      setDirty(true);
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b hairline-divider">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-stone-400">
              <button
                type="button"
                onClick={() => {
                  setEditingRecord(null);
                  setIsCreatingNew(false);
                }}
                className="text-amber-300 hover:underline cursor-pointer"
              >
                {STUDIO_COPY.backToList[uiLanguage]}
              </button>
              <span aria-hidden="true">/</span>
              <span>{CONTENT_TYPE_LABELS[activeType][uiLanguage]}</span>
              <span aria-hidden="true">/</span>
              <span className="font-mono text-stone-300">
                {isCreatingNew ? newItemSlug : editingRecord?.itemId}
              </span>
            </div>
            <h2 className="font-display text-xl font-bold text-[#f8f3e8]">
              {isCreatingNew
                ? STUDIO_COPY.newItem[uiLanguage]
                : editingRecord?.mergedTranslations[refLang]?.title ||
                  editingRecord?.mergedTranslations[refLang]?.name ||
                  editingRecord?.itemId}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {dirty && <span className="text-amber-300">{STUDIO_COPY.unsaved[uiLanguage]}</span>}
            <HelpGuidanceButton
              topic="backoffice_editor"
              language={uiLanguage}
              showLabel
              customLabel={STUDIO_COPY.editorGuideLink[uiLanguage]}
            />
            <label className="flex items-center gap-1.5 text-stone-300">
              <span>{STUDIO_COPY.refLang[uiLanguage]}:</span>
              <select
                value={refLang}
                onChange={(e) => setRefLang(e.target.value as LanguageCode)}
                className="rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1 text-xs text-stone-100"
              >
                <option value="he">עברית (HE)</option>
                <option value="en">English (EN)</option>
                <option value="ar">العربية (AR)</option>
              </select>
            </label>
            <label className="flex items-center gap-1.5 text-stone-300">
              <span>{STUDIO_COPY.targetLang[uiLanguage]}:</span>
              <select
                value={targetLang}
                onChange={(e) => {
                  const next = e.target.value;
                  setTargetLang(next);
                  if (editingRecord) openEditorForRecord(editingRecord, next);
                }}
                className="rounded-lg border border-amber-400/50 bg-[#0b111c] px-2.5 py-1 text-xs text-amber-100 font-semibold"
              >
                {editableLanguages.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName} ({l.code.toUpperCase()})
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Localized Writing Examples & Guidance Link Panel */}
        <div className="rounded-xl border border-sky-400/30 bg-sky-950/25 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-sky-200">
              <Lightbulb className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
              <span>{STUDIO_COPY.examplesHeading[uiLanguage]}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <HelpGuidanceButton
                topic="backoffice_editor"
                language={uiLanguage}
                showLabel
                customLabel={STUDIO_COPY.openAppGuideLink[uiLanguage]}
                className="!py-1 !text-[11px]"
              />
              <button
                type="button"
                onClick={() => setShowExamples((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border hairline-divider bg-[#0b111c] text-[11px] font-semibold text-stone-200 hover:bg-white/10 cursor-pointer"
              >
                {showExamples ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{STUDIO_COPY.hideExamples[uiLanguage]}</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{STUDIO_COPY.showExamples[uiLanguage]}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <p className="text-xs text-stone-200 leading-relaxed flex items-start gap-2">
            <BookOpen className="w-3.5 h-3.5 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{typeExample.tip}</span>
          </p>

          {showExamples && (
            <div className="space-y-2.5 pt-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                {Object.entries(typeExample.sampleFields).map(([fieldKey, sampleText]) => {
                  const matchedSpec = specs.find((sp) => sp.key === fieldKey);
                  const fieldTitle = matchedSpec ? matchedSpec.label[uiLanguage] : fieldKey;
                  return (
                    <div
                      key={fieldKey}
                      className="rounded-lg border hairline-divider bg-[#0d1422] px-3 py-2 space-y-0.5"
                    >
                      <p className="text-[11px] font-bold text-amber-200">{fieldTitle}</p>
                      <p className="text-stone-300 leading-relaxed">{sampleText}</p>
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handleFillEmptyFromExample}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/18 hover:bg-amber-500/30 border border-amber-400/40 text-amber-100 text-[11px] font-bold cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{STUDIO_COPY.fillFromExample[uiLanguage]}</span>
              </button>
            </div>
          )}
        </div>

        {/* Metadata bar for Super-Admin or New Items */}
        {canEditMetadata && (
          <div className="rounded-xl border hairline-divider bg-[#121a2a] p-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {isCreatingNew && (
              <div>
                <label className="block text-stone-300 mb-1">ID (a-z, 0-9, _)</label>
                <input
                  type="text"
                  dir="ltr"
                  value={newItemSlug}
                  onChange={(e) => setNewItemSlug(e.target.value)}
                  className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-1.5 font-mono text-stone-100"
                />
              </div>
            )}
            <div>
              <label className="block text-stone-300 mb-1">
                {uiLanguage === 'en' ? 'Community' : 'שיוך לעדה / קהילה'}
              </label>
              <select
                value={communityId}
                onChange={(e) => setCommunityId(e.target.value)}
                className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-1.5 text-stone-100"
              >
                <option value="universal">Universal / משותף</option>
                {HALL_COMMUNITY_IDS.map((cid) => {
                  const prof = HALL_COMMUNITIES.find((c) => c.id === cid);
                  return (
                    <option key={cid} value={cid}>
                      {prof ? prof.name[uiLanguage] : cid}
                    </option>
                  );
                })}
              </select>
            </div>
            <div>
              <label className="block text-stone-300 mb-1">
                {uiLanguage === 'en' ? 'Linked Place' : 'מקום מקושר'}
              </label>
              <select
                value={placeId}
                onChange={(e) => setPlaceId(e.target.value as PlaceId)}
                className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-1.5 text-stone-100"
              >
                {PLACES_CATALOG.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label[uiLanguage]}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3 space-y-1.5">
              <span className="block text-stone-300">
                {uiLanguage === 'en' ? 'Universal Ideas' : 'רעיונות אוניברסליים מקושרים'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {UNIVERSAL_IDEAS.map((idea) => {
                  const active = universalIdeas.includes(idea.id);
                  return (
                    <button
                      key={idea.id}
                      type="button"
                      onClick={() =>
                        setUniversalIdeas((prev) =>
                          prev.includes(idea.id)
                            ? prev.filter((x) => x !== idea.id)
                            : [...prev, idea.id],
                        )
                      }
                      className={`px-2.5 py-1 rounded-md border text-xs cursor-pointer ${
                        active
                          ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                          : 'hairline-divider bg-[#0b111c] text-stone-400'
                      }`}
                    >
                      {idea.label[uiLanguage]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {respectError && (
          <div
            role="alert"
            className="rounded-xl border border-rose-400/40 bg-rose-500/12 px-4 py-3 text-xs text-rose-200 flex items-start gap-2"
          >
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-300" aria-hidden="true" />
            <span>{respectError}</span>
          </div>
        )}

        {respectWarn && (
          <div className="rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-100 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" aria-hidden="true" />
            <span>{respectWarn}</span>
          </div>
        )}

        {/* Side-by-Side Fields Grid */}
        <div className="divide-y hairline-divider border-t border-b hairline-divider">
          {specs.map((spec) => {
            const val = fields[spec.key] ?? '';
            const refVal = refFields[spec.key] ?? '';
            return (
              <div
                key={spec.key}
                className="py-4 grid grid-cols-1 lg:grid-cols-2 gap-4 items-start"
              >
                {/* Reference Column */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-stone-200">
                      {spec.label[uiLanguage]}
                      {spec.required && <span className="text-amber-400 ms-1">*</span>}
                    </span>
                    <span className="text-[11px] text-stone-500 font-mono uppercase">
                      {refLang} {spec.ageGroup && spec.ageGroup !== 'shared' ? `· ${spec.ageGroup}` : ''}
                    </span>
                  </div>
                  <p
                    dir={refLang === 'en' ? 'ltr' : 'rtl'}
                    className="text-xs text-stone-400 leading-relaxed whitespace-pre-line bg-[#0d1422] border hairline-divider rounded-lg px-3 py-2 min-h-[38px]"
                  >
                    {refVal || '—'}
                  </p>
                </div>

                {/* Target Editing Column */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[11px] text-amber-300 uppercase">
                      {targetLangMeta?.nativeName ?? targetLang} ({targetLang})
                    </span>
                    <span className="font-mono text-[11px] text-stone-500 tabular-nums">
                      {val.length}/{BACKOFFICE_LIMITS.FIELD_TEXT_MAX}
                    </span>
                  </div>
                  {spec.multiline ? (
                    <textarea
                      rows={3}
                      dir={targetDir}
                      maxLength={BACKOFFICE_LIMITS.FIELD_TEXT_MAX}
                      value={val}
                      onChange={(e) => {
                        setFields((prev) => ({ ...prev, [spec.key]: e.target.value }));
                        setDirty(true);
                      }}
                      className="w-full rounded-lg border hairline-divider focus:border-amber-400 bg-[#0b111c] px-3 py-2 text-sm text-stone-100 leading-relaxed"
                    />
                  ) : (
                    <input
                      type="text"
                      dir={targetDir}
                      maxLength={BACKOFFICE_LIMITS.FIELD_TEXT_MAX}
                      value={val}
                      onChange={(e) => {
                        setFields((prev) => ({ ...prev, [spec.key]: e.target.value }));
                        setDirty(true);
                      }}
                      className="w-full rounded-lg border hairline-divider focus:border-amber-400 bg-[#0b111c] px-3 py-2 text-sm text-stone-100"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary & Action Bar */}
        <div className="rounded-xl border hairline-divider bg-[#121a2a] p-4 space-y-3">
          <div>
            <label className="block text-xs font-medium text-stone-300 mb-1">
              {STUDIO_COPY.summaryLabel[uiLanguage]}
            </label>
            <input
              type="text"
              maxLength={BACKOFFICE_LIMITS.CHANGE_SUMMARY_MAX}
              value={changeSummary}
              onChange={(e) => setChangeSummary(e.target.value)}
              placeholder={
                uiLanguage === 'en'
                  ? 'e.g. Updated French translation for 7-11 age tier'
                  : 'למשל: הוספת ניסוח מנוקד לגילאי 7–11 או תרגום לצרפתית'
              }
              className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleAction('draft')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border hairline-divider hover:bg-white/10 text-xs font-semibold text-stone-200 cursor-pointer whitespace-nowrap"
              >
                <Save className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{STUDIO_COPY.saveDraft[uiLanguage]}</span>
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={() => void handleAction('pending_review')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 disabled:opacity-60 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{STUDIO_COPY.submitReview[uiLanguage]}</span>
              </button>
            </div>

            {canPublishDirect && (
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleAction('publish')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{STUDIO_COPY.publishNow[uiLanguage]}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Catalog Browser View
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#f8f3e8]">
            {STUDIO_COPY.heading[uiLanguage]}
          </h2>
          <p className="text-xs text-stone-400 tabular-nums mt-0.5">
            {filteredRecords.length} {CONTENT_TYPE_LABELS[selectedType][uiLanguage]} ·{' '}
            {targetLang.toUpperCase()}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <HelpGuidanceButton
            topic="backoffice_editor"
            language={uiLanguage}
            showLabel
            customLabel={STUDIO_COPY.editorGuideLink[uiLanguage]}
          />
          <button
            type="button"
            onClick={openCreateNew}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{STUDIO_COPY.newItem[uiLanguage]}</span>
          </button>
        </div>
      </div>

      {/* Content Type Segmented Bar (Scoped strictly to allowedContentTypes) */}
      <div className="flex flex-wrap items-center gap-1.5 border-b hairline-divider pb-3">
        {allowedTypes.map((ct) => {
          const active = selectedType === ct;
          const count = catalogRecords.filter((r) => r.contentType === ct).length;
          return (
            <button
              key={ct}
              type="button"
              onClick={() => setSelectedType(ct)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                active
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'bg-[#121a2a] text-stone-300 hover:text-white border hairline-divider'
              }`}
            >
              {CONTENT_TYPE_LABELS[ct][uiLanguage]} ({count})
            </button>
          );
        })}
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center gap-3 text-xs">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            className="w-3.5 h-3.5 text-stone-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={STUDIO_COPY.searchPlaceholder[uiLanguage]}
            className="w-full rounded-lg border hairline-divider bg-[#121a2a] ps-9 pe-3 py-2 text-xs text-stone-100"
          />
        </div>

        <select
          aria-label={STUDIO_COPY.targetLang[uiLanguage]}
          value={targetLang}
          onChange={(e) => setTargetLang(e.target.value)}
          className="rounded-lg border border-amber-400/50 bg-[#121a2a] px-3 py-2 text-xs text-amber-100 font-semibold"
        >
          {editableLanguages.map((l) => (
            <option key={l.code} value={l.code}>
              {l.nativeName} ({l.code.toUpperCase()})
            </option>
          ))}
        </select>

        <select
          value={communityFilter}
          onChange={(e) => setCommunityFilter(e.target.value)}
          className="rounded-lg border hairline-divider bg-[#121a2a] px-3 py-2 text-xs text-stone-200"
        >
          <option value="all">{STUDIO_COPY.allComm[uiLanguage]}</option>
          <option value="universal">Universal / משותף</option>
          {HALL_COMMUNITY_IDS.map((cid) => {
            const prof = HALL_COMMUNITIES.find((c) => c.id === cid);
            return (
              <option key={cid} value={cid}>
                {prof ? prof.name[uiLanguage] : cid}
              </option>
            );
          })}
        </select>
      </div>

      {/* Clean Single-Elevation Hairline Table */}
      <div className="overflow-x-auto border-t border-b hairline-divider">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="border-b hairline-divider text-stone-400 text-start">
              <th className="py-2.5 pe-3 font-medium text-start">
                {uiLanguage === 'en' ? 'Item' : 'פריט'}
              </th>
              <th className="py-2.5 pe-3 font-medium text-start">
                {uiLanguage === 'en' ? 'Community' : 'עדה'}
              </th>
              <th className="py-2.5 pe-3 font-medium text-start">
                {uiLanguage === 'en' ? 'Target Status' : 'סטטוס בשפה'}
              </th>
              <th className="py-2.5 font-medium text-end">
                {uiLanguage === 'en' ? 'Action' : 'פעולה'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y hairline-divider">
            {filteredRecords.map((rec) => {
              const targetFields = rec.mergedTranslations[targetLang];
              const hasTargetText =
                targetFields && Object.values(targetFields).some((v) => v && v.trim().length > 0);
              const displayTitle =
                targetFields?.title ||
                targetFields?.name ||
                rec.mergedTranslations.he?.title ||
                rec.mergedTranslations.he?.name ||
                rec.mergedTranslations.en?.title ||
                rec.mergedTranslations.en?.name ||
                rec.itemId;
              const pendingDraft = drafts.find(
                (d) =>
                  d.targetItemId === rec.itemId &&
                  d.languageCode === targetLang &&
                  (d.status === 'draft' || d.status === 'pending_review'),
              );

              return (
                <tr key={rec.itemId} className="hover:bg-white/[0.025]">
                  <td className="py-3 pe-3">
                    <p className="font-semibold text-stone-100">{displayTitle}</p>
                    <p className="text-[11px] text-stone-500 font-mono">
                      {rec.itemId} ·{' '}
                      {rec.isCustom
                        ? STUDIO_COPY.customBadge[uiLanguage]
                        : rec.publishedOverride
                          ? `${STUDIO_COPY.overriddenBadge[uiLanguage]} v${rec.publishedOverride.version}`
                          : STUDIO_COPY.builtInBadge[uiLanguage]}
                    </p>
                  </td>
                  <td className="py-3 pe-3 text-stone-300">{rec.communityId}</td>
                  <td className="py-3 pe-3">
                    <span
                      className={
                        pendingDraft
                          ? 'text-amber-300 font-medium'
                          : hasTargetText
                            ? 'text-emerald-400'
                            : 'text-stone-400'
                      }
                    >
                      {pendingDraft
                        ? pendingDraft.status === 'pending_review'
                          ? uiLanguage === 'en'
                            ? 'Pending Review'
                            : 'ממתין לאישור'
                          : uiLanguage === 'en'
                            ? 'Draft Saved'
                            : 'טיוטה שמורה'
                        : hasTargetText
                          ? uiLanguage === 'en'
                            ? 'Translated'
                            : 'מתורגם'
                          : uiLanguage === 'en'
                            ? 'Untranslated'
                            : 'טרם תורגם'}
                    </span>
                  </td>
                  <td className="py-3 text-end">
                    <button
                      type="button"
                      onClick={() => openEditorForRecord(rec)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline-divider hover:border-amber-400/60 hover:bg-amber-500/10 text-stone-100 font-medium cursor-pointer whitespace-nowrap"
                    >
                      <FileEdit className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                      <span>{uiLanguage === 'en' ? 'Edit' : 'עריכה'}</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
