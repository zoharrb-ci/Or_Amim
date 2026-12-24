import { THREE_FAITHS_STATIONS } from '../i18n/translations';
import type { CommunityId, StationId, VirtueId } from '../types';
import { BIBLICAL_CHARACTERS } from './biblicalCharacters';
import { COMPENDIUM_CHARACTERS, HALL_COMMUNITIES } from './communitiesAndCharacters';
import { UNIFIED_DIALOGUE_CARDS } from './contentMatrixDialogue';
import { HISTORICAL_FIGURES_18 } from './historicalFigures18';
import { UNIFIED_SOURCES } from './contentMatrixSources';
import {
  HALL_COMMUNITY_IDS,
  type CommunityFilterValue,
  type HallCommunityId,
  type MatrixCharacterItem,
  type MatrixMissionItem,
  type MatrixOverviewRow,
  type PlaceId,
  type UniversalIdeaId,
} from './contentMatrixTypes';
import {
  COMMUNITY_SYMBOL_MISSIONS,
  SANCTUARY_SUB_STATIONS,
  VIRTUE_STATIONS,
} from './newContent';

export * from './contentMatrixTypes';
export { COMMUNITY_ILLUSTRATIONS, UNIFIED_SOURCES, getUnifiedSourceById } from './contentMatrixSources';
export { UNIFIED_DIALOGUE_CARDS } from './contentMatrixDialogue';

function isHallCommunityId(id: string): id is HallCommunityId {
  return (HALL_COMMUNITY_IDS as readonly string[]).includes(id);
}

function communityDefaultPlace(communityId: HallCommunityId): PlaceId {
  switch (communityId) {
    case 'judaism':
      return 'temple_mount';
    case 'islam':
      return 'dome_of_the_rock';
    case 'christianity':
      return 'church_of_the_holy_sepulchre';
    case 'druze':
      return 'nabi_shuayb';
    case 'bedouin':
      return 'negev';
    case 'circassian':
      return 'galilee';
    case 'bahai':
      return 'haifa_acre';
  }
}

function communityDefaultIdeas(communityId: HallCommunityId): UniversalIdeaId[] {
  switch (communityId) {
    case 'judaism':
      return ['diversity', 'light_wisdom', 'peace_unity'];
    case 'islam':
      return ['light_wisdom', 'hospitality', 'inner_stillness'];
    case 'christianity':
      return ['light_wisdom', 'dialogue_balance', 'peace_unity'];
    case 'druze':
      return ['covenant_trust', 'hospitality'];
    case 'bedouin':
      return ['hospitality', 'peace_unity', 'dialogue_balance'];
    case 'circassian':
      return ['covenant_trust', 'inner_stillness', 'diversity'];
    case 'bahai':
      return ['peace_unity', 'diversity', 'dialogue_balance'];
  }
}

const BIBLICAL_TRANSLATIONS: Record<
  string,
  {
    nameAr: string;
    nameEn: string;
    roleAr: string;
    roleEn: string;
    periodAr: string;
    periodEn: string;
    summaryAr: string;
    summaryEn: string;
    ideas: UniversalIdeaId[];
  }
