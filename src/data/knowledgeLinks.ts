import {
  isValidHttpOrDoiUrl,
  type EdgeRelationType,
  type EdgeSequenceRole,
  type EvidenceBasis,
  type PedagogicalLayerId,
} from '../backoffice/repositoryTypes';
import type { CommunityFilterValue, ExplorerTab } from './contentMatrixTypes';
import type { LocalizedText, StationId, VirtueId } from '../types';

export type KnowledgeNodeKind = 'station' | 'virtue' | 'explorer' | 'hall';

export type KnowledgeNodeTarget =
  | { kind: 'station'; stationId: StationId }
  | { kind: 'virtue'; virtueId: VirtueId }
  | { kind: 'explorer'; tab: ExplorerTab; community?: CommunityFilterValue }
  | { kind: 'hall'; view: 'circle' | 'timeline' | 'symbols'; communityId?: CommunityFilterValue };

export interface MissionConnectedLink {
  edgeId: string;
  fromId: string;
  toId: string;
  fromLayer: PedagogicalLayerId;
  toLayer: PedagogicalLayerId;
  isInterlayer: boolean;
  relationType: EdgeRelationType;
  sequenceRole: EdgeSequenceRole;
  weight: number;
  title: LocalizedText;
  relationLabel: LocalizedText;
  evidenceBasis: EvidenceBasis;
  evidenceUrl?: string;
  safetyNote?: LocalizedText;
  target: KnowledgeNodeTarget;
}

export const KNOWLEDGE_NODE_LAYERS: Record<string, PedagogicalLayerId> = {
  temple_mount: 'L1_Multidisciplinary',
  dome_of_the_rock: 'L1_Multidisciplinary',
  church_of_the_holy_sepulchre: 'L1_Multidisciplinary',
  nabi_shuayb_covenant: 'L1_Multidisciplinary',
  pause: 'L2_BodyOriented',
  diversity: 'L3_Emotional',
  balance: 'L3_Emotional',
  peace: 'L3_Emotional',
  hall_circle: 'L3_Emotional',
  hall_timeline: 'L4_Meta_System',
  hall_symbols: 'L1_Multidisciplinary',
  explorer_sources: 'L4_Meta_System',
  explorer_characters: 'L1_Multidisciplinary',
  explorer_dialogue: 'L3_Emotional',
  explorer_embodied: 'L2_BodyOriented',
  explorer_matrix: 'L4_Meta_System',
};

const SOMATIC_SAFETY_NOTE: LocalizedText = {
  he: 'השתתפות מדורגת ובחירה חופשית — ניתן להשתתף בישיבה, בהקשבה או בהתבוננות שקטה.',
  ar: 'مشاركة متدرجة واختيارية — يمكن المشاركة جلوساً أو بالإصغاء أو بالملاحظة الهادئة.',
  en: 'Graduated opt-in participation — join seated, listening, or through quiet observation.',
};

const EMOTIONAL_SAFETY_NOTE: LocalizedText = {
  he: 'שיח מכבד ללא חובת שיתוף אישי; אפשר לעצור, להאזין או לעבור לשלב הבא בכל עת.',
  ar: 'حوار محترم دون إلزام بالمشاركة الشخصية؛ يمكن التوقف أو الإصغاء أو المتابعة في أي وقت.',
  en: 'Respectful dialogue with no pressure to share personally; pause, listen, or skip at any time.',
};

const DRUZE_PUBLIC_SAFETY_NOTE: LocalizedText = {
  he: 'ידע פומבי ופתוח בלבד — נשמרים גבולות הכבוד והדיסקרטיות של העדה הדרוזית.',
  ar: 'معرفة عامة ومفتوحة فقط — مع حفظ حدود الاحترام والخصوصية للطائفة الدرزية.',
  en: 'Public, open heritage knowledge only — honoring Druze community boundaries and privacy.',
};

