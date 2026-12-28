import assert from 'node:assert/strict';
import test from 'node:test';
import {
  normalizeKnowledgeEdgeSemantics,
  OR_AMIM_LAYERS,
} from '../backoffice/repositoryTypes';
import { evaluateRespectCheck } from '../game/respectCheck';
import {
  analyzeKnowledgeGraphHealth,
  getLinksForNode,
  groupLinksBySequence,
  KNOWLEDGE_NODE_LAYERS,
  MULTILAYER_KNOWLEDGE_LINKS,
} from './knowledgeLinks';

const REQUIRED_STATIONS = [
  'temple_mount',
  'dome_of_the_rock',
  'church_of_the_holy_sepulchre',
  'nabi_shuayb_covenant',
] as const;

const REQUIRED_VIRTUES = ['pause', 'diversity', 'balance', 'peace'] as const;

test('all sacred stations and virtue stations have at least one outgoing multilayer link', () => {
  for (const id of [...REQUIRED_STATIONS, ...REQUIRED_VIRTUES]) {
    const links = getLinksForNode(id);
    assert.ok(links.length >= 2, `expected >= 2 links for ${id}, got ${links.length}`);
  }
});

test('multilayer links have valid layer semantics, weights, no self-loops, and no duplicate triples', () => {
  const seenTriples = new Set<string>();
  const seenEdgeIds = new Set<string>();

  for (const link of MULTILAYER_KNOWLEDGE_LINKS) {
    assert.ok(!seenEdgeIds.has(link.edgeId), `duplicate edgeId ${link.edgeId}`);
    seenEdgeIds.add(link.edgeId);

    assert.notEqual(link.fromId, link.toId, `self-loop on ${link.edgeId}`);
    assert.equal(
      link.isInterlayer,
      link.fromLayer !== link.toLayer,
      `isInterlayer mismatch on ${link.edgeId}`,
    );
    assert.ok(link.weight > 0 && link.weight <= 1, `invalid weight ${link.weight} on ${link.edgeId}`);

    const triple = `${link.fromId}::${link.toId}::${link.relationType}`;
    assert.ok(!seenTriples.has(triple), `duplicate triple ${triple}`);
    seenTriples.add(triple);

    assert.ok(link.title.he.trim().length > 0);
    assert.ok(link.title.ar.trim().length > 0);
    assert.ok(link.title.en.trim().length > 0);
    assert.ok(link.relationLabel.he.trim().length > 0);
    assert.ok(link.relationLabel.ar.trim().length > 0);
    assert.ok(link.relationLabel.en.trim().length > 0);

    // L2/L3 safety gate: any link pointing to an embodied/emotional node includes an opt-in safety note
    if (OR_AMIM_LAYERS[link.toLayer].requiresSafetyGate) {
      assert.ok(link.safetyNote?.he.trim(), `missing safetyNote (he) for ${link.edgeId}`);
      assert.ok(link.safetyNote?.ar.trim(), `missing safetyNote (ar) for ${link.edgeId}`);
      assert.ok(link.safetyNote?.en.trim(), `missing safetyNote (en) for ${link.edgeId}`);
    }
  }
});

test('all Druze-adjacent links pass RespectCheck with public-only framing', () => {
  const druzeLinks = MULTILAYER_KNOWLEDGE_LINKS.filter(
    (l) => l.fromId === 'nabi_shuayb_covenant' || l.toId === 'nabi_shuayb_covenant',
  );
  assert.ok(druzeLinks.length >= 3);
  for (const link of druzeLinks) {
    const combined = `${link.title.he} ${link.relationLabel.he} ${link.safetyNote?.he ?? ''}`;
    const res = evaluateRespectCheck(combined, 'he');
    assert.equal(res.status, 'ok', `RespectCheck flagged ${link.edgeId}: ${res.status}`);
  }
});

test('groupLinksBySequence separates before, during, and after sorted by weight desc', () => {
  const tmLinks = getLinksForNode('temple_mount');
  const grouped = groupLinksBySequence(tmLinks);
  assert.ok(grouped.before.length >= 1);
  assert.ok(grouped.during.length >= 1);
  assert.ok(grouped.after.length >= 1);
  for (const bucket of [grouped.before, grouped.during, grouped.after]) {
    for (let i = 1; i < bucket.length; i++) {
      assert.ok(bucket[i - 1].weight >= bucket[i].weight);
    }
  }
});

test('analyzeKnowledgeGraphHealth reports zero anomalies on curated graph and flags injected defects', () => {
  const cleanReport = analyzeKnowledgeGraphHealth(
    MULTILAYER_KNOWLEDGE_LINKS,
    Object.keys(KNOWLEDGE_NODE_LAYERS),
  );
  assert.equal(cleanReport.selfLoopCount, 0);
  assert.equal(cleanReport.duplicatePairs.length, 0);
  assert.equal(cleanReport.lowWeightCount, 0);
  assert.equal(cleanReport.brokenLinkCount, 0);
  assert.equal(cleanReport.orphanNodeIds.length, 0);
  assert.ok(cleanReport.interlayerRatio > 0.5);
  assert.ok(cleanReport.layerCoverage.L1_Multidisciplinary > 0);
  assert.ok(cleanReport.layerCoverage.L2_BodyOriented > 0);
  assert.ok(cleanReport.layerCoverage.L3_Emotional > 0);
  assert.ok(cleanReport.layerCoverage.L4_Meta_System > 0);

  const dirtyReport = analyzeKnowledgeGraphHealth(
    [
      {
        fromId: 'a',
        toId: 'a',
        relationType: 'deepens_context',
        isInterlayer: false,
        weight: 0.2,
        evidenceUrl: 'javascript:alert(1)',
      },
      {
        fromId: 'a',
        toId: 'a',
        relationType: 'deepens_context',
        isInterlayer: false,
        weight: 0.2,
      },
    ],
    ['a', 'orphan_b'],
  );
  assert.equal(dirtyReport.selfLoopCount, 2);
  assert.equal(dirtyReport.duplicatePairs.length, 1);
  assert.equal(dirtyReport.lowWeightCount, 2);
  assert.equal(dirtyReport.brokenLinkCount, 1);
  assert.deepEqual(dirtyReport.orphanNodeIds, ['orphan_b']);
});

test('normalizeKnowledgeEdgeSemantics infers safe defaults for legacy Firestore edges', () => {
  const sem = normalizeKnowledgeEdgeSemantics(
    {
      layerFocus: 'L2_BodyOriented',
      relationLabelHe: 'תומך בוויסות נשימתי לפני למידה',
      relationLabelEn: '',
      evidenceUrl: 'https://example.org/paper',
      status: 'verified',
    },
    'L2_BodyOriented',
    'L1_Multidisciplinary',
  );
  assert.equal(sem.relationType, 'supports_regulation_for');
  assert.equal(sem.isInterlayer, true);
  assert.equal(sem.weight, 0.9);
  assert.equal(sem.sequenceRole, 'before');
});
