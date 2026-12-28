export type LanguageCode = 'he' | 'ar' | 'en';
export type EnglishCefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type TextDirection = 'rtl' | 'ltr';
export type AgeTier = 'junior' | 'explorer';
export type ComplexityBand = 'under_9' | '9_14' | '14_plus';
export type AnyAgeTier = AgeTier | ComplexityBand;

export interface LastTreePosition {
  entityId?: string;
  spaceLabel: string;
  branchLabel: string;
  stepIndex: 1 | 2 | 3;
  totalSteps: 3;
  updatedAt: number;
}

export type SpeechSpeed = 'slow' | 'normal' | 'fast';
export type TraditionId = 'judaism' | 'islam' | 'christianity' | 'druze';
export type CommunityId =
  | 'judaism'
  | 'islam'
  | 'christianity'
  | 'druze'
  | 'bedouin'
  | 'circassian'
  | 'bahai'
  | 'samaritans'
  | 'ahmadiyya'
  | 'armenians'
  | 'karaites';

export type StationId =
  | 'temple_mount'
  | 'dome_of_the_rock'
  | 'church_of_the_holy_sepulchre'
  | 'nabi_shuayb_covenant';

export type VirtueId = 'pause' | 'diversity' | 'balance' | 'peace';

export type SubStationKind = 'origin' | 'symbol' | 'unity';

export type TimelineEra = 'bce' | 'byzantine_islamic' | 'modern';

export type UnityTokenId =
  | 'stone_of_unity'
  | 'dome_of_light'
  | 'candle_of_hope'
  | 'stone_of_covenant';

export type SessionPhase =
  | 'WELCOME'
  | 'EXPLORING_WORLD'
  | 'STATION_DIALOG'
  | 'RESPECT_CHECK'
  | 'JOURNAL_LOGGED'
  | 'INTEGRATION_GATE_READY'
  | 'CERTIFICATE_EXPORT';

export type RespectCheckStatus = 'ok' | 'warn' | 'block';

export interface LocalizedText {
  he: string;
  ar: string;
  en: string;
  enLevels?: Partial<Record<EnglishCefrLevel, string>>;
}

export interface RespectCheckResult {
  status: RespectCheckStatus;
  reason?: LocalizedText;
  suggestedReframe?: LocalizedText;
}

export interface RespectCheckQuestion {
  id: string;
  contextLabel: LocalizedText;
  question: LocalizedText;
  options: Array<{
    id: string;
    label: LocalizedText;
    isCorrect: boolean;
    feedback: LocalizedText;
  }>;
}

export interface ChallengeOption {
  id: string;
  label: LocalizedText;
  isUnityAligned: boolean;
  feedback: LocalizedText;
}

export interface TierChallenge {
  prompt: LocalizedText;
  hint: LocalizedText;
  options: ChallengeOption[];
  reflectionQuestion: LocalizedText;
}

export interface SanctuarySubStation {
  id: string; // e.g. 'temple_mount_origin'
  stationId: StationId;
  kind: SubStationKind;
  order: 1 | 2 | 3;
  title: LocalizedText;
  story: LocalizedText;
  sourceNote: LocalizedText;
  challenges: Record<AgeTier, TierChallenge>;
}

export interface VirtueStation {
  id: VirtueId;
  ringIndex: 0 | 1 | 2 | 3; // Lights corresponding concentric ring in Hall dome (0,0,0)
  coordinates3D: [number, number, number];
  colorHex: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  ringLabel: LocalizedText;
  practicePrompt: LocalizedText;
  breathingGuide?: LocalizedText;
  challenges: Record<AgeTier, TierChallenge>;
}

export interface CommunitySymbolMission {
  id: string; // e.g. 'judaism_menorah'
  communityId: CommunityId;
  symbolOrder: 1 | 2 | 3;
  symbolName: LocalizedText;
  publicMeaning: LocalizedText;
  valueLabel: LocalizedText;
  iconKey: string;
  challenges: Record<AgeTier, {
    prompt: LocalizedText;
    options: ChallengeOption[];
  }>;
}