export const MULTILAYER_KNOWLEDGE_LINKS: MissionConnectedLink[] = [
  // ---- Sacred Station 1: Temple Mount / Western Wall (L1) ----
  {
    edgeId: 'ml-tm-pause',
    fromId: 'temple_mount',
    toId: 'pause',
    fromLayer: 'L1_Multidisciplinary',
    toLayer: 'L2_BodyOriented',
    isInterlayer: true,
    relationType: 'supports_regulation_for',
    sequenceRole: 'before',
    weight: 0.92,
    title: {
      he: 'תחנת הסגולה: עצירה ונשימה',
      ar: 'محطة الفضيلة: الوقفة والتنفس',
      en: 'Virtue Station: Pause & Breath',
    },
    relationLabel: {
      he: 'נשימה איטית ומודעות גופנית מכינות קשב לפני כניסה להיסטוריה המשותפת',
      ar: 'التنفس الهادئ والوعي الجسدي يهيّئان الإصغاء قبل دخول التاريخ المشترك',
      en: 'Slow breath and bodily grounding prepare listening before entering shared history',
    },
    evidenceBasis: 'field_tested',
    safetyNote: SOMATIC_SAFETY_NOTE,
    target: { kind: 'virtue', virtueId: 'pause' },
  },
  {
    edgeId: 'ml-tm-dome',
    fromId: 'temple_mount',
    toId: 'dome_of_the_rock',
    fromLayer: 'L1_Multidisciplinary',
    toLayer: 'L1_Multidisciplinary',
    isInterlayer: false,
    relationType: 'bridges_traditions',
    sequenceRole: 'during',
    weight: 0.94,
    title: {
      he: 'כיפת הסלע והר הבית / אל-חרם א-שריף',
      ar: 'قبة الصخرة والحرم الشريف',
      en: 'Dome of the Rock & Noble Sanctuary',
    },
    relationLabel: {
      he: 'מפגש בין שתי מסורות הקשורות לאותו מרחב היסטורי וזיכרון אברהמי משותף',
      ar: 'لقاء بين تقليدين يرتبطان بنفس الفضاء التاريخي والذاكرة الإبراهيمية المشتركة',
      en: 'Connects two traditions linked to the same historic site and shared Abrahamic memory',
    },
    evidenceBasis: 'research_based',
    target: { kind: 'station', stationId: 'dome_of_the_rock' },
  },
  {
    edgeId: 'ml-tm-timeline',
    fromId: 'temple_mount',
    toId: 'hall_timeline',
    fromLayer: 'L1_Multidisciplinary',
    toLayer: 'L4_Meta_System',
    isInterlayer: true,
    relationType: 'evidences_practice',
    sequenceRole: 'after',
    weight: 0.82,
    title: {
      he: 'ציר הזמן האחוד בהיכל העדות',
      ar: 'الخط الزمني الموحّد في قاعة الطوائف',
      en: 'Unified Timeline in the Hall',
    },
    relationLabel: {
      he: 'ממקם את האתר על רצף תקופות תוך הבחנה שקופה בין מסורת למחקר',
      ar: 'يضع الموقع على امتداد الحقب مع تمييز شفاف بين التراث والبحث',
      en: 'Places the site along historical eras with clear tradition vs. research framing',
    },
    evidenceBasis: 'research_based',
    target: { kind: 'hall', view: 'timeline', communityId: 'judaism' },
  },

  // ---- Sacred Station 2: Dome of the Rock (L1) ----
  {
    edgeId: 'ml-dor-embodied',
    fromId: 'dome_of_the_rock',
    toId: 'explorer_embodied',
    fromLayer: 'L1_Multidisciplinary',
    toLayer: 'L2_BodyOriented',
    isInterlayer: true,
    relationType: 'supports_regulation_for',
    sequenceRole: 'before',
    weight: 0.78,
    title: {
      he: 'תרגולי התבוננות וחישה',
      ar: 'تمارين التأمل والحواس',
      en: 'Embodied Grounding Practices',
    },
    relationLabel: {
      he: 'הפניית קשב לצבע, קצב וגיאומטריה תומכת בסקרנות רגועה ופתוחה',
      ar: 'توجيه الانتباه للون والإيقاع والهندسة يدعم الفضول الهادئ والمنفتح',
      en: 'Attending to color, rhythm, and geometry supports calm, open curiosity',
    },
    evidenceBasis: 'field_tested',
    safetyNote: SOMATIC_SAFETY_NOTE,
    target: { kind: 'explorer', tab: 'embodied' },
  },
  {
    edgeId: 'ml-dor-dialogue',
    fromId: 'dome_of_the_rock',
    toId: 'explorer_dialogue',
    fromLayer: 'L1_Multidisciplinary',
    toLayer: 'L3_Emotional',
    isInterlayer: true,
    relationType: 'grounds_dialogue',
    sequenceRole: 'during',
    weight: 0.86,
    title: {
      he: 'כרטיסיות שיח והקשבה',
      ar: 'بطاقات الحوار والإصغاء',
      en: 'Dialogue & Listening Cards',
    },
    relationLabel: {
      he: 'מספקת שאלות מכבדות לשיחה על משמעות מרחב משותף בחיי היומיום',
      ar: 'توفر أسئلة محترمة للحديث عن معنى الفضاء المشترك في الحياة اليومية',
      en: 'Offers respectful prompts for talking about shared meaning in everyday life',
    },
    evidenceBasis: 'field_tested',
    safetyNote: EMOTIONAL_SAFETY_NOTE,
    target: { kind: 'explorer', tab: 'dialogue', community: 'islam' },
  },
  {
    edgeId: 'ml-dor-sources',
    fromId: 'dome_of_the_rock',
    toId: 'explorer_sources',
    fromLayer: 'L1_Multidisciplinary',
    toLayer: 'L4_Meta_System',
    isInterlayer: true,
    relationType: 'evidences_practice',
    sequenceRole: 'after',
    weight: 0.84,
    title: {
      he: 'ספריית המקורות והעדויות',
      ar: 'مكتبة المصادر والشهادات',
      en: 'Sources & Evidence Library',
    },
    relationLabel: {
      he: 'העמקה במקורות פתוחים ובסימוכין היסטוריים ואדריכליים',
      ar: 'تعمّق في المصادر المفتوحة والمراجع التاريخية والمعمارية',
      en: 'Deepen with open historical and architectural reference sources',
    },
    evidenceBasis: 'research_based',
    target: { kind: 'explorer', tab: 'sources', community: 'islam' },
  },

  // ---- Sacred Station 3: Church of the Holy Sepulchre (L1) ----
  {
    edgeId: 'ml-hs-diversity',
    fromId: 'church_of_the_holy_sepulchre',
    toId: 'diversity',
    fromLayer: 'L1_Multidisciplinary',
    toLayer: 'L3_Emotional',
    isInterlayer: true,
    relationType: 'prepares_for',
    sequenceRole: 'before',
    weight: 0.89,
    title: {
      he: 'תחנת הסגולה: רב־גוניות',
      ar: 'محطة الفضيلة: التنوع',
      en: 'Virtue Station: Diversity',
    },
    relationLabel: {
      he: 'מחדדת הקשבה לריבוי עדות, קולות ומנהגים החיים זה לצד זה תחת קורת גג אחת',
      ar: 'تشحذ الإصغاء لتعدد الطوائف والأصوات والتقاليد تحت سقف واحد',
      en: 'Builds readiness to hear multiple communities and customs sharing one space',
    },
    evidenceBasis: 'field_tested',
    safetyNote: EMOTIONAL_SAFETY_NOTE,
    target: { kind: 'virtue', virtueId: 'diversity' },
  },
  {
    edgeId: 'ml-hs-symbols',
    fromId: 'church_of_the_holy_sepulchre',
    toId: 'hall_symbols',
    fromLayer: 'L1_Multidisciplinary',
    toLayer: 'L1_Multidisciplinary',
    isInterlayer: false,
    relationType: 'deepens_context',
    sequenceRole: 'during',
    weight: 0.8,
    title: {
      he: 'סמלים ומוזיקה בהיכל העדות',
      ar: 'الرموز والموسيقى في قاعة الطوائف',
      en: 'Symbols & Music in the Hall',
    },
    relationLabel: {
      he: 'מחברת את האדריכלות וצלילי התפילה לסמלי האור והתקווה במאגר המשותף',
      ar: 'تربط العمارة وأصوات الصلاة برموز النور والأمل في المستودع المشترك',
      en: 'Connects sacred architecture and chant to shared symbols of light and hope',
    },
    evidenceBasis: 'field_tested',
    target: { kind: 'hall', view: 'symbols', communityId: 'christianity' },
  },
  {
    edgeId: 'ml-hs-circle',
    fromId: 'church_of_the_holy_sepulchre',
    toId: 'hall_circle',
    fromLayer: 'L1_Multidisciplinary',
    toLayer: 'L3_Emotional',
    isInterlayer: true,
    relationType: 'grounds_dialogue',
    sequenceRole: 'after',
    weight: 0.85,
    title: {
      he: 'מעגל השיח החי בהיכל העדות',
      ar: 'حلقة الحوار الحي في قاعة الطوائف',
      en: 'Circle of Living Dialogue',
    },
    relationLabel: {
      he: 'מתרגמת הבנה על חלוקת אחריות מכבדת להסכמות של שלום וקהילה',
      ar: 'تترجم فهم تقاسم المسؤولية باحترام إلى توافقات سلام ومجتمع',
      en: 'Turns shared stewardship into practical agreements for peace and community',
    },
    evidenceBasis: 'field_tested',
    safetyNote: EMOTIONAL_SAFETY_NOTE,
    target: { kind: 'hall', view: 'circle', communityId: 'christianity' },
  },

  // ---- Sacred Station 4: Nabi Shu'ayb Covenant (L1, public-only Druze framing) ----
  {
    edgeId: 'ml-ns-balance',
    fromId: 'nabi_shuayb_covenant',
    toId: 'balance',
    fromLayer: 'L1_Multidisciplinary',
    toLayer: 'L3_Emotional',
    isInterlayer: true,
    relationType: 'prepares_for',
    sequenceRole: 'before',
    weight: 0.91,
    title: {
      he: 'תחנת הסגולה: איזון וצניעות',
      ar: 'محطة الفضيلة: التوازن والتواضع',
      en: 'Virtue Station: Balance',
    },
    relationLabel: {
      he: 'מזמינה הקשבה מאוזנת, סבלנות וכבוד לגבולות הפרט והקהילה',
      ar: 'تدعو إلى إصغاء متوازن وصبر واحترام لحدود الفرد والمجتمع',
      en: 'Invites balanced listening, patience, and respect for community boundaries',
    },
    evidenceBasis: 'field_tested',
    safetyNote: DRUZE_PUBLIC_SAFETY_NOTE,
    target: { kind: 'virtue', virtueId: 'balance' },
  },
  {
    edgeId: 'ml-ns-characters',
    fromId: 'nabi_shuayb_covenant',
    toId: 'explorer_characters',
    fromLayer: 'L1_Multidisciplinary',
    toLayer: 'L1_Multidisciplinary',
    isInterlayer: false,
    relationType: 'bridges_traditions',
    sequenceRole: 'during',
    weight: 0.87,
    title: {
      he: 'דמויות מופת ומנהיגים — גישה פומבית',
      ar: 'شخصيات قدوة — معرفة عامة',
      en: 'Community Figures — Public View',
    },
    relationLabel: {
      he: 'מקשרת בין מסורת הכנסת האורחים לדמויות גלויות של שכנות טובה וחסד',
      ar: 'تربط بين تقليد الضيافة وشخصيات علنية ترمز لحسن الجوار والخير',
      en: 'Connects open hospitality heritage with public figures of neighborliness',
    },
    evidenceBasis: 'field_tested',
    safetyNote: DRUZE_PUBLIC_SAFETY_NOTE,
    target: { kind: 'explorer', tab: 'characters', community: 'druze' },
  },
  {
    edgeId: 'ml-ns-peace',
    fromId: 'nabi_shuayb_covenant',
    toId: 'peace',
    fromLayer: 'L1_Multidisciplinary',
    toLayer: 'L3_Emotional',
    isInterlayer: true,
    relationType: 'grounds_dialogue',
    sequenceRole: 'after',
    weight: 0.88,
    title: {
      he: 'תחנת הסגולה: שלום ורעות',
      ar: 'محطة الفضيلة: السلام والإخاء',
      en: 'Virtue Station: Peace',
    },
    relationLabel: {
      he: 'מחברת את ערך האחווה והכנסת האורחים לבחירות מעשיות של שלום יומיומי',
      ar: 'تربط قيمة الإخاء والضيافة بخيارات عملية للسلام اليومي',
      en: 'Links fraternity and hospitality to everyday choices for peace',
    },
    evidenceBasis: 'field_tested',
    safetyNote: EMOTIONAL_SAFETY_NOTE,
    target: { kind: 'virtue', virtueId: 'peace' },
  },

  // ---- Virtue Station: Pause (L2) ----
  {
    edgeId: 'ml-pause-embodied',
    fromId: 'pause',
    toId: 'explorer_embodied',
    fromLayer: 'L2_BodyOriented',
    toLayer: 'L2_BodyOriented',
    isInterlayer: false,
    relationType: 'deepens_context',
    sequenceRole: 'before',
    weight: 0.88,
    title: {
      he: 'עוד תרגולי נשימה ותנועה רגועה',
      ar: 'تمارين إضافية للتنفس والحركة الهادئة',
      en: 'More Breath & Grounding Exercises',
    },
    relationLabel: {
      he: 'מגוון חלופות גופניות קצרות בישיבה או בעמידה לפי קצב אישי',
      ar: 'خيارات جسدية قصيرة ومتنوعة جلوساً أو وقوفاً حسب الإيقاع الشخصي',
      en: 'Short seated or standing grounding options at each learner’s own pace',
    },
    evidenceBasis: 'field_tested',
    safetyNote: SOMATIC_SAFETY_NOTE,
    target: { kind: 'explorer', tab: 'embodied' },
  },
  {
    edgeId: 'ml-pause-tm',
    fromId: 'pause',
    toId: 'temple_mount',
    fromLayer: 'L2_BodyOriented',
    toLayer: 'L1_Multidisciplinary',
    isInterlayer: true,
    relationType: 'supports_regulation_for',
    sequenceRole: 'after',
    weight: 0.9,
    title: {
      he: 'תחנת ירושלים: הכותל / הר הבית',
      ar: 'محطة القدس: الحائط / الحرم',
      en: 'Jerusalem Station: Temple Mount',
    },
    relationLabel: {
      he: 'מעבר רגוע מתרגול הנשימה אל למידה פתוחה על מרחב היסטורי רגיש',
      ar: 'انتقال هادئ من تمرين التنفس إلى تعلّم منفتح حول موقع تاريخي حساس',
      en: 'Calm transition from breath grounding into learning about a sensitive historic site',
    },
    evidenceBasis: 'field_tested',
    safetyNote: SOMATIC_SAFETY_NOTE,
    target: { kind: 'station', stationId: 'temple_mount' },
  },

  // ---- Virtue Station: Diversity (L3) ----
  {
    edgeId: 'ml-div-matrix',
    fromId: 'diversity',
    toId: 'explorer_matrix',
    fromLayer: 'L3_Emotional',
    toLayer: 'L4_Meta_System',
    isInterlayer: true,
    relationType: 'evidences_practice',
    sequenceRole: 'during',
    weight: 0.76,
    title: {
      he: 'מטריצת הקהילות והרעיונות המשותפים',
      ar: 'مصفوفة الطوائف والأفكار المشتركة',
      en: 'Communities & Shared Ideas Matrix',
    },
    relationLabel: {
      he: 'מאפשרת להשוות רעיונות אוניברסליים בין קהילות בלי לטשטש ייחודיות',
      ar: 'تتيح مقارنة الأفكار الإنسانية بين الطوائف دون طمس الخصوصية',
      en: 'Compares universal ideas across communities without erasing distinctiveness',
    },
    evidenceBasis: 'research_based',
    safetyNote: EMOTIONAL_SAFETY_NOTE,
    target: { kind: 'explorer', tab: 'matrix' },
  },
  {
    edgeId: 'ml-div-hs',
    fromId: 'diversity',
    toId: 'church_of_the_holy_sepulchre',
    fromLayer: 'L3_Emotional',
    toLayer: 'L1_Multidisciplinary',
    isInterlayer: true,
    relationType: 'bridges_traditions',
    sequenceRole: 'after',
    weight: 0.87,
    title: {
      he: 'כנסיית הקבר: פסיפס של עדות',
      ar: 'كنيسة القيامة: فسيفساء الطوائف',
      en: 'Holy Sepulchre: Shared Stewardship',
    },
    relationLabel: {
      he: 'יישום חי של הקשבה לריבוי מסורות וקולות החולקים אחריות במקום אחד',
      ar: 'تطبيق حي للإصغاء لتعدد التقاليد والأصوات التي تتشارك المسؤولية في مكان واحد',
      en: 'A living example of multiple traditions sharing stewardship in one site',
    },
    evidenceBasis: 'field_tested',
    safetyNote: EMOTIONAL_SAFETY_NOTE,
    target: { kind: 'station', stationId: 'church_of_the_holy_sepulchre' },
  },

  // ---- Virtue Station: Balance (L3) ----
  {
    edgeId: 'ml-bal-pause',
    fromId: 'balance',
    toId: 'pause',
    fromLayer: 'L3_Emotional',
    toLayer: 'L2_BodyOriented',
    isInterlayer: true,
    relationType: 'supports_regulation_for',
    sequenceRole: 'before',
    weight: 0.83,
    title: {
      he: 'תחנת הסגולה: עצירה ונשימה',
      ar: 'محطة الفضيلة: الوقفة والتنفس',
      en: 'Virtue Station: Pause & Breath',
    },
    relationLabel: {
      he: 'עצירה קצרה בגוף מסייעת לשמור על שיקול דעת רגוע לפני מענה בדיון',
      ar: 'وقفة قصيرة في الجسد تساعد على اتزان الرأي قبل الرد في النقاش',
      en: 'A brief bodily pause supports calm judgment before responding in dialogue',
    },
    evidenceBasis: 'field_tested',
    safetyNote: SOMATIC_SAFETY_NOTE,
    target: { kind: 'virtue', virtueId: 'pause' },
  },
  {
    edgeId: 'ml-bal-dialogue',
    fromId: 'balance',
    toId: 'explorer_dialogue',
    fromLayer: 'L3_Emotional',
    toLayer: 'L3_Emotional',
    isInterlayer: false,
    relationType: 'grounds_dialogue',
    sequenceRole: 'after',
    weight: 0.84,
    title: {
      he: 'תרגול כרטיסיות שיח מאוזנות',
      ar: 'تمارين بطاقات الحوار المتوازن',
      en: 'Balanced Dialogue Cards',
    },
    relationLabel: {
      he: 'הופכת את ערך האיזון לשאלות שיח בטוחות בכיתה ובקבוצה',
      ar: 'تحوّل قيمة التوازن إلى أسئلة حوار آمنة في الصف والمجموعة',
      en: 'Turns balance into safe dialogue questions for classroom and group use',
    },
    evidenceBasis: 'field_tested',
    safetyNote: EMOTIONAL_SAFETY_NOTE,
    target: { kind: 'explorer', tab: 'dialogue' },
  },

  // ---- Virtue Station: Peace (L3) ----
  {
    edgeId: 'ml-peace-ns',
    fromId: 'peace',
    toId: 'nabi_shuayb_covenant',
    fromLayer: 'L3_Emotional',
    toLayer: 'L1_Multidisciplinary',
    isInterlayer: true,
    relationType: 'bridges_traditions',
    sequenceRole: 'before',
    weight: 0.85,
    title: {
      he: 'נבי שועייב: ברית של שלום וחסד',
      ar: 'مقام النبي شعيب: عهد السلام والخير',
      en: 'Nabi Shu’ayb: Covenant of Peace',
    },
    relationLabel: {
      he: 'מסורת פומבית של הכנסת אורחים ושכנות טובה כהשראה לבחירות שלום',
      ar: 'تقليد علني للضيافة وحسن الجوار كإلهام لخيارات السلام',
      en: 'Public hospitality and good-neighbor heritage inspiring choices for peace',
    },
    evidenceBasis: 'field_tested',
    safetyNote: DRUZE_PUBLIC_SAFETY_NOTE,
    target: { kind: 'station', stationId: 'nabi_shuayb_covenant' },
  },
  {
    edgeId: 'ml-peace-circle',
    fromId: 'peace',
    toId: 'hall_circle',
    fromLayer: 'L3_Emotional',
    toLayer: 'L3_Emotional',
    isInterlayer: false,
    relationType: 'grounds_dialogue',
    sequenceRole: 'after',
    weight: 0.93,
    title: {
      he: 'מעגל השיח החי בהיכל העדות',
      ar: 'حلقة الحوار الحي في قاعة الطوائف',
      en: 'Circle of Living Dialogue',
    },
    relationLabel: {
      he: 'מפגש משותף עם קהילות מגוונות להטמעת כלים של אמון והקשבה',
      ar: 'لقاء مشترك مع طوائف متنوعة لترسيخ أدوات الثقة والإصغاء',
      en: 'Shared encounter with diverse communities to practice trust and listening',
    },
    evidenceBasis: 'field_tested',
    safetyNote: EMOTIONAL_SAFETY_NOTE,
    target: { kind: 'hall', view: 'circle' },
  },
];

