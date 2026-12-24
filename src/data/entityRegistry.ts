import { RESPECT_CHECK_QUESTIONS } from '../game/respectCheck';
import { THREE_FAITHS_STATIONS, WELCOME_CARDS_I18N } from '../i18n/translations';
import type { LocalizedText } from '../types';
import { BIBLICAL_CHARACTERS } from './biblicalCharacters';
import {
  FABRIC_OF_LIGHT_STONES,
  HALL_COMMUNITIES,
} from './communitiesAndCharacters';
import { RIDDLES } from './content';
import {
  UNIFIED_CHARACTERS,
  UNIFIED_MISSIONS,
  stationToPlace,
} from './contentMatrix';
import { UNIFIED_DIALOGUE_CARDS } from './contentMatrixDialogue';
import {
  PLACES_CATALOG,
  UNIVERSAL_IDEAS,
  type PlaceId,
  type UniversalIdeaId,
} from './contentMatrixTypes';
import {
  EXTENDED_LEARNING_MISSIONS,
  SOMATIC_CONCEPTS,
} from './embodiedMatrix';
import { HERITAGE_LINKS } from './heritageLinks';
import { HISTORICAL_UNIVERSAL_THEMES } from './historicalFigures18';
import { TIMELINE_MILESTONES, VIRTUE_STATIONS } from './newContent';

export type EntityKind = 'character' | 'place' | 'event' | 'idea';

export type EntitySubKind =
  | 'historical_18'
  | 'biblical'
  | 'compendium'
  | 'hall_representative'
  | 'sanctuary_place'
  | 'community_tour_site'
  | 'heritage_site'
  | 'timeline_milestone'
  | 'dialogue_card'
  | 'mission'
  | 'extended_mission'
  | 'welcome_story'
  | 'riddle'
  | 'respect_check'
  | 'universal_idea'
  | 'historical_theme'
  | 'somatic_concept'
  | 'fabric_stone'
  | 'virtue';

export interface CanonicalEntityRecord {
  /** Globally unique identifier across all entity kinds, languages, and age bands. */
  canonicalId: `${EntityKind}:${string}`;
  kind: EntityKind;
  subKind: EntitySubKind;
  /** Stable local identifier preserved across all languages and age adaptations. */
  id: string;
  /** Legacy or cross-module aliases that resolve unambiguously to this canonical entity. */
  aliases: readonly string[];
  label: LocalizedText;
  relatedPlaceId?: PlaceId;
  relatedIdeaIds?: readonly UniversalIdeaId[];
}

const VALID_ID_PATTERN = /^[a-z0-9][a-z0-9_-]*$/i;

function buildCharacterEntities(): CanonicalEntityRecord[] {
  const biblicalRawIds = new Set(BIBLICAL_CHARACTERS.map((b) => b.id));
  const hallRepByCommunity = new Map(
    HALL_COMMUNITIES.map((c) => [`hall_rep_${c.id}`, c.representativeId]),
  );

  return UNIFIED_CHARACTERS.map((ch) => {
    const aliases: string[] = [];
    if (ch.originKind === 'biblical_3d' && ch.id.startsWith('bib_')) {
      const rawId = ch.id.slice('bib_'.length);
      if (biblicalRawIds.has(rawId)) aliases.push(rawId);
    }
    const repAlias = hallRepByCommunity.get(ch.id);
    if (repAlias && repAlias !== ch.id) {
      aliases.push(repAlias);
    }

    const subKind: EntitySubKind =
      ch.originKind === 'historical_18'
        ? 'historical_18'
        : ch.originKind === 'biblical_3d'
          ? 'biblical'
          : ch.originKind === 'hall_rep'
            ? 'hall_representative'
            : 'compendium';

    return {
      canonicalId: `character:${ch.id}`,
      kind: 'character',
      subKind,
      id: ch.id,
      aliases,
      label: ch.name,
      relatedPlaceId: ch.placeId,
      relatedIdeaIds: ch.universalIdeas,
    };
  });
}

