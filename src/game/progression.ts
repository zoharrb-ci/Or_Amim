import { THREE_FAITHS_STATIONS } from '../i18n/translations';
import type {
  AgeTier,
  AnonymousTelemetryState,
  GameSessionState,
  LanguageCode,
  SpeechSpeed,
  StationConfig,
  StationId,
  UnityTokenId,
  VirtueId,
} from '../types';
import {
  complexityBandToLegacyTier,
  normalizeComplexityBand,
  shouldDefaultNiqqud,
} from './complexity';
import { normalizeCefrLevel } from '../i18n/englishCefr';
import { evaluateRespectCheck } from './respectCheck';

export {
  COMPLEXITY_BANDS,
  COMPLEXITY_BAND_FULL_LABELS,
  COMPLEXITY_BAND_SHORT_LABELS,
  complexityBandToLegacyTier,
  normalizeComplexityBand,
  resolveTieredContent,
  shouldDefaultNiqqud,
  type TieredContentMap,
} from './complexity';

export type GuidedTargetKind = 'station' | 'gate' | 'celebration';

export interface GuidedTarget {
  kind: GuidedTargetKind;
  stationId: number | null;
  threeFaithsId?: StationId | null;
  pos: { x: number; z: number };
  label: string;
  prophetLine: string;
  orderNumber: number;
}

export const GATE_WORLD_POS = { x: 0, z: 0 } as const;
export const CELEBRATION_WORLD_POS = { x: 0, z: 2.0 } as const;
export const PROPHET_EXPECTED_CODE = '4ס2מ';
export const REQUIRED_STATIONS_FOR_GATE = 3;

export const VALID_VIRTUE_IDS: readonly VirtueId[] = ['pause', 'diversity', 'balance', 'peace'];

export const STATION_TOKEN_MAP: Record<StationId, UnityTokenId> = {
  temple_mount: 'stone_of_unity',
  dome_of_the_rock: 'dome_of_light',
  church_of_the_holy_sepulchre: 'candle_of_hope',
  nabi_shuayb_covenant: 'stone_of_covenant',
};

export function createInitialTelemetry(
  language: LanguageCode = 'he',
  ageTier: AgeTier = 'explorer',
): AnonymousTelemetryState {
  return {
    languageCounts: {
      he: language === 'he' ? 1 : 0,
      ar: language === 'ar' ? 1 : 0,
      en: language === 'en' ? 1 : 0,
    },
    ageTierCounts: {
      junior: ageTier === 'junior' ? 1 : 0,
      explorer: ageTier === 'explorer' ? 1 : 0,
    },
    stationDwellSeconds: {
      temple_mount: [],
      dome_of_the_rock: [],
      church_of_the_holy_sepulchre: [],
      nabi_shuayb_covenant: [],
    },
    selectedTourIds: [],
    respectWarnings: 0,
    respectBlocks: 0,
  };
}

export function createInitialThreeFaithsState(
  language: LanguageCode = 'he',
  ageTier: AgeTier = 'explorer',
): GameSessionState {
  const complexityBand = normalizeComplexityBand(ageTier);
  return {
    language,
    ageTier,
    complexityBand,
    cefrLevel: normalizeCefrLevel(undefined, ageTier),
    lastTreePosition: null,
    phase: 'WELCOME',
    completedStations: [],
    completedVirtues: [],
    completedSubStations: [],
    completedSymbolMissions: {},
    collectedTokens: [],
    journalEntries: [],
    respectCheckPassed: false,
    respectQuizPassed: false,
    integrationGateUnlocked: false,
    selectedTourIds: [],
    selectedFabricStoneId: null,
    closingListeningSentence: '',
    anonymousClassShare: false,
    reducedMotion: false,
    niqqudEnabled: shouldDefaultNiqqud(complexityBand, language),
    speechSpeed: 'normal',
    telemetry: createInitialTelemetry(language, ageTier),
  };
}

/**
 * Pure backwards-compatible migration helper for v1/v2 saved sessions.
 */