const SEQUENCE_ORDER: Record<EdgeSequenceRole, number> = {
  before: 0,
  during: 1,
  after: 2,
};

export function getLinksForNode(
  nodeId: string,
  roleFilter?: EdgeSequenceRole,
): MissionConnectedLink[] {
  return MULTILAYER_KNOWLEDGE_LINKS.filter(
    (link) => link.fromId === nodeId && (!roleFilter || link.sequenceRole === roleFilter),
  ).sort((a, b) => {
    const seqDiff = SEQUENCE_ORDER[a.sequenceRole] - SEQUENCE_ORDER[b.sequenceRole];
    if (seqDiff !== 0) return seqDiff;
    return b.weight - a.weight;
  });
}

export function groupLinksBySequence(links: MissionConnectedLink[]): Record<EdgeSequenceRole, MissionConnectedLink[]> {
  return {
    before: links.filter((l) => l.sequenceRole === 'before').sort((a, b) => b.weight - a.weight),
    during: links.filter((l) => l.sequenceRole === 'during').sort((a, b) => b.weight - a.weight),
    after: links.filter((l) => l.sequenceRole === 'after').sort((a, b) => b.weight - a.weight),
  };
}

export interface GraphHealthEdgeInput {
  fromId: string;
  toId: string;
  relationType: EdgeRelationType;
  isInterlayer: boolean;
  weight: number;
  fromLayer?: PedagogicalLayerId;
  toLayer?: PedagogicalLayerId;
  evidenceUrl?: string;
}

