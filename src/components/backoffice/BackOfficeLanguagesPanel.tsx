import { Globe2, Plus } from 'lucide-react';
import { useState } from 'react';
import {
  isValidLanguageCode,
  SUGGESTED_INTL_LANGUAGES,
  type BackofficeLanguage,
  type UnifiedBackofficeRecord,
} from '../../backoffice/types';
import type { LanguageCode } from '../../types';

interface BackOfficeLanguagesPanelProps {
  language: LanguageCode;
  languages: BackofficeLanguage[];
  catalogRecords: UnifiedBackofficeRecord[];
  busy: boolean;
  onSaveLanguage: (lang: {
    code: string;
    nativeName: string;
    englishName: string;
    shortLabel: string;
    direction: 'rtl' | 'ltr';
    fallbackLang: LanguageCode;
    enabledInApp: boolean;
    enabledForEditing: boolean;
  }) => Promise<void>;
}

const LANG_COPY = {
  heading: { he: 'ניהול שפות בינלאומיות', ar: 'إدارة اللغات الدولية', en: 'International Languages Registry' },
  subtitle: {
    he: 'הוסיפו שפות חדשות לתרגום מאחורי הקלעים, עקבו אחר אחוזי הכיסוי והפעילו אותן ללומדים כאשר התרגום מוכן.',
    ar: 'أضيفوا لغات جديدة للترجمة خلف الكواليس، وتابعوا نسبة الإنجاز، وفعّلوها للمتعلمين عندما تصبح جاهزة.',
    en: 'Add new languages for editorial translation, track coverage across all content types, and enable them in the live learner switcher when ready.',
  },
  quickAdd: { he: 'הוספה מהירה לשפות נפוצות', ar: 'إضافة سريعة للغات الشائعة', en: 'Quick-Add Common Languages' },
  customAdd: { he: 'הוספת שפה מותאמת (קוד ISO)', ar: 'إضافة لغة مخصصة (رمز ISO)', en: 'Add Custom Language (ISO Code)' },
  code: { he: 'קוד שפה (למשל fr, es)', ar: 'رمز اللغة (مثل fr, es)', en: 'ISO Code (e.g. fr, es)' },
  nativeName: { he: 'שם בשפת המקור', ar: 'الاسم باللغة الأصلية', en: 'Native Name' },
  englishName: { he: 'שם באנגלית', ar: 'الاسم بالإنجليزية', en: 'English Name' },
  shortLabel: { he: 'תווית קצרה', ar: 'اختصار قصير', en: 'Short Label' },
  direction: { he: 'כיווניות', ar: 'الاتجاه', en: 'Direction' },
  fallback: { he: 'שפת גיבוי', ar: 'لغة احتياطية', en: 'Fallback Language' },
  addBtn: { he: 'הוסף שפה לעריכה', ar: 'إضافة لغة للتحرير', en: 'Add Language' },
  liveInApp: { he: 'מוצגת ללומדים', ar: 'ظاهرة للمتعلمين', en: 'Live in App' },
  editingOpen: { he: 'פתוחה לעורכים', ar: 'مفتوحة للمحررين', en: 'Open for Editors' },
  coverage: { he: 'כיסוי תרגום', ar: 'نسبة الترجمة', en: 'Coverage' },
};

