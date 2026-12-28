import type {
  AgeTier,
  AnyAgeTier,
  CommunityId,
  ComplexityBand,
  LanguageCode,
  LocalizedText,
  StationId,
  VirtueId,
} from '../types';

export type HallCommunityId =
  | 'judaism'
  | 'islam'
  | 'christianity'
  | 'druze'
  | 'bedouin'
  | 'circassian'
  | 'bahai';

export type CommunityFilterValue = 'all' | HallCommunityId;

export type UniversalIdeaId =
  | 'inner_stillness'
  | 'diversity'
  | 'dialogue_balance'
  | 'peace_unity'
  | 'hospitality'
  | 'covenant_trust'
  | 'light_wisdom';

export type PlaceId =
  | 'temple_mount'
  | 'dome_of_the_rock'
  | 'church_of_the_holy_sepulchre'
  | 'nabi_shuayb'
  | 'hall_of_communities'
  | 'negev'
  | 'galilee'
  | 'haifa_acre';

export type ExplorerTab = 'sources' | 'characters' | 'dialogue' | 'map' | 'embodied' | 'matrix';

export interface AgeLocalizedText {
  junior: LocalizedText;
  explorer: LocalizedText;
  deep?: LocalizedText;
}

export interface UniversalIdeaMeta {
  id: UniversalIdeaId;
  colorHex: string;
  label: LocalizedText;
  shortHint: AgeLocalizedText;
}

export interface PlaceMeta {
  id: PlaceId;
  communityId?: HallCommunityId;
  stationId?: StationId;
  label: LocalizedText;
  regionLabel: LocalizedText;
}

export interface MatrixSourceItem {
  id: string;
  kind: 'glossary' | 'source';
  communityId: HallCommunityId;
  universalIdeas: UniversalIdeaId[];
  placeId: PlaceId;
  stationTag: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: AgeLocalizedText;
  note: AgeLocalizedText;
  imageUrl?: string;
  minBand?: ComplexityBand;
}

export interface MatrixCharacterItem {
  id: string;
  originKind: 'biblical_3d' | 'compendium' | 'hall_rep' | 'historical_18';
  representationType: 'historical' | 'archetype' | 'community';
  communityId: HallCommunityId;
  universalIdeas: UniversalIdeaId[];
  placeId: PlaceId;
  accentHex: string;
  name: LocalizedText;
  role: LocalizedText;
  period: LocalizedText;
  summary: AgeLocalizedText;
  learningFocus: AgeLocalizedText;
  attireNote: LocalizedText;
  ethicalNote: LocalizedText;
  dialoguePrompt: AgeLocalizedText;
  musicCueLabel: LocalizedText;
  teleportCharacterId?: string;
  openHallCommunityId?: CommunityId;
  eraId?: 'antiquity' | 'middle_ages' | 'modern';
  eraLabel?: LocalizedText;
  symbols?: LocalizedText;
  representationKind?: 'figure' | 'symbolic_light';
  visualPalette?: {
    robeHex: string;
    accentHex: string;
    badge: LocalizedText;
    headwear: string;
    prop: string;
  };
}

export interface MatrixDialogueItem {
  id: string;
  communityId: HallCommunityId;
  universalIdeas: UniversalIdeaId[];
  placeId: PlaceId;
  tag: LocalizedText;
  title: LocalizedText;
  sourceCite: LocalizedText;
  story: AgeLocalizedText;
  question: AgeLocalizedText;
  linkedSourceId: string;
  minBand?: ComplexityBand;
}

export interface MatrixMissionItem {
  id: string;
  missionType: 'sanctuary' | 'sub_station' | 'symbol' | 'virtue';
  communityId: HallCommunityId | 'universal';
  universalIdeas: UniversalIdeaId[];
  placeId: PlaceId;
  title: LocalizedText;
  instruction: AgeLocalizedText;
  accentHex: string;
  stationId?: StationId;
  virtueId?: VirtueId;
  hallCommunityId?: CommunityId;
}