export function migrateSessionState(
  raw: Partial<GameSessionState> | null | undefined,
): GameSessionState {
  const language: LanguageCode =
    raw?.language === 'he' || raw?.language === 'ar' || raw?.language === 'en'
      ? raw.language
      : 'he';
  const complexityBand = normalizeComplexityBand(raw?.complexityBand ?? raw?.ageTier);
  const ageTier: AgeTier =
    raw?.complexityBand !== undefined
      ? complexityBandToLegacyTier(complexityBand)
      : raw?.ageTier === 'junior'
        ? 'junior'
        : 'explorer';
  const fallback = createInitialThreeFaithsState(language, ageTier);
  if (!raw || typeof raw !== 'object') return fallback;

  const validStations = new Set<StationId>([
    'temple_mount',
    'dome_of_the_rock',
    'church_of_the_holy_sepulchre',
    'nabi_shuayb_covenant',
  ]);
  const validTokens = new Set<UnityTokenId>(Object.values(STATION_TOKEN_MAP));
  const validVirtues = new Set<VirtueId>(VALID_VIRTUE_IDS);

  const completedStations = Array.isArray(raw.completedStations)
    ? Array.from(
        new Set(
          raw.completedStations.filter((id): id is StationId =>
            validStations.has(id as StationId),
          ),
        ),
      )
    : [];

  const collectedTokens = Array.isArray(raw.collectedTokens)
    ? Array.from(
        new Set(
          raw.collectedTokens.filter((id): id is UnityTokenId =>
            validTokens.has(id as UnityTokenId),
          ),
        ),
      )
    : completedStations.map((st) => STATION_TOKEN_MAP[st]);

  const completedVirtues = Array.isArray(raw.completedVirtues)
    ? Array.from(
        new Set(
          raw.completedVirtues.filter((id): id is VirtueId =>
            validVirtues.has(id as VirtueId),
          ),
        ),
      )
    : [];

  const completedSubStations = Array.isArray(raw.completedSubStations)
    ? Array.from(
        new Set(raw.completedSubStations.filter((s): s is string => typeof s === 'string')),
      )
    : [];

  const completedSymbolMissions: Record<string, boolean> =
    raw.completedSymbolMissions && typeof raw.completedSymbolMissions === 'object'
      ? Object.fromEntries(
          Object.entries(raw.completedSymbolMissions).filter(
            ([k, v]) => typeof k === 'string' && Boolean(v),
          ),
        )
      : {};

  const respectCheckPassed =
    raw.respectCheckPassed !== undefined
      ? Boolean(raw.respectCheckPassed)
      : completedStations.length > 0;

  const respectQuizPassed = Boolean(raw.respectQuizPassed);

  const integrationGateUnlocked =
    completedStations.length >= REQUIRED_STATIONS_FOR_GATE && respectCheckPassed;

  const baseTelemetry = createInitialTelemetry(language, ageTier);
  const savedTel = raw.telemetry;

  const lastTreePosition =
    raw.lastTreePosition &&
    typeof raw.lastTreePosition === 'object' &&
    typeof raw.lastTreePosition.spaceLabel === 'string' &&
    typeof raw.lastTreePosition.branchLabel === 'string' &&
    (raw.lastTreePosition.stepIndex === 1 ||
      raw.lastTreePosition.stepIndex === 2 ||
      raw.lastTreePosition.stepIndex === 3)
      ? {
          spaceLabel: raw.lastTreePosition.spaceLabel,
          branchLabel: raw.lastTreePosition.branchLabel,
          stepIndex: raw.lastTreePosition.stepIndex,
          totalSteps: 3 as const,
          updatedAt: Number(raw.lastTreePosition.updatedAt ?? Date.now()),
        }
      : null;

  return {
    ...fallback,
    language,
    ageTier,
    complexityBand,
    cefrLevel: normalizeCefrLevel(raw.cefrLevel, ageTier),
    lastTreePosition,
    phase: raw.phase ?? 'WELCOME',
    completedStations,
    completedVirtues,
    completedSubStations,
    completedSymbolMissions,
    collectedTokens,
    journalEntries: Array.isArray(raw.journalEntries) ? raw.journalEntries : [],
    respectCheckPassed,
    respectQuizPassed,
    integrationGateUnlocked,
    selectedTourIds: Array.isArray(raw.selectedTourIds) ? raw.selectedTourIds : [],
    selectedFabricStoneId:
      typeof raw.selectedFabricStoneId === 'string' ? raw.selectedFabricStoneId : null,
    closingListeningSentence:
      typeof raw.closingListeningSentence === 'string' ? raw.closingListeningSentence : '',
    anonymousClassShare: Boolean(raw.anonymousClassShare),
    reducedMotion: Boolean(raw.reducedMotion),
    niqqudEnabled:
      raw.niqqudEnabled !== undefined
        ? Boolean(raw.niqqudEnabled)
        : shouldDefaultNiqqud(complexityBand, language),
    speechSpeed: (raw.speechSpeed === 'slow' || raw.speechSpeed === 'fast'
      ? raw.speechSpeed
      : 'normal') as SpeechSpeed,
    telemetry: {
      languageCounts: {
        ...baseTelemetry.languageCounts,
        ...(savedTel?.languageCounts ?? {}),
      },
      ageTierCounts: {
        ...baseTelemetry.ageTierCounts,
        ...(savedTel?.ageTierCounts ?? {}),
      },
      stationDwellSeconds: {
        ...baseTelemetry.stationDwellSeconds,
        ...(savedTel?.stationDwellSeconds ?? {}),
      },
      selectedTourIds: Array.isArray(savedTel?.selectedTourIds)
        ? savedTel.selectedTourIds
        : Array.isArray(raw.selectedTourIds)
          ? raw.selectedTourIds
          : [],
      respectWarnings: Number(savedTel?.respectWarnings ?? 0),
      respectBlocks: Number(savedTel?.respectBlocks ?? 0),
    },
  };
}

