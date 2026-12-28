import React, { useState } from 'react';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  FABRIC_OF_LIGHT_STONES,
  HALL_COMMUNITIES,
} from '../data/communitiesAndCharacters';
import { RESPECT_CHECK_QUESTIONS } from '../game/respectCheck';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type {
  GameSessionState,
  LanguageCode,
  ThreeFaithsStation,
  UnityTokenId,
} from '../types';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { HelpGuidanceButton } from './HelpGuidanceButton';
import { MissionPositionIndicator } from './MissionPositionIndicator';

interface IntegrationGateModalProps {
  isOpen: boolean;
  session: GameSessionState;
  stations: ThreeFaithsStation[];
  onMarkRespectQuizPassed?: (passed: boolean) => void;
  onUpdateClosingCircle?: (stoneId: string | null, listeningSentence: string) => void;
  onToggleAnonymousShare?: (anonymous: boolean) => void;
  onClose: () => void;
  onResetSession: () => void;
}

const TOKEN_FULL_LABELS: Record<UnityTokenId, Record<LanguageCode, string>> = {
  stone_of_unity: {
    he: 'אבן האחדות (בית המקדש)',
    ar: 'حجر الوحدة (الهيكل)',
    en: 'Stone of Unity (The Temple)',
  },
  dome_of_light: {
    he: 'כיפת האור (כיפת הסלע)',
    ar: 'قبة النور (قبة الصخرة)',
    en: 'Dome of Light (Dome of the Rock)',
  },
  candle_of_hope: {
    he: 'נר התקווה (כנסיית הקבר)',
    ar: 'شمعة الرجاء (كنيسة القيامة)',
    en: 'Candle of Hope (Holy Sepulchre)',
  },
  stone_of_covenant: {
    he: 'אבן הברית (מקאם נבי שועייב)',
    ar: 'حجر الميثاق (مقام النبي شعيب)',
    en: 'Stone of Covenant (Maqam Nabi Shu’ayb)',
  },
};