export function BackOfficeLanguagesPanel({
  language,
  languages,
  catalogRecords,
  busy,
  onSaveLanguage,
}: BackOfficeLanguagesPanelProps) {
  const [code, setCode] = useState('');
  const [nativeName, setNativeName] = useState('');
  const [englishName, setEnglishName] = useState('');
  const [shortLabel, setShortLabel] = useState('');
  const [direction, setDirection] = useState<'rtl' | 'ltr'>('ltr');
  const [fallbackLang, setFallbackLang] = useState<LanguageCode>('en');
  const [err, setErr] = useState<string | null>(null);

  const existingCodes = new Set(languages.map((l) => l.code));

  const computeCoverage = (langCode: string): { translated: number; total: number; pct: number } => {
    const total = catalogRecords.length;
    if (total === 0) return { translated: 0, total: 0, pct: 0 };
    const translated = catalogRecords.filter((rec) => {
      const map = rec.mergedTranslations[langCode];
      if (!map) return false;
      return Object.values(map).some((v) => v && v.trim().length > 0);
    }).length;
    return { translated, total, pct: Math.round((translated / total) * 100) };
  };

  const handleAddCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    const norm = code.trim().toLowerCase();
    if (!isValidLanguageCode(norm)) {
      setErr(
        language === 'en'
          ? 'Use a valid 2–8 letter ISO code (e.g. fr, es, pt-BR).'
          : 'יש להזין קוד ISO תקין (למשל fr, es, ru, pt-BR).',
      );
      return;
    }
    await onSaveLanguage({
      code: norm,
      nativeName: nativeName.trim() || norm.toUpperCase(),
      englishName: englishName.trim() || norm.toUpperCase(),
      shortLabel: shortLabel.trim() || norm.toUpperCase().slice(0, 4),
      direction,
      fallbackLang,
      enabledInApp: false,
      enabledForEditing: true,
    });
    setCode('');
    setNativeName('');
    setEnglishName('');
    setShortLabel('');
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-xl font-bold text-[#f8f3e8] flex items-center gap-2">
          <Globe2 className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
          <span>{LANG_COPY.heading[language]}</span>
        </h2>
        <p className="text-xs text-stone-400 mt-1 leading-relaxed">{LANG_COPY.subtitle[language]}</p>
      </div>

      {/* Active Languages Table */}
      <div className="overflow-x-auto border-t border-b hairline-divider">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="border-b hairline-divider text-stone-400 text-start">
              <th className="py-2.5 pe-3 font-medium text-start">ISO</th>
              <th className="py-2.5 pe-3 font-medium text-start">{LANG_COPY.nativeName[language]}</th>
              <th className="py-2.5 pe-3 font-medium text-start">{LANG_COPY.direction[language]}</th>
              <th className="py-2.5 pe-3 font-medium text-start">{LANG_COPY.coverage[language]}</th>
              <th className="py-2.5 pe-3 font-medium text-start">{LANG_COPY.editingOpen[language]}</th>
              <th className="py-2.5 font-medium text-start">{LANG_COPY.liveInApp[language]}</th>
            </tr>
          </thead>
          <tbody className="divide-y hairline-divider">
            {languages.map((lang) => {
              const cov = computeCoverage(lang.code);
              return (
                <tr key={lang.code} className="hover:bg-white/[0.02]">
                  <td className="py-3 pe-3 font-mono font-semibold text-amber-200 uppercase">
                    {lang.code}
                  </td>
                  <td className="py-3 pe-3 text-stone-100 font-medium">
                    {lang.nativeName}{' '}
                    <span className="text-stone-400 font-normal">· {lang.englishName}</span>
                  </td>
                  <td className="py-3 pe-3 font-mono text-stone-300 uppercase">
                    {lang.direction} · {lang.fallbackLang}
                  </td>
                  <td className="py-3 pe-3 font-mono tabular-nums text-stone-200">
                    {cov.pct}% ({cov.translated}/{cov.total})
                  </td>
                  <td className="py-3 pe-3">
                    <button
                      type="button"
                      disabled={busy || Boolean(lang.isCore)}
                      onClick={() =>
                        void onSaveLanguage({
                          code: lang.code,
                          nativeName: lang.nativeName,
                          englishName: lang.englishName,
                          shortLabel: lang.shortLabel,
                          direction: lang.direction,
                          fallbackLang: lang.fallbackLang,
                          enabledInApp: lang.enabledInApp,
                          enabledForEditing: !lang.enabledForEditing,
                        })
                      }
                      className={`px-2.5 py-1 rounded-md border text-[11px] font-medium cursor-pointer disabled:opacity-60 whitespace-nowrap ${
                        lang.enabledForEditing
                          ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                          : 'hairline-divider bg-[#0b111c] text-stone-400'
                      }`}
                    >
                      {lang.enabledForEditing
                        ? language === 'en'
                          ? 'Enabled'
                          : 'פתוח'
                        : language === 'en'
                          ? 'Paused'
                          : 'מושהה'}
                    </button>
                  </td>
                  <td className="py-3">
                    <button
                      type="button"
                      disabled={busy || Boolean(lang.isCore)}
                      onClick={() =>
                        void onSaveLanguage({
                          code: lang.code,
                          nativeName: lang.nativeName,
                          englishName: lang.englishName,
                          shortLabel: lang.shortLabel,
                          direction: lang.direction,
                          fallbackLang: lang.fallbackLang,
                          enabledInApp: !lang.enabledInApp,
                          enabledForEditing: lang.enabledForEditing,
                        })
                      }
                      className={`px-2.5 py-1 rounded-md border text-[11px] font-medium cursor-pointer disabled:opacity-60 whitespace-nowrap ${
                        lang.enabledInApp
                          ? 'border-amber-400/60 bg-amber-500/20 text-amber-100'
                          : 'hairline-divider bg-[#0b111c] text-stone-400'
                      }`}
                    >
                      {lang.enabledInApp
                        ? language === 'en'
                          ? 'Live'
                          : 'פעיל ללומדים'
                        : language === 'en'
                          ? 'Draft Only'
                          : 'בעריכה בלבד'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Quick-add suggested international languages */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-semibold text-stone-300">{LANG_COPY.quickAdd[language]}</h3>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_INTL_LANGUAGES.map((preset) => {
            const added = existingCodes.has(preset.code);
            return (
              <button
                key={preset.code}
                type="button"
                disabled={added || busy}
                onClick={() =>
                  void onSaveLanguage({
                    ...preset,
                    enabledInApp: false,
                    enabledForEditing: true,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border hairline-divider bg-[#121a2a] hover:bg-white/10 disabled:opacity-40 text-xs text-stone-200 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                <span>
                  {preset.nativeName} ({preset.code.toUpperCase()})
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Custom ISO language form */}
      <section className="rounded-xl border hairline-divider bg-[#121a2a] p-5 space-y-4">
        <h3 className="text-sm font-semibold text-[#f8f3e8]">{LANG_COPY.customAdd[language]}</h3>
        {err && <p className="text-xs text-rose-300">{err}</p>}
        <form onSubmit={handleAddCustom} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs text-stone-300 mb-1">{LANG_COPY.code[language]}</label>
            <input
              type="text"
              required
              dir="ltr"
              maxLength={12}
              placeholder="fr"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100 font-mono"
            />
          </div>
          <div>
            <label className="block text-xs text-stone-300 mb-1">
              {LANG_COPY.nativeName[language]}
            </label>
            <input
              type="text"
              required
              maxLength={60}
              placeholder="Français"
              value={nativeName}
              onChange={(e) => setNativeName(e.target.value)}
              className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
            />
          </div>
          <div>
            <label className="block text-xs text-stone-300 mb-1">
              {LANG_COPY.englishName[language]}
            </label>
            <input
              type="text"
              required
              maxLength={60}
              placeholder="French"
              value={englishName}
              onChange={(e) => setEnglishName(e.target.value)}
              className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
            />
          </div>
          <div>
            <label className="block text-xs text-stone-300 mb-1">
              {LANG_COPY.shortLabel[language]}
            </label>
            <input
              type="text"
              maxLength={8}
              placeholder="FR"
              value={shortLabel}
              onChange={(e) => setShortLabel(e.target.value)}
              className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100 font-mono"
            />
          </div>
          <div>
            <label className="block text-xs text-stone-300 mb-1">
              {LANG_COPY.direction[language]}
            </label>
            <select
              value={direction}
              onChange={(e) => setDirection(e.target.value as 'rtl' | 'ltr')}
              className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
            >
              <option value="ltr">LTR (Left to Right)</option>
              <option value="rtl">RTL (Right to Left)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-stone-300 mb-1">
              {LANG_COPY.fallback[language]}
            </label>
            <select
              value={fallbackLang}
              onChange={(e) => setFallbackLang(e.target.value as LanguageCode)}
              className="w-full rounded-lg border hairline-divider bg-[#0b111c] px-3 py-2 text-xs text-stone-100"
            >
              <option value="en">English (en)</option>
              <option value="he">עברית (he)</option>
              <option value="ar">العربية (ar)</option>
            </select>
          </div>
          <div className="sm:col-span-2 lg:col-span-3 pt-1">
            <button
              type="submit"
              disabled={busy}
              className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              {LANG_COPY.addBtn[language]}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