/**
 * Returns the 4 boolean states corresponding to the 4 concentric light rings
 * inside the domed Hall of Communities (0, 0, 0).
 */
export function getDomeRingStates(
  completedVirtues: ReadonlyArray<VirtueId>,
): [boolean, boolean, boolean, boolean] {
  return [
    completedVirtues.includes('pause'),
    completedVirtues.includes('diversity'),
    completedVirtues.includes('balance'),
    completedVirtues.includes('peace'),
  ];
}

export function isIntegrationGateUnlocked(
  completedStations: ReadonlyArray<StationId>,
  respectCheckPassed: boolean,
): boolean {
  return completedStations.length >= REQUIRED_STATIONS_FOR_GATE && respectCheckPassed;
}

export function applyVirtueCompletion(
  state: GameSessionState,
  virtueId: VirtueId,
): GameSessionState {
  if (state.completedVirtues.includes(virtueId)) return state;
  return {
    ...state,
    completedVirtues: [...state.completedVirtues, virtueId],
  };
}

export function applySubStationCompletion(
  state: GameSessionState,
  subStationId: string,
): GameSessionState {
  if (state.completedSubStations.includes(subStationId)) return state;
  return {
    ...state,
    completedSubStations: [...state.completedSubStations, subStationId],
  };
}

export function applySymbolMissionCompletion(
  state: GameSessionState,
  missionId: string,
): GameSessionState {
  if (state.completedSymbolMissions[missionId]) return state;
  return {
    ...state,
    completedSymbolMissions: {
      ...state.completedSymbolMissions,
      [missionId]: true,
    },
  };
}

export function applyStationCompletion(
  state: GameSessionState,
  stationId: StationId,
  reflectionText?: string,
  timestamp = Date.now(),
): GameSessionState {
  const trimmed = reflectionText?.trim() ?? '';
  const check = evaluateRespectCheck(trimmed, state.language, stationId);

  // RespectCheck Block: never save offending / privacy-violating content to the shared journal
  if (check.status === 'block') {
    return {
      ...state,
      phase: 'RESPECT_CHECK',
      telemetry: {
        ...state.telemetry,
        respectBlocks: state.telemetry.respectBlocks + 1,
      },
    };
  }

  // RespectCheck Warn: halt confirmation until user reframes with mutual respect
  if (check.status === 'warn') {
    return {
      ...state,
      phase: 'RESPECT_CHECK',
      telemetry: {
        ...state.telemetry,
        respectWarnings: state.telemetry.respectWarnings + 1,
      },
    };
  }

  const completedStations = state.completedStations.includes(stationId)
    ? state.completedStations
    : [...state.completedStations, stationId];

  const token = STATION_TOKEN_MAP[stationId];
  const collectedTokens = state.collectedTokens.includes(token)
    ? state.collectedTokens
    : [...state.collectedTokens, token];

  const journalEntries = trimmed
    ? [
        ...state.journalEntries,
        {
          stationId,
          ageTier: state.ageTier,
          language: state.language,
          text: trimmed,
          timestamp,
        },
      ]
    : state.journalEntries;

  const respectCheckPassed = true;
  const integrationGateUnlocked = isIntegrationGateUnlocked(
    completedStations,
    respectCheckPassed,
  );

  return {
    ...state,
    phase: integrationGateUnlocked
      ? 'INTEGRATION_GATE_READY'
      : trimmed
        ? 'JOURNAL_LOGGED'
        : 'EXPLORING_WORLD',
    completedStations,
    collectedTokens,
    journalEntries,
    respectCheckPassed,
    integrationGateUnlocked,
  };
}

