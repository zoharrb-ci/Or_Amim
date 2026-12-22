import { describe, expect, it } from 'vitest';
import {
  CONTENT_MATRIX_ROWS,
  exportContentMatrixJson,
  HALL_COMMUNITY_IDS,
  UNIFIED_CHARACTERS,
  UNIFIED_DIALOGUE_CARDS,
  UNIFIED_MISSIONS,
  UNIFIED_SOURCES,
} from './contentMatrix';
import {
  EXTENDED_LEARNING_MISSIONS,
  SOMATIC_CONCEPTS,
  TIMELINE_COMMUNITIES_INDEX,
  TIMELINE_DUAL_LEARNING_CUES,
} from './embodiedMatrix';
import { TIMELINE_MILESTONES } from './newContent';

describe('contentMatrix', () => {
  it('covers all 7 Hall communities across sources, characters, dialogue, and missions', () => {
    for (const communityId of HALL_COMMUNITY_IDS) {
      expect(
        UNIFIED_SOURCES.some((s) => s.communityId === communityId),
        `Missing sources/glossary for ${communityId}`,
      ).toBe(true);
      expect(
        UNIFIED_CHARACTERS.some((c) => c.communityId === communityId),
        `Missing characters for ${communityId}`,
      ).toBe(true);
      expect(
        UNIFIED_DIALOGUE_CARDS.some((d) => d.communityId === communityId),
        `Missing dialogue cards for ${communityId}`,
      ).toBe(true);
      expect(
        UNIFIED_MISSIONS.some((m) => m.communityId === communityId),
        `Missing missions for ${communityId}`,
      ).toBe(true);
    }
  });

  it('has trilingual titles and both junior & explorer summaries on every row', () => {
    for (const row of CONTENT_MATRIX_ROWS) {
      for (const lang of ['he', 'ar', 'en'] as const) {
        expect(row.title[lang].trim().length, `Missing ${lang} title on ${row.id}`).toBeGreaterThan(0);
        expect(row.summary.junior[lang].trim().length, `Missing ${lang} junior summary on ${row.id}`).toBeGreaterThan(0);
        expect(row.summary.explorer[lang].trim().length, `Missing ${lang} explorer summary on ${row.id}`).toBeGreaterThan(0);
      }
      expect(row.universalIdeas.length, `Missing universal idea link on ${row.id}`).toBeGreaterThanOrEqual(1);
    }
  });

  it('links dialogue cards to valid unified source IDs and produces valid JSON export', () => {
    const sourceIds = new Set(UNIFIED_SOURCES.map((s) => s.id));
    for (const card of UNIFIED_DIALOGUE_CARDS) {
      expect(
        sourceIds.has(card.linkedSourceId),
        `Dialogue card ${card.id} references unknown source ${card.linkedSourceId}`,
      ).toBe(true);
    }
    const parsed = JSON.parse(exportContentMatrixJson());
    expect(parsed.counts.totalRows).toBe(CONTENT_MATRIX_ROWS.length);
    expect(parsed.axes.communities).toHaveLength(7);
  });

  it('covers 8 somatic concepts (3 opt-in levels), 4 extended missions, and dual-learning cues for all 16 timeline milestones', () => {
    expect(SOMATIC_CONCEPTS).toHaveLength(8);
    expect(EXTENDED_LEARNING_MISSIONS).toHaveLength(4);
    expect(TIMELINE_COMMUNITIES_INDEX).toHaveLength(10);

    for (const concept of SOMATIC_CONCEPTS) {
      expect(concept.optInLevels).toHaveLength(3);
      for (const lang of ['he', 'ar', 'en'] as const) {
        expect(concept.title[lang].trim().length).toBeGreaterThan(0);
        expect(concept.bodyCue[lang].trim().length).toBeGreaterThan(0);
      }
    }

    for (const mission of EXTENDED_LEARNING_MISSIONS) {
      for (const lang of ['he', 'ar', 'en'] as const) {
        expect(mission.title[lang].trim().length).toBeGreaterThan(0);
        expect(mission.encouragementNote[lang].trim().length).toBeGreaterThan(0);
        expect(mission.steps[lang]).toHaveLength(3);
      }
    }

    for (const milestone of TIMELINE_MILESTONES) {
      const cue = TIMELINE_DUAL_LEARNING_CUES[milestone.id];
      expect(cue, `Missing dual learning cue for milestone ${milestone.id}`).toBeDefined();
    }
  });

  it('orders timeline milestones strictly chronologically from negative BCE years to ascending positive CE years', () => {
    expect(TIMELINE_MILESTONES.length).toBeGreaterThanOrEqual(16);
    for (let i = 0; i < TIMELINE_MILESTONES.length; i += 1) {
      const curr = TIMELINE_MILESTONES[i];
      if (curr.era === 'bce') {
        expect(curr.yearSort, `BCE milestone ${curr.id} must have negative yearSort`).toBeLessThan(0);
      } else {
        expect(curr.yearSort, `CE milestone ${curr.id} must have positive yearSort`).toBeGreaterThan(0);
      }
      if (i > 0) {
        expect(
          curr.yearSort,
          `Milestone ${curr.id} (${curr.yearSort}) must come strictly after ${TIMELINE_MILESTONES[i - 1].id} (${TIMELINE_MILESTONES[i - 1].yearSort})`,
        ).toBeGreaterThan(TIMELINE_MILESTONES[i - 1].yearSort);
      }
    }
  });
});