export interface TimelineMilestone {
  id: string;
  era: TimelineEra;
  yearSort: number; // Negative for BCE, positive for CE
  yearLabel: LocalizedText;
  communityId: CommunityId;
  placeId?: string;
  universalIdeas?: string[];
  title: LocalizedText;
  description: LocalizedText;
  juniorDescription?: LocalizedText;
  deepDescription?: LocalizedText;
  parallelContext?: LocalizedText;
  minBand?: ComplexityBand;
  isTraditional?: boolean;
}

export interface ThreeFaithsStation {
  id: StationId;
  order: 1 | 2 | 3 | 4;
  tradition: TraditionId;
  unityToken: UnityTokenId;
  coordinates3D: [number, number, number];
  interactionRadiusM: number;
  accentColorHex: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  narrative: LocalizedText;
  unityQuote: LocalizedText;
  sourceNote: LocalizedText;
  companionRole: LocalizedText;
  companionAttire: LocalizedText;
  musicCueLabel: LocalizedText;
  hospitalityFood: LocalizedText;
  ethicalBoundary: LocalizedText;
  redLineRule: LocalizedText;
  challenges: Record<AgeTier, TierChallenge>;
}

export interface TourProposal {
  id: string;
  siteName: LocalizedText;
  region: LocalizedText;
  durationMinutes: number;
  accessibilityNote: LocalizedText;
  requiresVerification: boolean;
  etiquetteRules: LocalizedText[];
  reflectionPrompt: LocalizedText;
}

export interface HoshenHosenCharacterCard {
  id: string;
  communityId: CommunityId;
  representationType: 'historical' | 'archetype' | 'community';
  ageTierRange: 'junior_7_11' | 'explorer_12_plus' | 'all_ages';
  avatarAsset?: string;
  voiceProfile?: string;
  names: LocalizedText;
  roleInGame: LocalizedText;
  learningFocus: LocalizedText;
  attireAndTraits: LocalizedText;
  musicCue: LocalizedText;
  redLineRule: LocalizedText;
  dialogueTree: {
    opening: LocalizedText;
    juniorPrompt: LocalizedText;
    explorerPrompt: LocalizedText;
    responses: LocalizedText[];
  };
  tourProposal: TourProposal;
}

export interface CommunityProfile {
  id: CommunityId;
  accentColorHex: string;
  name: LocalizedText;
  representativeTitle: LocalizedText;
  representativeId: string;
  attireAndTraits: LocalizedText;
  musicCue: LocalizedText;
  openingQuote: LocalizedText;
  values: LocalizedText[];
  boundariesNote: LocalizedText;
  redLineRule: LocalizedText;
  hospitalityFood: LocalizedText;
  tourProposal: TourProposal;
}

export interface FabricOfLightStone {
  id: string;
  index: number;
  colorHex: string;
  name: LocalizedText;
  valueLabel: LocalizedText;
}

export interface ThreeFaithsJournalEntry {
  stationId: StationId;
  ageTier: AgeTier;
  language: LanguageCode;
  text: string;
  timestamp: number;
}

export interface AnonymousTelemetryState {
  languageCounts: Record<LanguageCode, number>;
  ageTierCounts: Record<AgeTier, number>;
  stationDwellSeconds: Record<StationId, number[]>;
  selectedTourIds: string[];
  respectWarnings: number;
  respectBlocks: number;
}

export interface GameSessionState {
  language: LanguageCode;
  ageTier: AgeTier;
  complexityBand?: ComplexityBand;
  cefrLevel?: EnglishCefrLevel;
  lastTreePosition?: LastTreePosition | null;
  phase: SessionPhase;
  completedStations: StationId[];
  completedVirtues: VirtueId[];
  completedSubStations: string[];
  completedSymbolMissions: Record<string, boolean>;
  collectedTokens: UnityTokenId[];
  journalEntries: ThreeFaithsJournalEntry[];
  respectCheckPassed: boolean;
  respectQuizPassed: boolean;
  integrationGateUnlocked: boolean;
  selectedTourIds: string[];
  selectedFabricStoneId: string | null;
  closingListeningSentence: string;
  anonymousClassShare: boolean;
  reducedMotion: boolean;
  niqqudEnabled: boolean;
  speechSpeed: SpeechSpeed;
  telemetry: AnonymousTelemetryState;
}

