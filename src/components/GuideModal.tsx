import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  Globe,
  GraduationCap,
  Home,
  Info,
  KeyRound,
  Lock,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Unlock,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { prophetVoice } from '../audio/prophetVoice';
import {
  LOCALIZED_GUIDES,
  PROJECT_INVITATION_COPY,
  TEACHER_ANSWER_KEY,
  TEACHER_FRAMING_STORY,
  type GuideTab,
} from '../data/guides';
import { stripNiqqud } from '../game/progression';
import type { LanguageCode } from '../types';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { HebrewJuniorReadingBar } from './HebrewJuniorReadingBar';
import { LicenseBadgeStrip } from './LicenseBadgeStrip';
import { ShofarNarrationButton } from './ShofarNarrationButton';

interface GuideModalProps {
  language?: LanguageCode;
  initialTab?: GuideTab;
  focusSection?: 'project_info' | null;
  inWorld: boolean;
  classroomModeEnabled?: boolean;
  onRequestToggleClassroomMode?: () => void;
  onReturnToFramingStory: () => void;
  onReturnToEntrance: () => void;
  onResetProgress: () => void;
  onOpenBackOffice?: () => void;
  onClose: () => void;
}

const LANG_OPTIONS: Array<{ code: LanguageCode; label: string }> = [
  { code: 'he', label: 'עברית' },
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
];

