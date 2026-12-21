import {
  BarChart3,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  GraduationCap,
  Home,
  Info,
  KeyRound,
  RotateCcw,
  UserRound,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { prophetVoice } from '../audio/prophetVoice';
import {
  STUDENT_GUIDE_CARDS,
  STUDENT_GUIDE_INTRO,
  TEACHER_ANSWER_KEY,
  TEACHER_FRAMING_STORY,
  TEACHER_GUIDE_INTRO,
  TEACHER_GUIDE_SECTIONS,
  type GuideTab,
} from '../data/guides';
import { ShofarNarrationButton } from './ShofarNarrationButton';

interface GuideModalProps {
  initialTab?: GuideTab;
  inWorld: boolean;
  onReturnToFramingStory: () => void;
  onReturnToEntrance: () => void;
  onResetProgress: () => void;
  onOpenAdmin?: () => void;
  onClose: () => void;
}

export function GuideModal({
  initialTab = 'student',
  inWorld,
  onReturnToFramingStory,
  onReturnToEntrance,
  onResetProgress,
  onOpenAdmin,
  onClose,
}: GuideModalProps) {
  const [activeTab, setActiveTab] = useState<GuideTab>(initialTab);
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    return () => {
      prophetVoice.stop();
    };
  }, []);

  const handleTabSwitch = (next: GuideTab) => {
    prophetVoice.stop();
    setActiveTab(next);
  };

  const handleClose = () => {
    prophetVoice.stop();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="מַדְרִיךְ לַתַּלְמִיד וְלַמּוֹרֶה"
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#070c16]/80"
    >
      <div className="hud-surface-strong max-w-4xl w-full rounded-2xl shadow-2xl max-h-[90vh] flex flex-col overflow-hidden text-right border border-white/15">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b hairline-divider">
          <div className="flex items-start gap-3">
            <span
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-300 shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <Info className="w-5 h-5" />
            </span>
            <div className="space-y-1">
              <p className="text-xs text-sky-300">
                {activeTab === 'student' ? STUDENT_GUIDE_INTRO.subtitle : TEACHER_GUIDE_INTRO.subtitle}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f8f3e8] leading-snug">
                {activeTab === 'student' ? STUDENT_GUIDE_INTRO.title : TEACHER_GUIDE_INTRO.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="סגירת המדריך"
            className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Student / Teacher Tabs */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-3 border-b hairline-divider bg-slate-950/45"
          role="tablist"
          aria-label="בְּחִירַת מַדְרִיךְ"
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'student'}
              onClick={() => handleTabSwitch('student')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'student'
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-900/70 text-stone-200 hover:bg-slate-800 border hairline-divider'
              }`}
            >
              <UserRound className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>מַדְרִיךְ לַתַּלְמִיד</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'teacher'}
              onClick={() => handleTabSwitch('teacher')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'teacher'
                  ? 'bg-sky-400 text-slate-950'
                  : 'bg-slate-900/70 text-stone-200 hover:bg-slate-800 border hairline-divider'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>מַדְרִיךְ לַמּוֹרֶה</span>
            </button>
          </div>
          <span className="text-[11px] text-stone-400 hidden sm:inline">
            מְנֻקָּד מָלֵא · עִם הַקְרָאָה קוֹלִית בְּשׁוֹפָר
          </span>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto subtle-scroll p-5 sm:p-6 space-y-5">
          {activeTab === 'student' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {STUDENT_GUIDE_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="rounded-2xl bg-slate-900/75 border hairline-divider p-4 sm:p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-extrabold text-slate-950 shrink-0"
                        style={{ backgroundColor: card.accentHex }}
                      >
                        {card.stepNumber}
                      </span>
                      <ShofarNarrationButton
                        id={`guide_${card.id}`}
                        text={card.narrationText}
                        label="שְׁמַע"
                        compact
                      />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#f8f3e8] leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-sm text-stone-200 leading-relaxed">{card.text}</p>
                  </div>
                  <p className="text-xs text-amber-200/95 bg-amber-500/10 border border-amber-400/25 rounded-xl px-3 py-2 leading-relaxed">
                    {card.tip}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {/* Prominent Framing Story for the Teacher */}
              <section className="rounded-2xl bg-amber-500/10 border border-amber-300/35 p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      <span>סִפּוּר הַמִּסְגֶּרֶת לַכִּתָּה</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#f8f3e8]">
                      {TEACHER_FRAMING_STORY.heading}
                    </h3>
                  </div>
                  <ShofarNarrationButton
                    id="teacher_framing_story_full"
                    text={TEACHER_FRAMING_STORY.fullNarrationText}
                    label="הַשְׁמַע אֶת כָּל הַסִּפּוּר"
                    compact
                  />
                </div>

                <p className="text-sm text-stone-200 leading-relaxed">
                  {TEACHER_FRAMING_STORY.openingNote}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {TEACHER_FRAMING_STORY.cards.map((card, idx) => (
                    <div
                      key={card.id}
                      className="rounded-xl bg-slate-950/75 border hairline-divider p-3.5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-amber-300">
                          חֵלֶק {idx + 1} · {card.title}
                        </span>
                        <ShofarNarrationButton
                          id={`teacher_welcome_${card.id}`}
                          text={card.narrationText}
                          label="שְׁמַע"
                          compact
                        />
                      </div>
                      <p className="text-xs sm:text-sm text-stone-100 leading-relaxed">
                        {card.text}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Pedagogical Guide Sections */}
              <div className="space-y-4">
                {TEACHER_GUIDE_SECTIONS.map((section) => (
                  <section
                    key={section.id}
                    className="rounded-2xl bg-slate-900/75 border hairline-divider p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-sky-300">{section.kicker}</p>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#f8f3e8]">
                          {section.title}
                        </h3>
                      </div>
                      <ShofarNarrationButton
                        id={`guide_${section.id}`}
                        text={section.narrationText}
                        label="שְׁמַע"
                        compact
                      />
                    </div>
                    <ul className="space-y-2 text-sm text-stone-200 leading-relaxed list-disc pr-5">
                      {section.bullets.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>

              {/* Collapsible Answer Key & Cipher for Teacher Only */}
              <section className="rounded-2xl bg-slate-900/80 border border-sky-400/30 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowAnswerKey((v) => !v)}
                  className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-right hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-sky-200">
                    <KeyRound className="w-4 h-4 text-amber-300" aria-hidden="true" />
                    <span>מַפְתֵּחַ הַצֹּפֶן וְהַטַּבָּעוֹת לַמּוֹרֶה (מוּסְתָּר מֵהַתַּלְמִידִים)</span>
                  </span>
                  {showAnswerKey ? (
                    <ChevronUp className="w-4 h-4 text-stone-300 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-stone-300 shrink-0" aria-hidden="true" />
                  )}
                </button>
                {showAnswerKey && (
                  <div className="px-4 sm:px-5 pb-4 pt-2 border-t hairline-divider space-y-3">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {TEACHER_ANSWER_KEY.rings.map((ring) => (
                        <div
                          key={ring.order}
                          className="rounded-xl bg-slate-950/75 border p-3 space-y-1"
                          style={{ borderColor: `${ring.hex}66` }}
                        >
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span style={{ color: ring.hex }}>שַׁעַר {ring.order}</span>
                            <span className="px-2 py-0.5 rounded-md bg-white/10 text-[#f8f3e8] font-extrabold">
                              {ring.codeChar}
                            </span>
                          </div>
                          <div className="text-xs text-stone-200 truncate">{ring.ringName}</div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-amber-200 leading-relaxed">
                      צֹפֶן שַׁעַר הַסִּיּוּם:{' '}
                      <strong className="font-extrabold tracking-widest bg-amber-500/20 border border-amber-400/40 px-2.5 py-0.5 rounded-lg text-amber-100">
                        {TEACHER_ANSWER_KEY.cipher}
                      </strong>
                      {' · '}
                      {TEACHER_ANSWER_KEY.note}
                    </p>
                  </div>
                )}
              </section>

              {/* Anonymous Pedagogical Insights Shortcut for Facilitators */}
              {onOpenAdmin && (
                <section className="rounded-2xl bg-emerald-500/10 border border-emerald-400/35 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-emerald-200 flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>מדדי שימוש פדגוגיים אנונימיים (ללא פרטים מזהים)</span>
                    </p>
                    <p className="text-xs text-stone-300">
                      התפלגות שפות, שכבות גיל, זמני שהייה בתחנות, בדיקות כבוד (RespectCheck) וסיורים שנשמרו.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      prophetVoice.stop();
                      onOpenAdmin();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <BarChart3 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>למדדי השימוש האנונימיים</span>
                  </button>
                </section>
              )}
            </div>
          )}
        </div>

        {/* Footer: Return to Start / Framing Story / Entrance / Optional Reset */}
        <div className="px-5 sm:px-6 py-3.5 border-t hairline-divider bg-slate-950/65 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                prophetVoice.stop();
                onReturnToFramingStory();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>חֲזָרָה לְסִפּוּר הַמִּסְגֶּרֶת</span>
            </button>

            <button
              type="button"
              onClick={() => {
                prophetVoice.stop();
                onReturnToEntrance();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-100 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>חֲזָרָה לַכְּנִיסָה</span>
            </button>

            {inWorld && !confirmReset && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border hairline-divider text-stone-300 hover:text-rose-200 hover:border-rose-400/40 hover:bg-rose-500/10 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>הַתְחָלָה מֵחָדָשׁ</span>
              </button>
            )}

            {inWorld && confirmReset && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-500/15 border border-rose-400/40 text-xs">
                <span className="text-rose-200 font-semibold">לְאַפֵּס הַכֹּל?</span>
                <button
                  type="button"
                  onClick={() => {
                    prophetVoice.stop();
                    setConfirmReset(false);
                    onResetProgress();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-white font-bold cursor-pointer"
                >
                  כֵּן, מֵחָדָשׁ
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-stone-200 cursor-pointer"
                >
                  בִּטּוּל
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border hairline-divider hover:bg-white/10 text-stone-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Compass className="w-4 h-4 text-amber-300" aria-hidden="true" />
            <span>הַמְשֵׁךְ</span>
          </button>
        </div>
      </div>
    </div>
  );
}