const THREE_FAITHS_GUIDE_LINES: Record<StationId, Record<LanguageCode, string>> = {
  temple_mount: {
    he: 'מוקד 1: בואו אל בית המקדש (הר הבית) כדי לאסוף את אבן האחדות.',
    ar: 'المحطة 1: لنتجه إلى الهيكل (جبل الهيكل) لجمع حجر الوحدة.',
    en: 'Station 1: Visit The Temple (Mount Moriah) to collect the Stone of Unity.',
  },
  dome_of_the_rock: {
    he: 'מוקד 2: המשיכו אל כיפת הסלע כדי לאסוף את כיפת האור.',
    ar: 'المحطة 2: تابعوا إلى قبة الصخرة لجمع قبة النور.',
    en: 'Station 2: Continue to Dome of the Rock to collect the Dome of Light.',
  },
  church_of_the_holy_sepulchre: {
    he: 'מוקד 3: בקרו בכנסיית הקבר כדי להדליק ולאסוף את נר התקווה.',
    ar: 'المحطة 3: زوروا كنيسة القيامة لجمع شمعة الرجاء.',
    en: 'Station 3: Visit the Church of the Holy Sepulchre to collect the Candle of Hope.',
  },
  nabi_shuayb_covenant: {
    he: 'מוקד 4: בקרו במקאם נבי שועייב (העדה הדרוזית) כדי לאסוף את אבן הברית.',
    ar: 'المحطة 4: زوروا مقام النبي شعيب (الطائفة الدرزية) لجمع حجر الميثاق.',
    en: 'Station 4: Visit Maqam Nabi Shu’ayb (Druze) to collect the Stone of Covenant.',
  },
};

const GATE_GUIDE_LINES: Record<LanguageCode, string> = {
  he: 'שער האחדות (אריג האור) פתוח! גשו למרכז או המשיכו גם אל המוקד הרביעי להשלמת כל העוגנים.',
  ar: 'بوابة الوحدة (نسيج النور) مفتوحة! اتجهوا إلى المركز أو أكملوا المحطة الرابعة.',
  en: 'The Shared Unity Gate (Fabric of Light) is open! Step to the center or visit the fourth sanctuary too.',
};

const GATE_LABELS: Record<LanguageCode, string> = {
  he: 'שער האחדות (אריג האור)',
  ar: 'بوابة الوحدة (نسيج النور)',
  en: 'Shared Unity Gate (Fabric of Light)',
};

export function getNextThreeFaithsTarget(
  completedStations: ReadonlyArray<StationId>,
  language: LanguageCode = 'he',
): GuidedTarget {
  for (let i = 0; i < THREE_FAITHS_STATIONS.length; i++) {
    const st = THREE_FAITHS_STATIONS[i];
    if (!completedStations.includes(st.id)) {
      return {
        kind: 'station',
        stationId: i,
        threeFaithsId: st.id,
        pos: { x: st.coordinates3D[0], z: st.coordinates3D[2] },
        label: `${st.order}. ${st.title[language]}`,
        prophetLine: THREE_FAITHS_GUIDE_LINES[st.id][language],
        orderNumber: st.order,
      };
    }
  }

  return {
    kind: 'gate',
    stationId: null,
    threeFaithsId: null,
    pos: { x: GATE_WORLD_POS.x, z: GATE_WORLD_POS.z },
    label: GATE_LABELS[language],
    prophetLine: GATE_GUIDE_LINES[language],
    orderNumber: 5,
  };
}

const DEFAULT_STATION_POSITIONS: ReadonlyArray<{ pos: { x: number; z: number }; name: string }> = [
  { pos: { x: -27, z: -21 }, name: 'אֶבֶן הַשְּׁתִיָּה וְהַכִּיּוֹר' },
  { pos: { x: 27, z: -21 }, name: 'חוֹשֶׁן הַמִּשְׁפָּט' },
  { pos: { x: -27, z: 23 }, name: 'מִזְבַּח הָעוֹלָה וְהַמַּעֲמָדוֹת' },
  { pos: { x: 27, z: 23 }, name: 'מְנוֹרַת שִׁבְעַת הַקָּנִים' },
];

const PROPHET_GUIDANCE_LINES: readonly string[] = [
  'בּוֹאוּ אַחֲרַי אֶל שַׁעַר 1 — אֶבֶן הַשְּׁתִיָּה וְהַכִּיּוֹר. שָׁם נִלְמַד לַעֲצֹר וְלִנְשֹׁם לִפְנֵי שֶׁמִּתְרַגְּזִים.',
  'נִפְלָא! עַכְשָׁו בּוֹאוּ אַחֲרַי אֶל שַׁעַר 2 — חוֹשֶׁן הַמִּשְׁפָּט. שָׁם נְגַלֶּה לָמָּה כָּל אֶבֶן מְיֻחֶדֶת.',
  'יוֹפִי שֶׁל עֲבוֹדָה! הַמְשִׁיכוּ אַחֲרַי אֶל שַׁעַר 3 — גֶּשֶׁר הָאַחְדוּת וְהָאִזּוּן.',
  'כָּל הַכָּבוֹד! בּוֹאוּ נֵלֵךְ יַחַד אֶל שַׁעַר 4 — מְנוֹרַת שִׁבְעַת הַקָּנִים וְאוֹר הַשָּׁלוֹם.',
];