export type Gender = 'female' | 'male';

export type CameraMode = 0 | 1 | 2; // 0: third-person, 1: first-person, 2: top-down

export type LightingMode = 0 | 1 | 2 | 3; // 0: day, 1: sunset, 2: night, 3: dawn

export type ReflectionTag =
  | '#פנינו_אל_המרכז'
  | '#שלב_1_עיגון'
  | '#שלב_2_אי_ודאות'
  | '#שלב_3_איזון'
  | '#שלב_4_מיזוג'
  | '#שער_אינטגרציה';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export interface HistoricalSource {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  description: string;
  clueNote: string;
  stationTag: string;
}

export interface RiddleItem {
  id: string; // Stable language- and age-invariant identifier (e.g. 'riddle_1')
  number: number; // 1..8
  title: string;
  bloomLevel: string;
  difficulty: 'קלה' | 'בינונית' | 'קשה';
  stationId: number | 'entrance' | 'gate';
  tag: ReflectionTag;
  prompt: string;
  question: string;
  options: string[];
  correctIdx: number;
  hint: string;
  insight: string;
}

export interface StoryCard {
  id: string;
  kicker: string;
  title: string;
  text: string;
  narrationText: string;
}

export interface ExerciseStep {
  label: string;
  colorHex: string;
  text: string;
}

export interface StationConfig {
  id: number; // 0..3
  entityId?: string; // Stable string identifier (e.g. 'temple_station_0')
  placeId?: string;
  codeChar: string;
  color: number;
  hex: string;
  ringName: string;
  name: string;
  subtitle: string;
  tag: ReflectionTag; // Storage tag matching firestore.rules
  displayTag: string; // Kid-friendly vocalized tag shown in UI
  pos: { x: number; z: number };
  storyShort: string;
  somaticTitle: string;
  somaticDurationSec: number;
  exercise: string;
  exerciseSteps: ExerciseStep[];
  breathPattern: { inhale: number; hold: number; exhale: number };
  arcadeTitle: string;
  arcadeInstruction: string;
  reflectPrompt: string;
  riddleNumbers: number[];
  sourceIds: string[];
}

export interface DialogueCard {
  id: string;
  tag: string;
  title: string;
  sourceCite: string;
  story: string;
  question: string;
  sourceId: string;
}

export interface LightingPreset {
  id: LightingMode;
  name: string;
  skyHex: number;
  horizonHex: number;
  fogHex: number;
  fogNear: number;
  fogFar: number;
  hemiSkyHex: number;
  hemiGroundHex: number;
  hemiIntensity: number;
  keyHex: number;
  keyIntensity: number;
  keyPos: [number, number, number];
  rimHex: number;
  rimIntensity: number;
  exposure: number;
}

export interface ReflectionEntry {
  id: string;
  ownerId: string;
  tag: ReflectionTag;
  title: string;
  text: string;
  riddleNumber: number;
  createdAtMs: number;
  synced: boolean;
}

export interface UserProgressData {
  ownerId: string;
  displayName: string;
  gender: Gender;
  lightingMode: LightingMode;
  completedStations: [boolean, boolean, boolean, boolean];
  riddlesSolved: [boolean, boolean, boolean, boolean, boolean, boolean, boolean, boolean];
  gateUnlocked: boolean;
}

export interface SubmissionSummary {
  ownerId: string;
  displayName: string;
  completedStationsCount: number;
  riddlesSolvedCount: number;
  gateUnlocked: boolean;
  reflectionCount: number;
  latestTag: string;
  latestReflection: string;
  updatedAtMs: number;
}

export type ActiveModal =
  | null
  | 'entrance'
  | 'station'
  | 'virtue'
  | 'gate'
  | 'journal'
  | 'dialogue'
  | 'gallery'
  | 'admin'
  | 'riddles'
  | 'guide'
  | 'guide_companion'
  | 'character'
  | 'hall'
  | 'explorer'
  | 'backoffice';