> = {
  solomon: {
    nameAr: 'الملك سليمان',
    nameEn: 'King Solomon',
    roleAr: 'باني الهيكل الأول',
    roleEn: 'Builder of the First Temple',
    periodAr: 'القرن 10 ق.م',
    periodEn: '10th c. BCE',
    summaryAr: 'بنى الهيكل الأول في القدس ودعا أن يكون بيت صلاة للجميع بحكمة وسلام.',
    summaryEn: 'Built the First Temple in Jerusalem and prayed it would be a house of prayer for all peoples.',
    ideas: ['light_wisdom', 'hospitality'],
  },
  hezekiah: {
    nameAr: 'الملك حزقيا',
    nameEn: 'King Hezekiah',
    roleAr: 'ملك يهوذا ومجدّد الوحدة',
    roleEn: 'King of Judah · Restorer',
    periodAr: 'القرن 8 ق.م',
    periodEn: '8th c. BCE',
    summaryAr: 'دعا جميع الناس للالتقاء معاً وحافظ على الأمل في أوقات التحدي.',
    summaryEn: 'Invited everyone back together and held steady hope during difficult times.',
    ideas: ['peace_unity', 'covenant_trust'],
  },
  josiah: {
    nameAr: 'الملك يوشيا',
    nameEn: 'King Josiah',
    roleAr: 'مجدّد العهد والتعليم',
    roleEn: 'Renewed Covenant & Study',
    periodAr: 'القرن 7 ق.م',
    periodEn: '7th c. BCE',
    summaryAr: 'أصغى إلى كتاب التوراة وسعى للعدل والصدق وإصلاح البيت.',
    summaryEn: 'Listened carefully to the scroll and guided renewal through fairness and study.',
    ideas: ['covenant_trust', 'light_wisdom'],
  },
  isaiah: {
    nameAr: 'النبي إشعيا',
    nameEn: 'Prophet Isaiah',
    roleAr: 'نبي السلام والأمل',
    roleEn: 'Prophet of Peace & Vision',
    periodAr: 'القرن 8 ق.م',
    periodEn: '8th c. BCE',
    summaryAr: 'بشّر بسلام تتعايش فيه الشعوب وتتحول فيه السيوف إلى أدوات خير.',
    summaryEn: 'Spoke of peace among nations turning swords into tools of farming and care.',
    ideas: ['peace_unity', 'light_wisdom'],
  },
  jeremiah: {
    nameAr: 'النبي إرميا',
    nameEn: 'Prophet Jeremiah',
    roleAr: 'نبي الصدق والأمل',
    roleEn: 'Prophet of Honesty & Hope',
    periodAr: 'القرن 6 ق.م',
    periodEn: '6th c. BCE',
    summaryAr: 'علّمنا أن نقول الحقيقة بلطف ونحتفظ بالأمل حتى عند الحزن.',
    summaryEn: 'Taught speaking truth with care and keeping hope alive even through loss.',
    ideas: ['inner_stillness', 'covenant_trust'],
  },
  zerubbabel: {
    nameAr: 'زربابل',
    nameEn: 'Zerubbabel',
    roleAr: 'قائد إعادة البناء',
    roleEn: 'Leader of Rebuilding',
    periodAr: 'القرن 6 ق.م',
    periodEn: '6th c. BCE',
    summaryAr: 'قاد إعادة البناء بروح التعاون لا بالقوة بل بالروح الطيبة.',
    summaryEn: 'Led rebuilding with shared spirit and teamwork — “not by force, but by spirit.”',
    ideas: ['peace_unity', 'dialogue_balance'],
  },
  yehoshua_kohen: {
    nameAr: 'يهوشع الكاهن الأعظم',
    nameEn: 'Joshua the High Priest',
    roleAr: 'الكاهن الأعظم في العودة',
    roleEn: 'High Priest of the Return',
    periodAr: 'القرن 6 ق.م',
    periodEn: '6th c. BCE',
    summaryAr: 'حمل صدرية الاثني عشر حجراً مذكراً بأن كل شخص مهم في المجتمع.',
    summaryEn: 'Wore the 12-stone Choshen reminding the community that every person belongs.',
    ideas: ['diversity', 'covenant_trust'],
  },
  ezra: {
    nameAr: 'عزرا الكاتب',
    nameEn: 'Ezra the Scribe',
    roleAr: 'معلّم التوراة والقراءة',
    roleEn: 'Teacher & Scribe',
    periodAr: 'القرن 5 ق.م',
    periodEn: '5th c. BCE',
    summaryAr: 'قرأ للناس بصوت واضح وشرح لهم المعاني ليتعلّم الجميع معاً.',
    summaryEn: 'Read aloud clearly and explained meanings so everyone could learn together.',
    ideas: ['light_wisdom', 'dialogue_balance'],
  },
  nehemiah: {
    nameAr: 'نحميا',
    nameEn: 'Nehemiah',
    roleAr: 'باني الأسوار والتعاون',
    roleEn: 'Builder & Organizer',
    periodAr: 'القرن 5 ق.م',
    periodEn: '5th c. BCE',
    summaryAr: 'قسّم العمل بين العائلات ليبني الجميع معاً باحترام وتكافل.',
    summaryEn: 'Organized families side by side so everyone shared the work of rebuilding.',
    ideas: ['dialogue_balance', 'hospitality'],
  },
  herod: {
    nameAr: 'هيرودس الكبير',
    nameEn: 'Herod the Great',
    roleAr: 'موسّع الساحة الكبرى',
    roleEn: 'Expander of the Grand Plaza',
    periodAr: 'القرن 1 ق.م',
    periodEn: '1st c. BCE',
    summaryAr: 'وسّع ساحات الهيكل الحجرية لاستقبال الزوار القادمين من بعيد.',
    summaryEn: 'Expanded the stone courtyards to welcome pilgrims visiting from many regions.',
    ideas: ['hospitality', 'diversity'],
  },
};