export type MatrixRowEntityType = 'source' | 'glossary' | 'character' | 'dialogue' | 'mission';

export interface MatrixOverviewRow {
  id: string;
  entityId: string;
  entityType: MatrixRowEntityType;
  explorerTab: ExplorerTab;
  communityId: HallCommunityId | 'universal';
  universalIdeas: UniversalIdeaId[];
  placeId: PlaceId;
  title: LocalizedText;
  summary: AgeLocalizedText;
  accentHex: string;
  linkedSourceId?: string;
}

export const HALL_COMMUNITY_IDS: readonly HallCommunityId[] = [
  'judaism',
  'islam',
  'christianity',
  'druze',
  'bedouin',
  'circassian',
  'bahai',
] as const;

export const UNIVERSAL_IDEAS: readonly UniversalIdeaMeta[] = [
  {
    id: 'inner_stillness',
    colorHex: '#38BDF8',
    label: { he: 'האטה ושקט פנימי', ar: 'التمهل والسكينة', en: 'Slowing Down & Stillness' },
    shortHint: {
      junior: {
        he: 'עוֹצְרִים לִנְשֹׁם לִפְנֵי שֶׁמְּגִיבִים.',
        ar: 'نتوقف لنتنفس قبل أن نرد.',
        en: 'Stop and breathe before replying.',
      },
      explorer: {
        he: 'עצירה מודעת מאפשרת הקשבה לפני תגובה מהירה בלי מחשבה.',
        ar: 'التوقف الواعي يتيح الإصغاء قبل رد الفعل التلقائي.',
        en: 'A mindful pause opens room for listening before reacting.',
      },
    },
  },
  {
    id: 'diversity',
    colorHex: '#D4A843',
    label: { he: 'שונות וריבוי קולות', ar: 'التنوع وتعدد الأصوات', en: 'Diversity & Many Voices' },
    shortHint: {
      junior: {
        he: 'כָּל אֶחָד מְיֻחָד. יַחַד אֲנַחְנוּ עֲשִׁירִים.',
        ar: 'كل واحد مميز. معاً نصبح أغنى.',
        en: 'Everyone is unique. Together we are richer.',
      },
      explorer: {
        he: 'אחדות בריאה שומרת על הייחוד של כל קהילה ונקודת מבט.',
        ar: 'الوحدة الصحية تحفظ خصوصية كل مجتمع ووجهة نظر.',
        en: 'Healthy unity preserves the distinctiveness of every voice.',
      },
    },
  },
  {
    id: 'dialogue_balance',
    colorHex: '#10B981',
    label: { he: 'איזון ושיח מכבד', ar: 'التوازن والحوار', en: 'Balance & Dialogue' },
    shortHint: {
      junior: {
        he: 'מְדַבְּרִים בְּתוֹרוֹת וּמַקְשִׁיבִים עַד הַסּוֹף.',
        ar: 'نتحدث بالدور ونصغي حتى النهاية.',
        en: 'Take turns speaking and listen fully.',
      },
      explorer: {
        he: 'שיח הוגן שומר על איזון בין הבעת עמדה להקשבה פעילה.',
        ar: 'الحوار العادل يوازن بين التعبير عن الرأي والإصغاء الفعّال.',
        en: 'Fair dialogue balances expressing views with active listening.',
      },
    },
  },
  {
    id: 'peace_unity',
    colorHex: '#A78BFA',
    label: { he: 'שלום ואחדות', ar: 'السلام والوحدة', en: 'Peace & Unity' },
    shortHint: {
      junior: {
        he: 'עוֹזְרִים זֶה לָזֶה וּבוֹנִים שָׁלוֹם.',
        ar: 'نساعد بعضنا ونبني السلام.',
        en: 'Help one another and build peace.',
      },
      explorer: {
        he: 'שותפות אזרחית המפחיתה מתחים ומחזקת שכנות טובה.',
        ar: 'شراكة مدنية تخفف التوتر وتعزز حسن الجوار.',
        en: 'Civic partnership reducing tension and strengthening neighborliness.',
      },
    },
  },
  {
    id: 'hospitality',
    colorHex: '#D97706',
    label: { he: 'אירוח וכבוד', ar: 'الضيافة والاحترام', en: 'Hospitality & Respect' },
    shortHint: {
      junior: {
        he: 'מְקַבְּלִים אוֹרֵחַ בְּחִיּוּךְ וּבְלֵב פָּתוּחַ.',
        ar: 'نستقبل الضيف بابتسامة وقلب مفتوح.',
        en: 'Welcome guests with a smile and open heart.',
      },
      explorer: {
        he: 'הכנסת אורחים היא גשר תרבותי ושפה משותפת בין קהילות.',
        ar: 'الضيافة جسر ثقافي ولغة مشتركة بين المجتمعات.',
        en: 'Hospitality acts as a cultural bridge shared across communities.',
      },
    },
  },
  {
    id: 'covenant_trust',
    colorHex: '#4E7A5B',
    label: { he: 'ברית ואמון', ar: 'الميثاق والثقة', en: 'Covenant & Trust' },
    shortHint: {
      junior: {
        he: 'שׁוֹמְרִים עַל הַבְטָחָה וְעַל כְּלָלֵי כָּבוֹד.',
        ar: 'نفي بالوعد ونحفظ قواعد الاحترام.',
        en: 'Keep promises and honor respect rules.',
      },
      explorer: {
        he: 'נאמנות הדדית ושמירה על גבולות פרטיות בונים אמון ארוך טווח.',
        ar: 'الوفاء المتبادل واحترام حدود الخصوصية يبنيان ثقة دائمة.',
        en: 'Mutual loyalty and respecting privacy boundaries build lasting trust.',
      },
    },
  },
  {
    id: 'light_wisdom',
    colorHex: '#EAB308',
    label: { he: 'אור וחכמה', ar: 'النور والحكمة', en: 'Light & Wisdom' },
    shortHint: {
      junior: {
        he: 'מִלָּה טוֹבָה מוֹסִיפָה אוֹר לְכֻלָּם.',
        ar: 'الكلمة الطيبة تضيف نوراً للجميع.',
        en: 'A kind word adds light for everyone.',
      },
      explorer: {
        he: 'אור, למידה וסמל משותף מזכירים כי ידע מעמיק הזדהות והבנה.',
        ar: 'النور والمعرفة والرموز المشتركة تذكّرنا بأن الفهم يعمّق التعاطف.',
        en: 'Light, study, and shared symbols remind us knowledge deepens empathy.',
      },
    },
  },
] as const;

