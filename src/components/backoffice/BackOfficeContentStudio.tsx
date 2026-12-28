import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileEdit,
  Filter,
  Lightbulb,
  Link2,
  MessageSquarePlus,
  Plus,
  Save,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  ALL_LAYER_IDS,
  createDefaultMetadata,
  defaultLayerForContentType,
  DIRECTED_PROCESS_LABELS,
  evaluateQueryRuleOnItem,
  EVIDENCE_BASIS_LABELS,
  hasEvidenceSource,
  INTENSITY_LABELS,
  isReviewDueSoon,
  isReviewOverdue,
  isValidHttpOrDoiUrl,
  isValidIsoDateString,
  LIFECYCLE_STATUS_LABELS,
  OR_AMIM_LAYERS,
  parseCommaList,
  PATHWAY_STAGE_LABELS,
  REPOSITORY_LIMITS,
  SAFETY_LEVEL_LABELS,
  validateL2L3SafetyGate,
  type DirectedProcess,
  type EditorialLifecycleStatus,
  type EvidenceBasis,
  type IntensityLevel,
  type PathwayStage,
  type PedagogicalLayerId,
  type RepositoryMetadata,
  type RepositoryQueryRule,
  type SafetyLevel,
  type SourceKind,
} from '../../backoffice/repositoryTypes';
import {
  BACKOFFICE_LIMITS,
  canAuthorEditorialDraft,
  canManageDomainScope,
  CONTENT_TYPE_LABELS,
  FIELD_SPECS_BY_TYPE,
  isWithinOptionalScope,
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
  metadataById?: Record<string, RepositoryMetadata>;
  activeQueryRule?: RepositoryQueryRule | null;
  onClearQueryRule?: () => void;
  onSaveMetadata?: (
    meta: Omit<RepositoryMetadata, 'updatedByUid' | 'updatedByName' | 'createdAtMs' | 'updatedAtMs'>,
  ) => Promise<void>;
  onQuickRecommend?: (itemId: string) => void;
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
  metadataById = {},
  activeQueryRule = null,
  onClearQueryRule,
  onSaveMetadata,
  onQuickRecommend,
  busy,
  onSaveDraft,
  onPublishDirect,
}: BackOfficeContentStudioProps) {
  const allowedTypes = access.allowedContentTypes;
  const canAuthor = canAuthorEditorialDraft(access.role);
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
  const [layerFilter, setLayerFilter] = useState<'all' | PedagogicalLayerId>('all');
  const [repoFilter, setRepoFilter] = useState<'all' | 'has_evidence' | 'safety_pending' | 'review_due'>('all');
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

  // Collapsible Pedagogical Metadata & L2/L3 Safety state
  const [showRepoMeta, setShowRepoMeta] = useState(false);
  const [metaDraft, setMetaDraft] = useState<RepositoryMetadata | null>(null);
  const [metaL1Tags, setMetaL1Tags] = useState('');
  const [metaL2Tags, setMetaL2Tags] = useState('');
  const [metaL3Tags, setMetaL3Tags] = useState('');
  const [metaL4Tags, setMetaL4Tags] = useState('');
  const [metaAliases, setMetaAliases] = useState('');
  const [metaError, setMetaError] = useState<string | null>(null);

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

  const activeItemLayer =
    metaDraft?.primaryLayer ??
    (editingRecord ? metadataById[editingRecord.itemId]?.primaryLayer : undefined) ??
    defaultLayerForContentType(editingRecord?.contentType ?? selectedType);

  const canPublishDirect =
    access.kind === 'super_admin' ||
    ((access.role === 'reviewer' ||
      (access.role === 'domain_manager' &&
        canManageDomainScope(access, communityId, activeItemLayer))) &&
      access.allowedLanguages.includes(targetLang) &&
      access.allowedContentTypes.includes(selectedType));

  const canEditMetadata = access.kind === 'super_admin' || isCreatingNew;
  const canSaveRepoMeta =
    Boolean(onSaveMetadata) &&
    Boolean(editingRecord) &&
    canManageDomainScope(access, communityId, activeItemLayer);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogRecords.filter((rec) => {
      if (rec.contentType !== selectedType) return false;
      if (communityFilter !== 'all' && rec.communityId !== communityFilter) return false;

      const meta = metadataById[rec.itemId];
      const itemLayer = meta?.primaryLayer ?? defaultLayerForContentType(rec.contentType);
      if (layerFilter !== 'all' && itemLayer !== layerFilter) return false;

      if (repoFilter === 'has_evidence' && !hasEvidenceSource(meta)) return false;
      if (repoFilter === 'safety_pending') {
        const needsGate = OR_AMIM_LAYERS[itemLayer].requiresSafetyGate;
        const verified = meta?.safetyLevel === 'trauma_informed_verified';
        if (!needsGate || verified) return false;
      }
      if (repoFilter === 'review_due') {
        const overdue = meta?.reviewDueAt ? isReviewOverdue(meta.reviewDueAt) : false;
        const soon = meta?.reviewDueAt ? isReviewDueSoon(meta.reviewDueAt) : false;
        if (!overdue && !soon) return false;
      }

      if (activeQueryRule && !evaluateQueryRuleOnItem(activeQueryRule, rec, meta)) {
        return false;
      }

      if (!q) return true;
      const titleCandidate =
        rec.mergedTranslations[targetLang]?.title ||
        rec.mergedTranslations[targetLang]?.name ||
        rec.mergedTranslations.he?.title ||
        rec.mergedTranslations.he?.name ||
        rec.mergedTranslations.en?.title ||
        rec.mergedTranslations.en?.name ||
        '';
      const aliasHit = meta?.normalizedAliases.some((a) => a.toLowerCase().includes(q)) ?? false;
      return (
        rec.itemId.toLowerCase().includes(q) ||
        titleCandidate.toLowerCase().includes(q) ||
        aliasHit
      );
    });
  }, [
    activeQueryRule,
    catalogRecords,
    communityFilter,
    layerFilter,
    metadataById,
    repoFilter,
    searchQuery,
    selectedType,
    targetLang,
  ]);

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

    const baseMeta =
      metadataById[rec.itemId] ?? createDefaultMetadata(rec.itemId, rec.contentType);
    setMetaDraft(baseMeta);
    setMetaL1Tags(baseMeta.layers.L1_multidisciplinary.join(', '));
    setMetaL2Tags(baseMeta.layers.L2_body_oriented.join(', '));
    setMetaL3Tags(baseMeta.layers.L3_emotional.join(', '));
    setMetaL4Tags(baseMeta.layers.L4_meta_system.join(', '));
    setMetaAliases(baseMeta.normalizedAliases.join(', '));
    setMetaError(null);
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
    setMetaDraft(null);
    setMetaError(null);
  };

  const handleSaveMetaClick = async () => {
    if (!onSaveMetadata || !metaDraft || !editingRecord) return;
    setMetaError(null);
    if (!isValidHttpOrDoiUrl(metaDraft.source.url)) {
      setMetaError(
        uiLanguage === 'en'
          ? 'Invalid source URL (use https:// or doi:).'
          : 'קישור מקור אינו תקין (נדרש https:// או doi:).',
      );
      return;
    }
    if (!isValidIsoDateString(metaDraft.reviewDueAt)) {
      setMetaError(
        uiLanguage === 'en'
          ? 'Review due date must use YYYY-MM-DD.'
          : 'פורמט תאריך ריענון נדרש: YYYY-MM-DD.',
      );
      return;
    }
    const gate = validateL2L3SafetyGate(
      metaDraft.primaryLayer,
      metaDraft.lifecycleStatus,
      metaDraft.safetyLevel,
      metaDraft.adaptationsAndBoundaries,
    );
    if (!gate.ok) {
      setMetaError(gate.reason?.[uiLanguage] ?? 'L2/L3 safety gate blocked verification.');
      return;
    }
    await onSaveMetadata({
      itemId: editingRecord.itemId,
      primaryLayer: metaDraft.primaryLayer,
      layers: {
        L1_multidisciplinary: parseCommaList(
          metaL1Tags,
          REPOSITORY_LIMITS.MAX_TAGS_PER_LAYER,
          REPOSITORY_LIMITS.MAX_TAG_LEN,
        ),
        L2_body_oriented: parseCommaList(
          metaL2Tags,
          REPOSITORY_LIMITS.MAX_TAGS_PER_LAYER,
          REPOSITORY_LIMITS.MAX_TAG_LEN,
        ),
        L3_emotional: parseCommaList(
          metaL3Tags,
          REPOSITORY_LIMITS.MAX_TAGS_PER_LAYER,
          REPOSITORY_LIMITS.MAX_TAG_LEN,
        ),
        L4_meta_system: parseCommaList(
          metaL4Tags,
          REPOSITORY_LIMITS.MAX_TAGS_PER_LAYER,
          REPOSITORY_LIMITS.MAX_TAG_LEN,
        ),
      },
      lifecycleStatus: metaDraft.lifecycleStatus,
      directedProcess:
        metaDraft.directedProcess.length > 0 ? metaDraft.directedProcess : ['pedagogical'],
      evidenceBasis: metaDraft.evidenceBasis,
      certaintyScore: metaDraft.certaintyScore,
      reliabilityScore: metaDraft.reliabilityScore,
      intensityLevel: metaDraft.intensityLevel,
      pathwayStage: metaDraft.pathwayStage,
      normalizedAliases: parseCommaList(
        metaAliases,
        REPOSITORY_LIMITS.MAX_ALIASES,
        REPOSITORY_LIMITS.MAX_ALIAS_LEN,
      ),
      audience: metaDraft.audience,
      durationMinutes: metaDraft.durationMinutes,
      activityPlan: metaDraft.activityPlan,
      safetyLevel: metaDraft.safetyLevel,
      adaptationsAndBoundaries: metaDraft.adaptationsAndBoundaries,
      source: metaDraft.source,
      reviewDueAt: metaDraft.reviewDueAt,
      usageCount: metaDraft.usageCount,
      usefulnessVotes: metaDraft.usefulnessVotes,
    });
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

        {/* Collapsible Pedagogical Repository Metadata, Safety Gate & Evidence Panel */}
        {editingRecord && metaDraft && (
          <div className="rounded-xl border hairline-divider bg-[#121a2a] overflow-hidden text-xs">
            <button
              type="button"
              onClick={() => setShowRepoMeta((v) => !v)}
              className="w-full px-4 py-3 flex flex-wrap items-center justify-between gap-2 hover:bg-white/[0.03] cursor-pointer text-start"
            >
              <div className="flex flex-wrap items-center gap-2">
                <ShieldCheck
                  className={`w-4 h-4 shrink-0 ${
                    OR_AMIM_LAYERS[metaDraft.primaryLayer].requiresSafetyGate &&
                    metaDraft.safetyLevel !== 'trauma_informed_verified'
                      ? 'text-amber-300'
                      : 'text-emerald-400'
                  }`}
                  aria-hidden="true"
                />
                <span className="font-bold text-[#f8f3e8]">
                  {uiLanguage === 'en'
                    ? 'Pedagogical Classification, L2/L3 Safety & Evidence'
                    : uiLanguage === 'ar'
                      ? 'التصنيف التربوي، سلامة L2/L3 والأدلة'
                      : 'סיווג פדגוגי, בטיחות L2/L3 וראיות'}
                </span>
                <span className="text-stone-500">·</span>
                <span className={`font-mono ${OR_AMIM_LAYERS[metaDraft.primaryLayer].accentClass}`}>
                  {OR_AMIM_LAYERS[metaDraft.primaryLayer].shortCode}
                </span>
                <span className="text-stone-500">·</span>
                <span className="text-stone-300">
                  {LIFECYCLE_STATUS_LABELS[metaDraft.lifecycleStatus][uiLanguage]}
                </span>
                {metaDraft.reviewDueAt && (
                  <>
                    <span className="text-stone-500">·</span>
                    <span
                      className={`font-mono tabular-nums ${
                        isReviewOverdue(metaDraft.reviewDueAt)
                          ? 'text-rose-300'
                          : isReviewDueSoon(metaDraft.reviewDueAt)
                            ? 'text-amber-300'
                            : 'text-stone-400'
                      }`}
                    >
                      {metaDraft.reviewDueAt}
                    </span>
                  </>
                )}
              </div>
              {showRepoMeta ? (
                <ChevronUp className="w-4 h-4 text-stone-400" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 text-stone-400" aria-hidden="true" />
              )}
            </button>

            {showRepoMeta && (
              <div className="p-4 pt-3 border-t hairline-divider space-y-4">
                {metaError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-rose-400/40 bg-rose-500/12 px-3 py-2 text-rose-200 flex items-start gap-2"
                  >
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-300" aria-hidden="true" />
                    <span>{metaError}</span>
                  </div>
                )}

                {(() => {
                  const gatePreview = validateL2L3SafetyGate(
                    metaDraft.primaryLayer,
                    metaDraft.lifecycleStatus,
                    metaDraft.safetyLevel,
                    metaDraft.adaptationsAndBoundaries,
                  );
                  if (gatePreview.ok) return null;
                  return (
                    <div className="rounded-lg border border-amber-400/40 bg-amber-500/10 px-3 py-2 text-amber-100 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" aria-hidden="true" />
                      <span>{gatePreview.reason?.[uiLanguage]}</span>
                    </div>
                  );
                })()}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Primary Layer' : 'שכבה ראשית (L1–L4)'}
                    </label>
                    <select
                      value={metaDraft.primaryLayer}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, primaryLayer: e.target.value as PedagogicalLayerId } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    >
                      {ALL_LAYER_IDS.map((lid) => (
                        <option key={lid} value={lid}>
                          {OR_AMIM_LAYERS[lid].shortCode} · {OR_AMIM_LAYERS[lid].title[uiLanguage]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Lifecycle Status' : 'סטטוס אימות במאגר'}
                    </label>
                    <select
                      value={metaDraft.lifecycleStatus}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, lifecycleStatus: e.target.value as EditorialLifecycleStatus } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    >
                      {(Object.keys(LIFECYCLE_STATUS_LABELS) as EditorialLifecycleStatus[]).map((st) => (
                        <option key={st} value={st}>
                          {LIFECYCLE_STATUS_LABELS[st][uiLanguage]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Safety Level (L2/L3)' : 'רמת בטיחות סומטית־רגשית'}
                    </label>
                    <select
                      value={metaDraft.safetyLevel}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, safetyLevel: e.target.value as SafetyLevel } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    >
                      {(Object.keys(SAFETY_LEVEL_LABELS) as SafetyLevel[]).map((sl) => (
                        <option key={sl} value={sl}>
                          {SAFETY_LEVEL_LABELS[sl][uiLanguage]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Evidence Basis' : 'בסיס ראיות'}
                    </label>
                    <select
                      value={metaDraft.evidenceBasis}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, evidenceBasis: e.target.value as EvidenceBasis } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    >
                      {(Object.keys(EVIDENCE_BASIS_LABELS) as EvidenceBasis[]).map((eb) => (
                        <option key={eb} value={eb}>
                          {EVIDENCE_BASIS_LABELS[eb][uiLanguage]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Intensity' : 'עצימות'}
                    </label>
                    <select
                      value={metaDraft.intensityLevel}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, intensityLevel: e.target.value as IntensityLevel } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    >
                      {(Object.keys(INTENSITY_LABELS) as IntensityLevel[]).map((il) => (
                        <option key={il} value={il}>
                          {INTENSITY_LABELS[il][uiLanguage]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Pathway Stage' : 'שלב במסלול'}
                    </label>
                    <select
                      value={metaDraft.pathwayStage}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, pathwayStage: e.target.value as PathwayStage } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    >
                      {(Object.keys(PATHWAY_STAGE_LABELS) as PathwayStage[]).map((ps) => (
                        <option key={ps} value={ps}>
                          {PATHWAY_STAGE_LABELS[ps][uiLanguage]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Review Due (YYYY-MM-DD)' : 'תאריך ריענון'}
                    </label>
                    <input
                      type="date"
                      dir="ltr"
                      value={metaDraft.reviewDueAt}
                      onChange={(e) =>
                        setMetaDraft((p) => (p ? { ...p, reviewDueAt: e.target.value } : p))
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100 font-mono tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Certainty (0-100)' : 'ודאות (0–100)'}
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={metaDraft.certaintyScore}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, certaintyScore: Math.max(0, Math.min(100, Number(e.target.value) || 0)) } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100 font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Reliability (1-5)' : 'מהימנות (1–5)'}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={metaDraft.reliabilityScore}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, reliabilityScore: Math.max(1, Math.min(5, Number(e.target.value) || 1)) } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100 font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Duration (min)' : 'משך (דק׳)'}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={240}
                      value={metaDraft.durationMinutes}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, durationMinutes: Math.max(1, Math.min(240, Number(e.target.value) || 15)) } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100 font-mono tabular-nums"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-stone-300">
                      {uiLanguage === 'en' ? 'Directed Process' : 'תהליך מכוון'}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {(Object.keys(DIRECTED_PROCESS_LABELS) as DirectedProcess[]).map((dp) => {
                        const active = metaDraft.directedProcess.includes(dp);
                        return (
                          <button
                            key={dp}
                            type="button"
                            onClick={() =>
                              setMetaDraft((p) => {
                                if (!p) return p;
                                const has = p.directedProcess.includes(dp);
                                const next = has
                                  ? p.directedProcess.filter((x) => x !== dp)
                                  : [...p.directedProcess, dp];
                                return { ...p, directedProcess: next.length > 0 ? next : [dp] };
                              })
                            }
                            className={`px-2 py-1 rounded border text-[11px] cursor-pointer whitespace-nowrap ${
                              active
                                ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                                : 'hairline-divider bg-[#0b111c] text-stone-400'
                            }`}
                          >
                            {DIRECTED_PROCESS_LABELS[dp][uiLanguage]}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Source / Evidence (DOI/URL) */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Source Type' : 'סוג מקור'}
                    </label>
                    <select
                      value={metaDraft.source.type}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p
                            ? { ...p, source: { ...p.source, type: e.target.value as SourceKind } }
                            : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    >
                      <option value="editorial">Editorial / מערכת</option>
                      <option value="academic">Academic / מחקרי</option>
                      <option value="community">Community / קהילתי</option>
                      <option value="primary_text">Primary Text / מקור ראשוני</option>
                      <option value="web">Web / רשת</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Source Author' : 'מחבר / מוסד'}
                    </label>
                    <input
                      type="text"
                      maxLength={REPOSITORY_LIMITS.AUTHOR_MAX}
                      value={metaDraft.source.author}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, source: { ...p.source, author: e.target.value } } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Evidence URL / DOI' : 'קישור מקור (https:// או doi:)'}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        dir="ltr"
                        maxLength={REPOSITORY_LIMITS.URL_MAX}
                        placeholder="https://... or doi:10...."
                        value={metaDraft.source.url}
                        onChange={(e) =>
                          setMetaDraft((p) =>
                            p ? { ...p, source: { ...p.source, url: e.target.value } } : p,
                          )
                        }
                        className="flex-1 rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100 font-mono"
                      />
                      <label className="inline-flex items-center gap-1.5 text-stone-300 whitespace-nowrap cursor-pointer">
                        <input
                          type="checkbox"
                          checked={metaDraft.source.linkHealthy}
                          onChange={(e) =>
                            setMetaDraft((p) =>
                              p
                                ? { ...p, source: { ...p.source, linkHealthy: e.target.checked } }
                                : p,
                            )
                          }
                        />
                        <span>{uiLanguage === 'en' ? 'Valid' : 'תקין'}</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Adaptations, Audience & Aliases */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en'
                        ? 'Adaptations & Boundaries (required for L2/L3 none_required)'
                        : 'התאמות, גבולות ונימוק בטיחות'}
                    </label>
                    <textarea
                      rows={2}
                      maxLength={REPOSITORY_LIMITS.ADAPTATIONS_MAX}
                      value={metaDraft.adaptationsAndBoundaries}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, adaptationsAndBoundaries: e.target.value } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    />
                  </div>
                  <div className="space-y-2">
                    <div>
                      <label className="block text-stone-300 mb-1">
                        {uiLanguage === 'en' ? 'Normalized Aliases (comma separated)' : 'שמות נרדפים לזיהוי כפילויות (מופרד בפסיק)'}
                      </label>
                      <input
                        type="text"
                        value={metaAliases}
                        onChange={(e) => setMetaAliases(e.target.value)}
                        className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder={uiLanguage === 'en' ? 'Ages' : 'גילאים'}
                        value={metaDraft.audience.ages}
                        onChange={(e) =>
                          setMetaDraft((p) =>
                            p ? { ...p, audience: { ...p.audience, ages: e.target.value } } : p,
                          )
                        }
                        className="rounded-lg border hairline-divider bg-[#0b111c] px-2 py-1 text-stone-100"
                      />
                      <input
                        type="text"
                        placeholder={uiLanguage === 'en' ? 'Setting' : 'סביבה'}
                        value={metaDraft.audience.setting}
                        onChange={(e) =>
                          setMetaDraft((p) =>
                            p ? { ...p, audience: { ...p.audience, setting: e.target.value } } : p,
                          )
                        }
                        className="rounded-lg border hairline-divider bg-[#0b111c] px-2 py-1 text-stone-100"
                      />
                      <input
                        type="text"
                        placeholder={uiLanguage === 'en' ? 'Group' : 'הרכב'}
                        value={metaDraft.audience.groupSize}
                        onChange={(e) =>
                          setMetaDraft((p) =>
                            p ? { ...p, audience: { ...p.audience, groupSize: e.target.value } } : p,
                          )
                        }
                        className="rounded-lg border hairline-divider bg-[#0b111c] px-2 py-1 text-stone-100"
                      />
                    </div>
                  </div>
                </div>

                {/* Activity Plan */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Activity Opening' : 'פתיחה ועיגון'}
                    </label>
                    <input
                      type="text"
                      maxLength={REPOSITORY_LIMITS.ACTIVITY_STEP_MAX}
                      value={metaDraft.activityPlan.opening}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, activityPlan: { ...p.activityPlan, opening: e.target.value } } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Exploration' : 'חקירה והתנסות'}
                    </label>
                    <input
                      type="text"
                      maxLength={REPOSITORY_LIMITS.ACTIVITY_STEP_MAX}
                      value={metaDraft.activityPlan.exploration}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, activityPlan: { ...p.activityPlan, exploration: e.target.value } } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-300 mb-1">
                      {uiLanguage === 'en' ? 'Reflection' : 'שיתוף וסיכום'}
                    </label>
                    <input
                      type="text"
                      maxLength={REPOSITORY_LIMITS.ACTIVITY_STEP_MAX}
                      value={metaDraft.activityPlan.reflection}
                      onChange={(e) =>
                        setMetaDraft((p) =>
                          p ? { ...p, activityPlan: { ...p.activityPlan, reflection: e.target.value } } : p,
                        )
                      }
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    />
                  </div>
                </div>

                {/* 4 Layer Tag Lists */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-sky-300 mb-1">L1 Tags</label>
                    <input
                      type="text"
                      value={metaL1Tags}
                      onChange={(e) => setMetaL1Tags(e.target.value)}
                      placeholder="מסורת, שפה..."
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    />
                  </div>
                  <div>
                    <label className="block text-emerald-300 mb-1">L2 Tags</label>
                    <input
                      type="text"
                      value={metaL2Tags}
                      onChange={(e) => setMetaL2Tags(e.target.value)}
                      placeholder="נשימה, עיגון..."
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    />
                  </div>
                  <div>
                    <label className="block text-amber-300 mb-1">L3 Tags</label>
                    <input
                      type="text"
                      value={metaL3Tags}
                      onChange={(e) => setMetaL3Tags(e.target.value)}
                      placeholder="אמפתיה, כבוד..."
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    />
                  </div>
                  <div>
                    <label className="block text-violet-300 mb-1">L4 Tags</label>
                    <input
                      type="text"
                      value={metaL4Tags}
                      onChange={(e) => setMetaL4Tags(e.target.value)}
                      placeholder="ציר הזמן, מחקר..."
                      className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-2.5 py-1.5 text-stone-100"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t hairline-divider">
                  <span className="text-[11px] text-stone-400">
                    {canSaveRepoMeta
                      ? uiLanguage === 'en'
                        ? 'Saved separately in repositoryMetadata without overwriting live text.'
                        : 'נשמר באוסף נפרד (repositoryMetadata) ללא דריסת התוכן החי.'
                      : uiLanguage === 'en'
                        ? 'Read-only: Domain Manager or Super Admin in scope can update metadata.'
                        : 'קריאה בלבד: מנהל/ת תחום (בטווח המורשה) או מנהל/ת־על יכולים לשמור סיווג ובטיחות.'}
                  </span>
                  {canSaveRepoMeta && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleSaveMetaClick()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-bold cursor-pointer whitespace-nowrap"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{uiLanguage === 'en' ? 'Save Metadata & Safety' : 'שמור סיווג ובטיחות'}</span>
                    </button>
                  )}
                </div>
              </div>
            )}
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
              {canAuthor && (
                <>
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
                </>
              )}
              {onQuickRecommend && editingRecord && (
                <button
                  type="button"
                  onClick={() => onQuickRecommend(editingRecord.itemId)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-amber-400/40 hover:bg-amber-500/15 text-xs font-semibold text-amber-200 cursor-pointer whitespace-nowrap"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{uiLanguage === 'en' ? 'Add Recommendation' : 'הוסף המלצת עריכה'}</span>
                </button>
              )}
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
          {canAuthor && (
            <button
              type="button"
              onClick={openCreateNew}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{STUDIO_COPY.newItem[uiLanguage]}</span>
            </button>
          )}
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

      {/* Active Query Rule Banner */}
      {activeQueryRule && (
        <div className="rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <Filter className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
            <span className="font-semibold text-amber-100">{activeQueryRule.title}</span>
            <span className="text-stone-500">·</span>
            <span className="font-mono text-stone-300 truncate">{activeQueryRule.expression}</span>
          </div>
          {onClearQueryRule && (
            <button
              type="button"
              onClick={onClearQueryRule}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-amber-400/40 hover:bg-amber-500/20 text-amber-100 cursor-pointer whitespace-nowrap"
            >
              <X className="w-3 h-3" aria-hidden="true" />
              <span>{uiLanguage === 'en' ? 'Clear Rule' : 'נקה כלל'}</span>
            </button>
          )}
        </div>
      )}

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center gap-2.5 text-xs">
        <div className="relative flex-1 min-w-[190px]">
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

        <select
          aria-label="Layer filter"
          value={layerFilter}
          onChange={(e) => setLayerFilter(e.target.value as 'all' | PedagogicalLayerId)}
          className="rounded-lg border hairline-divider bg-[#121a2a] px-3 py-2 text-xs text-stone-200"
        >
          <option value="all">{uiLanguage === 'en' ? 'All Layers' : 'כל השכבות (L1–L4)'}</option>
          {ALL_LAYER_IDS.map((lid) => (
            <option key={lid} value={lid}>
              {OR_AMIM_LAYERS[lid].shortCode} · {OR_AMIM_LAYERS[lid].title[uiLanguage]}
            </option>
          ))}
        </select>

        <select
          aria-label="Evidence and safety filter"
          value={repoFilter}
          onChange={(e) =>
            setRepoFilter(e.target.value as 'all' | 'has_evidence' | 'safety_pending' | 'review_due')
          }
          className="rounded-lg border hairline-divider bg-[#121a2a] px-3 py-2 text-xs text-stone-200"
        >
          <option value="all">{uiLanguage === 'en' ? 'Evidence / Safety: All' : 'ראיות ובטיחות: הכל'}</option>
          <option value="has_evidence">{uiLanguage === 'en' ? 'Has DOI/URL Source' : 'עם מקור מאומת (DOI/URL)'}</option>
          <option value="safety_pending">{uiLanguage === 'en' ? 'L2/L3 Safety Pending' : 'ממתין לאימות בטיחות L2/L3'}</option>
          <option value="review_due">{uiLanguage === 'en' ? 'Review Due / Overdue' : 'מועד ריענון קרוב / עבר'}</option>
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

              const meta = metadataById[rec.itemId];
              const itemLayerId = meta?.primaryLayer ?? defaultLayerForContentType(rec.contentType);
              const itemLayer = OR_AMIM_LAYERS[itemLayerId];
              const hasSource = hasEvidenceSource(meta);
              const safetyPending =
                itemLayer.requiresSafetyGate && meta?.safetyLevel !== 'trauma_informed_verified';
              const overdue = meta?.reviewDueAt ? isReviewOverdue(meta.reviewDueAt) : false;
              const dueSoon =
                !overdue && meta?.reviewDueAt ? isReviewDueSoon(meta.reviewDueAt) : false;
              const inCommScope = isWithinOptionalScope(
                access.allowedCommunities,
                rec.communityId,
              );
              const inLayerScope = isWithinOptionalScope(access.allowedLayers, itemLayerId);
              const canEditRow =
                canAuthor && (access.kind === 'super_admin' || (inCommScope && inLayerScope));

              return (
                <tr key={rec.itemId} className="hover:bg-white/[0.025]">
                  <td className="py-3 pe-3">
                    <p className="font-semibold text-stone-100">{displayTitle}</p>
                    <p className="text-[11px] text-stone-500 font-mono flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                      <span>{rec.itemId}</span>
                      <span aria-hidden="true">·</span>
                      <span className={itemLayer.accentClass}>{itemLayer.shortCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {rec.isCustom
                          ? STUDIO_COPY.customBadge[uiLanguage]
                          : rec.publishedOverride
                            ? `${STUDIO_COPY.overriddenBadge[uiLanguage]} v${rec.publishedOverride.version}`
                            : STUDIO_COPY.builtInBadge[uiLanguage]}
                      </span>
                      {hasSource && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-0.5 text-emerald-400">
                            <Link2 className="w-3 h-3" aria-hidden="true" />
                            <span>{uiLanguage === 'en' ? 'Source' : 'מקור'}</span>
                          </span>
                        </>
                      )}
                      {safetyPending && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-0.5 text-amber-300">
                            <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                            <span>{uiLanguage === 'en' ? 'Safety pending' : 'בטיחות ממתינה'}</span>
                          </span>
                        </>
                      )}
                      {(overdue || dueSoon) && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`inline-flex items-center gap-0.5 tabular-nums ${
                              overdue ? 'text-rose-300' : 'text-amber-200'
                            }`}
                          >
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            <span>{meta?.reviewDueAt}</span>
                          </span>
                        </>
                      )}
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
                    <div className="inline-flex items-center justify-end gap-1.5">
                      {onQuickRecommend && (
                        <button
                          type="button"
                          onClick={() => onQuickRecommend(rec.itemId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border hairline-divider hover:border-amber-400/50 hover:bg-amber-500/10 text-stone-200 font-medium cursor-pointer whitespace-nowrap"
                          title={uiLanguage === 'en' ? 'Add editorial recommendation' : 'הוסף המלצת עריכה'}
                        >
                          <MessageSquarePlus className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                          <span>{uiLanguage === 'en' ? 'Recommend' : 'המלצה'}</span>
                        </button>
                      )}
                      {canEditRow ? (
                        <button
                          type="button"
                          onClick={() => openEditorForRecord(rec)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline-divider hover:border-amber-400/60 hover:bg-amber-500/10 text-stone-100 font-medium cursor-pointer whitespace-nowrap"
                        >
                          <FileEdit className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                          <span>{uiLanguage === 'en' ? 'Edit' : 'עריכה'}</span>
                        </button>
                      ) : canAuthor ? (
                        <span
                          title={
                            uiLanguage === 'en'
                              ? 'Outside your assigned community or layer scope'
                              : uiLanguage === 'ar'
                                ? 'خارج نطاق الطائفة أو الطبقة المخصّصة لك'
                                : 'מחוץ להיקף הקהילה או השכבה שהוגדר עבורך'
                          }
                          className="px-2 py-1 text-[11px] font-medium text-stone-500 whitespace-nowrap"
                        >
                          {uiLanguage === 'en'
                            ? 'Out of scope'
                            : uiLanguage === 'ar'
                              ? 'خارج النطاق'
                              : 'נעול להיקף'}
                        </span>
                      ) : null}
                    </div>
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