function mapBiblicalCharacters(): MatrixCharacterItem[] {
  return BIBLICAL_CHARACTERS.map((ch) => {
    const tr = BIBLICAL_TRANSLATIONS[ch.id];
    const ideas = tr?.ideas ?? ['light_wisdom', 'peace_unity'];
    return {
      id: `bib_${ch.id}`,
      originKind: 'biblical_3d',
      representationType: 'historical',
      communityId: 'judaism',
      universalIdeas: ideas,
      placeId: 'temple_mount',
      accentHex: ch.accentHex,
      name: {
        he: ch.name,
        ar: tr?.nameAr ?? ch.name,
        en: tr?.nameEn ?? ch.name,
      },
      role: {
        he: ch.role,
        ar: tr?.roleAr ?? ch.role,
        en: tr?.roleEn ?? ch.role,
      },
      period: {
        he: ch.period,
        ar: tr?.periodAr ?? ch.period,
        en: tr?.periodEn ?? ch.period,
      },
      summary: {
        junior: {
          he: ch.selfIntro,
          ar: tr?.summaryAr ?? ch.selfIntro,
          en: tr?.summaryEn ?? ch.selfIntro,
        },
        explorer: {
          he: `${ch.selfIntro} ${ch.templeConnection}`,
          ar: tr?.summaryAr ?? ch.selfIntro,
          en: tr?.summaryEn ?? ch.selfIntro,
        },
      },
      learningFocus: {
        junior: {
          he: `עֵרֶךְ מֶרְכָּזִי: ${ch.resilienceValue}`,
          ar: `القيمة المحورية: ${tr?.roleAr ?? ch.resilienceValue}`,
          en: `Core value: ${tr?.roleEn ?? ch.resilienceValue}`,
        },
        explorer: {
          he: ch.templeConnection,
          ar: tr?.summaryAr ?? ch.templeConnection,
          en: tr?.summaryEn ?? ch.templeConnection,
        },
      },
      attireNote: {
        he: ch.appearanceNote,
        ar: 'ملابس تاريخية تحترم التراث، وتظهر صدرية الكاهن الأعظم كاملة على المقدمة.',
        en: 'Historically inspired garments; the High Priest wears the full 12-stone Choshen.',
      },
      ethicalNote: {
        he: 'דמות מקראית מן העבר המטיילת במרחב בית המקדש.',
        ar: 'شخصية تاريخية توراتية تتجول في ساحة الهيكل.',
        en: 'Historical biblical figure walking inside the Temple courtyard.',
      },
      dialoguePrompt: {
        junior: {
          he: `מָה נִתָּן לִלְמֹד מֵהָעֵרֶךְ «${ch.resilienceValue}» לַכִּתָּה שֶׁלָּנוּ?`,
          ar: 'ماذا نتعلم من هذه الشخصية لحياتنا في الصف؟',
          en: 'What lesson can we bring from this figure into our classroom?',
        },
        explorer: {
          he: `כיצד דמותו של ${ch.name} ממחישה את החיבור בין זיכרון הדורות לבניית חוסן משותף?`,
          ar: 'كيف تعكس هذه الشخصية الصلة بين الذاكرة التاريخية وبناء الصمود المشترك؟',
          en: 'How does this figure connect historical memory with building shared resilience?',
        },
      },
      musicCueLabel: {
        he: 'נעימת נבל וכינור קדומה',
        ar: 'لحن القيثارة الهادئ',
        en: 'Gentle ancient harp cue',
      },
      teleportCharacterId: ch.id,
    };
  });
}

