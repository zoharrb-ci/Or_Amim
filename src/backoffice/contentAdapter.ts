import {
  CONTENT_MATRIX_ROWS,
  UNIFIED_CHARACTERS,
  UNIFIED_DIALOGUE_CARDS,
  UNIFIED_MISSIONS,
  UNIFIED_SOURCES,
  type HallCommunityId,
  type MatrixCharacterItem,
  type MatrixDialogueItem,
  type MatrixMissionItem,
  type MatrixOverviewRow,
  type MatrixSourceItem,
  type PlaceId,
  type UniversalIdeaId,
} from '../data/contentMatrix';
import {
  EXTENDED_LEARNING_MISSIONS,
  getTimelineLearningCue,
  SOMATIC_CONCEPTS,
  type ExtendedLearningMission,
  type SomaticConceptItem,
  type TimelineDualLearningCue,
} from '../data/embodiedMatrix';
import { TIMELINE_MILESTONES } from '../data/newContent';
import type { CommunityId, LanguageCode, LocalizedText, TimelineMilestone } from '../types';
import {
  CORE_LANGUAGES,
  type BackofficeLanguage,
  type EditorialFieldMap,
  type PublishedContentItem,
  type UnifiedBackofficeRecord,
} from './types';

export interface LiveContentBundle {
  languages: BackofficeLanguage[];
  somaticConcepts: SomaticConceptItem[];
  extendedMissions: ExtendedLearningMission[];
  sources: MatrixSourceItem[];
  characters: MatrixCharacterItem[];
  dialogueCards: MatrixDialogueItem[];
  missions: MatrixMissionItem[];
  matrixRows: MatrixOverviewRow[];
  timelineMilestones: TimelineMilestone[];
  timelineCueOverrides: Record<string, TimelineDualLearningCue>;
  catalogRecords: UnifiedBackofficeRecord[];
  publishedById: Record<string, PublishedContentItem>;
}

const CORE_LANG_CODES: readonly LanguageCode[] = ['he', 'ar', 'en'];

function toHallCommunity(comm: string): HallCommunityId {
  const valid: HallCommunityId[] = [
    'judaism',
    'islam',
    'christianity',
    'druze',
    'bedouin',
    'circassian',
    'bahai',
  ];
  return (valid as string[]).includes(comm) ? (comm as HallCommunityId) : 'judaism';
}

function resolveField(
  override: PublishedContentItem | undefined,
  activeLang: string,
  fallbackLang: LanguageCode,
  fieldKey: string,
  baseText: LocalizedText,
): LocalizedText {
  const next: LocalizedText = { ...baseText };
  if (!override) return next;

  for (const core of CORE_LANG_CODES) {
    const val = override.translations[core]?.[fieldKey];
    if (val && val.trim().length > 0) {
      next[core] = val;
    }
  }

  // If learner selected an extra international language (e.g. 'fr'), inject it into the active fallback UI slot
  if (!(CORE_LANG_CODES as readonly string[]).includes(activeLang)) {
    const intlVal = override.translations[activeLang]?.[fieldKey];
    if (intlVal && intlVal.trim().length > 0) {
      next[fallbackLang] = intlVal;
    }
  }

  return next;
}

function buildCustomLocalizedText(
  translations: Record<string, EditorialFieldMap>,
  activeLang: string,
  fallbackLang: LanguageCode,
  fieldKey: string,
): LocalizedText {
  const anyVal =
    translations[activeLang]?.[fieldKey] ||
    translations[fallbackLang]?.[fieldKey] ||
    translations.he?.[fieldKey] ||
    translations.en?.[fieldKey] ||
    translations.ar?.[fieldKey] ||
    Object.values(translations).find((m) => m[fieldKey])?.[fieldKey] ||
    '';

  const result: LocalizedText = {
    he: translations.he?.[fieldKey] || anyVal,
    ar: translations.ar?.[fieldKey] || anyVal,
    en: translations.en?.[fieldKey] || anyVal,
  };

  if (!(CORE_LANG_CODES as readonly string[]).includes(activeLang)) {
    const intlVal = translations[activeLang]?.[fieldKey];
    if (intlVal && intlVal.trim().length > 0) {
      result[fallbackLang] = intlVal;
    }
  }

  return result;
}

function conceptToFieldMap(c: SomaticConceptItem, lang: LanguageCode): EditorialFieldMap {
  return {
    title: c.title[lang],
    friendlyJunior: c.friendlyLabel.junior[lang],
    friendlyExplorer: c.friendlyLabel.explorer[lang],
    bodyCue: c.bodyCue[lang],
    socialLink: c.socialLink[lang],
    activityJunior: c.activity.junior[lang],
    activityExplorer: c.activity.explorer[lang],
    level1Label: c.optInLevels[0].label[lang],
    level1Task: c.optInLevels[0].task[lang],
    level2Label: c.optInLevels[1].label[lang],
    level2Task: c.optInLevels[1].task[lang],
    level3Label: c.optInLevels[2].label[lang],
    level3Task: c.optInLevels[2].task[lang],
  };
}