export const PLACES_CATALOG: readonly PlaceMeta[] = [
  {
    id: 'temple_mount',
    communityId: 'judaism',
    stationId: 'temple_mount',
    label: { he: 'בית המקדש (הר המוריה)', ar: 'الهيكل (جبل الموريا)', en: 'The Temple (Mount Moriah)' },
    regionLabel: { he: 'ירושלים · צפון המרחב', ar: 'القدس · شمال الفضاء', en: 'Jerusalem · North' },
  },
  {
    id: 'dome_of_the_rock',
    communityId: 'islam',
    stationId: 'dome_of_the_rock',
    label: { he: 'כיפת הסלע', ar: 'قبة الصخرة', en: 'Dome of the Rock' },
    regionLabel: { he: 'ירושלים · מערב המרחב', ar: 'القدس · غرب الفضاء', en: 'Jerusalem · West' },
  },
  {
    id: 'church_of_the_holy_sepulchre',
    communityId: 'christianity',
    stationId: 'church_of_the_holy_sepulchre',
    label: { he: 'כנסיית הקבר', ar: 'كنيسة القيامة', en: 'Holy Sepulchre' },
    regionLabel: { he: 'ירושלים · מזרח המרחב', ar: 'القدس · شرق الفضاء', en: 'Jerusalem · East' },
  },
  {
    id: 'nabi_shuayb',
    communityId: 'druze',
    stationId: 'nabi_shuayb_covenant',
    label: { he: 'מקאם נבי שועייב', ar: 'مقام النبي شعيب', en: 'Maqam Nabi Shu’ayb' },
    regionLabel: { he: 'הגליל · דרום המרחב', ar: 'الجليل · جنوب الفضاء', en: 'Galilee · South' },
  },
  {
    id: 'hall_of_communities',
    label: { he: 'היכל העדות', ar: 'قاعة الطوائف', en: 'Hall of Communities' },
    regionLabel: { he: 'מרכז המרחב · 7 קהילות', ar: 'مركز الفضاء · 7 طوائف', en: 'World Center · 7 Communities' },
  },
  {
    id: 'negev',
    communityId: 'bedouin',
    label: { he: 'הנגב ואוהל האירוח', ar: 'النقب وبيت الضيافة', en: 'Negev & Hospitality Tent' },
    regionLabel: { he: 'דרום הארץ · מסורת בדואית', ar: 'جنوب البلاد · تراث بدوي', en: 'Southern Region · Bedouin' },
  },
  {
    id: 'galilee',
    communityId: 'circassian',
    label: { he: 'כפר כמא וריחאניה (גליל)', ar: 'كفر كما والريحانية (الجليل)', en: 'Kfar Kama & Rehaniya (Galilee)' },
    regionLabel: { he: 'צפון הארץ · גליל', ar: 'شمال البلاد · الجليل', en: 'Northern Region · Galilee' },
  },
  {
    id: 'haifa_acre',
    communityId: 'bahai',
    label: { he: 'חיפה ועכו (הגנים)', ar: 'حيفا وعكا (الحدائق)', en: 'Haifa & Acre (Gardens)' },
    regionLabel: { he: 'חוף הכרמל והגליל המערבי', ar: 'الكرمل وعكا', en: 'Mount Carmel & Acre' },
  },
] as const;