function mapCompendiumCharacters(): MatrixCharacterItem[] {
  return COMPENDIUM_CHARACTERS.map((ch) => {
    const communityId: HallCommunityId = isHallCommunityId(ch.communityId)
      ? ch.communityId
      : 'judaism';
    return {
      id: ch.id,
      originKind: 'compendium',
      representationType: ch.representationType,
      communityId,
      universalIdeas: communityDefaultIdeas(communityId),
      placeId: communityDefaultPlace(communityId),
      accentHex:
        communityId === 'islam'
          ? '#2E8B8B'
          : communityId === 'christianity'
            ? '#8C4A5A'
            : communityId === 'druze'
              ? '#4E7A5B'
              : '#D4A843',
      name: ch.names,
      role: ch.roleInGame,
      period: {
        he: ch.representationType === 'historical' ? 'דמות מן העבר' : 'דמות מלווה ללימוד',
        ar: ch.representationType === 'historical' ? 'شخصية تاريخية' : 'نموذج تربوي',
        en: ch.representationType === 'historical' ? 'Historical Figure' : 'Pedagogical Archetype',
      },
      summary: {
        junior: ch.dialogueTree.opening,
        explorer: ch.dialogueTree.opening,
      },
      learningFocus: {
        junior: ch.learningFocus,
        explorer: ch.learningFocus,
      },
      attireNote: ch.attireAndTraits,
      ethicalNote: ch.redLineRule,
      dialoguePrompt: {
        junior: ch.dialogueTree.juniorPrompt,
        explorer: ch.dialogueTree.explorerPrompt,
      },
      musicCueLabel: ch.musicCue,
      openHallCommunityId: ch.communityId,
    };
  });
}

function mapHallRepresentatives(): MatrixCharacterItem[] {
  return HALL_COMMUNITIES.map((comm) => {
    const communityId: HallCommunityId = isHallCommunityId(comm.id) ? comm.id : 'judaism';
    return {
      id: `hall_rep_${comm.id}`,
      originKind: 'hall_rep',
      representationType: 'community',
      communityId,
      universalIdeas: communityDefaultIdeas(communityId),
      placeId:
        communityId === 'bedouin' || communityId === 'circassian' || communityId === 'bahai'
          ? communityDefaultPlace(communityId)
          : 'hall_of_communities',
      accentHex: comm.accentColorHex,
      name: comm.representativeTitle,
      role: comm.name,
      period: {
        he: 'נציג/ת היכל העדות',
        ar: 'ممثل/ة قاعة الطوائف',
        en: 'Hall Representative',
      },
      summary: {
        junior: comm.openingQuote,
        explorer: comm.openingQuote,
      },
      learningFocus: {
        junior: {
          he: comm.values.map((v) => v.he).join(' · '),
          ar: comm.values.map((v) => v.ar).join(' · '),
          en: comm.values.map((v) => v.en).join(' · '),
        },
        explorer: comm.boundariesNote,
      },
      attireNote: comm.attireAndTraits,
      ethicalNote: comm.redLineRule,
      dialoguePrompt: {
        junior: comm.tourProposal.reflectionPrompt,
        explorer: comm.tourProposal.reflectionPrompt,
      },
      musicCueLabel: comm.musicCue,
      openHallCommunityId: comm.id,
    };
  });
}

function toHexColor(num: number): string {
  return `#${num.toString(16).padStart(6, '0')}`;
}

function mapHistorical18Characters(): MatrixCharacterItem[] {
  return HISTORICAL_FIGURES_18.map((ch) => ({
    id: ch.id,
    originKind: 'historical_18',
    representationType: 'historical',
    communityId: ch.religion,
    universalIdeas: ch.universalIdeaIds,
    placeId: ch.visual.sanctuaryPlaceId,
    accentHex: ch.accentColorHex,
    name: ch.name,
    role: ch.role,
    period: ch.period,
    eraId: ch.era,
    eraLabel: ch.eraLabel,
    symbols: ch.symbols,
    representationKind: ch.visual.representationKind,
    visualPalette: {
      robeHex: toHexColor(ch.visual.robeHex),
      accentHex: toHexColor(ch.visual.accentHex),
      badge: ch.visual.visualBadge,
      headwear: ch.visual.headwear,
      prop: ch.visual.prop,
    },
    summary: {
      junior: ch.centralIdeas,
      explorer: ch.centralIdeas,
    },
    learningFocus: {
      junior: ch.symbols,
      explorer: ch.symbols,
    },
    attireNote: ch.periodAttire,
    ethicalNote: ch.ethicalNote,
    dialoguePrompt: {
      junior: ch.dialogueQuestion,
      explorer: ch.dialogueQuestion,
    },
    musicCueLabel:
      ch.religion === 'judaism'
        ? { he: 'נעימת נבל קדומה', ar: 'لحن قيثارة هادئ', en: 'Gentle harp cue' }
        : ch.religion === 'christianity'
          ? { he: 'נעימת פעמון וכלי מיתר שקטה', ar: 'لحن أجراس هادئ', en: 'Soft bell & choral cue' }
          : { he: 'נעימת עוד ונאי שלווה', ar: 'لحن عود وناي هادئ', en: 'Gentle oud & ney cue' },
    openHallCommunityId: ch.religion,
  }));
}