function cardToFieldMap(d: MatrixDialogueItem, lang: LanguageCode): EditorialFieldMap {
  return {
    tag: d.tag[lang],
    title: d.title[lang],
    sourceCite: d.sourceCite[lang],
    storyJunior: d.story.junior[lang],
    storyExplorer: d.story.explorer[lang],
    questionJunior: d.question.junior[lang],
    questionExplorer: d.question.explorer[lang],
  };
}

function sourceToFieldMap(s: MatrixSourceItem, lang: LanguageCode): EditorialFieldMap {
  return {
    stationTag: s.stationTag[lang],
    title: s.title[lang],
    subtitle: s.subtitle[lang],
    descriptionJunior: s.description.junior[lang],
    descriptionExplorer: s.description.explorer[lang],
    noteJunior: s.note.junior[lang],
    noteExplorer: s.note.explorer[lang],
  };
}

function missionToFieldMap(m: MatrixMissionItem, lang: LanguageCode): EditorialFieldMap {
  return {
    title: m.title[lang],
    instructionJunior: m.instruction.junior[lang],
    instructionExplorer: m.instruction.explorer[lang],
    encouragementNote: '',
    stepsText: '',
  };
}

function extMissionToFieldMap(m: ExtendedLearningMission, lang: LanguageCode): EditorialFieldMap {
  return {
    title: m.title[lang],
    instructionJunior: m.encouragementNote[lang],
    instructionExplorer: m.encouragementNote[lang],
    encouragementNote: m.encouragementNote[lang],
    stepsText: m.steps[lang].join('\n'),
  };
}

function characterToFieldMap(ch: MatrixCharacterItem, lang: LanguageCode): EditorialFieldMap {
  return {
    name: ch.name[lang],
    role: ch.role[lang],
    period: ch.period[lang],
    summaryJunior: ch.summary.junior[lang],
    summaryExplorer: ch.summary.explorer[lang],
    learningFocusJunior: ch.learningFocus.junior[lang],
    learningFocusExplorer: ch.learningFocus.explorer[lang],
    dialoguePromptJunior: ch.dialoguePrompt.junior[lang],
    dialoguePromptExplorer: ch.dialoguePrompt.explorer[lang],
    attireNote: ch.attireNote[lang],
    ethicalNote: ch.ethicalNote[lang],
  };
}

function timelineToFieldMap(m: TimelineMilestone, lang: LanguageCode): EditorialFieldMap {
  const cue = getTimelineLearningCue(m.id);
  return {
    yearLabel: m.yearLabel[lang],
    title: m.title[lang],
    description: m.description[lang],
    unifyingValue: cue.unifyingValue[lang],
    embodiedCueJunior: cue.embodiedCue.junior[lang],
    embodiedCueExplorer: cue.embodiedCue.explorer[lang],
    dialoguePromptJunior: cue.dialoguePrompt.junior[lang],
    dialoguePromptExplorer: cue.dialoguePrompt.explorer[lang],
  };
}

function mergeTranslations(
  builtIn: Record<string, EditorialFieldMap>,
  override?: PublishedContentItem,
): Record<string, EditorialFieldMap> {
  const merged: Record<string, EditorialFieldMap> = {};
  for (const [lang, fields] of Object.entries(builtIn)) {
    merged[lang] = { ...fields };
  }
  if (override) {
    for (const [lang, fields] of Object.entries(override.translations)) {
      merged[lang] = {
        ...(merged[lang] ?? {}),
        ...fields,
      };
    }
  }
  return merged;
}

export function mergeBackofficeLanguages(cloudLangs: BackofficeLanguage[]): BackofficeLanguage[] {
  const map = new Map<string, BackofficeLanguage>();
  for (const core of CORE_LANGUAGES) {
    map.set(core.code, { ...core });
  }
  for (const cloud of cloudLangs) {
    const existing = map.get(cloud.code);
    if (existing) {
      map.set(cloud.code, {
        ...existing,
        ...cloud,
        isCore: existing.isCore,
      });
    } else {
      map.set(cloud.code, cloud);
    }
  }
  return Array.from(map.values());
}