export function getNextGuidedTarget(
  completedStations: ReadonlyArray<boolean>,
  gateUnlocked: boolean,
  stations?: ReadonlyArray<Pick<StationConfig, 'id' | 'pos' | 'name'>>,
): GuidedTarget {
  for (let i = 0; i < 4; i++) {
    if (!completedStations[i]) {
      const st = stations?.[i] ?? DEFAULT_STATION_POSITIONS[i];
      return {
        kind: 'station',
        stationId: i,
        pos: { x: st.pos.x, z: st.pos.z },
        label: `שַׁעַר ${i + 1}: ${st.name}`,
        prophetLine: PROPHET_GUIDANCE_LINES[i],
        orderNumber: i + 1,
      };
    }
  }

  if (!gateUnlocked) {
    return {
      kind: 'gate',
      stationId: null,
      pos: { x: GATE_WORLD_POS.x, z: GATE_WORLD_POS.z },
      label: 'שַׁעַר הַסִּיּוּם: חוֹשֶׁן הַשָּׁלוֹם',
      prophetLine: 'אַסַפְתֶּם אֶת כָּל אַרְבַּע הַטַּבָּעוֹת! עֲלוּ אַחֲרַי אֶל מַדְרֵגוֹת הַמִּקְדָּשׁ לִפְתִּיחַת שַׁעַר הַשָּׁלוֹם.',
      orderNumber: 5,
    };
  }

  return {
    kind: 'celebration',
    stationId: null,
    pos: { x: CELEBRATION_WORLD_POS.x, z: CELEBRATION_WORLD_POS.z },
    label: 'חֲגִיגַת הַשָּׁלוֹם בְּהַר הַמּוֹרִיָּה',
    prophetLine: 'כָּל הַכָּבוֹד! אֲנַחְנוּ שׁוֹנִים, אֲנַחְנוּ מְיֻחָדִים — וּבְיַחַד אֲנַחְנוּ חֲזָקִים וְשׁוֹמְרִים עַל שָׁלוֹם!',
    orderNumber: 6,
  };
}

export function computeProphetDesiredPosition(
  playerPos: { x: number; z: number },
  targetPos: { x: number; z: number },
  leadDistance = 5.2,
  stopRadiusFromTarget = 4.6,
): { x: number; z: number; waitingForPlayer: boolean } {
  const dx = targetPos.x - playerPos.x;
  const dz = targetPos.z - playerPos.z;
  const distToTarget = Math.hypot(dx, dz);

  if (distToTarget <= stopRadiusFromTarget + leadDistance) {
    if (distToTarget < 0.01) {
      return { x: targetPos.x, z: targetPos.z + stopRadiusFromTarget, waitingForPlayer: true };
    }
    const nx = dx / distToTarget;
    const nz = dz / distToTarget;
    return {
      x: targetPos.x - nx * stopRadiusFromTarget,
      z: targetPos.z - nz * stopRadiusFromTarget,
      waitingForPlayer: true,
    };
  }

  const nx = dx / distToTarget;
  const nz = dz / distToTarget;
  return {
    x: playerPos.x + nx * leadDistance,
    z: playerPos.z + nz * leadDistance,
    waitingForPlayer: false,
  };
}

export function checkIntegrationCode(rawInput: string): boolean {
  const normalized = rawInput.replace(/\s+/g, '').trim();
  return normalized === PROPHET_EXPECTED_CODE;
}

export function stripNiqqud(text: string): string {
  return text.replace(/[\u0591-\u05C7]/g, '');
}

export function computeProgressSummary(
  completedStations: ReadonlyArray<boolean>,
  riddlesSolved: ReadonlyArray<boolean>,
): { ringsCollected: number; riddlesDone: number; codeSlots: string[] } {
  const chars = ['4', 'ס', '2', 'מ'];
  return {
    ringsCollected: completedStations.filter(Boolean).length,
    riddlesDone: riddlesSolved.filter(Boolean).length,
    codeSlots: chars.map((ch, idx) => (completedStations[idx] ? ch : '·')),
  };
}
