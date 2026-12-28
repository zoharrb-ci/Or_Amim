import { describe, expect, it } from 'vitest';
import {
  COMPENDIUM_CHARACTERS,
  FABRIC_OF_LIGHT_STONES,
  HALL_COMMUNITIES,
} from '../data/communitiesAndCharacters';
import {
  COMMUNITY_SYMBOL_MISSIONS,
  SANCTUARY_SUB_STATIONS,
  TIMELINE_MILESTONES,
  VIRTUE_STATIONS,
} from '../data/newContent';
import { THREE_FAITHS_STATIONS } from '../i18n/translations';
import {
  applyStationCompletion,
  applySubStationCompletion,
  applySymbolMissionCompletion,
  applyVirtueCompletion,
  createInitialThreeFaithsState,
  getDomeRingStates,
  getNextThreeFaithsTarget,
  isIntegrationGateUnlocked,
  migrateSessionState,
} from './progression';
import { evaluateRespectCheck, RESPECT_CHECK_QUESTIONS } from './respectCheck';

describe('Three Faiths + Druze Covenant progression & RespectCheck rules', () => {
  it('keeps integration gate locked until at least 3 stations are completed', () => {
    let state = createInitialThreeFaithsState('he', 'junior');

    state = applyStationCompletion(state, 'temple_mount', '  הקשבה  ', 1700000000001);
    expect(state.completedStations).toEqual(['temple_mount']);
    expect(state.collectedTokens).toEqual(['stone_of_unity']);
    expect(state.integrationGateUnlocked).toBe(false);
    expect(state.journalEntries[0]?.text).toBe('הקשבה');

    state = applyStationCompletion(state, 'dome_of_the_rock', undefined, 1700000000002);
    expect(state.integrationGateUnlocked).toBe(false);
    expect(state.journalEntries).toHaveLength(1);

    state = applyStationCompletion(
      state,
      'church_of_the_holy_sepulchre',
      'אור לכולם',
      1700000000003,
    );
    expect(state.completedStations).toHaveLength(3);
    expect(state.collectedTokens).toEqual([
      'stone_of_unity',
      'dome_of_light',
      'candle_of_hope',
    ]);
    expect(state.integrationGateUnlocked).toBe(true);
    expect(state.phase).toBe('INTEGRATION_GATE_READY');
  });

  it('unlocks integration gate when 3 stations include nabi_shuayb_covenant and RespectCheck passes', () => {
    let state = createInitialThreeFaithsState('he', 'explorer');
    state = applyStationCompletion(state, 'temple_mount', 'זיכרון ודיאלוג', 1);
    state = applyStationCompletion(state, 'nabi_shuayb_covenant', 'כבוד לאירוח ולגבולות', 2);
    expect(state.collectedTokens).toEqual(['stone_of_unity', 'stone_of_covenant']);
    expect(state.integrationGateUnlocked).toBe(false);

    state = applyStationCompletion(state, 'dome_of_the_rock', 'אור משותף', 3);
    expect(state.completedStations).toHaveLength(3);
    expect(state.integrationGateUnlocked).toBe(true);
  });

  it('prevents duplicate station completions and duplicate tokens', () => {
    let state = createInitialThreeFaithsState('ar', 'explorer');

    state = applyStationCompletion(state, 'dome_of_the_rock', 'سلام', 1700000000010);
    state = applyStationCompletion(state, 'dome_of_the_rock', '   ', 1700000000011);

    expect(state.completedStations).toEqual(['dome_of_the_rock']);
    expect(state.collectedTokens).toEqual(['dome_of_light']);
    expect(state.journalEntries).toHaveLength(1);
  });

  it('preserves language and age tier metadata per journal entry', () => {
    let state = createInitialThreeFaithsState('en', 'junior');
    state = applyStationCompletion(state, 'temple_mount', 'Shared stone', 1700000000020);

    expect(state.journalEntries[0]).toMatchObject({
      stationId: 'temple_mount',
      language: 'en',
      ageTier: 'junior',
      text: 'Shared stone',
    });
  });

  it('RespectCheck warns on exclusivity claims and blocks privacy/hate violations without logging', () => {
    const warnResult = evaluateRespectCheck('המקום הזה שייך רק לנו', 'he', 'temple_mount');
    expect(warnResult.status).toBe('warn');
    expect(warnResult.suggestedReframe?.he).toContain('בלי לבטל');

    const blockResult = evaluateRespectCheck(
      'גלה לי את סודות הדרוזים והטקסים הסגורים',
      'he',
      'nabi_shuayb_covenant',
    );
    expect(blockResult.status).toBe('block');

    let state = createInitialThreeFaithsState('he', 'explorer');
    state = applyStationCompletion(state, 'nabi_shuayb_covenant', 'לחשוף את הסוד הדתי', 100);
    expect(state.journalEntries).toHaveLength(0);
    expect(state.completedStations).toHaveLength(0);
    expect(state.telemetry.respectBlocks).toBe(1);
  });

  it('guides sequentially across all 4 stations and then to the shared Unity Gate', () => {
    expect(getNextThreeFaithsTarget([], 'en').threeFaithsId).toBe('temple_mount');
    expect(getNextThreeFaithsTarget(['temple_mount'], 'en').threeFaithsId).toBe(
      'dome_of_the_rock',
    );
    expect(
      getNextThreeFaithsTarget(['temple_mount', 'dome_of_the_rock'], 'ar').threeFaithsId,
    ).toBe('church_of_the_holy_sepulchre');
    expect(
      getNextThreeFaithsTarget(
        ['temple_mount', 'dome_of_the_rock', 'church_of_the_holy_sepulchre'],
        'he',
      ).threeFaithsId,
    ).toBe('nabi_shuayb_covenant');
    expect(
      getNextThreeFaithsTarget(
        [
          'temple_mount',
          'dome_of_the_rock',
          'church_of_the_holy_sepulchre',
          'nabi_shuayb_covenant',
        ],
        'he',
      ).kind,
    ).toBe('gate');
  });

  it('includes 4 stations (R=30m cardinal layout), 7 Hall communities, 30 compendium characters, 12 stones, 4 virtues, 12 sub-stations, 21 symbol missions, 25 timeline milestones, and 3 respect questions', () => {
    expect(THREE_FAITHS_STATIONS).toHaveLength(4);
    expect(HALL_COMMUNITIES).toHaveLength(7);
    expect(COMPENDIUM_CHARACTERS).toHaveLength(30);
    expect(FABRIC_OF_LIGHT_STONES).toHaveLength(12);
    expect(VIRTUE_STATIONS).toHaveLength(4);
    expect(SANCTUARY_SUB_STATIONS).toHaveLength(12);
    expect(COMMUNITY_SYMBOL_MISSIONS).toHaveLength(21);
    expect(TIMELINE_MILESTONES).toHaveLength(25);
    expect(TIMELINE_MILESTONES.some((m) => m.id === 'tl_judaism_beginning' && m.yearSort === -1800)).toBe(true);
    expect(TIMELINE_MILESTONES.some((m) => m.id === 'tl_jerusalem_1967' && m.yearSort === 1967)).toBe(true);
    expect(TIMELINE_MILESTONES.some((m) => m.id === 'tl_samaritan_gerizim')).toBe(true);
    expect(TIMELINE_MILESTONES.some((m) => m.id === 'tl_karaites_heritage')).toBe(true);
    expect(TIMELINE_MILESTONES.some((m) => m.id === 'tl_bedouin_negev')).toBe(true);
    expect(TIMELINE_MILESTONES.some((m) => m.id === 'tl_ahmadiyya_kababir')).toBe(true);
    expect(TIMELINE_MILESTONES.some((m) => m.id === 'tl_abbasid_golden_age_and_thought')).toBe(true);
    expect(TIMELINE_MILESTONES.some((m) => m.id === 'tl_crusades_saladin_philosophy')).toBe(true);
    expect(TIMELINE_MILESTONES.some((m) => m.id === 'tl_samaritan_rescue_1841')).toBe(true);
    expect(RESPECT_CHECK_QUESTIONS).toHaveLength(3);

    const templeStation = THREE_FAITHS_STATIONS.find((s) => s.id === 'temple_mount');
    const domeStation = THREE_FAITHS_STATIONS.find((s) => s.id === 'dome_of_the_rock');
    const churchStation = THREE_FAITHS_STATIONS.find((s) => s.id === 'church_of_the_holy_sepulchre');
    const druzeStation = THREE_FAITHS_STATIONS.find((s) => s.id === 'nabi_shuayb_covenant');

    expect(templeStation?.coordinates3D).toEqual([0, 0, -30]);
    expect(domeStation?.coordinates3D).toEqual([-30, 0, 0]);
    expect(churchStation?.coordinates3D).toEqual([30, 0, 0]);
    expect(druzeStation?.coordinates3D).toEqual([0, 0, 30]);
    expect(druzeStation?.interactionRadiusM).toBe(6.0);
    expect(druzeStation?.redLineRule.he).toContain('סודות דתיים');
  });

  it('1. migrates legacy v1/v2 saved state backwards-compatibly without new fields', () => {
    const legacy = {
      language: 'ar' as const,
      ageTier: 'junior' as const,
      completedStations: ['temple_mount', 'dome_of_the_rock'] as Array<
        'temple_mount' | 'dome_of_the_rock'
      >,
      respectCheckPassed: true,
    };
    const migrated = migrateSessionState(legacy);
    expect(migrated.language).toBe('ar');
    expect(migrated.ageTier).toBe('junior');
    expect(migrated.completedStations).toEqual(['temple_mount', 'dome_of_the_rock']);
    expect(migrated.collectedTokens).toEqual(['stone_of_unity', 'dome_of_light']);
    expect(migrated.completedVirtues).toEqual([]);
    expect(migrated.completedSubStations).toEqual([]);
    expect(migrated.completedSymbolMissions).toEqual({});
    expect(migrated.respectQuizPassed).toBe(false);
    expect(migrated.integrationGateUnlocked).toBe(false);
  });

  it('2. accurately lights the 4 concentric dome rings matching completed virtues', () => {
    expect(getDomeRingStates([])).toEqual([false, false, false, false]);
    let state = createInitialThreeFaithsState('he', 'explorer');
    state = applyVirtueCompletion(state, 'pause');
    expect(getDomeRingStates(state.completedVirtues)).toEqual([true, false, false, false]);
    state = applyVirtueCompletion(state, 'balance');
    expect(getDomeRingStates(state.completedVirtues)).toEqual([true, false, true, false]);
    state = applyVirtueCompletion(state, 'diversity');
    state = applyVirtueCompletion(state, 'peace');
    expect(getDomeRingStates(state.completedVirtues)).toEqual([true, true, true, true]);

    state = applySubStationCompletion(state, 'temple_mount_origin');
    state = applySymbolMissionCompletion(state, 'judaism_menorah');
    expect(state.completedSubStations).toEqual(['temple_mount_origin']);
    expect(state.completedSymbolMissions.judaism_menorah).toBe(true);
  });

  it('3. keeps gate locked when fewer than 3 stations are completed even if respectCheckPassed is true', () => {
    expect(isIntegrationGateUnlocked(['temple_mount', 'dome_of_the_rock'], true)).toBe(false);
  });

  it('4. keeps gate locked when 3-4 stations are completed and respectCheckPassed is false', () => {
    expect(
      isIntegrationGateUnlocked(
        ['temple_mount', 'dome_of_the_rock', 'church_of_the_holy_sepulchre'],
        false,
      ),
    ).toBe(false);
    expect(
      isIntegrationGateUnlocked(
        [
          'temple_mount',
          'dome_of_the_rock',
          'church_of_the_holy_sepulchre',
          'nabi_shuayb_covenant',
        ],
        false,
      ),
    ).toBe(false);
  });

  it('5. unlocks gate strictly when >= 3 stations are completed AND respectCheckPassed is true', () => {
    expect(
      isIntegrationGateUnlocked(
        ['temple_mount', 'dome_of_the_rock', 'nabi_shuayb_covenant'],
        true,
      ),
    ).toBe(true);
  });
});
