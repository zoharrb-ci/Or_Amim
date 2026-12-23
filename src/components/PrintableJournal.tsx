import {
  FABRIC_OF_LIGHT_STONES,
  HALL_COMMUNITIES,
} from '../data/communitiesAndCharacters';
import { COMMUNITY_SYMBOL_MISSIONS } from '../data/newContent';
import {
  COMPLEXITY_BAND_FULL_LABELS,
  normalizeComplexityBand,
} from '../game/complexity';
import {
  CEFR_LEVEL_META,
  normalizeCefrLevel,
} from '../i18n/englishCefr';
import { resolveLocalizedWithCefr } from '../i18n/englishLevelContent';
import {
  LANGUAGE_DIRECTION,
  UI_TRANSLATIONS,
} from '../i18n/translations';
import type { EnglishCefrLevel, GameSessionState, ThreeFaithsStation } from '../types';

interface PrintableJournalProps {
  session: GameSessionState;
  stations: ThreeFaithsStation[];
  hidden?: boolean;
}

const PRINT_COPY = {
  ambassadorBadge: {
    he: 'שגריר/ת אור עמים — אריג האור',
    ar: 'سفير/ة نور الأمم — نسيج النور',
    en: 'Light of Nations Ambassador — Fabric of Light',
  },
  anonymousHeader: {
    he: 'שיתוף כיתתי אנונימי — ללא שמות אישיים או פרטים מזהים',
    ar: 'مشاركة صفية مجهولة الهوية — دون أسماء شخصية أو بيانات معرّفة',
    en: 'Anonymous Class Share — no personal names or identifiers included',
  },
  symbolsSummary: {
    he: 'סמלים ומוקדים שנלמדו',
    ar: 'الرموز والمحطات التي تم تعلمها',
    en: 'Learned Symbols & Stations',
  },
  closingCircleTitle: {
    he: 'משפט אחדות ואבן „אריג האור” שנבחרה',
    ar: 'جملة الوحدة وحجر «نسيج النور» المختار',
    en: 'Unity Sentence & Chosen Fabric of Light Stone',
  },
  reflectionsTitle: {
    he: 'תמצית רפלקציות אישיות',
    ar: 'ملخص التأملات الشخصية',
    en: 'Saved Reflections Summary',
  },
  feedbackJunior: {
    he: 'איזה יופי! הקשבת, למדת סמלים של שכנים וחיברת את הטבעות לאור אחד משותף.',
    ar: 'عمل رائع! أصغيت وتعلّمت رموز الجيران وجمعت الحلقات في نور واحد مشترك.',
    en: 'Wonderful work! You listened, learned neighbors’ symbols, and joined the rings into shared light.',
  },
  feedbackExplorer: {
    he: 'כל הכבוד! הפגנת סקרנות, הקשבה וכבוד אמיתי לכל קהילה, מסורת וגבול.',
    ar: 'أحسنت! أظهرت فضولاً وإصغاءً واحتراماً حقيقياً لكل مجتمع وتقليد.',
    en: 'Well done! You showed curiosity, attentive listening, and genuine respect for every community and tradition.',
  },
  toursTitle: {
    he: 'הצעות סיור שמורות',
    ar: 'اقتراحات الزيارات المحفوظة',
    en: 'Saved Site Visits',
  },
  minutesUnit: { he: 'דק׳', ar: 'دقيقة', en: 'min' },
};