const CERTIFICATE_COPY = {
  title: {
    he: 'תעודת שומרי החוסן והאחדות — אריג האור',
    ar: 'شهادة حراس الصمود والوحدة — نسيج النور',
    en: 'Certificate of Resilience & Unity — Fabric of Light',
  },
  subtitle: {
    he: 'הושלם מסע המפגש הבין־דתי (לפחות 3 מוקדים מתוך 4) בעברית, ערבית ואנגלית',
    ar: 'اكتمل مسار اللقاء بين الأديان (3 محطات على الأقل من أصل 4) بالعربية والعبرية والإنجليزية',
    en: 'Interfaith encounter completed (at least 3 of 4 stations) in Hebrew, Arabic, and English',
  },
  holderPlaceholder: {
    he: 'שם הקבוצה / הכיתה / המשתתפים (אופציונלי)',
    ar: 'اسم المجموعة / الصف / المشاركين (اختياري)',
    en: 'Group / Class / Participants Name (optional)',
  },
  anonymousToggle: {
    he: 'שיתוף כיתתי אנונימי (מסתיר שמות מזהים בייצוא PDF)',
    ar: 'مشاركة صفية مجهولة الهوية (إخفاء الأسماء في ملف PDF)',
    en: 'Anonymous Class Share (clears personal identifiers on PDF export)',
  },
  anonymousLabel: {
    he: 'קבוצת שיח (שיתוף ללא שם)',
    ar: 'مجموعة حوار (مشاركة مجهولة الهوية)',
    en: 'Dialogue Group (Anonymous Class Share)',
  },
  closingTitle: {
    he: 'סבב סגירה קבוצתי — 12 אבני „אריג האור”',
    ar: 'دائرة الختام الجماعية — 12 حجراً من «نسيج النور»',
    en: 'Closing Circle — 12 Stones of the Fabric of Light',
  },
  closingHint: {
    he: 'בחרו אבן ערך אחת ומשפט הקשבה אחד שאתם לוקחים איתכם להמשך הדרך:',
    ar: 'اختاروا حجر قيمة واحداً وجملة إصغاء واحدة تأخذونها معكم:',
    en: 'Choose one value stone and one listening sentence to carry forward:',
  },
  listeningPlaceholder: {
    he: 'משפט הקשבה אחד שלמדתי היום...',
    ar: 'جملة إصغاء واحدة تعلّمتها اليوم...',
    en: 'One listening sentence I carry forward today...',
  },
  hospitalityHeading: {
    he: 'שולחן האירוח המשותף',
    ar: 'مائدة الضيافة المشتركة',
    en: 'Shared Hospitality Table',
  },
  toursHeading: {
    he: 'הצעות סיור שנשמרו להמשך הלמידה',
    ar: 'اقتراحات الزيارات المحفوظة',
    en: 'Selected Site Visit Proposals',
  },
  printBtn: {
    he: 'הדפסה / שמירת PDF',
    ar: 'طباعة / حفظ PDF',
    en: 'Print / Save PDF',
  },
  resetBtn: {
    he: 'התחלת מסע חדש',
    ar: 'بدء مسار جديد',
    en: 'Start New Journey',
  },
  closeBtn: {
    he: 'סגירה',
    ar: 'إغلاق',
    en: 'Close',
  },
  lockedMessage: {
    he: 'יש להשלים לפחות 3 מוקדים (מתוך 4) ולעבור בקרת כבוד כדי להנפיק את התעודה המשותפת.',
    ar: 'يجب إكمال 3 محطات على الأقل (من أصل 4) واجتياز فحص الاحترام لإصدار الشهادة المشتركة.',
    en: 'Complete at least 3 of the 4 stations and pass the respect check to issue the shared certificate.',
  },
  quizTitle: {
    he: 'מבדק 3 שאלות כבוד הדדי (לפני הפקת התעודה)',
    ar: 'اختبار 3 أسئلة للاحترام المتبادل (قبل إصدار الشهادة)',
    en: '3 Applied Mutual-Respect Questions (Required Before Printing)',
  },
  quizDone: {
    he: 'כל 3 שאלות הכבוד הושלמו בהצלחה — אפשר להדפיס תעודה!',
    ar: 'أُنجزت أسئلة الاحترام الثلاثة بنجاح — يمكن طباعة الشهادة!',
    en: 'All 3 respect questions passed — certificate ready to print!',
  },
  ambassadorBadge: {
    he: 'שגריר/ת אור עמים',
    ar: 'سفير/ة نور الأمم',
    en: 'Light of Nations Ambassador',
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
};

export const IntegrationGateModal: React.FC<IntegrationGateModalProps> = ({
  isOpen,
  session,
  stations,
  onMarkRespectQuizPassed,
  onUpdateClosingCircle,
  onToggleAnonymousShare,
  onClose,
  onResetSession,
}) => {
  const [keeperName, setKeeperName] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const {
    language,
    collectedTokens,
    completedStations,
    integrationGateUnlocked,
    journalEntries,
    selectedTourIds,
    selectedFabricStoneId,
    closingListeningSentence,
    anonymousClassShare,
  } = session;
  const dir = LANGUAGE_DIRECTION[language];

  const selectedStone =
    FABRIC_OF_LIGHT_STONES.find((s) => s.id === selectedFabricStoneId) ?? null;
  const savedTourCommunities = HALL_COMMUNITIES.filter((c) =>
    selectedTourIds.includes(c.tourProposal.id),
  );
  const completedStationObjects = stations.filter((st) =>
    completedStations.includes(st.id),
  );
  const quizPassed = session.respectQuizPassed;
  const canPrintCertificate = integrationGateUnlocked && quizPassed;

  const handleSelectQuizOption = (questionId: string, optionId: string) => {
    const next = { ...quizAnswers, [questionId]: optionId };
    setQuizAnswers(next);
    const allCorrect = RESPECT_CHECK_QUESTIONS.every((q) => {
      const picked = next[q.id];
      return q.options.some((o) => o.id === picked && o.isCorrect);
    });
    if (allCorrect && !session.respectQuizPassed) {
      onMarkRespectQuizPassed?.(true);
    }
  };

  const handlePrint = () => {
    if (!canPrintCertificate) return;
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={CERTIFICATE_COPY.title[language]}
      dir={dir}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070c16]/78 p-4 print:static print:bg-white print:p-0"
    >
      <div className="modal-enter max-h-[92vh] w-full max-w-3xl overflow-y-auto subtle-scroll rounded-2xl border-2 border-amber-500/70 bg-stone-50 p-6 text-stone-900 shadow-2xl print:max-h-none print:border print:shadow-none">
        <div className="flex items-start justify-between gap-4 print:hidden">
          <div>
            <h2 className="font-display text-2xl font-bold text-stone-900">
              {CERTIFICATE_COPY.title[language]}
            </h2>
            <p className="text-sm text-stone-600">
              {CERTIFICATE_COPY.subtitle[language]}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {language === 'en' && (
              <EnglishCefrSelector variant="badge" theme="light" />
            )}
            <HelpGuidanceButton topic="integration_gate" language={language} theme="light" />
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-800 hover:bg-stone-200 cursor-pointer"
            >
              {CERTIFICATE_COPY.closeBtn[language]}
            </button>
          </div>
        </div>

        <MissionPositionIndicator
          theme="light"
          language={language}
          spaceLabel={
            language === 'ar'
              ? 'بوابة الوحدة'
              : language === 'en'
                ? 'Unity Gate'
                : 'שער האחדות'
          }
          branchLabel={
            canPrintCertificate
              ? language === 'ar'
                ? 'الشهادة جاهزة'
                : language === 'en'
                  ? 'Certificate Ready'
                  : 'תעודה מוכנה'
              : quizPassed
                ? language === 'ar'
                  ? 'دائرة الختام'
                  : language === 'en'
                    ? 'Closing Circle'
                    : 'סבב סגירה'
                : language === 'ar'
                  ? 'فحص الاحترام'
                  : language === 'en'
                    ? 'Respect Check'
                    : 'בקרת כבוד'
          }
          currentStep={canPrintCertificate ? 3 : quizPassed ? 2 : 1}
          totalSteps={3}
          completedCount={completedStations.length}
          totalCount={4}
          className="mt-4 print:hidden"
        />

        {/* Trilingual Certificate Header visible on print */}
        <div className="hidden print:block text-center border-b border-amber-400/70 pb-4 mb-4">
          <h1 className="font-display text-2xl font-bold text-stone-900">
            {CERTIFICATE_COPY.title.he} · {CERTIFICATE_COPY.title.ar}
          </h1>
          <p className="text-lg font-semibold text-stone-800 mt-1">
            {CERTIFICATE_COPY.title.en}
          </p>
          <p className="text-xs text-stone-600 mt-1">
            {CERTIFICATE_COPY.subtitle[language]}
          </p>
        </div>

        {/* Visual Summary Card: 4 Keys · 4 Virtues · Listening Sentence */}
        <section
          aria-label={
            language === 'ar'
              ? 'ملخص المسار'
              : language === 'en'
                ? 'Journey Summary'
                : 'סיכום המסע'
          }
          className="mt-5 rounded-2xl border border-stone-200 bg-white p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2 text-xs font-bold text-stone-800">
            <span>
              {language === 'ar'
                ? 'ملخص الرحلة قبل فتح البوابة'
                : language === 'en'
                  ? 'Journey Summary Before Opening the Gate'
                  : 'סיכום המסע לפני פתיחת השער'}
            </span>
            <span className="font-mono tabular-nums text-stone-600">
              {collectedTokens.length}/4 · {session.completedVirtues.length}/4
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(
              [
                'stone_of_unity',
                'dome_of_light',
                'candle_of_hope',
                'stone_of_covenant',
              ] as UnityTokenId[]
            ).map((tokenId) => {
              const unlocked = collectedTokens.includes(tokenId);
              return (
                <div
                  key={tokenId}
                  className={`rounded-xl border px-2.5 py-2 text-center text-xs font-semibold ${
                    unlocked
                      ? 'border-amber-500/70 bg-amber-50 text-stone-900'
                      : 'border-dashed border-stone-300 bg-stone-50 text-stone-400'
                  }`}
                >
                  <div>{unlocked ? '✦' : '○'}</div>
                  <div className="mt-0.5 leading-snug">
                    {TOKEN_FULL_LABELS[tokenId][language]}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-1 border-t border-stone-100">
            <div className="space-y-1">
              <p className="font-bold text-stone-600">
                {language === 'ar'
                  ? '4 حلقات الفضيلة'
                  : language === 'en'
                    ? '4 Dome Virtues'
                    : '4 סגולות היכל העדות'}
              </p>
              <div className="flex items-center gap-1.5">
                {[0, 1, 2, 3].map((idx) => {
                  const lit = idx < session.completedVirtues.length;
                  return (
                    <span
                      key={idx}
                      aria-hidden="true"
                      className={`h-2.5 flex-1 rounded-full ${
                        lit ? 'bg-emerald-500' : 'bg-stone-200'
                      }`}
                    />
                  );
                })}
                <span className="font-mono tabular-nums font-bold text-stone-700 ms-1">
                  {session.completedVirtues.length}/4
                </span>
              </div>
            </div>

            <div className="space-y-0.5">
              <p className="font-bold text-stone-600">
                {language === 'ar'
                  ? 'جملة الإصغاء'
                  : language === 'en'
                    ? 'Listening Sentence'
                    : 'משפט ההקשבה'}
              </p>
              <p className="text-stone-800 italic truncate">
                {closingListeningSentence?.trim()
                  ? `“${closingListeningSentence.trim()}”`
                  : language === 'ar'
                    ? 'لم تُكتب بعد — يمكن إضافتها في دائرة الختام.'
                    : language === 'en'
                      ? 'Not written yet — add yours in the Closing Circle.'
                      : 'טרם נכתב — ניתן להוסיף בסבב הסגירה.'}
              </p>
            </div>
          </div>
        </section>

        {!integrationGateUnlocked ? (
          <div className="mt-5 rounded-xl border border-stone-300 bg-white p-5 text-center text-sm text-stone-700">
            {CERTIFICATE_COPY.lockedMessage[language]}
          </div>
        ) : (
          <section className="mt-6 rounded-2xl border border-amber-400/80 bg-white p-5 sm:p-6 space-y-5">
            {/* Ambassador Badge & Dynamic Formative Feedback */}
            <div className="rounded-xl border border-emerald-400/60 bg-emerald-50/70 p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                  <Award className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  <span>{CERTIFICATE_COPY.ambassadorBadge[language]}</span>
                </p>
                <p className="text-xs text-emerald-950 leading-relaxed">
                  {session.ageTier === 'junior'
                    ? CERTIFICATE_COPY.feedbackJunior[language]
                    : CERTIFICATE_COPY.feedbackExplorer[language]}
                </p>
              </div>
              <span className="text-xs font-bold text-stone-700 tabular-nums">
                {completedStations.length}/4 · {session.completedVirtues.length}/4
              </span>
            </div>

            {/* 3 Applied RespectCheck Questions Gate (screen only) */}
            <div className="print:hidden rounded-xl border border-stone-200 bg-stone-50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-stone-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  <span>{CERTIFICATE_COPY.quizTitle[language]}</span>
                </h3>
                {quizPassed && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>{CERTIFICATE_COPY.quizDone[language]}</span>
                  </span>
                )}
              </div>

              <div className="space-y-3">
                {RESPECT_CHECK_QUESTIONS.map((q, idx) => {
                  const pickedId = quizAnswers[q.id];
                  const pickedOpt = q.options.find((o) => o.id === pickedId);
                  return (
                    <div
                      key={q.id}
                      className="rounded-lg border border-stone-200 bg-white p-3 space-y-2"
                    >
                      <p className="text-[11px] font-bold text-amber-800">
                        {idx + 1}/3 · {q.contextLabel[language]}
                      </p>
                      <p className="text-xs font-semibold text-stone-900">
                        {q.question[language]}
                      </p>
                      <div className="grid gap-1.5">
                        {q.options.map((opt) => {
                          const selected = pickedId === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleSelectQuizOption(q.id, opt.id)}
                              className={`w-full rounded-lg border px-2.5 py-2 text-start text-xs font-medium transition cursor-pointer ${
                                selected
                                  ? opt.isCorrect
                                    ? 'border-emerald-600 bg-emerald-600 text-white'
                                    : 'border-rose-500 bg-rose-500 text-white'
                                  : 'border-stone-300 bg-stone-50 text-stone-800 hover:border-stone-500'
                              }`}
                            >
                              {opt.label[language]}
                            </button>
                          );
                        })}
                      </div>
                      {pickedOpt && (
                        <p
                          className={`text-xs rounded px-2 py-1 ${
                            pickedOpt.isCorrect
                              ? 'bg-emerald-50 text-emerald-900'
                              : 'bg-rose-50 text-rose-900'
                          }`}
                        >
                          {pickedOpt.feedback[language]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Anonymous Class Share & Holder Name */}
            <div className="print:hidden space-y-3">
              <label className="flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={anonymousClassShare}
                  onChange={(e) => {
                    const nextAnon = e.target.checked;
                    if (nextAnon) setKeeperName('');
                    onToggleAnonymousShare?.(nextAnon);
                  }}
                  className="h-4 w-4 rounded border-stone-300 accent-amber-600"
                />
                <span>{CERTIFICATE_COPY.anonymousToggle[language]}</span>
              </label>

              {!anonymousClassShare && (
                <div>
                  <label
                    htmlFor="keeper-name-input"
                    className="block text-xs font-semibold text-stone-600"
                  >
                    {CERTIFICATE_COPY.holderPlaceholder[language]}
                  </label>
                  <input
                    id="keeper-name-input"
                    type="text"
                    value={keeperName}
                    onChange={(e) => setKeeperName(e.target.value)}
                    placeholder={CERTIFICATE_COPY.holderPlaceholder[language]}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-stone-900 focus:border-amber-600 focus:outline-none"
                  />
                </div>
              )}
            </div>

            {anonymousClassShare ? (
              <p className="text-center text-base font-bold text-stone-700">
                {CERTIFICATE_COPY.anonymousLabel[language]}
              </p>
            ) : (
              keeperName.trim() && (
                <p className="text-center text-xl font-bold text-stone-900">
                  {keeperName.trim()}
                </p>
              )
            )}

            {/* Closing Circle — 12 Stones of Fabric of Light */}
            <div className="rounded-xl border border-amber-300/70 bg-amber-50/45 p-4 space-y-3">
              <div>
                <h3 className="text-sm font-bold text-stone-900">
                  {CERTIFICATE_COPY.closingTitle[language]}
                </h3>
                <p className="text-xs text-stone-600 mt-0.5 print:hidden">
                  {CERTIFICATE_COPY.closingHint[language]}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 print:hidden">
                {FABRIC_OF_LIGHT_STONES.map((stone) => {
                  const active = stone.id === selectedFabricStoneId;
                  return (
                    <button
                      key={stone.id}
                      type="button"
                      onClick={() =>
                        onUpdateClosingCircle?.(
                          active ? null : stone.id,
                          closingListeningSentence,
                        )
                      }
                      className={`rounded-lg border px-2 py-1.5 text-start text-[11px] font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                        active
                          ? 'border-stone-900 bg-stone-900 text-amber-100'
                          : 'border-stone-300 bg-white text-stone-800 hover:border-stone-500'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: stone.colorHex }}
                      />
                      <span className="truncate">{stone.name[language]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="print:hidden">
                <input
                  type="text"
                  value={closingListeningSentence}
                  onChange={(e) =>
                    onUpdateClosingCircle?.(selectedFabricStoneId, e.target.value)
                  }
                  placeholder={CERTIFICATE_COPY.listeningPlaceholder[language]}
                  className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs sm:text-sm text-stone-900 focus:border-amber-600 focus:outline-none"
                />
              </div>

              {(selectedStone || closingListeningSentence.trim()) && (
                <div className="rounded-lg bg-white border border-amber-300/60 p-3 text-xs sm:text-sm space-y-1">
                  {selectedStone && (
                    <p className="font-bold text-stone-900 flex items-center gap-1.5">
                      <span
                        className="w-3 h-3 rounded-full inline-block"
                        style={{ backgroundColor: selectedStone.colorHex }}
                      />
                      <span>
                        {selectedStone.name[language]} — {selectedStone.valueLabel[language]}
                      </span>
                    </p>
                  )}
                  {closingListeningSentence.trim() && (
                    <p className="text-stone-700 italic">
                      „{closingListeningSentence.trim()}”
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Trilingual Station Quotes */}
            <div className="grid gap-3 border-y border-stone-200 py-4 text-sm">
              {stations.map((st) => (
                <div key={st.id} className="space-y-0.5">
                  <div className="font-semibold text-stone-800">
                    {st.title.he} · {st.title.ar} · {st.title.en}
                  </div>
                  <div dir="rtl" className="text-stone-700 text-xs sm:text-sm">
                    „{st.unityQuote.he}“
                  </div>
                  <div dir="rtl" className="text-stone-700 text-xs sm:text-sm">
                    „{st.unityQuote.ar}“
                  </div>
                  <div dir="ltr" className="text-stone-700 text-xs sm:text-sm">
                    “{st.unityQuote.en}”
                  </div>
                </div>
              ))}
            </div>

            {/* Shared Hospitality Table Summary */}
            {completedStationObjects.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-stone-800">
                  {CERTIFICATE_COPY.hospitalityHeading[language]}
                </h3>
                <ul className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-stone-700">
                  {completedStationObjects.map((st) => (
                    <li
                      key={st.id}
                      className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5"
                    >
                      <strong className="text-stone-900">{st.title[language]}:</strong>{' '}
                      {st.hospitalityFood[language]}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Saved Tour Proposals */}
            {savedTourCommunities.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-stone-800">
                  {CERTIFICATE_COPY.toursHeading[language]}
                </h3>
                <ul className="mt-1.5 space-y-1.5 text-xs text-stone-700">
                  {savedTourCommunities.map((c) => (
                    <li
                      key={c.tourProposal.id}
                      className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2"
                    >
                      <strong className="text-stone-900">
                        {c.name[language]} — {c.tourProposal.siteName[language]}
                      </strong>{' '}
                      ({c.tourProposal.region[language]}, {c.tourProposal.durationMinutes} min)
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Saved Reflections */}
            {journalEntries.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-stone-800">
                  {language === 'ar'
                    ? 'تأملات محفوظة'
                    : language === 'en'
                      ? 'Saved Reflections'
                      : 'מחשבות שנשמרו'}
                </h3>
                <ul className="mt-2 list-disc space-y-1 ps-5 text-xs text-stone-700">
                  {journalEntries.map((entry, idx) => (
                    <li key={`${entry.timestamp}-${idx}`}>
                      <span className="font-semibold">
                        [{entry.language.toUpperCase()}]
                      </span>{' '}
                      {entry.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            type="button"
            onClick={onResetSession}
            className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-200 cursor-pointer"
          >
            {CERTIFICATE_COPY.resetBtn[language]}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            disabled={!canPrintCertificate}
            className="rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            {CERTIFICATE_COPY.printBtn[language]}
          </button>
        </div>
      </div>
    </div>
  );
};