function buildPlaceEntities(): CanonicalEntityRecord[] {
  const corePlaces: CanonicalEntityRecord[] = PLACES_CATALOG.map((p) => {
    const aliases: string[] = [];
    if (p.stationId && p.stationId !== p.id) {
      aliases.push(p.stationId);
    }
    return {
      canonicalId: `place:${p.id}`,
      kind: 'place',
      subKind: 'sanctuary_place',
      id: p.id,
      aliases,
      label: p.label,
      relatedPlaceId: p.id,
    };
  });

  const tourPlaces: CanonicalEntityRecord[] = HALL_COMMUNITIES.map((c) => ({
    canonicalId: `place:${c.tourProposal.id}`,
    kind: 'place',
    subKind: 'community_tour_site',
    id: c.tourProposal.id,
    aliases: [],
    label: c.tourProposal.siteName,
  }));

  const heritagePlaces: CanonicalEntityRecord[] = Object.values(HERITAGE_LINKS).map((h) => ({
    canonicalId: `place:${h.id}`,
    kind: 'place',
    subKind: 'heritage_site',
    id: h.id,
    aliases: [],
    label: h.shortLabel,
  }));

  return [...corePlaces, ...tourPlaces, ...heritagePlaces];
}

function buildEventEntities(): CanonicalEntityRecord[] {
  const milestones: CanonicalEntityRecord[] = TIMELINE_MILESTONES.map((m) => ({
    canonicalId: `event:${m.id}`,
    kind: 'event',
    subKind: 'timeline_milestone',
    id: m.id,
    aliases: [],
    label: m.title,
    relatedPlaceId: (m.placeId as PlaceId | undefined) ?? 'hall_of_communities',
    relatedIdeaIds: (m.universalIdeas as UniversalIdeaId[] | undefined) ?? [
      'diversity',
      'peace_unity',
    ],
  }));

  const dialogueEvents: CanonicalEntityRecord[] = UNIFIED_DIALOGUE_CARDS.map((d) => ({
    canonicalId: `event:${d.id}`,
    kind: 'event',
    subKind: 'dialogue_card',
    id: d.id,
    aliases: [],
    label: d.title,
    relatedPlaceId: d.placeId,
    relatedIdeaIds: d.universalIdeas,
  }));

  const missionEvents: CanonicalEntityRecord[] = UNIFIED_MISSIONS.map((m) => ({
    canonicalId: `event:${m.id}`,
    kind: 'event',
    subKind: 'mission',
    id: m.id,
    aliases: [],
    label: m.title,
    relatedPlaceId: m.placeId,
    relatedIdeaIds: m.universalIdeas,
  }));

  const extendedMissions: CanonicalEntityRecord[] = EXTENDED_LEARNING_MISSIONS.map((m) => ({
    canonicalId: `event:${m.id}`,
    kind: 'event',
    subKind: 'extended_mission',
    id: m.id,
    aliases: [],
    label: m.title,
    relatedPlaceId: m.placeId,
    relatedIdeaIds: m.universalIdeas,
  }));

  const welcomeStories: CanonicalEntityRecord[] = WELCOME_CARDS_I18N.map((w) => ({
    canonicalId: `event:${w.id}`,
    kind: 'event',
    subKind: 'welcome_story',
    id: w.id,
    aliases: [],
    label: w.title,
    relatedPlaceId: 'hall_of_communities',
  }));

  const riddleEvents: CanonicalEntityRecord[] = RIDDLES.map((r) => ({
    canonicalId: `event:${r.id}`,
    kind: 'event',
    subKind: 'riddle',
    id: r.id,
    aliases: [],
    label: { he: r.title, ar: r.title, en: r.title },
    relatedPlaceId: 'temple_mount',
  }));

  const respectEvents: CanonicalEntityRecord[] = RESPECT_CHECK_QUESTIONS.map((q) => ({
    canonicalId: `event:${q.id}`,
    kind: 'event',
    subKind: 'respect_check',
    id: q.id,
    aliases: [],
    label: q.contextLabel,
    relatedPlaceId: 'hall_of_communities',
  }));

  return [
    ...milestones,
    ...dialogueEvents,
    ...missionEvents,
    ...extendedMissions,
    ...welcomeStories,
    ...riddleEvents,
    ...respectEvents,
  ];
}