export function buildLiveContentBundle(
  cloudLanguages: BackofficeLanguage[],
  publishedItems: PublishedContentItem[],
  activeLang: string,
): LiveContentBundle {
  const languages = mergeBackofficeLanguages(cloudLanguages);
  const langMeta = languages.find((l) => l.code === activeLang) ?? languages[0];
  const fallbackLang: LanguageCode = langMeta?.fallbackLang ?? 'he';

  const publishedById: Record<string, PublishedContentItem> = {};
  for (const item of publishedItems) {
    publishedById[item.itemId] = item;
  }

  const catalogRecords: UnifiedBackofficeRecord[] = [];

  // 1. Somatic Concepts
  const somaticConcepts: SomaticConceptItem[] = SOMATIC_CONCEPTS.map((c) => {
    const ov = publishedById[c.id];
    const builtIn: Record<string, EditorialFieldMap> = {
      he: conceptToFieldMap(c, 'he'),
      ar: conceptToFieldMap(c, 'ar'),
      en: conceptToFieldMap(c, 'en'),
    };
    catalogRecords.push({
      itemId: c.id,
      contentType: 'concept',
      communityId: ov?.communityId ?? c.linkedCommunityId,
      universalIdeas: ov?.universalIdeas ?? c.linkedIdeas,
      placeId: ov?.placeId ?? c.linkedPlaceId,
      accentHex: ov?.accentHex ?? c.accentHex,
      isCustom: false,
      builtInTranslations: builtIn,
      publishedOverride: ov,
      mergedTranslations: mergeTranslations(builtIn, ov),
    });

    if (!ov) return c;
    return {
      ...c,
      accentHex: ov.accentHex || c.accentHex,
      linkedCommunityId: toHallCommunity(ov.communityId),
      linkedIdeas: ov.universalIdeas.length > 0 ? ov.universalIdeas : c.linkedIdeas,
      linkedPlaceId: ov.placeId || c.linkedPlaceId,
      title: resolveField(ov, activeLang, fallbackLang, 'title', c.title),
      friendlyLabel: {
        junior: resolveField(ov, activeLang, fallbackLang, 'friendlyJunior', c.friendlyLabel.junior),
        explorer: resolveField(ov, activeLang, fallbackLang, 'friendlyExplorer', c.friendlyLabel.explorer),
      },
      bodyCue: resolveField(ov, activeLang, fallbackLang, 'bodyCue', c.bodyCue),
      socialLink: resolveField(ov, activeLang, fallbackLang, 'socialLink', c.socialLink),
      activity: {
        junior: resolveField(ov, activeLang, fallbackLang, 'activityJunior', c.activity.junior),
        explorer: resolveField(ov, activeLang, fallbackLang, 'activityExplorer', c.activity.explorer),
      },
      optInLevels: [
        {
          level: 1,
          label: resolveField(ov, activeLang, fallbackLang, 'level1Label', c.optInLevels[0].label),
          task: resolveField(ov, activeLang, fallbackLang, 'level1Task', c.optInLevels[0].task),
        },
        {
          level: 2,
          label: resolveField(ov, activeLang, fallbackLang, 'level2Label', c.optInLevels[1].label),
          task: resolveField(ov, activeLang, fallbackLang, 'level2Task', c.optInLevels[1].task),
        },
        {
          level: 3,
          label: resolveField(ov, activeLang, fallbackLang, 'level3Label', c.optInLevels[2].label),
          task: resolveField(ov, activeLang, fallbackLang, 'level3Task', c.optInLevels[2].task),
        },
      ],
    };
  });

  // Append custom concepts
  const seenConceptIds = new Set<string>(somaticConcepts.map((c) => c.id));
  for (const ov of publishedItems) {
    if (ov.contentType !== 'concept' || !ov.isCustom) continue;
    if (!ov.itemId || seenConceptIds.has(ov.itemId)) continue;
    seenConceptIds.add(ov.itemId);
    catalogRecords.push({
      itemId: ov.itemId,
      contentType: 'concept',
      communityId: ov.communityId,
      universalIdeas: ov.universalIdeas,
      placeId: ov.placeId,
      accentHex: ov.accentHex,
      isCustom: true,
      builtInTranslations: {},
      publishedOverride: ov,
      mergedTranslations: { ...ov.translations },
    });
    somaticConcepts.push({
      id: ov.itemId as SomaticConceptItem['id'],
      accentHex: ov.accentHex,
      reflectionTag: '#שלב_1_עיגון',
      linkedCommunityId: toHallCommunity(ov.communityId),
      linkedIdeas: ov.universalIdeas.length > 0 ? ov.universalIdeas : ['inner_stillness'],
      linkedPlaceId: ov.placeId,
      title: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'title'),
      friendlyLabel: {
        junior: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'friendlyJunior'),
        explorer: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'friendlyExplorer'),
      },
      bodyCue: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'bodyCue'),
      socialLink: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'socialLink'),
      activity: {
        junior: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'activityJunior'),
        explorer: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'activityExplorer'),
      },
      optInLevels: [
        {
          level: 1,
          label: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'level1Label'),
          task: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'level1Task'),
        },
        {
          level: 2,
          label: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'level2Label'),
          task: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'level2Task'),
        },
        {
          level: 3,
          label: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'level3Label'),
          task: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'level3Task'),
        },
      ],
    });
  }

  // 2. Dialogue Cards
  const dialogueCards: MatrixDialogueItem[] = UNIFIED_DIALOGUE_CARDS.map((d) => {
    const ov = publishedById[d.id];
    const builtIn: Record<string, EditorialFieldMap> = {
      he: cardToFieldMap(d, 'he'),
      ar: cardToFieldMap(d, 'ar'),
      en: cardToFieldMap(d, 'en'),
    };
    catalogRecords.push({
      itemId: d.id,
      contentType: 'card',
      communityId: ov?.communityId ?? d.communityId,
      universalIdeas: ov?.universalIdeas ?? d.universalIdeas,
      placeId: ov?.placeId ?? d.placeId,
      accentHex: ov?.accentHex ?? '#38BDF8',
      isCustom: false,
      builtInTranslations: builtIn,
      publishedOverride: ov,
      mergedTranslations: mergeTranslations(builtIn, ov),
    });
    if (!ov) return d;
    return {
      ...d,
      communityId: toHallCommunity(ov.communityId),
      universalIdeas: ov.universalIdeas.length > 0 ? ov.universalIdeas : d.universalIdeas,
      placeId: ov.placeId || d.placeId,
      tag: resolveField(ov, activeLang, fallbackLang, 'tag', d.tag),
      title: resolveField(ov, activeLang, fallbackLang, 'title', d.title),
      sourceCite: resolveField(ov, activeLang, fallbackLang, 'sourceCite', d.sourceCite),
      story: {
        junior: resolveField(ov, activeLang, fallbackLang, 'storyJunior', d.story.junior),
        explorer: resolveField(ov, activeLang, fallbackLang, 'storyExplorer', d.story.explorer),
      },
      question: {
        junior: resolveField(ov, activeLang, fallbackLang, 'questionJunior', d.question.junior),
        explorer: resolveField(ov, activeLang, fallbackLang, 'questionExplorer', d.question.explorer),
      },
    };
  });

  const seenCardIds = new Set<string>(dialogueCards.map((d) => d.id));
  for (const ov of publishedItems) {
    if (ov.contentType !== 'card' || !ov.isCustom) continue;
    if (!ov.itemId || seenCardIds.has(ov.itemId)) continue;
    seenCardIds.add(ov.itemId);
    catalogRecords.push({
      itemId: ov.itemId,
      contentType: 'card',
      communityId: ov.communityId,
      universalIdeas: ov.universalIdeas,
      placeId: ov.placeId,
      accentHex: ov.accentHex,
      isCustom: true,
      builtInTranslations: {},
      publishedOverride: ov,
      mergedTranslations: { ...ov.translations },
    });
    dialogueCards.push({
      id: ov.itemId,
      communityId: toHallCommunity(ov.communityId),
      universalIdeas: ov.universalIdeas.length > 0 ? ov.universalIdeas : ['dialogue_balance'],
      placeId: ov.placeId,
      tag: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'tag'),
      title: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'title'),
      sourceCite: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'sourceCite'),
      story: {
        junior: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'storyJunior'),
        explorer: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'storyExplorer'),
      },
      question: {
        junior: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'questionJunior'),
        explorer: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'questionExplorer'),
      },
      linkedSourceId: '',
    });
  }

  // 3. Sources & Glossary
  const sources: MatrixSourceItem[] = UNIFIED_SOURCES.map((s) => {
    const ov = publishedById[s.id];
    const builtIn: Record<string, EditorialFieldMap> = {
      he: sourceToFieldMap(s, 'he'),
      ar: sourceToFieldMap(s, 'ar'),
      en: sourceToFieldMap(s, 'en'),
    };
    catalogRecords.push({
      itemId: s.id,
      contentType: 'source',
      communityId: ov?.communityId ?? s.communityId,
      universalIdeas: ov?.universalIdeas ?? s.universalIdeas,
      placeId: ov?.placeId ?? s.placeId,
      accentHex: ov?.accentHex ?? '#D4A843',
      isCustom: false,
      builtInTranslations: builtIn,
      publishedOverride: ov,
      mergedTranslations: mergeTranslations(builtIn, ov),
    });
    if (!ov) return s;
    return {
      ...s,
      communityId: toHallCommunity(ov.communityId),
      universalIdeas: ov.universalIdeas.length > 0 ? ov.universalIdeas : s.universalIdeas,
      placeId: ov.placeId || s.placeId,
      stationTag: resolveField(ov, activeLang, fallbackLang, 'stationTag', s.stationTag),
      title: resolveField(ov, activeLang, fallbackLang, 'title', s.title),
      subtitle: resolveField(ov, activeLang, fallbackLang, 'subtitle', s.subtitle),
      description: {
        junior: resolveField(ov, activeLang, fallbackLang, 'descriptionJunior', s.description.junior),
        explorer: resolveField(ov, activeLang, fallbackLang, 'descriptionExplorer', s.description.explorer),
      },
      note: {
        junior: resolveField(ov, activeLang, fallbackLang, 'noteJunior', s.note.junior),
        explorer: resolveField(ov, activeLang, fallbackLang, 'noteExplorer', s.note.explorer),
      },
    };
  });

  const seenSourceIds = new Set<string>(sources.map((s) => s.id));
  for (const ov of publishedItems) {
    if (ov.contentType !== 'source' || !ov.isCustom) continue;
    if (!ov.itemId || seenSourceIds.has(ov.itemId)) continue;
    seenSourceIds.add(ov.itemId);
    catalogRecords.push({
      itemId: ov.itemId,
      contentType: 'source',
      communityId: ov.communityId,
      universalIdeas: ov.universalIdeas,
      placeId: ov.placeId,
      accentHex: ov.accentHex,
      isCustom: true,
      builtInTranslations: {},
      publishedOverride: ov,
      mergedTranslations: { ...ov.translations },
    });
    sources.push({
      id: ov.itemId,
      kind: 'source',
      communityId: toHallCommunity(ov.communityId),
      universalIdeas: ov.universalIdeas.length > 0 ? ov.universalIdeas : ['light_wisdom'],
      placeId: ov.placeId,
      stationTag: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'stationTag'),
      title: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'title'),
      subtitle: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'subtitle'),
      description: {
        junior: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'descriptionJunior'),
        explorer: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'descriptionExplorer'),
      },
      note: {
        junior: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'noteJunior'),
        explorer: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'noteExplorer'),
      },
    });
  }

  // 4. Missions (Unified + Extended Learning Missions)
  const missions: MatrixMissionItem[] = UNIFIED_MISSIONS.map((m) => {
    const ov = publishedById[m.id];
    const builtIn: Record<string, EditorialFieldMap> = {
      he: missionToFieldMap(m, 'he'),
      ar: missionToFieldMap(m, 'ar'),
      en: missionToFieldMap(m, 'en'),
    };
    catalogRecords.push({
      itemId: m.id,
      contentType: 'mission',
      communityId: ov?.communityId ?? m.communityId,
      universalIdeas: ov?.universalIdeas ?? m.universalIdeas,
      placeId: ov?.placeId ?? m.placeId,
      accentHex: ov?.accentHex ?? m.accentHex,
      isCustom: false,
      builtInTranslations: builtIn,
      publishedOverride: ov,
      mergedTranslations: mergeTranslations(builtIn, ov),
    });
    if (!ov) return m;
    return {
      ...m,
      accentHex: ov.accentHex || m.accentHex,
      communityId: ov.communityId === 'universal' ? 'universal' : toHallCommunity(ov.communityId),
      universalIdeas: ov.universalIdeas.length > 0 ? ov.universalIdeas : m.universalIdeas,
      placeId: ov.placeId || m.placeId,
      title: resolveField(ov, activeLang, fallbackLang, 'title', m.title),
      instruction: {
        junior: resolveField(ov, activeLang, fallbackLang, 'instructionJunior', m.instruction.junior),
        explorer: resolveField(ov, activeLang, fallbackLang, 'instructionExplorer', m.instruction.explorer),
      },
    };
  });

  const extendedMissions: ExtendedLearningMission[] = EXTENDED_LEARNING_MISSIONS.map((m) => {
    const ov = publishedById[m.id];
    const builtIn: Record<string, EditorialFieldMap> = {
      he: extMissionToFieldMap(m, 'he'),
      ar: extMissionToFieldMap(m, 'ar'),
      en: extMissionToFieldMap(m, 'en'),
    };
    catalogRecords.push({
      itemId: m.id,
      contentType: 'mission',
      communityId: ov?.communityId ?? m.communityId,
      universalIdeas: ov?.universalIdeas ?? m.universalIdeas,
      placeId: ov?.placeId ?? m.placeId,
      accentHex: ov?.accentHex ?? m.accentHex,
      isCustom: false,
      builtInTranslations: builtIn,
      publishedOverride: ov,
      mergedTranslations: mergeTranslations(builtIn, ov),
    });
    if (!ov) return m;

    const parseSteps = (lang: LanguageCode): string[] => {
      const targetLang =
        !(CORE_LANG_CODES as readonly string[]).includes(activeLang) && lang === fallbackLang
          ? activeLang
          : lang;
      const raw = ov.translations[targetLang]?.stepsText ?? ov.translations[lang]?.stepsText;
      if (!raw || !raw.trim()) return m.steps[lang];
      return raw
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
    };

    return {
      ...m,
      accentHex: ov.accentHex || m.accentHex,
      communityId: ov.communityId === 'universal' ? 'universal' : toHallCommunity(ov.communityId),
      universalIdeas: ov.universalIdeas.length > 0 ? ov.universalIdeas : m.universalIdeas,
      placeId: ov.placeId || m.placeId,
      title: resolveField(ov, activeLang, fallbackLang, 'title', m.title),
      encouragementNote: resolveField(
        ov,
        activeLang,
        fallbackLang,
        'encouragementNote',
        m.encouragementNote,
      ),
      steps: {
        he: parseSteps('he'),
        ar: parseSteps('ar'),
        en: parseSteps('en'),
      },
    };
  });

  const seenMissionIds = new Set<string>([
    ...missions.map((m) => m.id),
    ...extendedMissions.map((m) => m.id),
  ]);
  for (const ov of publishedItems) {
    if (ov.contentType !== 'mission' || !ov.isCustom) continue;
    if (!ov.itemId || seenMissionIds.has(ov.itemId)) continue;
    seenMissionIds.add(ov.itemId);
    catalogRecords.push({
      itemId: ov.itemId,
      contentType: 'mission',
      communityId: ov.communityId,
      universalIdeas: ov.universalIdeas,
      placeId: ov.placeId,
      accentHex: ov.accentHex,
      isCustom: true,
      builtInTranslations: {},
      publishedOverride: ov,
      mergedTranslations: { ...ov.translations },
    });
    missions.push({
      id: ov.itemId,
      missionType: 'symbol',
      communityId: ov.communityId === 'universal' ? 'universal' : toHallCommunity(ov.communityId),
      universalIdeas: ov.universalIdeas.length > 0 ? ov.universalIdeas : ['peace_unity'],
      placeId: ov.placeId,
      title: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'title'),
      instruction: {
        junior: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'instructionJunior'),
        explorer: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'instructionExplorer'),
      },
      accentHex: ov.accentHex,
    });
  }

  // 5. Characters
  const characters: MatrixCharacterItem[] = UNIFIED_CHARACTERS.map((ch) => {
    const ov = publishedById[ch.id];
    const builtIn: Record<string, EditorialFieldMap> = {
      he: characterToFieldMap(ch, 'he'),
      ar: characterToFieldMap(ch, 'ar'),
      en: characterToFieldMap(ch, 'en'),
    };
    catalogRecords.push({
      itemId: ch.id,
      contentType: 'character',
      communityId: ov?.communityId ?? ch.communityId,
      universalIdeas: ov?.universalIdeas ?? ch.universalIdeas,
      placeId: ov?.placeId ?? ch.placeId,
      accentHex: ov?.accentHex ?? ch.accentHex,
      isCustom: false,
      builtInTranslations: builtIn,
      publishedOverride: ov,
      mergedTranslations: mergeTranslations(builtIn, ov),
    });
    if (!ov) return ch;
    return {
      ...ch,
      accentHex: ov.accentHex || ch.accentHex,
      communityId: toHallCommunity(ov.communityId),
      universalIdeas: ov.universalIdeas.length > 0 ? ov.universalIdeas : ch.universalIdeas,
      placeId: ov.placeId || ch.placeId,
      name: resolveField(ov, activeLang, fallbackLang, 'name', ch.name),
      role: resolveField(ov, activeLang, fallbackLang, 'role', ch.role),
      period: resolveField(ov, activeLang, fallbackLang, 'period', ch.period),
      summary: {
        junior: resolveField(ov, activeLang, fallbackLang, 'summaryJunior', ch.summary.junior),
        explorer: resolveField(ov, activeLang, fallbackLang, 'summaryExplorer', ch.summary.explorer),
      },
      learningFocus: {
        junior: resolveField(ov, activeLang, fallbackLang, 'learningFocusJunior', ch.learningFocus.junior),
        explorer: resolveField(ov, activeLang, fallbackLang, 'learningFocusExplorer', ch.learningFocus.explorer),
      },
      dialoguePrompt: {
        junior: resolveField(ov, activeLang, fallbackLang, 'dialoguePromptJunior', ch.dialoguePrompt.junior),
        explorer: resolveField(ov, activeLang, fallbackLang, 'dialoguePromptExplorer', ch.dialoguePrompt.explorer),
      },
      attireNote: resolveField(ov, activeLang, fallbackLang, 'attireNote', ch.attireNote),
      ethicalNote: resolveField(ov, activeLang, fallbackLang, 'ethicalNote', ch.ethicalNote),
    };
  });

  const seenCharacterIds = new Set<string>(characters.map((c) => c.id));
  for (const ov of publishedItems) {
    if (ov.contentType !== 'character' || !ov.isCustom) continue;
    if (!ov.itemId || seenCharacterIds.has(ov.itemId)) continue;
    seenCharacterIds.add(ov.itemId);
    catalogRecords.push({
      itemId: ov.itemId,
      contentType: 'character',
      communityId: ov.communityId,
      universalIdeas: ov.universalIdeas,
      placeId: ov.placeId,
      accentHex: ov.accentHex,
      isCustom: true,
      builtInTranslations: {},
      publishedOverride: ov,
      mergedTranslations: { ...ov.translations },
    });
    characters.push({
      id: ov.itemId,
      originKind: 'compendium',
      representationType: 'community',
      communityId: toHallCommunity(ov.communityId),
      universalIdeas: ov.universalIdeas.length > 0 ? ov.universalIdeas : ['diversity'],
      placeId: ov.placeId,
      accentHex: ov.accentHex,
      name: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'name'),
      role: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'role'),
      period: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'period'),
      summary: {
        junior: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'summaryJunior'),
        explorer: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'summaryExplorer'),
      },
      learningFocus: {
        junior: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'learningFocusJunior'),
        explorer: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'learningFocusExplorer'),
      },
      attireNote: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'attireNote'),
      ethicalNote: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'ethicalNote'),
      dialoguePrompt: {
        junior: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'dialoguePromptJunior'),
        explorer: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'dialoguePromptExplorer'),
      },
      musicCueLabel: { he: 'צליל קהילתי', ar: 'نغمة مجتمعية', en: 'Community Cue' },
    });
  }

  // 6. Timeline Milestones + Dual Learning Cues
  const timelineCueOverrides: Record<string, TimelineDualLearningCue> = {};
  const timelineMilestones: TimelineMilestone[] = TIMELINE_MILESTONES.map((m) => {
    const ov = publishedById[m.id];
    const baseCue = getTimelineLearningCue(m.id);
    const builtIn: Record<string, EditorialFieldMap> = {
      he: timelineToFieldMap(m, 'he'),
      ar: timelineToFieldMap(m, 'ar'),
      en: timelineToFieldMap(m, 'en'),
    };
    catalogRecords.push({
      itemId: m.id,
      contentType: 'timeline',
      communityId: ov?.communityId ?? m.communityId,
      universalIdeas:
        ov?.universalIdeas ??
        ((m.universalIdeas?.length ? m.universalIdeas : ['diversity', 'peace_unity']) as UniversalIdeaId[]),
      placeId: ov?.placeId ?? ((m.placeId as PlaceId | undefined) ?? 'hall_of_communities'),
      accentHex: ov?.accentHex ?? '#D4A843',
      isCustom: false,
      builtInTranslations: builtIn,
      publishedOverride: ov,
      mergedTranslations: mergeTranslations(builtIn, ov),
    });
    if (!ov) return m;

    timelineCueOverrides[m.id] = {
      somaticConceptId: baseCue.somaticConceptId,
      unifyingValue: resolveField(ov, activeLang, fallbackLang, 'unifyingValue', baseCue.unifyingValue),
      embodiedCue: {
        junior: resolveField(ov, activeLang, fallbackLang, 'embodiedCueJunior', baseCue.embodiedCue.junior),
        explorer: resolveField(ov, activeLang, fallbackLang, 'embodiedCueExplorer', baseCue.embodiedCue.explorer),
      },
      dialoguePrompt: {
        junior: resolveField(ov, activeLang, fallbackLang, 'dialoguePromptJunior', baseCue.dialoguePrompt.junior),
        explorer: resolveField(ov, activeLang, fallbackLang, 'dialoguePromptExplorer', baseCue.dialoguePrompt.explorer),
      },
    };

    return {
      ...m,
      yearLabel: resolveField(ov, activeLang, fallbackLang, 'yearLabel', m.yearLabel),
      title: resolveField(ov, activeLang, fallbackLang, 'title', m.title),
      description: resolveField(ov, activeLang, fallbackLang, 'description', m.description),
    };
  });

  const parseYearSortFromLabel = (label: string, fallback: number): number => {
    const trimmed = label.trim();
    if (!trimmed) return fallback;
    const isBce = /(?:לפנה["״']?ס|\bbce\b|\bbc\b|ق\.?\s*م)/i.test(trimmed);
    const signedMatch = trimmed.match(/([+-])\s*(\d{1,4})/);
    if (signedMatch) {
      const val = Number(signedMatch[2]);
      if (Number.isFinite(val)) return signedMatch[1] === '-' ? -Math.abs(val) : Math.abs(val);
    }
    const numMatch = trimmed.match(/(\d{1,4})/);
    if (numMatch) {
      const val = Number(numMatch[1]);
      if (Number.isFinite(val)) return isBce ? -Math.abs(val) : Math.abs(val);
    }
    return fallback;
  };

  const seenTimelineIds = new Set<string>(timelineMilestones.map((m) => m.id));
  for (const ov of publishedItems) {
    if (ov.contentType !== 'timeline' || !ov.isCustom) continue;
    if (!ov.itemId || seenTimelineIds.has(ov.itemId)) continue;
    seenTimelineIds.add(ov.itemId);
    catalogRecords.push({
      itemId: ov.itemId,
      contentType: 'timeline',
      communityId: ov.communityId,
      universalIdeas: ov.universalIdeas,
      placeId: ov.placeId,
      accentHex: ov.accentHex,
      isCustom: true,
      builtInTranslations: {},
      publishedOverride: ov,
      mergedTranslations: { ...ov.translations },
    });
    const yearLabelLocalized = buildCustomLocalizedText(
      ov.translations,
      activeLang,
      fallbackLang,
      'yearLabel',
    );
    const parsedYearSort = parseYearSortFromLabel(
      yearLabelLocalized.en || yearLabelLocalized.he || yearLabelLocalized.ar,
      2025,
    );
    const inferredEra: TimelineMilestone['era'] =
      parsedYearSort < 0
        ? 'bce'
        : parsedYearSort < 1700
          ? 'byzantine_islamic'
          : 'modern';
    const customMilestone: TimelineMilestone = {
      id: ov.itemId,
      era: inferredEra,
      yearSort: parsedYearSort,
      yearLabel: yearLabelLocalized,
      communityId: (ov.communityId === 'universal' ? 'judaism' : ov.communityId) as CommunityId,
      placeId: ov.placeId,
      universalIdeas: ov.universalIdeas,
      title: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'title'),
      description: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'description'),
    };
    timelineMilestones.push(customMilestone);
    timelineCueOverrides[ov.itemId] = {
      somaticConceptId: 'som_attunement',
      unifyingValue: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'unifyingValue'),
      embodiedCue: {
        junior: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'embodiedCueJunior'),
        explorer: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'embodiedCueExplorer'),
      },
      dialoguePrompt: {
        junior: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'dialoguePromptJunior'),
        explorer: buildCustomLocalizedText(ov.translations, activeLang, fallbackLang, 'dialoguePromptExplorer'),
      },
    };
  }

  timelineMilestones.sort((a, b) => a.yearSort - b.yearSort);

  // Rebuild matrix overview rows dynamically from live merged datasets
  const matrixRows: MatrixOverviewRow[] = [
    ...sources.map<MatrixOverviewRow>((s) => ({
      id: s.id,
      entityId: s.id,
      entityType: s.kind,
      explorerTab: 'sources',
      communityId: s.communityId,
      universalIdeas: s.universalIdeas,
      placeId: s.placeId,
      title: s.title,
      summary: s.description,
      accentHex: '#D4A843',
      linkedSourceId: s.id,
    })),
    ...characters.map<MatrixOverviewRow>((c) => ({
      id: c.id,
      entityId: c.id,
      entityType: 'character',
      explorerTab: 'characters',
      communityId: c.communityId,
      universalIdeas: c.universalIdeas,
      placeId: c.placeId,
      title: c.name,
      summary: c.summary,
      accentHex: c.accentHex,
    })),
    ...dialogueCards.map<MatrixOverviewRow>((d) => ({
      id: d.id,
      entityId: d.id,
      entityType: 'dialogue',
      explorerTab: 'dialogue',
      communityId: d.communityId,
      universalIdeas: d.universalIdeas,
      placeId: d.placeId,
      title: d.title,
      summary: d.question,
      accentHex: '#38BDF8',
      linkedSourceId: d.linkedSourceId,
    })),
    ...missions.map<MatrixOverviewRow>((m) => ({
      id: m.id,
      entityId: m.id,
      entityType: 'mission',
      explorerTab: 'map',
      communityId: m.communityId,
      universalIdeas: m.universalIdeas,
      placeId: m.placeId,
      title: m.title,
      summary: m.instruction,
      accentHex: m.accentHex,
    })),
  ];

  return {
    languages,
    somaticConcepts,
    extendedMissions,
    sources,
    characters,
    dialogueCards,
    missions,
    matrixRows: matrixRows.length > 0 ? matrixRows : [...CONTENT_MATRIX_ROWS],
    timelineMilestones,
    timelineCueOverrides,
    catalogRecords,
    publishedById,
  };
}
