import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Sparkles, Wind, X } from 'lucide-react';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { LANGUAGE_DIRECTION, UI_TRANSLATIONS } from '../i18n/translations';
import type { AgeTier, ChallengeOption, LanguageCode, VirtueId, VirtueStation } from '../types';
import { EnglishCefrSelector } from './EnglishCefrSelector';
import { HebrewJuniorReadingBar } from './HebrewJuniorReadingBar';
import { HelpGuidanceButton } from './HelpGuidanceButton';

interface VirtueStationModalProps {
  virtue: VirtueStation;
  language: LanguageCode;
  ageTier: AgeTier;
  isCompleted: boolean;
  onAgeTierChange?: (tier: AgeTier) => void;
  onComplete: (virtueId: VirtueId) => void;
  onClose: () => void;
}

const VIRTUE_COPY = {
  ringBadge: {
    he: (n: number) => `טבעת ${n} מתוך 4 בכיפת היכל העדות`,
    ar: (n: number) => `الحلقة ${n} من 4 في قبة قاعة الطوائف`,
    en: (n: number) => `Ring ${n} of 4 in the Hall Dome`,
  },
  practiceTitle: {
    he: 'תרגול קצר לפני הבחירה',
    ar: 'تمرين قصير قبل الاختيار',
    en: 'Brief Practice Before Choosing',
  },
  hintToggle: {
    he: 'רמז',
    ar: 'تلميح',
    en: 'Hint',
  },
  reflectionTitle: {
    he: 'שאלת התבוננות אישית',
    ar: 'سؤال تأمل شخصي',
    en: 'Personal Reflection Prompt',
  },
  completeButton: {
    he: 'הארת הטבעת בכיפת ההיכל',
    ar: 'إضاءة الحلقة في قبة القاعة',
    en: 'Illuminate Dome Ring',
  },
  completedBadge: {
    he: 'הטבעת דולקת בכיפת ההיכל',
    ar: 'الحلقة مضاءة الآن في قبة القاعة',
    en: 'Ring Lit in the Hall Dome',
  },
  close: {
    he: 'סגירה',
    ar: 'إغلاق',
    en: 'Close',
  },
};