export function GuideModal({
  language = 'he',
  initialTab = 'student',
  focusSection = null,
  inWorld,
  classroomModeEnabled = false,
  onRequestToggleClassroomMode,
  onReturnToFramingStory,
  onReturnToEntrance,
  onResetProgress,
  onOpenBackOffice,
  onClose,
}: GuideModalProps) {
  const [activeTab, setActiveTab] = useState<GuideTab>(initialTab);
  const [guideLang, setGuideLang] = useState<LanguageCode>(language);
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const projectInfoRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setGuideLang(language);
  }, [language]);

  useEffect(() => {
    if (focusSection === 'project_info' && activeTab === 'teacher') {
      window.setTimeout(() => {
        projectInfoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [focusSection, activeTab]);

  useEffect(() => {
    return () => {
      prophetVoice.stop();
    };
  }, []);

  const bundle = LOCALIZED_GUIDES[guideLang];
  const projectInvitation = PROJECT_INVITATION_COPY[guideLang];
  const { labels } = bundle;
  const isRtl = guideLang !== 'en';
  const dir = isRtl ? 'rtl' : 'ltr';
  const textAlign = isRtl ? 'text-right' : 'text-left';

  const handleTabSwitch = (next: GuideTab) => {
    prophetVoice.stop();
    setActiveTab(next);
  };

  const handleLangSwitch = (next: LanguageCode) => {
    prophetVoice.stop();
    setGuideLang(next);
  };

  const handleClose = () => {
    prophetVoice.stop();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={labels.dialogAriaLabel}
      dir={dir}
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#070c16]/80"
    >
      <div
        className={`modal-enter hud-surface-strong max-w-4xl w-full rounded-2xl shadow-2xl max-h-[90vh] flex flex-col overflow-hidden border border-white/15 ${textAlign}`}
      >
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
                {activeTab === 'student'
                  ? bundle.studentIntro.subtitle
                  : bundle.teacherIntro.subtitle}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f8f3e8] leading-snug">
                {activeTab === 'student'
                  ? bundle.studentIntro.title
                  : bundle.teacherIntro.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={labels.closeAriaLabel}
            className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Student / Teacher Tabs + Quick Language Switch */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-3 border-b hairline-divider bg-slate-950/45"
          role="tablist"
          aria-label={labels.tabListAriaLabel}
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
              <span>{labels.studentTab}</span>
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
              <span>{labels.teacherTab}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-stone-400 shrink-0" aria-hidden="true" />
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => handleLangSwitch(opt.code)}
                  aria-pressed={guideLang === opt.code}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    guideLang === opt.code
                      ? 'bg-white/20 text-white border border-white/35'
                      : 'bg-slate-900/60 text-stone-300 hover:bg-slate-800 border hairline-divider'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {guideLang === 'en' && (
              <EnglishCefrSelector variant="badge" theme="dark" />
            )}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto subtle-scroll p-5 sm:p-6 space-y-5">
          {guideLang === 'he' && activeTab === 'student' && (
            <HebrewJuniorReadingBar variant="inline" theme="dark" />
          )}

          {/* Shared 4-Sanctuary Quick Map Summary */}
          <section className="rounded-2xl bg-slate-900/65 border hairline-divider p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{activeTab === 'teacher' ? stripNiqqud(labels.sanctuarySummaryTitle) : labels.sanctuarySummaryTitle}</span>
              </p>
              <span className="text-[11px] text-stone-400">{labels.headerNote}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {labels.sanctuarySummaryItems.map((item) => (
                <div
                  key={item.order}
                  className="rounded-xl bg-slate-950/75 border p-3 space-y-1"
                  style={{ borderColor: `${item.accentHex}66` }}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span style={{ color: item.accentHex }}>
                      {activeTab === 'teacher' ? stripNiqqud(item.direction) : item.direction}
                    </span>
                    <span className="text-stone-400">#{item.order}</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#f8f3e8] leading-snug">
                    {activeTab === 'teacher' ? stripNiqqud(item.name) : item.name}
                  </div>
                  <div className="text-[11px] text-stone-300">
                    {activeTab === 'teacher' ? stripNiqqud(item.keyName) : item.keyName}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {activeTab === 'student' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bundle.studentCards.map((card, idx) => (
                <article
                  key={card.id}
                  className={`rounded-2xl bg-slate-900/75 border hairline-divider p-4 sm:p-5 flex flex-col justify-between gap-3 ${
                    idx === bundle.studentCards.length - 1 && bundle.studentCards.length % 2 === 1
                      ? 'md:col-span-2'
                      : ''
                  }`}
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
                        id={`guide_${guideLang}_${card.id}`}
                        text={card.narrationText}
                        label={labels.listenLabel}
                        language={guideLang}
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
              {/* Project Overview & Call for Content Editors (inline links in sentence) */}
              <section
                ref={projectInfoRef}
                className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
                  focusSection === 'project_info'
                    ? 'bg-sky-500/12 border-sky-300/60 ring-2 ring-sky-400/25'
                    : 'bg-sky-500/10 border-sky-400/35'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300">
                      <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{projectInvitation.kicker}</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#f8f3e8]">
                      {projectInvitation.title}
                    </h3>
                  </div>
                  <ShofarNarrationButton
                    id={`teacher_project_invitation_${guideLang}`}
                    text={projectInvitation.narrationText}
                    label={labels.listenLabel}
                    language={guideLang}
                    compact
                  />
                </div>

                <p className="text-sm text-stone-100 leading-relaxed">
                  {projectInvitation.segments.map((seg, idx) =>
                    seg.href ? (
                      <a
                        key={idx}
                        href={seg.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-amber-200 underline decoration-amber-300/70 underline-offset-4 hover:text-amber-100 transition-colors"
                      >
                        {seg.text}
                      </a>
                    ) : (
                      <span key={idx}>{seg.text}</span>
                    ),
                  )}
                </p>

                {!classroomModeEnabled && onOpenBackOffice && (
                  <div className="pt-2 border-t hairline-divider flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-stone-400">
                      {guideLang === 'ar'
                        ? 'أدوات إدارة المحتوى والبيانات (للطاقم فقط):'
                        : guideLang === 'en'
                          ? 'Content & metrics infrastructure (Staff only):'
                          : 'תשתית תוכן ומדדים אנונימיים (לצוות עריכה וניהול בלבד):'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        prophetVoice.stop();
                        onOpenBackOffice();
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-400/40 bg-amber-500/15 hover:bg-amber-500/25 text-amber-100 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{projectInvitation.editorCta}</span>
                    </button>
                  </div>
                )}
              </section>

              {/* Prominent Framing Story for the Teacher */}
              <section className="rounded-2xl bg-amber-500/10 border border-amber-300/35 p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      <span>{labels.framingBadge}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#f8f3e8]">
                      {bundle.framingHeading}
                    </h3>
                  </div>
                  <ShofarNarrationButton
                    id="teacher_framing_story_full"
                    text={TEACHER_FRAMING_STORY.fullNarrationText}
                    label={labels.listenFullStoryLabel}
                    language="he"
                    compact
                  />
                </div>

                <p className="text-sm text-stone-200 leading-relaxed">
                  {bundle.framingOpeningNote}
                </p>

                {guideLang === 'he' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {TEACHER_FRAMING_STORY.cards.map((card, idx) => (
                      <div
                        key={card.id}
                        className="rounded-xl bg-slate-950/75 border hairline-divider p-3.5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-amber-300">
                            {labels.framingPartLabel} {idx + 1} · {stripNiqqud(card.title)}
                          </span>
                          <ShofarNarrationButton
                            id={`teacher_welcome_${card.id}`}
                            text={card.narrationText}
                            label={stripNiqqud(labels.listenLabel)}
                            language="he"
                            compact
                          />
                        </div>
                        <p className="text-xs sm:text-sm text-stone-100 leading-relaxed">
                          {stripNiqqud(card.text)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Pedagogical Guide Sections */}
              <div className="space-y-4">
                {bundle.teacherSections.map((section) => (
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
                        id={`guide_${guideLang}_${section.id}`}
                        text={section.narrationText}
                        label={guideLang === 'he' ? stripNiqqud(labels.listenLabel) : labels.listenLabel}
                        language={guideLang}
                        compact
                      />
                    </div>
                    <ul
                      className={`space-y-2 text-sm text-stone-200 leading-relaxed list-disc ${
                        isRtl ? 'pr-5' : 'pl-5'
                      }`}
                    >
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
                  className={`w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 hover:bg-white/5 transition-colors cursor-pointer ${textAlign}`}
                >
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-sky-200">
                    <KeyRound className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                    <span>{labels.answerKeyToggle}</span>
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
                            <span style={{ color: ring.hex }}>
                              {labels.ringOrderPrefix} {ring.order}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-white/10 text-[#f8f3e8] font-extrabold">
                              {ring.codeChar}
                            </span>
                          </div>
                          <div className="text-xs text-stone-200 truncate">{ring.ringName}</div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-amber-200 leading-relaxed">
                      {labels.cipherPrefix}{' '}
                      <strong className="font-extrabold tracking-widest bg-amber-500/20 border border-amber-400/40 px-2.5 py-0.5 rounded-lg text-amber-100">
                        {TEACHER_ANSWER_KEY.cipher}
                      </strong>
                      {' · '}
                      {bundle.answerKeyNote}
                    </p>
                  </div>
                )}
              </section>

              {/* Dedicated Classroom Mode Control (separated from Back Office infrastructure) */}
              {onRequestToggleClassroomMode && (
                <section
                  className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
                    classroomModeEnabled
                      ? 'bg-amber-500/12 border-amber-400/45'
                      : 'bg-sky-500/10 border-sky-400/35'
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-sm font-bold text-[#f8f3e8] flex items-center gap-2">
                      {classroomModeEnabled ? (
                        <Lock className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                      ) : (
                        <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {guideLang === 'ar'
                          ? classroomModeEnabled
                            ? 'وضع الصف مفعّل ومقفل'
                            : 'وضع الصف (للمعلم والمعلّمة)'
                          : guideLang === 'en'
                            ? classroomModeEnabled
                              ? 'Classroom Mode Active & Locked'
                              : 'Classroom Mode (Teacher Facilitation)'
                            : classroomModeEnabled
                              ? 'מצב כיתה פעיל ונעול'
                              : 'מצב כיתה (הפעלה מול לוח / מקרן)'}
                      </span>
                    </p>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      {guideLang === 'ar'
                        ? 'يُخفي أزرار الإدارة وإعادة الضبط، ويُثبّت اللغة والفئة العمرية والقراءة، ويكبّر العرض للوح الصف مع رمز معلم.'
                        : guideLang === 'en'
                          ? 'Hides admin and reset buttons, locks language, age band, and reading settings, and enlarges text for a board with a 4-digit teacher PIN.'
                          : 'מסתיר כפתורי ניהול ואיפוס, מקבע שפה, שכבת גיל ומיקוד קריאה, מגדיל קריאות ללוח כיתה ונועל יציאה עם קוד מורה בן 4 ספרות.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      prophetVoice.stop();
                      onRequestToggleClassroomMode();
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      classroomModeEnabled
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                        : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
                    }`}
                  >
                    {classroomModeEnabled ? (
                      <Unlock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {guideLang === 'ar'
                        ? classroomModeEnabled
                          ? 'إلغاء قفل وضع الصف'
                          : 'تفعيل وضع الصف'
                        : guideLang === 'en'
                          ? classroomModeEnabled
                            ? 'Unlock Classroom Mode'
                            : 'Start Classroom Mode'
                          : classroomModeEnabled
                            ? 'שחרור מצב כיתה'
                            : 'הפעלת מצב כיתה'}
                    </span>
                  </button>
                </section>
              )}
            </div>
          )}

          <LicenseBadgeStrip
            language={guideLang}
            theme="dark"
            className="pt-4 border-t hairline-divider"
          />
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
              <span>{labels.backToStory}</span>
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
              <span>{labels.backToEntrance}</span>
            </button>

            {inWorld && !classroomModeEnabled && !confirmReset && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border hairline-divider text-stone-300 hover:text-rose-200 hover:border-rose-400/40 hover:bg-rose-500/10 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{labels.resetLabel}</span>
              </button>
            )}

            {inWorld && !classroomModeEnabled && confirmReset && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-500/15 border border-rose-400/40 text-xs">
                <span className="text-rose-200 font-semibold">{labels.resetConfirm}</span>
                <button
                  type="button"
                  onClick={() => {
                    prophetVoice.stop();
                    setConfirmReset(false);
                    onResetProgress();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-white font-bold cursor-pointer"
                >
                  {labels.resetYes}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-stone-200 cursor-pointer"
                >
                  {labels.resetCancel}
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
            <span>{labels.continueLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