export interface KnowledgeGraphHealthReport {
  totalEdges: number;
  interlayerEdges: number;
  interlayerRatio: number;
  averageWeight: number;
  layerCoverage: Record<PedagogicalLayerId, number>;
  orphanNodeIds: string[];
  duplicatePairs: string[];
  lowWeightCount: number;
  brokenLinkCount: number;
  selfLoopCount: number;
}

/**
 * MARA-inspired graph simplification & health diagnostic (client-side, zero writes).
 * Flags orphan nodes, duplicate (from, to, relationType) triples, low-weight edges (< 0.4),
 * self-loops, and invalid URLs/DOIs while summarizing inter-layer connectivity.
 */
export function analyzeKnowledgeGraphHealth(
  edges: GraphHealthEdgeInput[],
  knownNodeIds: string[],
): KnowledgeGraphHealthReport {
  const layerCoverage: Record<PedagogicalLayerId, number> = {
    L1_Multidisciplinary: 0,
    L2_BodyOriented: 0,
    L3_Emotional: 0,
    L4_Meta_System: 0,
  };

  const connectedNodes = new Set<string>();
  const seenTriples = new Set<string>();
  const duplicatePairs: string[] = [];

  let interlayerEdges = 0;
  let weightSum = 0;
  let lowWeightCount = 0;
  let brokenLinkCount = 0;
  let selfLoopCount = 0;

  for (const edge of edges) {
    connectedNodes.add(edge.fromId);
    connectedNodes.add(edge.toId);

    if (edge.fromId === edge.toId) {
      selfLoopCount += 1;
    }
    if (edge.isInterlayer) {
      interlayerEdges += 1;
    }
    if (edge.weight < 0.4) {
      lowWeightCount += 1;
    }
    weightSum += edge.weight;

    if (edge.fromLayer) {
      layerCoverage[edge.fromLayer] += 1;
    }
    if (edge.toLayer && edge.toLayer !== edge.fromLayer) {
      layerCoverage[edge.toLayer] += 1;
    }

    const tripleKey = `${edge.fromId}::${edge.toId}::${edge.relationType}`;
    if (seenTriples.has(tripleKey)) {
      duplicatePairs.push(tripleKey);
    } else {
      seenTriples.add(tripleKey);
    }

    if (edge.evidenceUrl && !isValidHttpOrDoiUrl(edge.evidenceUrl)) {
      brokenLinkCount += 1;
    }
  }

  const orphanNodeIds = knownNodeIds.filter((id) => !connectedNodes.has(id));
  const totalEdges = edges.length;

  return {
    totalEdges,
    interlayerEdges,
    interlayerRatio: totalEdges > 0 ? Number((interlayerEdges / totalEdges).toFixed(2)) : 0,
    averageWeight: totalEdges > 0 ? Number((weightSum / totalEdges).toFixed(2)) : 0,
    layerCoverage,
    orphanNodeIds,
    duplicatePairs,
    lowWeightCount,
    brokenLinkCount,
    selfLoopCount,
  };
}