export function pickAgeText(text: AgeLocalizedText, language: LanguageCode, tier: AgeTier): string {
  return text[tier][language] || text.junior[language] || text.explorer[language];
}

/**
 * Picks localized text matched to all 3 player complexity bands:
 * - `under_9` / `junior` -> `text.junior` (short, vocalized, story-focused)
 * - `9_14` / `explorer` -> `text.explorer` (clear Hebrew without foreign loanwords)
 * - `14_plus` -> `text.deep` (full comparative & scholarly depth, falling back to `explorer`)
 */
export function pickBandText(
  text: AgeLocalizedText,
  language: LanguageCode,
  bandOrTier: AnyAgeTier,
): string {
  if (bandOrTier === 'under_9' || bandOrTier === 'junior') {
    return text.junior[language] || text.explorer[language];
  }
  if (bandOrTier === '14_plus') {
    return text.deep?.[language] || text.explorer[language] || text.junior[language];
  }
  return text.explorer[language] || text.junior[language];
}

const BAND_RANK: Record<ComplexityBand, number> = {
  under_9: 0,
  '9_14': 1,
  '14_plus': 2,
};

export function isVisibleForBand(
  minBand: ComplexityBand | undefined,
  band: ComplexityBand,
): boolean {
  if (!minBand) return true;
  return BAND_RANK[band] >= BAND_RANK[minBand];
}

export function getUniversalIdea(id: UniversalIdeaId): UniversalIdeaMeta {
  return UNIVERSAL_IDEAS.find((i) => i.id === id) ?? UNIVERSAL_IDEAS[0];
}

export function getPlaceMeta(id: PlaceId): PlaceMeta {
  return PLACES_CATALOG.find((p) => p.id === id) ?? PLACES_CATALOG[4];
}
