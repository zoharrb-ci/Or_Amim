import { describe, expect, it } from 'vitest';
import { buildLiveContentBundle, mergeBackofficeLanguages } from './contentAdapter';
import {
  ALL_CONTENT_TYPES,
  isValidBackofficeEmail,
  isValidLanguageCode,
  normalizeEmailKey,
  sanitizeBackofficeId,
  sanitizeFieldMap,
  type BackofficeLanguage,
  type PublishedContentItem,
} from './types';

describe('Back Office validation & normalization helpers', () => {
  it('normalizes Gmail addresses identically to firestore.rules authEmailKey()', () => {
    expect(normalizeEmailKey('  Alice.Smith+intl@Gmail.com ')).toBe('alice_smith_intl_gmail_com');
    expect(normalizeEmailKey('zoharrb@gmail.com')).toBe('zoharrb_gmail_com');
  });

  it('validates emails and ISO language codes against schema boundaries', () => {
    expect(isValidBackofficeEmail('editor@gmail.com')).toBe(true);
    expect(isValidBackofficeEmail('invalid-email')).toBe(false);
    expect(isValidLanguageCode('fr')).toBe(true);
    expect(isValidLanguageCode('pt-BR')).toBe(true);
    expect(isValidLanguageCode('x')).toBe(false);
    expect(isValidLanguageCode('123')).toBe(false);
  });

  it('sanitizes custom item IDs and field maps safely', () => {
    expect(sanitizeBackofficeId('  New Concept! #1  ')).toBe('new_concept_1');
    const cleaned = sanitizeFieldMap({
      title: '  שלום  ',
      'bad key!': 'dropped',
    });
    expect(cleaned).toEqual({ title: 'שלום' });
  });
});

describe('Back Office LiveContentBundle adapter', () => {
  it('builds a full catalog spanning all 6 content types with core languages', () => {
    const bundle = buildLiveContentBundle([], [], 'he');
    expect(bundle.languages.map((l) => l.code)).toEqual(['he', 'ar', 'en']);
    for (const type of ALL_CONTENT_TYPES) {
      expect(bundle.catalogRecords.some((r) => r.contentType === type)).toBe(true);
    }
    expect(bundle.somaticConcepts.length).toBeGreaterThanOrEqual(8);
    expect(bundle.timelineMilestones.length).toBeGreaterThanOrEqual(10);
  });

  it('merges published overrides, appends custom items, and injects international language into fallback slot', () => {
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

    const publishedItems: PublishedContentItem[] = [
      {
        itemId: 'som_attunement',
        contentType: 'concept',
        communityId: 'judaism',
        universalIdeas: ['inner_stillness'],
        placeId: 'hall_of_communities',
        accentHex: '#D4A843',
        isCustom: false,
        lastEditedLanguage: 'fr',
        translations: {
          he: { title: 'האטה ושקט פנימי — מעודכן' },
          fr: { title: 'Ralentissement et calme intérieur' },
        },
        version: 2,
        updatedByUid: 'uid-admin',
        updatedByName: 'Zohar',
        createdAtMs: 1700000000000,
        updatedAtMs: 1700000001000,
      },
      {
        itemId: 'custom_intl_card',
        contentType: 'card',
        communityId: 'universal',
        universalIdeas: ['dialogue_balance'],
        placeId: 'hall_of_communities',
        accentHex: '#38BDF8',
        isCustom: true,
        lastEditedLanguage: 'en',
        translations: {
          he: {
            tag: 'שיח בינלאומי',
            title: 'הקשבה מעבר לשפות',
            sourceCite: 'אור עמים',
            storyJunior: 'מילים רבות, לב אחד.',
            storyExplorer: 'כאשר שפות רבות נפגשות בכבוד, נולד גשר חדש.',
            questionJunior: 'איזו מילה בשפה אחרת תרצו ללמוד?',
            questionExplorer: 'כיצד תרגום מדויק שומר על כבוד המסורת?',
          },
          en: {
            tag: 'International Dialogue',
            title: 'Listening Across Languages',
            sourceCite: 'Or Amim',
            storyJunior: 'Many words, one shared heart.',
            storyExplorer: 'When languages meet with care, a bridge opens.',
            questionJunior: 'Which word in another language would you like to learn?',
            questionExplorer: 'How does careful translation honor each tradition?',
          },
          fr: {
            tag: 'Dialogue international',
            title: 'Écouter au-delà des langues',
          },
        },
        version: 1,
        updatedByUid: 'uid-admin',
        updatedByName: 'Zohar',
        createdAtMs: 1700000000000,
        updatedAtMs: 1700000001000,
      },
    ];

    const mergedLangs = mergeBackofficeLanguages([frenchLang]);
    expect(mergedLangs.map((l) => l.code)).toContain('fr');

    const bundleFr = buildLiveContentBundle([frenchLang], publishedItems, 'fr');
    const attunement = bundleFr.somaticConcepts.find((c) => c.id === 'som_attunement');
    expect(attunement?.title.he).toBe('האטה ושקט פנימי — מעודכן');
    // French falls back to 'en' slot so learners viewing 'fr' see French text in the 'en' UI slot
    expect(attunement?.title.en).toBe('Ralentissement et calme intérieur');

    const customCard = bundleFr.dialogueCards.find((c) => c.id === 'custom_intl_card');
    expect(customCard).toBeDefined();
    expect(customCard?.title.en).toBe('Écouter au-delà des langues');
    expect(bundleFr.matrixRows.some((r) => r.id === 'custom_intl_card')).toBe(true);
  });
});