export function VirtueStationModal({
  virtue,
  language,
  ageTier,
  isCompleted,
  onAgeTierChange,
  onComplete,
  onClose,
}: VirtueStationModalProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setSelectedOptionId(null);
    setShowHint(false);
  }, [virtue.id, ageTier]);

  const { formatHebrew, t } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);
  const dir = LANGUAGE_DIRECTION[language];
  const challenge = virtue.challenges[ageTier];
  const narrationText = `${virtue.title.he}. ${virtue.practicePrompt.he} ${challenge.prompt.he}`;

  const selectedOption: ChallengeOption | undefined = useMemo(
    () => challenge.options.find((opt) => opt.id === selectedOptionId),
    [challenge, selectedOptionId],
  );

  const canComplete = Boolean(selectedOption?.isUnityAligned) || isCompleted;

  const handleConfirm = () => {
    if (!canComplete) return;
    onComplete(virtue.id);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(virtue.title)}
      dir={dir}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#070c16]/80 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto subtle-scroll rounded-2xl border-2 bg-stone-50 p-5 sm:p-6 text-stone-900 shadow-2xl space-y-4"
        style={{ borderColor: virtue.colorHex }}
      >
        <div className="flex items-start justify-between gap-3 border-b border-stone-200 pb-3.5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-0.5 text-xs font-bold text-white"
                style={{ backgroundColor: virtue.colorHex }}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{VIRTUE_COPY.ringBadge[language](virtue.ringIndex + 1)}</span>
              </span>
              {language === 'en' && <EnglishCefrSelector variant="badge" theme="light" />}
              {onAgeTierChange && (
                <div className="inline-flex items-center rounded-lg border border-stone-300 bg-stone-100 p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => onAgeTierChange('junior')}
                    className={`rounded-md px-2 py-0.5 font-semibold cursor-pointer ${
                      ageTier === 'junior'
                        ? 'bg-stone-900 text-white'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {UI_TRANSLATIONS.juniorMode[language]}
                  </button>
                  <button
                    type="button"
                    onClick={() => onAgeTierChange('explorer')}
                    className={`rounded-md px-2 py-0.5 font-semibold cursor-pointer ${
                      ageTier === 'explorer'
                        ? 'bg-stone-900 text-white'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {UI_TRANSLATIONS.explorerMode[language]}
                  </button>
                </div>
              )}
            </div>
            <h2 className="font-display text-2xl font-bold text-stone-900">
              {fmt(t(virtue.title))}
            </h2>
            <p className="text-sm text-stone-600">{fmt(t(virtue.subtitle))}</p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <HelpGuidanceButton topic="virtue_mission" language={language} theme="light" />
            <button
              type="button"
              onClick={onClose}
              aria-label={VIRTUE_COPY.close[language]}
              className="p-1.5 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-200 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hebrew 7–11 Reading Support Bar (Niqqud + Read-Aloud + 3 Speeds Turtle↔Rabbit) */}
        <HebrewJuniorReadingBar
          variant="inline"
          theme="light"
          narrationId={`virtue_${virtue.id}_${ageTier}`}
          narrationText={narrationText}
        />

        {/* Practice box */}
        <div
          className="rounded-xl border p-4 space-y-2"
          style={{
            borderColor: `${virtue.colorHex}66`,
            backgroundColor: `${virtue.colorHex}14`,
          }}
        >
          <p className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
            {virtue.id === 'pause' && (
              <Wind className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
            )}
            <span>{fmt(VIRTUE_COPY.practiceTitle[language])}</span>
          </p>
          <p className="text-sm leading-relaxed text-stone-800">
            {fmt(t(virtue.practicePrompt))}
          </p>
          {virtue.breathingGuide && (
            <div className="pt-1 flex items-center gap-2 text-xs font-bold text-sky-900">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-sky-500 animate-pulse" />
              <span>{fmt(t(virtue.breathingGuide))}</span>
            </div>
          )}
        </div>

        {/* Challenge */}
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold text-stone-900">
              {fmt(t(challenge.prompt))}
            </h3>
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="shrink-0 rounded-md bg-stone-200 px-2.5 py-1 text-xs font-medium text-stone-800 hover:bg-stone-300 cursor-pointer"
            >
              {fmt(VIRTUE_COPY.hintToggle[language])}
            </button>
          </div>

          {showHint && (
            <p className="rounded-lg border border-stone-200 bg-stone-100 p-2.5 text-xs text-stone-700">
              {fmt(t(challenge.hint))}
            </p>
          )}

          <div className="grid gap-2.5">
            {challenge.options.map((option) => {
              const isSelected = option.id === selectedOptionId;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedOptionId(option.id)}
                  className={`w-full rounded-xl border p-3 text-start text-sm font-medium transition cursor-pointer ${
                    isSelected
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-300 bg-white text-stone-900 hover:border-stone-500'
                  }`}
                >
                  {fmt(t(option.label))}
                </button>
              );
            })}
          </div>

          {selectedOption && (
            <div
              className={`rounded-xl border p-3 text-sm ${
                selectedOption.isUnityAligned
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border-rose-300 bg-rose-50 text-rose-900'
              }`}
            >
              {fmt(t(selectedOption.feedback))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-3 space-y-1">
          <p className="text-[11px] font-bold text-stone-500">
            {fmt(VIRTUE_COPY.reflectionTitle[language])}
          </p>
          <p className="text-xs sm:text-sm text-stone-700">
            {fmt(t(challenge.reflectionQuestion))}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-3.5">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{fmt(VIRTUE_COPY.completedBadge[language])}</span>
            </span>
          ) : (
            <span className="text-xs text-stone-500">{fmt(t(virtue.ringLabel))}</span>
          )}

          <button
            type="button"
            disabled={!canComplete}
            onClick={handleConfirm}
            className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            style={{ backgroundColor: canComplete ? virtue.colorHex : '#57534e' }}
          >
            {fmt(VIRTUE_COPY.completeButton[language])}
          </button>
        </div>
      </div>
    </div>
  );
}
