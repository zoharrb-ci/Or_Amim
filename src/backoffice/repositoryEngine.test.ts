import { describe, expect, it } from 'vitest';
import {
  buildRepositoryV2Payload,
  createDefaultMetadata,
  evaluateQueryRuleOnItem,
  evaluateRepositoryImportDryRun,
  hasEvidenceSource,
  isReviewDueSoon,
  isReviewOverdue,
  isValidHttpOrDoiUrl,
  isValidIsoDateString,
  normalizeAlias,
  parseCommaList,
  validateL2L3SafetyGate,
  type KnowledgeEdge,
  type RepositoryMetadata,
  type RepositoryQueryRule,
} from './repositoryTypes';
import {
  canAuthorEditorialDraft,
  canManageDomainScope,
  canPublishOrVerify,
  isDomainManagerOrAdmin,
  isWithinOptionalScope,
  parseBackofficeRole,
  type UnifiedBackofficeRecord,
} from './types';

function makeRecord(overrides: Partial<UnifiedBackofficeRecord> = {}): UnifiedBackofficeRecord {
  return {
    itemId: 'concept_breathing_calm',
    contentType: 'concept',
    communityId: 'judaism',
    universalIdeas: ['inner_stillness'],
    placeId: 'hall_of_communities',
    accentHex: '#D4A843',
    isCustom: false,
    builtInTranslations: {
      he: { title: 'נשימה מרגיעה', bodyCue: 'נשמו לאט וספרו עד שלוש' },
      en: { title: 'Calm Breathing', bodyCue: 'Breathe slowly and count to three' },
    },
    mergedTranslations: {
      he: { title: 'נשימה מרגיעה', bodyCue: 'נשמו לאט וספרו עד שלוש' },
      en: { title: 'Calm Breathing', bodyCue: 'Breathe slowly and count to three' },
    },
    ...overrides,
  };
}

describe('Back Office roles and backward-compatible domain scopes', () => {
  it('parses all five supported roles and defaults unknown values to editor', () => {
    expect(parseBackofficeRole('peer')).toBe('peer');
    expect(parseBackofficeRole('editor')).toBe('editor');
    expect(parseBackofficeRole('reviewer')).toBe('reviewer');
    expect(parseBackofficeRole('domain_manager')).toBe('domain_manager');
    expect(parseBackofficeRole('super_admin')).toBe('super_admin');
    expect(parseBackofficeRole('unknown_role')).toBe('editor');
  });

  it('enforces authoring, publishing, and domain manager permissions accurately', () => {
    expect(canAuthorEditorialDraft('peer')).toBe(false);
    expect(canAuthorEditorialDraft('editor')).toBe(true);
    expect(canAuthorEditorialDraft('reviewer')).toBe(true);
    expect(canAuthorEditorialDraft('domain_manager')).toBe(true);
    expect(canAuthorEditorialDraft('super_admin')).toBe(true);

    expect(canPublishOrVerify('peer')).toBe(false);
    expect(canPublishOrVerify('editor')).toBe(false);
    expect(canPublishOrVerify('reviewer')).toBe(true);
    expect(canPublishOrVerify('domain_manager')).toBe(true);
    expect(canPublishOrVerify('super_admin')).toBe(true);

    expect(isDomainManagerOrAdmin('reviewer')).toBe(false);
    expect(isDomainManagerOrAdmin('domain_manager')).toBe(true);
    expect(isDomainManagerOrAdmin('super_admin')).toBe(true);
  });

  it('treats omitted or empty allowedCommunities/allowedLayers as full scope', () => {
    expect(isWithinOptionalScope(undefined, 'druze')).toBe(true);
    expect(isWithinOptionalScope([], 'L2_BodyOriented')).toBe(true);
    expect(isWithinOptionalScope(['druze'], 'druze')).toBe(true);
    expect(isWithinOptionalScope(['druze'], 'judaism')).toBe(false);

    expect(
      canManageDomainScope(
        { kind: 'active_editor', role: 'domain_manager' },
        'druze',
        'L3_Emotional',
      ),
    ).toBe(true);

    expect(
      canManageDomainScope(
        {
          kind: 'active_editor',
          role: 'domain_manager',
          allowedCommunities: ['druze'],
          allowedLayers: ['L1_Multidisciplinary'],
        },
        'druze',
        'L1_Multidisciplinary',
      ),
    ).toBe(true);

    expect(
      canManageDomainScope(
        {
          kind: 'active_editor',
          role: 'domain_manager',
          allowedCommunities: ['druze'],
          allowedLayers: ['L1_Multidisciplinary'],
        },
        'druze',
        'L2_BodyOriented',
      ),
    ).toBe(false);
  });
});