function buildIdeaEntities(): CanonicalEntityRecord[] {
  const universalIdeas: CanonicalEntityRecord[] = UNIVERSAL_IDEAS.map((idea) => ({
    canonicalId: `idea:${idea.id}`,
    kind: 'idea',
    subKind: 'universal_idea',
    id: idea.id,
    aliases: [],
    label: idea.label,
    relatedIdeaIds: [idea.id],
  }));

  const historicalThemes: CanonicalEntityRecord[] = HISTORICAL_UNIVERSAL_THEMES.map((t) => ({
    canonicalId: `idea:${t.id}`,
    kind: 'idea',
    subKind: 'historical_theme',
    id: t.id,
    aliases: [],
    label: t.title,
  }));

  const somaticConcepts: CanonicalEntityRecord[] = SOMATIC_CONCEPTS.map((s) => ({
    canonicalId: `idea:${s.id}`,
    kind: 'idea',
    subKind: 'somatic_concept',
    id: s.id,
    aliases: [],
    label: s.title,
    relatedPlaceId: s.linkedPlaceId,
    relatedIdeaIds: s.linkedIdeas,
  }));

  const stones: CanonicalEntityRecord[] = FABRIC_OF_LIGHT_STONES.map((st) => ({
    canonicalId: `idea:${st.id}`,
    kind: 'idea',
    subKind: 'fabric_stone',
    id: st.id,
    aliases: [],
    label: st.name,
  }));

  // Prefix virtue canonical local IDs with `virtue_` so `diversity` (VirtueId)
  // never collides with `diversity` (UniversalIdeaId), while keeping `v.id` as an alias.
  const virtues: CanonicalEntityRecord[] = VIRTUE_STATIONS.map((v) => ({
    canonicalId: `idea:virtue_${v.id}`,
    kind: 'idea',
    subKind: 'virtue',
    id: `virtue_${v.id}`,
    aliases: v.id === 'diversity' ? [] : [v.id],
    label: v.title,
    relatedPlaceId: 'hall_of_communities',
  }));

  return [
    ...universalIdeas,
    ...historicalThemes,
    ...somaticConcepts,
    ...stones,
    ...virtues,
  ];
}

export const CANONICAL_CHARACTER_ENTITIES: readonly CanonicalEntityRecord[] =
  buildCharacterEntities();
export const CANONICAL_PLACE_ENTITIES: readonly CanonicalEntityRecord[] = buildPlaceEntities();
export const CANONICAL_EVENT_ENTITIES: readonly CanonicalEntityRecord[] = buildEventEntities();
export const CANONICAL_IDEA_ENTITIES: readonly CanonicalEntityRecord[] = buildIdeaEntities();

export const CANONICAL_ENTITIES: readonly CanonicalEntityRecord[] = [
  ...CANONICAL_CHARACTER_ENTITIES,
  ...CANONICAL_PLACE_ENTITIES,
  ...CANONICAL_EVENT_ENTITIES,
  ...CANONICAL_IDEA_ENTITIES,
];

export const CANONICAL_ENTITY_BY_ID: ReadonlyMap<string, CanonicalEntityRecord> = new Map(
  CANONICAL_ENTITIES.map((e) => [e.canonicalId, e]),
);

const LOOKUP_BY_KIND: Record<EntityKind, Map<string, CanonicalEntityRecord>> = {
  character: new Map(),
  place: new Map(),
  event: new Map(),
  idea: new Map(),
};

for (const entity of CANONICAL_ENTITIES) {
  LOOKUP_BY_KIND[entity.kind].set(entity.id, entity);
  for (const alias of entity.aliases) {
    if (!LOOKUP_BY_KIND[entity.kind].has(alias)) {
      LOOKUP_BY_KIND[entity.kind].set(alias, entity);
    }
  }
}