export const UNIFIED_CHARACTERS: MatrixCharacterItem[] = [
  ...mapHistorical18Characters(),
  ...mapBiblicalCharacters(),
  ...mapCompendiumCharacters(),
  ...mapHallRepresentatives(),
];

function stationToCommunity(stationId: StationId): HallCommunityId {
  switch (stationId) {
    case 'temple_mount':
      return 'judaism';
    case 'dome_of_the_rock':
      return 'islam';
    case 'church_of_the_holy_sepulchre':
      return 'christianity';
    case 'nabi_shuayb_covenant':
      return 'druze';
  }
}

export function stationToPlace(stationId: StationId): PlaceId {
  switch (stationId) {
    case 'temple_mount':
      return 'temple_mount';
    case 'dome_of_the_rock':
      return 'dome_of_the_rock';
    case 'church_of_the_holy_sepulchre':
      return 'church_of_the_holy_sepulchre';
    case 'nabi_shuayb_covenant':
      return 'nabi_shuayb';
  }
}

function virtueToIdea(virtueId: VirtueId): UniversalIdeaId {
  switch (virtueId) {
    case 'pause':
      return 'inner_stillness';
    case 'diversity':
      return 'diversity';
    case 'balance':
      return 'dialogue_balance';
    case 'peace':
      return 'peace_unity';
  }
}

function buildUnifiedMissions(): MatrixMissionItem[] {
  const sanctuaryRows: MatrixMissionItem[] = THREE_FAITHS_STATIONS.map((s) => {
    const communityId = stationToCommunity(s.id);
    return {
      id: `ms_sanctuary_${s.id}`,
      missionType: 'sanctuary',
      communityId,
      universalIdeas: communityDefaultIdeas(communityId),
      placeId: stationToPlace(s.id),
      title: s.title,
      instruction: {
        junior: s.challenges.junior.prompt,
        explorer: s.challenges.explorer.prompt,
      },
      accentHex: s.accentColorHex,
      stationId: s.id,
    };
  });

  const subStationRows: MatrixMissionItem[] = SANCTUARY_SUB_STATIONS.map((sub) => {
    const communityId = stationToCommunity(sub.stationId);
    const idea: UniversalIdeaId =
      sub.kind === 'origin'
        ? 'covenant_trust'
        : sub.kind === 'symbol'
          ? 'light_wisdom'
          : 'peace_unity';
    return {
      id: `ms_sub_${sub.id}`,
      missionType: 'sub_station',
      communityId,
      universalIdeas: [idea, 'dialogue_balance'],
      placeId: stationToPlace(sub.stationId),
      title: sub.title,
      instruction: {
        junior: sub.challenges.junior.prompt,
        explorer: sub.challenges.explorer.prompt,
      },
      accentHex:
        communityId === 'islam'
          ? '#2E8B8B'
          : communityId === 'christianity'
            ? '#8C4A5A'
            : communityId === 'druze'
              ? '#4E7A5B'
              : '#D4A843',
      stationId: sub.stationId,
    };
  });

  const symbolRows: MatrixMissionItem[] = COMMUNITY_SYMBOL_MISSIONS.map((sym) => {
    const communityId: HallCommunityId = isHallCommunityId(sym.communityId)
      ? sym.communityId
      : 'judaism';
    return {
      id: `ms_sym_${sym.id}`,
      missionType: 'symbol',
      communityId,
      universalIdeas: communityDefaultIdeas(communityId).slice(0, 2),
      placeId: 'hall_of_communities',
      title: sym.symbolName,
      instruction: {
        junior: sym.challenges.junior.prompt,
        explorer: sym.challenges.explorer.prompt,
      },
      accentHex:
        HALL_COMMUNITIES.find((c) => c.id === communityId)?.accentColorHex ?? '#D4A843',
      hallCommunityId: sym.communityId,
    };
  });

  const virtueRows: MatrixMissionItem[] = VIRTUE_STATIONS.map((v) => ({
    id: `ms_virtue_${v.id}`,
    missionType: 'virtue',
    communityId: 'universal',
    universalIdeas: [virtueToIdea(v.id)],
    placeId: 'hall_of_communities',
    title: v.title,
    instruction: {
      junior: v.challenges.junior.prompt,
      explorer: v.challenges.explorer.prompt,
    },
    accentHex: v.colorHex,
    virtueId: v.id,
  }));

  return [...sanctuaryRows, ...subStationRows, ...symbolRows, ...virtueRows];
}