describe('L2/L3 safety verification gate and metadata helpers', () => {
  it('blocks L2/L3 editor_verified without trauma_informed_verified or explicit rationale', () => {
    expect(
      validateL2L3SafetyGate('L2_BodyOriented', 'editor_verified', 'trauma_informed_optional', '')
        .ok,
    ).toBe(false);
    expect(
      validateL2L3SafetyGate('L3_Emotional', 'editor_verified', 'none_required', 'קצר').ok,
    ).toBe(false);
    expect(
      validateL2L3SafetyGate(
        'L2_BodyOriented',
        'editor_verified',
        'trauma_informed_verified',
        '',
      ).ok,
    ).toBe(true);
    expect(
      validateL2L3SafetyGate(
        'L3_Emotional',
        'editor_verified',
        'none_required',
        'פריט תצפית פומבי שאינו כולל תרגול רגשי רגיש',
      ).ok,
    ).toBe(true);
    expect(
      validateL2L3SafetyGate('L1_Multidisciplinary', 'editor_verified', 'none_required', '').ok,
    ).toBe(true);
    expect(
      validateL2L3SafetyGate('L4_Meta_System', 'editor_verified', 'none_required', '').ok,
    ).toBe(true);
  });

  it('validates HTTP/DOI URLs, ISO dates, aliases, comma lists, and review due windows', () => {
    expect(isValidHttpOrDoiUrl('')).toBe(true);
    expect(isValidHttpOrDoiUrl('https://example.org/paper')).toBe(true);
    expect(isValidHttpOrDoiUrl('doi:10.1000/xyz123')).toBe(true);
    expect(isValidHttpOrDoiUrl('javascript:alert(1)')).toBe(false);
    expect(isValidHttpOrDoiUrl('ftp://example.org/file')).toBe(false);

    expect(isValidIsoDateString('2027-01-15')).toBe(true);
    expect(isValidIsoDateString('15/01/2027')).toBe(false);

    expect(normalizeAlias(' נְשִׁימָה  מרגיעה ')).toBe('נשימה מרגיעה');
    expect(parseCommaList('א, ב, א; ג\nד', 3, 20)).toEqual(['א', 'ב', 'ג']);

    expect(isReviewOverdue('2026-12-01', '2026-12-27')).toBe(true);
    expect(isReviewOverdue('2027-01-01', '2026-12-27')).toBe(false);

    const nowMs = Date.parse('2026-12-27T00:00:00Z');
    expect(isReviewDueSoon('2027-01-10', 30, nowMs)).toBe(true);
    expect(isReviewDueSoon('2027-03-01', 30, nowMs)).toBe(false);

    const meta = createDefaultMetadata('concept_breathing_calm', 'concept');
    expect(hasEvidenceSource(meta)).toBe(false);
    meta.source.url = 'doi:10.1000/test';
    meta.source.linkHealthy = true;
    expect(hasEvidenceSource(meta)).toBe(true);
  });
});

describe('Query rule evaluator', () => {
  it('evaluates AND/OR/quoted expressions alongside layer and community scopes', () => {
    const rec = makeRecord();
    const meta = createDefaultMetadata(rec.itemId, rec.contentType);
    meta.primaryLayer = 'L2_BodyOriented';
    meta.evidenceBasis = 'research_based';
    meta.layers.L2_body_oriented = ['נשימה', 'ויסות'];

    const rule: Pick<RepositoryQueryRule, 'expression' | 'layerScope' | 'communityScope' | 'active'> = {
      expression: '"נשימה" AND "research_based" OR "שלום"',
      layerScope: 'L2_BodyOriented',
      communityScope: 'judaism',
      active: true,
    };

    expect(evaluateQueryRuleOnItem(rule, rec, meta)).toBe(true);
    expect(evaluateQueryRuleOnItem({ ...rule, communityScope: 'druze' }, rec, meta)).toBe(false);
    expect(evaluateQueryRuleOnItem({ ...rule, layerScope: 'L1_Multidisciplinary' }, rec, meta)).toBe(
      false,
    );
    expect(evaluateQueryRuleOnItem({ ...rule, active: false }, rec, meta)).toBe(false);
    expect(
      evaluateQueryRuleOnItem({ ...rule, expression: '"מילה_לא_קיימת" AND "נשימה"' }, rec, meta),
    ).toBe(false);
  });
});

