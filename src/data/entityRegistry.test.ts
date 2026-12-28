import { describe, expect, it } from 'vitest';
import { buildLiveContentBundle } from '../backoffice/contentAdapter';
import type { BackofficeLanguage, PublishedContentItem } from '../backoffice/types';
import { complexityBandToLegacyTier } from '../game/complexity';
import { RESPECT_CHECK_QUESTIONS } from '../game/respectCheck';
import { resolveLocalizedWithCefr } from '../i18n/englishLevelContent';
import { THREE_FAITHS_STATIONS, WELCOME_CARDS_I18N } from '../i18n/translations';
import type { ComplexityBand, EnglishCefrLevel, LanguageCode } from '../types';
import { BIBLICAL_CHARACTERS } from './biblicalCharacters';
import {
  COMPENDIUM_CHARACTERS,
  FABRIC_OF_LIGHT_STONES,
  HALL_COMMUNITIES,
} from './communitiesAndCharacters';
import { RIDDLES, STATIONS } from './content';
import {
  CONTENT_MATRIX_ROWS,
  UNIFIED_CHARACTERS,
  UNIFIED_MISSIONS,
  stationToPlace,
} from './contentMatrix';
import { UNIFIED_DIALOGUE_CARDS } from './contentMatrixDialogue';
import { UNIFIED_SOURCES } from './contentMatrixSources';
import {
  PLACES_CATALOG,
  UNIVERSAL_IDEAS,
  isVisibleForBand,
  pickAgeText,
  pickBandText,
} from './contentMatrixTypes';
import {
  EXTENDED_LEARNING_MISSIONS,
  SOMATIC_CONCEPTS,
  TIMELINE_DUAL_LEARNING_CUES,
  pickSomaticAgeText,
} from './embodiedMatrix';
import {
  CANONICAL_CHARACTER_ENTITIES,
  CANONICAL_ENTITIES,
  CANONICAL_EVENT_ENTITIES,
  CANONICAL_IDEA_ENTITIES,
  CANONICAL_PLACE_ENTITIES,
  auditEntityIdentityIntegrity,
  getEntityByCanonicalId,
  resolveCanonicalCharacterId,
  resolveCanonicalEventId,
  resolveCanonicalIdeaId,
  resolveCanonicalPlaceId,
} from './entityRegistry';
import { HERITAGE_LINKS } from './heritageLinks';
import {
  HISTORICAL_FIGURES_18,
  HISTORICAL_UNIVERSAL_THEMES,
} from './historicalFigures18';
import {
  COMMUNITY_SYMBOL_MISSIONS,
  SANCTUARY_SUB_STATIONS,
  TIMELINE_MILESTONES,
  VIRTUE_STATIONS,
} from './newContent';

function assertUniqueIds(label: string, ids: string[]) {
  expect(ids.length, `${label} should not be empty`).toBeGreaterThan(0);
  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const id of ids) {
    expect(id.trim().length, `${label} contains blank id`).toBeGreaterThan(0);
    if (seen.has(id)) duplicates.push(id);
    seen.add(id);
  }
  expect(duplicates, `${label} contains duplicate ids`).toEqual([]);
}

