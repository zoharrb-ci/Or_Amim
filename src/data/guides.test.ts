import assert from 'node:assert/strict';
import test from 'node:test';
import { WELCOME_STORY_CARDS } from './content';
import {
  LOCALIZED_GUIDES,
  STUDENT_GUIDE_CARDS,
  TEACHER_ANSWER_KEY,
  TEACHER_FRAMING_STORY,
  TEACHER_GUIDE_SECTIONS,
} from './guides';

const NIQQUD_RE = /[\u0591-\u05C7]/;
const OLD_ROBE_RE = /גַּלַב|גְּלַב|גלביה/;

test('student and teacher guides are fully vocalized and non-empty', () => {
  assert.ok(STUDENT_GUIDE_CARDS.length >= 4);
  assert.ok(TEACHER_GUIDE_SECTIONS.length >= 3);

  for (const card of STUDENT_GUIDE_CARDS) {
    assert.match(card.title, NIQQUD_RE, `Student card ${card.id} title should be vocalized`);
    assert.match(card.text, NIQQUD_RE, `Student card ${card.id} text should be vocalized`);
    assert.match(card.tip, NIQQUD_RE, `Student card ${card.id} tip should be vocalized`);
    assert.doesNotMatch(card.text, OLD_ROBE_RE, `Student card ${card.id} must not use old robe word`);
  }

  for (const section of TEACHER_GUIDE_SECTIONS) {
    assert.match(section.title, NIQQUD_RE, `Teacher section ${section.id} title should be vocalized`);
    assert.ok(section.bullets.length >= 3);
    for (const bullet of section.bullets) {
      assert.match(bullet, NIQQUD_RE, `Teacher bullet in ${section.id} should be vocalized`);
      assert.doesNotMatch(bullet, OLD_ROBE_RE, `Teacher bullet must not use old robe word`);
    }
  }
});

test('framing story uses white robe (גלימה לבנה) instead of galabiya and is exposed in teacher guide', () => {
  assert.equal(TEACHER_FRAMING_STORY.cards.length, WELCOME_STORY_CARDS.length);
  const allWelcomeText = WELCOME_STORY_CARDS.map((c) => `${c.title} ${c.text} ${c.narrationText}`).join(' ');
  assert.doesNotMatch(allWelcomeText, OLD_ROBE_RE, 'Framing story must not contain galabiya');
  assert.ok(
    allWelcomeText.includes('גְּלִימָה הַלְּבָנָה'),
    'Framing story must describe the Prophet wearing a white robe (גְּלִימָה הַלְּבָנָה)',
  );
  assert.equal(TEACHER_ANSWER_KEY.rings.length, 4);
});

test('trilingual guides cover he, ar, and en with 4 sanctuaries and full sections', () => {
  for (const lang of ['he', 'ar', 'en'] as const) {
    const bundle = LOCALIZED_GUIDES[lang];
    assert.ok(bundle.studentIntro.title.trim().length > 0, `${lang} studentIntro missing`);
    assert.ok(bundle.teacherIntro.title.trim().length > 0, `${lang} teacherIntro missing`);
    assert.equal(bundle.studentCards.length, 5, `${lang} should have 5 student guide cards`);
    assert.equal(bundle.teacherSections.length, 4, `${lang} should have 4 teacher sections`);
    assert.equal(bundle.labels.sanctuarySummaryItems.length, 4, `${lang} should list 4 sanctuaries`);
    for (const card of bundle.studentCards) {
      assert.ok(card.title.trim().length > 0 && card.text.trim().length > 0 && card.tip.trim().length > 0);
      assert.ok(card.narrationText.trim().length > 0);
    }
    for (const section of bundle.teacherSections) {
      assert.ok(section.title.trim().length > 0 && section.bullets.length >= 3);
      assert.ok(section.narrationText.trim().length > 0);
    }
  }
});
