import { Lock, Unlock, X } from 'lucide-react';
import { useState } from 'react';
import { isValidClassroomPin, verifyClassroomPin } from '../game/classroomMode';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { LanguageCode } from '../types';

interface ClassroomUnlockModalProps {
  mode: 'enable' | 'unlock';
  language: LanguageCode;
  storedPinHash?: string;
  defaultBoardScale?: boolean;
  onConfirmEnable?: (pin: string, boardScale: boolean) => void;
  onConfirmUnlock?: () => void;
  onClose: () => void;
}

const COPY = {
  enableTitle: {
    he: 'הפעלת מצב כיתה',
    ar: 'تفعيل وضع الصف',
    en: 'Enable Classroom Mode',
  },
  unlockTitle: {
    he: 'שחרור מצב כיתה',
    ar: 'إلغاء قفل وضع الصف',
    en: 'Unlock Classroom Mode',
  },
  enableDesc: {
    he: 'מצב כיתה מסתיר כפתורי ניהול ואיפוס, נועל את השפה, שכבת הגיל ומיקוד הקריאה, ומגדיל קריאות ללוח כיתה.',
    ar: 'يُخفي وضع الصف أزرار الإدارة وإعادة الضبط، ويُثبّت اللغة والفئة العمرية وتركيز القراءة، ويكبّر النص للعرض الصفي.',
    en: 'Hides admin and reset controls, locks language, age band, and reading focus, and enlarges text for a classroom board.',
  },
  unlockDesc: {
    he: 'הזינו את קוד המורה בן 4 הספרות כדי לצאת ממצב כיתה ולשחרר את ההגדרות.',
    ar: 'أدخلوا رمز المعلم المكوّن من 4 أرقام للخروج من وضع الصف.',
    en: 'Enter the 4-digit teacher PIN to exit Classroom Mode and unlock settings.',
  },
  pinLabel: {
    he: 'קוד מורה (4 ספרות)',
    ar: 'رمز المعلم (4 أرقام)',
    en: 'Teacher PIN (4 digits)',
  },
  boardScaleLabel: {
    he: 'תצוגה נקייה ומוגדלת ללוח כיתה / מקרן',
    ar: 'عرض واضح ومكبّر للوح الصف أو جهاز العرض',
    en: 'Enlarged display for classroom board / projector',
  },
  pinNotice: {
    he: 'הקוד נשמר מקומית בדפדפן כדי למנוע יציאה מקרית בכיתה.',
    ar: 'يُحفظ الرمز محلياً في المتصفح لمنع الخروج العرضي.',
    en: 'Stored locally in this browser to prevent accidental exits in class.',
  },
  invalidPin: {
    he: 'יש להזין בדיוק 4 ספרות.',
    ar: 'يرجى إدخال 4 أرقام بالضبط.',
    en: 'Please enter exactly 4 digits.',
  },
  wrongPin: {
    he: 'הקוד שגוי. נסו שוב.',
    ar: 'الرمز غير صحيح. حاولوا مجدداً.',
    en: 'Incorrect PIN. Please try again.',
  },
  enableBtn: {
    he: 'נעילת מסך ומעבר למצב כיתה',
    ar: 'قفل الشاشة وتفعيل وضع الصف',
    en: 'Lock & Start Classroom Mode',
  },
  unlockBtn: {
    he: 'שחרור מצב כיתה',
    ar: 'إلغاء القفل',
    en: 'Unlock',
  },
  cancelBtn: {
    he: 'ביטול',
    ar: 'إلغاء',
    en: 'Cancel',
  },
};

export function ClassroomUnlockModal({
  mode,
  language,
  storedPinHash = '',
  defaultBoardScale = true,
  onConfirmEnable,
  onConfirmUnlock,
  onClose,
}: ClassroomUnlockModalProps) {
  const [pin, setPin] = useState('');
  const [boardScale, setBoardScale] = useState(defaultBoardScale);
  const [error, setError] = useState<string | null>(null);
  const dir = LANGUAGE_DIRECTION[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidClassroomPin(pin)) {
      setError(COPY.invalidPin[language]);
      return;
    }
    if (mode === 'enable') {
      setError(null);
      onConfirmEnable?.(pin.trim(), boardScale);
      onClose();
      return;
    }
    if (!verifyClassroomPin(pin, storedPinHash)) {
      setError(COPY.wrongPin[language]);
      return;
    }
    setError(null);
    onConfirmUnlock?.();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'enable' ? COPY.enableTitle[language] : COPY.unlockTitle[language]}
      dir={dir}
      className="no-print fixed inset-0 z-[70] flex items-center justify-center bg-[#070c16]/82 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="hud-surface-strong w-full max-w-md rounded-2xl border border-amber-400/35 p-5 sm:p-6 shadow-2xl space-y-4 text-stone-100"
      >
        <div className="flex items-start justify-between gap-3 border-b hairline-divider pb-3">
          <div className="flex items-center gap-2">
            {mode === 'enable' ? (
              <Lock className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
            ) : (
              <Unlock className="w-5 h-5 text-emerald-300 shrink-0" aria-hidden="true" />
            )}
            <h2 className="font-display text-lg font-bold text-[#f8f3e8]">
              {mode === 'enable' ? COPY.enableTitle[language] : COPY.unlockTitle[language]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={COPY.cancelBtn[language]}
            className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
          {mode === 'enable' ? COPY.enableDesc[language] : COPY.unlockDesc[language]}
        </p>

        <div className="space-y-1.5">
          <label
            htmlFor="classroom-pin-input"
            className="block text-xs font-semibold text-amber-200"
          >
            {COPY.pinLabel[language]}
          </label>
          <input
            id="classroom-pin-input"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            autoFocus
            maxLength={4}
            value={pin}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
              setPin(digits);
              if (error) setError(null);
            }}
            placeholder="••••"
            dir="ltr"
            className="w-full rounded-xl border border-white/20 bg-slate-950/80 px-4 py-2.5 text-center font-mono text-xl tracking-[0.5em] text-[#f8f3e8] focus:border-amber-400 focus:outline-none tabular-nums"
          />
          {mode === 'enable' && (
            <p className="text-[11px] text-stone-400">{COPY.pinNotice[language]}</p>
          )}
        </div>

        {mode === 'enable' && (
          <label className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] border hairline-divider px-3 py-2.5 text-xs text-stone-200 cursor-pointer">
            <input
              type="checkbox"
              checked={boardScale}
              onChange={(e) => setBoardScale(e.target.checked)}
              className="h-4 w-4 accent-amber-400"
            />
            <span>{COPY.boardScaleLabel[language]}</span>
          </label>
        )}

        {error && (
          <p role="alert" className="text-xs font-semibold text-rose-300">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t hairline-divider">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-2 rounded-xl border hairline-divider text-xs font-semibold text-stone-300 hover:bg-white/10 cursor-pointer whitespace-nowrap"
          >
            {COPY.cancelBtn[language]}
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            {mode === 'enable' ? (
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{mode === 'enable' ? COPY.enableBtn[language] : COPY.unlockBtn[language]}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