describe('Canonical Entity Identity Registry (Characters, Places, Events, Ideas)', () => {
  it('passes full registry integrity audit with zero collisions or broken links', () => {
    const result = auditEntityIdentityIntegrity();
    expect(result.errors).toEqual([]);
    expect(result.ok).toBe(true);
    expect(result.counts.character).toBe(UNIFIED_CHARACTERS.length);
    expect(result.counts.place).toBe(
      PLACES_CATALOG.length + HALL_COMMUNITIES.length + Object.values(HERITAGE_LINKS).length,
    );
    expect(result.counts.event).toBe(
      TIMELINE_MILESTONES.length +
        UNIFIED_DIALOGUE_CARDS.length +
        UNIFIED_MISSIONS.length +
        EXTENDED_LEARNING_MISSIONS.length +
        WELCOME_CARDS_I18N.length +
        RIDDLES.length +
        RESPECT_CHECK_QUESTIONS.length,
    );
    expect(result.counts.idea).toBe(
      UNIVERSAL_IDEAS.length +
        HISTORICAL_UNIVERSAL_THEMES.length +
        SOMATIC_CONCEPTS.length +
        FABRIC_OF_LIGHT_STONES.length +
        VIRTUE_STATIONS.length,
    );
  });

  it('guarantees unique IDs inside every character, place, event, idea, and sub-object collection', () => {
    assertUniqueIds('CANONICAL_ENTITIES', CANONICAL_ENTITIES.map((e) => e.canonicalId));
    assertUniqueIds('CHARACTERS', CANONICAL_CHARACTER_ENTITIES.map((e) => e.id));
    assertUniqueIds('PLACES', CANONICAL_PLACE_ENTITIES.map((e) => e.id));
    assertUniqueIds('EVENTS', CANONICAL_EVENT_ENTITIES.map((e) => e.id));
    assertUniqueIds('IDEAS', CANONICAL_IDEA_ENTITIES.map((e) => e.id));

    assertUniqueIds('HISTORICAL_FIGURES_18', HISTORICAL_FIGURES_18.map((f) => f.id));
    assertUniqueIds('BIBLICAL_CHARACTERS', BIBLICAL_CHARACTERS.map((b) => b.id));
    assertUniqueIds('COMPENDIUM_CHARACTERS', COMPENDIUM_CHARACTERS.map((c) => c.id));
    assertUniqueIds('HALL_COMMUNITIES', HALL_COMMUNITIES.map((c) => c.id));
    assertUniqueIds('UNIFIED_SOURCES', UNIFIED_SOURCES.map((s) => s.id));
    assertUniqueIds('UNIFIED_DIALOGUE_CARDS', UNIFIED_DIALOGUE_CARDS.map((d) => d.id));
    assertUniqueIds('UNIFIED_MISSIONS', UNIFIED_MISSIONS.map((m) => m.id));
    assertUniqueIds('EXTENDED_LEARNING_MISSIONS', EXTENDED_LEARNING_MISSIONS.map((m) => m.id));
    assertUniqueIds('TIMELINE_MILESTONES', TIMELINE_MILESTONES.map((t) => t.id));
    assertUniqueIds('RIDDLES', RIDDLES.map((r) => r.id));
    assertUniqueIds('STATIONS', STATIONS.map((s) => s.entityId ?? String(s.id)));
    assertUniqueIds('THREE_FAITHS_STATIONS', THREE_FAITHS_STATIONS.map((s) => s.id));
    assertUniqueIds('SANCTUARY_SUB_STATIONS', SANCTUARY_SUB_STATIONS.map((s) => s.id));
    assertUniqueIds('COMMUNITY_SYMBOL_MISSIONS', COMMUNITY_SYMBOL_MISSIONS.map((s) => s.id));
    assertUniqueIds('VIRTUE_STATIONS', VIRTUE_STATIONS.map((v) => v.id));
    assertUniqueIds('RESPECT_CHECK_QUESTIONS', RESPECT_CHECK_QUESTIONS.map((q) => q.id));
    assertUniqueIds('CONTENT_MATRIX_ROWS', CONTENT_MATRIX_ROWS.map((r) => r.id));
    assertUniqueIds('CONTENT_MATRIX_ROW_ENTITIES', CONTENT_MATRIX_ROWS.map((r) => r.entityId));

    // Verify option IDs inside every multi-choice challenge are unique per tier
    for (const st of THREE_FAITHS_STATIONS) {
      assertUniqueIds(`station:${st.id}:junior:options`, st.challenges.junior.options.map((o) => o.id));
      assertUniqueIds(`station:${st.id}:explorer:options`, st.challenges.explorer.options.map((o) => o.id));
    }
    for (const sub of SANCTUARY_SUB_STATIONS) {
      assertUniqueIds(`sub:${sub.id}:junior:options`, sub.challenges.junior.options.map((o) => o.id));
      assertUniqueIds(`sub:${sub.id}:explorer:options`, sub.challenges.explorer.options.map((o) => o.id));
    }
    for (const v of VIRTUE_STATIONS) {
      assertUniqueIds(`virtue:${v.id}:junior:options`, v.challenges.junior.options.map((o) => o.id));
      assertUniqueIds(`virtue:${v.id}:explorer:options`, v.challenges.explorer.options.map((o) => o.id));
    }
    for (const sym of COMMUNITY_SYMBOL_MISSIONS) {
      assertUniqueIds(`sym:${sym.id}:junior:options`, sym.challenges.junior.options.map((o) => o.id));
      assertUniqueIds(`sym:${sym.id}:explorer:options`, sym.challenges.explorer.options.map((o) => o.id));
    }
    for (const q of RESPECT_CHECK_QUESTIONS) {
      assertUniqueIds(`respect:${q.id}:options`, q.options.map((o) => o.id));
    }
  });

  it('resolves aliases and cross-category IDs cleanly without collisions', () => {
    // Biblical & Hall representative character aliases
    expect(resolveCanonicalCharacterId('solomon')).toBe('bib_solomon');
    expect(resolveCanonicalCharacterId('bib_solomon')).toBe('bib_solomon');
    expect(resolveCanonicalCharacterId('rep_judaism')).toBe('hall_rep_judaism');
    expect(resolveCanonicalCharacterId('hall_rep_judaism')).toBe('hall_rep_judaism');
    expect(resolveCanonicalCharacterId('h18_moses')).toBe('h18_moses');

    // Sanctuary station-to-place mapping (especially nabi_shuayb_covenant -> nabi_shuayb)
    expect(stationToPlace('nabi_shuayb_covenant')).toBe('nabi_shuayb');
    expect(resolveCanonicalPlaceId('nabi_shuayb_covenant')).toBe('nabi_shuayb');
    expect(resolveCanonicalPlaceId('nabi_shuayb')).toBe('nabi_shuayb');
    expect(resolveCanonicalPlaceId('temple_mount')).toBe('temple_mount');

    // Event & Idea canonical lookup without `diversity` collision
    expect(resolveCanonicalEventId('tl_dome_of_rock')).toBe('tl_dome_of_rock');
    expect(resolveCanonicalEventId('riddle_1')).toBe('riddle_1');
    expect(resolveCanonicalIdeaId('diversity')).toBe('diversity');
    expect(resolveCanonicalIdeaId('virtue_diversity')).toBe('virtue_diversity');
    expect(getEntityByCanonicalId('idea:diversity')?.subKind).toBe('universal_idea');
    expect(getEntityByCanonicalId('idea:virtue_diversity')?.subKind).toBe('virtue');
  });

  it('preserves exact identical entity IDs across all languages (he, ar, en, and custom backoffice language fr)', () => {
    const frenchLang: BackofficeLanguage = {
      code: 'fr',
      nativeName: 'Français',
      englishName: 'French',
      shortLabel: 'FR',
      direction: 'ltr',
      fallbackLang: 'en',
      enabledInApp: true,
      enabledForEditing: true,
    };

    const customOverrides: PublishedContentItem[] = [
      {
        itemId: 'custom_char_test',
        contentType: 'character',
        communityId: 'judaism',
        universalIdeas: ['light_wisdom'],
        placeId: 'temple_mount',
        accentHex: '#D4A843',
        isCustom: true,
        lastEditedLanguage: 'fr',
        version: 1,
        updatedByUid: 'uid-test',
        updatedByName: 'Test Admin',
        createdAtMs: 1700000000000,
        updatedAtMs: 1700000001000,
        translations: {
          he: { name: 'דמות לדוגמה', role: 'מספר סיפורים', period: 'הווה', summaryJunior: 'קצר', summaryExplorer: 'מלא' },
          ar: { name: 'شخصية مثال', role: 'راوي', period: 'الحاضر', summaryJunior: 'قصير', summaryExplorer: 'كامل' },
          en: { name: 'Sample Figure', role: 'Storyteller', period: 'Present', summaryJunior: 'Short', summaryExplorer: 'Full' },
          fr: { name: 'Figure Exemple', role: 'Conteur', period: 'Présent', summaryJunior: 'Court', summaryExplorer: 'Complet' },
        },
      },
      // Attempt to inject a duplicate built-in character ID — must be ignored by duplicate guard
      {
        itemId: 'h18_moses',
        contentType: 'character',
        communityId: 'judaism',
        universalIdeas: ['covenant_trust'],
        placeId: 'temple_mount',
        accentHex: '#D4A843',
        isCustom: true,
        lastEditedLanguage: 'he',
        version: 1,
        updatedByUid: 'uid-test',
        updatedByName: 'Test Admin',
        createdAtMs: 1700000000000,
        updatedAtMs: 1700000001000,
        translations: {
          he: { name: 'כפילות' },
        },
      },
    ];

    const bundleHe = buildLiveContentBundle([frenchLang], customOverrides, 'he');
    const bundleAr = buildLiveContentBundle([frenchLang], customOverrides, 'ar');
    const bundleEn = buildLiveContentBundle([frenchLang], customOverrides, 'en');
    const bundleFr = buildLiveContentBundle([frenchLang], customOverrides, 'fr');

    const bundles = [bundleHe, bundleAr, bundleEn, bundleFr];

    for (const bundle of bundles) {
      // Duplicate custom character `h18_moses` must not create a second entry
      expect(bundle.characters.filter((c) => c.id === 'h18_moses')).toHaveLength(1);
      expect(bundle.characters.some((c) => c.id === 'custom_char_test')).toBe(true);

      expect(bundle.characters.map((c) => c.id)).toEqual(bundleHe.characters.map((c) => c.id));
      expect(bundle.sources.map((s) => s.id)).toEqual(bundleHe.sources.map((s) => s.id));
      expect(bundle.dialogueCards.map((d) => d.id)).toEqual(bundleHe.dialogueCards.map((d) => d.id));
      expect(bundle.missions.map((m) => m.id)).toEqual(bundleHe.missions.map((m) => m.id));
      expect(bundle.extendedMissions.map((m) => m.id)).toEqual(bundleHe.extendedMissions.map((m) => m.id));
      expect(bundle.somaticConcepts.map((s) => s.id)).toEqual(bundleHe.somaticConcepts.map((s) => s.id));
      expect(bundle.timelineMilestones.map((t) => t.id)).toEqual(bundleHe.timelineMilestones.map((t) => t.id));
      expect(bundle.matrixRows.map((r) => r.entityId)).toEqual(bundleHe.matrixRows.map((r) => r.entityId));
    }
  });

  it('preserves every object ID across all age bands (under_9, 9_14, 14_plus) and English CEFR levels (A1–C1)', () => {
    const langs: LanguageCode[] = ['he', 'ar', 'en'];
    const bands: ComplexityBand[] = ['under_9', '9_14', '14_plus'];
    const cefrLevels: EnglishCefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

    for (const band of bands) {
      const tier = complexityBandToLegacyTier(band);
      for (const lang of langs) {
        // Characters keep exact IDs & non-empty summaries
        for (const ch of UNIFIED_CHARACTERS) {
          expect(resolveCanonicalCharacterId(ch.id)).toBe(ch.id);
          expect(pickAgeText(ch.summary, lang, tier).trim().length).toBeGreaterThan(0);
        }
        // Dialogue cards keep exact IDs & non-empty stories/questions
        for (const dc of UNIFIED_DIALOGUE_CARDS) {
          expect(resolveCanonicalEventId(dc.id)).toBe(dc.id);
          expect(pickAgeText(dc.story, lang, tier).trim().length).toBeGreaterThan(0);
          expect(pickAgeText(dc.question, lang, tier).trim().length).toBeGreaterThan(0);
        }
        // Missions keep exact IDs & non-empty instructions
        for (const ms of UNIFIED_MISSIONS) {
          expect(resolveCanonicalEventId(ms.id)).toBe(ms.id);
          expect(pickAgeText(ms.instruction, lang, tier).trim().length).toBeGreaterThan(0);
        }
        // Somatic concepts (ideas) keep exact IDs & non-empty activities
        for (const som of SOMATIC_CONCEPTS) {
          expect(resolveCanonicalIdeaId(som.id)).toBe(som.id);
          expect(pickSomaticAgeText(som.activity, lang, tier).trim().length).toBeGreaterThan(0);
        }
        // Universal ideas keep exact IDs & non-empty hints
        for (const idea of UNIVERSAL_IDEAS) {
          expect(resolveCanonicalIdeaId(idea.id)).toBe(idea.id);
          expect(pickAgeText(idea.shortHint, lang, tier).trim().length).toBeGreaterThan(0);
        }
      }
    }

    // English CEFR adaptations resolve non-empty text for the same canonical station/milestone IDs
    for (const cefr of cefrLevels) {
      for (const st of THREE_FAITHS_STATIONS) {
        expect(resolveCanonicalPlaceId(st.id)).toBe(stationToPlace(st.id));
        expect(resolveLocalizedWithCefr(st.narrative, 'en', cefr, 'explorer').trim().length).toBeGreaterThan(0);
      }
      for (const tl of TIMELINE_MILESTONES) {
        expect(resolveCanonicalEventId(tl.id)).toBe(tl.id);
        expect(resolveLocalizedWithCefr(tl.description, 'en', cefr, 'explorer').trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('maintains 3-tier age depth and chronological integrity across the unified timeline, library, and dialogue cards', () => {
    const langs: LanguageCode[] = ['he', 'ar', 'en'];

    // 1. Timeline milestones are strictly sorted ascending by yearSort and have 3-tier depth + dedicated cues
    expect(TIMELINE_MILESTONES.length).toBeGreaterThanOrEqual(25);
    for (let i = 1; i < TIMELINE_MILESTONES.length; i += 1) {
      expect(
        TIMELINE_MILESTONES[i].yearSort,
        `${TIMELINE_MILESTONES[i].id} should be chronologically >= ${TIMELINE_MILESTONES[i - 1].id}`,
      ).toBeGreaterThanOrEqual(TIMELINE_MILESTONES[i - 1].yearSort);
    }

    for (const tl of TIMELINE_MILESTONES) {
      expect(TIMELINE_DUAL_LEARNING_CUES[tl.id], `Missing learning cue for ${tl.id}`).toBeDefined();
      for (const lang of langs) {
        expect(tl.juniorDescription?.[lang]?.trim().length, `Missing juniorDescription for ${tl.id}:${lang}`).toBeGreaterThan(0);
        expect(tl.description[lang].trim().length, `Missing description for ${tl.id}:${lang}`).toBeGreaterThan(0);
        expect(tl.deepDescription?.[lang]?.trim().length, `Missing deepDescription for ${tl.id}:${lang}`).toBeGreaterThan(0);
        expect(tl.parallelContext?.[lang]?.trim().length, `Missing parallelContext for ${tl.id}:${lang}`).toBeGreaterThan(0);
        // 3 tiers should deliver distinct age-calibrated copy
        expect(tl.juniorDescription?.[lang]).not.toBe(tl.deepDescription?.[lang]);
      }
    }

    // 2. Unified comparative library sources & glossary cards deliver distinct 3-tier texts via pickBandText
    const unifiedSourceIds = [
      'src_unified_spatial_dialogue',
      'src_medieval_philosophy_bridge',
      'src_councils_and_status_quo',
      'src_minority_communities_mosaic',
      'src_tradition_vs_research_method',
      'gl_unified_pact_of_umar',
      'gl_unified_golden_age_bridge',
      'gl_unified_samaritan_covenant',
      'gl_unified_modern_coexistence',
    ];
    for (const srcId of unifiedSourceIds) {
      const item = UNIFIED_SOURCES.find((s) => s.id === srcId);
      expect(item, `Missing unified source ${srcId}`).toBeDefined();
      if (!item) continue;
      for (const lang of langs) {
        const u9 = pickBandText(item.description, lang, 'under_9');
        const mid = pickBandText(item.description, lang, '9_14');
        const plus = pickBandText(item.description, lang, '14_plus');
        expect(u9.trim().length).toBeGreaterThan(0);
        expect(mid.trim().length).toBeGreaterThan(0);
        expect(plus.trim().length).toBeGreaterThan(0);
        expect(u9).not.toBe(mid);
        expect(mid).not.toBe(plus);
      }
    }

    // 3. Unified dialogue cards deliver distinct 3-tier stories and questions and link to real sources
    const unifiedDialogueIds = [
      'dc_unified_shared_skyline',
      'dc_unified_philosophers_table',
      'dc_unified_keys_and_covenants',
      'dc_unified_memory_and_history',
    ];
    for (const cardId of unifiedDialogueIds) {
      const card = UNIFIED_DIALOGUE_CARDS.find((d) => d.id === cardId);
      expect(card, `Missing unified dialogue card ${cardId}`).toBeDefined();
      if (!card) continue;
      expect(resolveCanonicalEventId(card.id)).toBe(card.id);
      expect(UNIFIED_SOURCES.some((s) => s.id === card.linkedSourceId)).toBe(true);
      for (const lang of langs) {
        const u9 = pickBandText(card.story, lang, 'under_9');
        const mid = pickBandText(card.story, lang, '9_14');
        const plus = pickBandText(card.story, lang, '14_plus');
        expect(u9).not.toBe(mid);
        expect(mid).not.toBe(plus);
      }
    }

    // 4. minBand gating hides 9_14+ items from under_9 while showing them for 9_14 and 14_plus
    expect(isVisibleForBand(undefined, 'under_9')).toBe(true);
    expect(isVisibleForBand('9_14', 'under_9')).toBe(false);
    expect(isVisibleForBand('9_14', '9_14')).toBe(true);
    expect(isVisibleForBand('9_14', '14_plus')).toBe(true);
    expect(isVisibleForBand('14_plus', '9_14')).toBe(false);
    expect(isVisibleForBand('14_plus', '14_plus')).toBe(true);
  });
});