describe('Repository v2.0 JSON serializer and dry-run importer', () => {
  it('builds valid template and full payloads', () => {
    const tpl = buildRepositoryV2Payload('template');
    expect(tpl.format).toBe('dynamic-pedagogical-repository');
    expect(tpl.schemaVersion).toBe('2.0');
    expect(tpl.exportMode).toBe('template');
    expect(tpl.data.nodes.length).toBeGreaterThan(0);

    const rec = makeRecord();
    const meta = createDefaultMetadata(rec.itemId, rec.contentType);
    const edge: KnowledgeEdge = {
      edgeId: 'e1',
      fromId: rec.itemId,
      toId: 'card_hospitality',
      relationLabelHe: 'תומך בשיח מכבד',
      relationLabelAr: 'يدعم الحوار المحترم',
      relationLabelEn: 'Supports respectful dialogue',
      layerFocus: 'L3_Emotional',
      evidenceUrl: '',
      status: 'verified',
      createdByUid: 'u1',
      verifiedByUid: 'u2',
      createdAtMs: 0,
      updatedAtMs: 0,
    };

    const full = buildRepositoryV2Payload('full', {
      records: [rec],
      metadataById: { [rec.itemId]: meta },
      edges: [edge],
      queryRules: [
        {
          ruleId: 'r1',
          title: 'Active Rule',
          expression: '"נשימה"',
          layerScope: 'all',
          communityScope: 'all',
          active: true,
          updatedByUid: 'u1',
          createdAtMs: 0,
          updatedAtMs: 0,
        },
      ],
    });
    expect(full.exportMode).toBe('full');
    expect(full.data.nodes[0].id).toBe(rec.itemId);
    expect(full.data.edges).toHaveLength(1);
    expect(full.data.queryRules).toEqual(['"נשימה"']);
  });

  it('rejects malformed JSON and invalid schema versions', () => {
    expect(evaluateRepositoryImportDryRun('{bad json', [], {}).validSchema).toBe(false);
    expect(
      evaluateRepositoryImportDryRun(
        JSON.stringify({ format: 'other', schemaVersion: '1.0', data: {} }),
        [],
        {},
      ).validSchema,
    ).toBe(false);
  });

  it('detects ID/niqqud-alias duplicates, RespectCheck blocks, L2/L3 safety warnings, and edge errors', () => {
    const existing = makeRecord({ itemId: 'concept_calm' });
    const existingMeta: Record<string, RepositoryMetadata> = {
      concept_calm: {
        ...createDefaultMetadata('concept_calm', 'concept'),
        normalizedAliases: ['נְשִׁימָה שְׁקֵטָה'],
      },
    };

    const payload = {
      format: 'dynamic-pedagogical-repository',
      schemaVersion: '2.0',
      data: {
        nodes: [
          {
            id: 'concept_calm',
            title: 'Duplicate by ID',
            primaryLayer: 'L2_BodyOriented',
            summary: 'Already exists by ID.',
            safetyLevel: 'trauma_informed_optional',
          },
          {
            id: 'new_alias_dup',
            title: 'נשימה שקטה',
            primaryLayer: 'L2_BodyOriented',
            summary: 'Duplicate via Hebrew niqqud-stripped alias.',
            safetyLevel: 'trauma_informed_verified',
          },
          {
            id: 'new_fresh_node',
            title: 'הקשבה פעילה בגליל',
            primaryLayer: 'L3_Emotional',
            communityId: 'universal',
            evidenceBasis: 'ai_hypothesis',
            summary: 'תרגיל שיח קצר לעידוד הקשבה וכבוד הדדי.',
            safetyLevel: 'trauma_informed_optional',
          },
          {
            id: 'bad_druze_secret',
            title: 'בדיקת כבוד',
            primaryLayer: 'L1_Multidisciplinary',
            communityId: 'druze',
            summary: 'בואו נחשוף את סודות הדרוזים.',
          },
        ],
        edges: [
          {
            fromId: 'a',
            toId: 'a',
            relationLabelHe: 'קשר עצמי',
          },
          {
            fromId: 'concept_calm',
            toId: 'new_fresh_node',
            relationLabelHe: 'מחזק הקשבה',
            layerFocus: 'L3_Emotional',
            evidenceUrl: 'https://example.org/evidence',
          },
        ],
        queryRules: ['"הקשבה" AND "גליל"'],
      },
    };

    const report = evaluateRepositoryImportDryRun(
      JSON.stringify(payload),
      [existing],
      existingMeta,
    );

    expect(report.validSchema).toBe(true);
    expect(report.counts.totalNodes).toBe(4);
    expect(report.nodes[0].duplicateReason).toBe('id_match');
    expect(report.nodes[0].safetyGateWarning).toBeTruthy();
    expect(report.nodes[1].duplicateReason).toBe('alias_match');
    expect(report.nodes[1].duplicateTargetId).toBe('concept_calm');
    expect(report.nodes[2].duplicateReason).toBeNull();
    expect(report.nodes[2].importAsStatus).toBe('ai_draft');
    expect(report.nodes[3].respectStatus).toBe('block');
    expect(report.counts.blockedNodes).toBe(1);
    expect(report.counts.totalEdges).toBe(2);
    expect(report.counts.validEdges).toBe(1);
    expect(report.edges[0].valid).toBe(false);
    expect(report.edges[1].valid).toBe(true);
    expect(report.queryRules).toEqual(['"הקשבה" AND "גליל"']);
  });
});