export const ENTITY_COUNTS: Record<EntityKind, number> = {
  character: CANONICAL_CHARACTER_ENTITIES.length,
  place: CANONICAL_PLACE_ENTITIES.length,
  event: CANONICAL_EVENT_ENTITIES.length,
  idea: CANONICAL_IDEA_ENTITIES.length,
};

export function getEntityByCanonicalId(
  canonicalId: string,
): CanonicalEntityRecord | undefined {
  return CANONICAL_ENTITY_BY_ID.get(canonicalId);
}

export function findCanonicalEntity(
  kind: EntityKind,
  idOrAlias: string,
): CanonicalEntityRecord | undefined {
  const trimmed = idOrAlias.trim();
  if (!trimmed) return undefined;
  const prefixed = `${kind}:${trimmed}`;
  return CANONICAL_ENTITY_BY_ID.get(prefixed) ?? LOOKUP_BY_KIND[kind].get(trimmed);
}

export function resolveCanonicalCharacterId(idOrAlias: string): string | null {
  return findCanonicalEntity('character', idOrAlias)?.id ?? null;
}

export function resolveCanonicalPlaceId(idOrStationId: string): PlaceId | null {
  const found = findCanonicalEntity('place', idOrStationId);
  if (found && found.subKind === 'sanctuary_place') {
    return found.id as PlaceId;
  }
  const stationMatch = THREE_FAITHS_STATIONS.find((s) => s.id === idOrStationId);
  return stationMatch ? stationToPlace(stationMatch.id) : null;
}

export function resolveCanonicalEventId(idOrAlias: string): string | null {
  return findCanonicalEntity('event', idOrAlias)?.id ?? null;
}

export function resolveCanonicalIdeaId(idOrAlias: string): string | null {
  return findCanonicalEntity('idea', idOrAlias)?.id ?? null;
}

export interface EntityRegistryAuditResult {
  ok: boolean;
  errors: string[];
  counts: Record<EntityKind, number>;
}

/**
 * Validates that every character, place, event, and idea across the application has:
 * 1. A non-empty, URL/key-safe canonical ID with zero collisions.
 * 2. Complete localized labels across `he`, `ar`, and `en`.
 * 3. Valid referential links to registered places and universal ideas.
 */
export function auditEntityIdentityIntegrity(): EntityRegistryAuditResult {
  const errors: string[] = [];
  const seenCanonical = new Set<string>();
  const seenByKind: Record<EntityKind, Set<string>> = {
    character: new Set(),
    place: new Set(),
    event: new Set(),
    idea: new Set(),
  };

  const validPlaceIds = new Set<string>(PLACES_CATALOG.map((p) => p.id));
  const validIdeaIds = new Set<string>(UNIVERSAL_IDEAS.map((i) => i.id));

  for (const entity of CANONICAL_ENTITIES) {
    if (!entity.id || !VALID_ID_PATTERN.test(entity.id)) {
      errors.push(`Invalid entity id "${entity.id}" for ${entity.canonicalId}`);
    }
    if (seenCanonical.has(entity.canonicalId)) {
      errors.push(`Duplicate canonicalId "${entity.canonicalId}"`);
    }
    seenCanonical.add(entity.canonicalId);

    if (seenByKind[entity.kind].has(entity.id)) {
      errors.push(`Duplicate local id "${entity.id}" within kind "${entity.kind}"`);
    }
    seenByKind[entity.kind].add(entity.id);

    if (!entity.label.he.trim() || !entity.label.ar.trim() || !entity.label.en.trim()) {
      errors.push(`Missing localized label on "${entity.canonicalId}"`);
    }

    if (entity.relatedPlaceId && !validPlaceIds.has(entity.relatedPlaceId)) {
      errors.push(
        `Invalid relatedPlaceId "${entity.relatedPlaceId}" on "${entity.canonicalId}"`,
      );
    }

    for (const ideaId of entity.relatedIdeaIds ?? []) {
      if (!validIdeaIds.has(ideaId)) {
        errors.push(`Invalid relatedIdeaId "${ideaId}" on "${entity.canonicalId}"`);
      }
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    counts: { ...ENTITY_COUNTS },
  };
}