export function PrintableJournal({
  session,
  stations,
  hidden = false,
}: PrintableJournalProps) {
  if (hidden) return null;

  const {
    language,
    ageTier,
    completedStations,
    completedVirtues,
    completedSymbolMissions,
    collectedTokens,
    journalEntries,
    anonymousClassShare,
    selectedFabricStoneId,
    closingListeningSentence,
    selectedTourIds,
  } = session;
  const dir = LANGUAGE_DIRECTION[language];
  const cefrLevel = normalizeCefrLevel(session.cefrLevel, ageTier);
  const cefrMeta = CEFR_LEVEL_META[cefrLevel];
  const resolveText = (entry: { he: string; ar: string; en: string; enLevels?: Partial<Record<EnglishCefrLevel, string>> }) =>
    resolveLocalizedWithCefr(entry, language, cefrLevel, ageTier);

  const selectedStone = selectedFabricStoneId
    ? FABRIC_OF_LIGHT_STONES.find((s) => s.id === selectedFabricStoneId) ?? null
    : null;
  const completedStationObjs = stations.filter((s) =>
    completedStations.includes(s.id),
  );
  const symbolDoneCount = COMMUNITY_SYMBOL_MISSIONS.filter(
    (m) => completedSymbolMissions[m.id],
  ).length;
  const savedTours = HALL_COMMUNITIES.filter((c) =>
    selectedTourIds.includes(c.tourProposal.id),
  );

  return (
    <div
      className="print-only hidden p-6 text-slate-900 bg-white max-w-[210mm] mx-auto"
      dir={dir}
    >
      {/* Compact 1-Page Certificate Header */}
      <header className="border-2 border-amber-500 rounded-xl p-4 mb-4 text-center break-inside-avoid">
        <p className="text-xs font-bold text-emerald-800 tracking-wide">
          ✦ {PRINT_COPY.ambassadorBadge[language]} ✦
        </p>
        <h1 className="font-display text-2xl font-bold mt-1">
          {UI_TRANSLATIONS.journalTitle[language]} — {UI_TRANSLATIONS.appTitle[language]}
        </h1>
        <p className="text-xs text-slate-600 mt-1">
          {UI_TRANSLATIONS.keysCollected[language]}: {collectedTokens.length}/4 ·{' '}
          {completedStations.length}/4 · {completedVirtues.length}/4 ·{' '}
          {symbolDoneCount}/{COMMUNITY_SYMBOL_MISSIONS.length}
        </p>
        <p className="text-[11px] text-slate-700 mt-1">
          <strong>
            {language === 'ar'
              ? 'مستوى التعقيد:'
              : language === 'en'
                ? 'Level:'
                : 'רמת מורכבות:'}
          </strong>{' '}
          {COMPLEXITY_BAND_FULL_LABELS[normalizeComplexityBand(session.complexityBand ?? ageTier)][language]}
          {language === 'en' && (
            <>
              {' · '}
              <strong>English Level (CEFR):</strong> {cefrMeta.code} ({cefrMeta.title})
            </>
          )}
          {session.lastTreePosition && (
            <>
              {' · '}
              {session.lastTreePosition.spaceLabel} › {session.lastTreePosition.branchLabel} (
              {session.lastTreePosition.stepIndex}/{session.lastTreePosition.totalSteps})
            </>
          )}
        </p>
        {anonymousClassShare && (
          <p className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-300 rounded px-2 py-1 mt-2 inline-block">
            {PRINT_COPY.anonymousHeader[language]}
          </p>
        )}
      </header>

      {/* 1. Learned Faith & Community Symbols Summary */}
      <section className="border border-slate-300 rounded-lg p-3 mb-3 break-inside-avoid">
        <h2 className="text-xs font-bold text-slate-900 mb-1.5">
          {PRINT_COPY.symbolsSummary[language]}
        </h2>
        <div className="grid grid-cols-2 gap-1.5 text-[11px]">
          {completedStationObjs.map((st) => (
            <div key={st.id} className="rounded bg-slate-50 border border-slate-200 px-2 py-1">
              <strong>{resolveText(st.title)}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Concise Saved Reflections Summary */}
      <section className="border border-slate-300 rounded-lg p-3 mb-3 break-inside-avoid">
        <h2 className="text-xs font-bold text-slate-900 mb-1.5">
          {PRINT_COPY.reflectionsTitle[language]}
        </h2>
        {journalEntries.length === 0 ? (
          <p className="text-[11px] text-slate-500">
            {UI_TRANSLATIONS.journalEmpty[language]}
          </p>
        ) : (
          <ul className="space-y-1 text-[11px] leading-snug">
            {journalEntries.slice(0, 4).map((entry, idx) => {
              const st = stations.find((s) => s.id === entry.stationId);
              return (
                <li key={`${entry.timestamp}-${idx}`} className="border-b border-slate-100 pb-1 last:border-b-0">
                  <strong>{st ? st.title[language] : entry.stationId}:</strong> {entry.text}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* 3. Personal Closing / Unity Sentence & Chosen Stone */}
      {(selectedStone || closingListeningSentence.trim()) && (
        <section className="border border-amber-400 bg-amber-50/40 rounded-lg p-3 mb-3 break-inside-avoid">
          <h2 className="text-xs font-bold text-slate-900 mb-1">
            {PRINT_COPY.closingCircleTitle[language]}
          </h2>
          {selectedStone && (
            <p className="text-[11px] font-semibold text-amber-900 mb-0.5">
              ✦ {selectedStone.name[language]} — {selectedStone.valueLabel[language]}
            </p>
          )}
          {closingListeningSentence.trim() && (
            <p className="text-xs text-slate-800 italic">
              „{closingListeningSentence.trim()}”
            </p>
          )}
        </section>
      )}

      {/* Optional compact saved tours list */}
      {savedTours.length > 0 && (
        <section className="border border-slate-300 rounded-lg p-3 mb-3 break-inside-avoid">
          <h2 className="text-xs font-bold text-slate-900 mb-1">
            {PRINT_COPY.toursTitle[language]}
          </h2>
          <p className="text-[11px] text-slate-700">
            {savedTours
              .map(
                (c) =>
                  `${c.tourProposal.siteName[language]} (${c.tourProposal.durationMinutes} ${PRINT_COPY.minutesUnit[language]})`,
              )
              .join(' · ')}
          </p>
        </section>
      )}

      {/* 4. Dynamic Age/Language Formative Feedback */}
      <footer className="rounded-lg bg-emerald-50 border border-emerald-300 p-3 text-center break-inside-avoid">
        <p className="text-xs font-bold text-emerald-900">
          {PRINT_COPY.ambassadorBadge[language]}
        </p>
        <p className="text-[11px] text-emerald-950 mt-0.5">
          {ageTier === 'junior'
            ? resolveText(PRINT_COPY.feedbackJunior)
            : resolveText(PRINT_COPY.feedbackExplorer)}
        </p>
      </footer>
    </div>
  );
}