export const UNIFIED_MISSIONS: MatrixMissionItem[] = buildUnifiedMissions();

export const CONTENT_MATRIX_ROWS: MatrixOverviewRow[] = [
  ...UNIFIED_SOURCES.map((s): MatrixOverviewRow => ({
    id: `row_${s.id}`,
    entityId: s.id,
    entityType: s.kind,
    explorerTab: 'sources',
    communityId: s.communityId,
    universalIdeas: s.universalIdeas,
    placeId: s.placeId,
    title: s.title,
    summary: s.description,
    accentHex:
      HALL_COMMUNITIES.find((c) => c.id === s.communityId)?.accentColorHex ?? '#D4A843',
    linkedSourceId: s.id,
  })),
  ...UNIFIED_CHARACTERS.map((c): MatrixOverviewRow => ({
    id: `row_${c.id}`,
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
  ...UNIFIED_DIALOGUE_CARDS.map((d): MatrixOverviewRow => ({
    id: `row_${d.id}`,
    entityId: d.id,
    entityType: 'dialogue',
    explorerTab: 'dialogue',
    communityId: d.communityId,
    universalIdeas: d.universalIdeas,
    placeId: d.placeId,
    title: d.title,
    summary: d.story,
    accentHex:
      HALL_COMMUNITIES.find((c) => c.id === d.communityId)?.accentColorHex ?? '#D4A843',
    linkedSourceId: d.linkedSourceId,
  })),
  ...UNIFIED_MISSIONS.map((m): MatrixOverviewRow => ({
    id: `row_${m.id}`,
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

export function matchesMatrixFilter(
  item: {
    communityId: HallCommunityId | 'universal';
    universalIdeas: UniversalIdeaId[];
    placeId: PlaceId;
  },
  communityFilter: CommunityFilterValue,
  ideaFilter: 'all' | UniversalIdeaId,
  placeFilter: 'all' | PlaceId,
): boolean {
  if (communityFilter !== 'all' && item.communityId !== communityFilter) {
    return false;
  }
  if (ideaFilter !== 'all' && !item.universalIdeas.includes(ideaFilter)) {
    return false;
  }
  if (placeFilter !== 'all' && item.placeId !== placeFilter) {
    return false;
  }
  return true;
}

export function getRelatedCounts(
  communityId: HallCommunityId | 'universal',
  ideaId?: UniversalIdeaId,
  placeId?: PlaceId,
): { sources: number; characters: number; dialogue: number; missions: number } {
  const cf: CommunityFilterValue = communityId === 'universal' ? 'all' : communityId;
  const inf = ideaId ?? 'all';
  const pf = placeId ?? 'all';
  return {
    sources: UNIFIED_SOURCES.filter((s) => matchesMatrixFilter(s, cf, inf, pf)).length,
    characters: UNIFIED_CHARACTERS.filter((c) => matchesMatrixFilter(c, cf, inf, pf)).length,
    dialogue: UNIFIED_DIALOGUE_CARDS.filter((d) => matchesMatrixFilter(d, cf, inf, pf)).length,
    missions: UNIFIED_MISSIONS.filter((m) => matchesMatrixFilter(m, cf, inf, pf)).length,
  };
}

export function exportContentMatrixJson(): string {
  return JSON.stringify(
    {
      schemaVersion: '1.0',
      app: 'Or Amim — Light of Nations',
      axes: {
        communities: HALL_COMMUNITY_IDS,
        universalIdeas: [
          'inner_stillness',
          'diversity',
          'dialogue_balance',
          'peace_unity',
          'hospitality',
          'covenant_trust',
          'light_wisdom',
        ],
        places: [
          'temple_mount',
          'dome_of_the_rock',
          'church_of_the_holy_sepulchre',
          'nabi_shuayb',
          'hall_of_communities',
          'negev',
          'galilee',
          'haifa_acre',
        ],
      },
      counts: {
        sourcesAndGlossary: UNIFIED_SOURCES.length,
        characters: UNIFIED_CHARACTERS.length,
        dialogueCards: UNIFIED_DIALOGUE_CARDS.length,
        missions: UNIFIED_MISSIONS.length,
        totalRows: CONTENT_MATRIX_ROWS.length,
      },
      items: CONTENT_MATRIX_ROWS,
    },
    null,
    2,
  );
}

export function toCommunityFilter(id?: CommunityId | 'all' | null): CommunityFilterValue {
  if (!id || id === 'all') return 'all';
  return isHallCommunityId(id) ? id : 'all';
}
