import type { LanguageCode } from '../types';

interface LicenseBadgeStripProps {
  language: LanguageCode;
  theme?: 'dark' | 'light';
  compact?: boolean;
  singleLine?: boolean;
  className?: string;
}

const LICENSE_URLS = {
  nd: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
  sa: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
};

const COPY = {
  he: {
    prefix: 'זכויות יוצרים:',
    ndSuffix: '(ללא נגזרות)',
    saPrefix: 'שיתוף והעברה באותם תנאים דורשים',
  },
  ar: {
    prefix: 'حقوق النشر:',
    ndSuffix: '(دون مشتقات)',
    saPrefix: 'المشاركة والنقل بنفس الشروط يتطلّبان',
  },
  en: {
    prefix: 'License:',
    ndSuffix: '(NoDerivatives)',
    saPrefix: 'Sharing under the same terms requires',
  },
};

export function LicenseBadgeStrip({
  language,
  theme = 'dark',
  compact = false,
  singleLine = false,
  className = '',
}: LicenseBadgeStripProps) {
  const c = COPY[language];
  const isLight = theme === 'light';
  const dir = language === 'en' ? 'ltr' : 'rtl';

  const containerTone = isLight
    ? 'text-stone-600'
    : 'text-stone-100/90 drop-shadow-[0_1px_1px_rgba(0,0,0,0.65)]';

  const linkTone = isLight
    ? 'text-amber-800 hover:text-amber-950 border-amber-500/45 bg-amber-50/80'
    : 'text-amber-200 hover:text-amber-100 border-amber-300/35 bg-amber-500/15';

  if (singleLine) {
    return (
      <div
        dir={dir}
        className={`flex flex-row items-center gap-x-2 whitespace-nowrap leading-none text-[10px] ${containerTone} ${className}`}
      >
        <span
          dir="ltr"
          className={`font-bold tracking-wide shrink-0 ${
            isLight ? 'text-stone-800' : 'text-white'
          }`}
        >
          Zohar Rabinovich, Paz Rozen
        </span>
        <span aria-hidden="true" className="opacity-45 shrink-0">
          ·
        </span>
        <a
          href={LICENSE_URLS.nd}
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
          className={`inline-flex items-center px-1.5 py-0.5 rounded border font-bold tracking-wide transition-colors shrink-0 ${linkTone}`}
        >
          CC BY-NC-ND
        </a>
        <span className="shrink-0">{c.ndSuffix}</span>
        <span aria-hidden="true" className="opacity-45 shrink-0">
          |
        </span>
        <span className="shrink-0">{c.saPrefix}</span>
        <a
          href={LICENSE_URLS.sa}
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
          className={`inline-flex items-center px-1.5 py-0.5 rounded border font-bold tracking-wide transition-colors shrink-0 ${linkTone}`}
        >
          CC BY-NC-SA
        </a>
      </div>
    );
  }

  return (
    <div
      dir={dir}
      className={`flex flex-col items-center justify-center gap-0.5 text-center leading-snug ${containerTone} ${className}`}
    >
      <p
        dir="ltr"
        className={`font-bold tracking-wide ${
          compact ? 'text-[10px]' : 'text-[11px]'
        } ${isLight ? 'text-stone-800' : 'text-stone-100'}`}
      >
        Zohar Rabinovich, Paz Rozen
      </p>
      <div
        className={`flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 ${
          compact ? 'text-[10px]' : 'text-[11px]'
        }`}
      >
        {!compact && <span className="font-semibold opacity-90">{c.prefix}</span>}
        <a
          href={LICENSE_URLS.nd}
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
          className={`inline-flex items-center px-1.5 py-0.5 rounded border font-bold tracking-wide transition-colors ${linkTone}`}
        >
          CC BY-NC-ND
        </a>
        <span>{c.ndSuffix}</span>
        <span aria-hidden="true" className="opacity-50">|</span>
        <span>{c.saPrefix}</span>
        <a
          href={LICENSE_URLS.sa}
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
          className={`inline-flex items-center px-1.5 py-0.5 rounded border font-bold tracking-wide transition-colors ${linkTone}`}
        >
          CC BY-NC-SA
        </a>
      </div>
    </div>
  );
}
