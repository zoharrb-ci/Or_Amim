import type { LanguageCode } from '../types';

export type DockPrimaryActionId = 'hall' | 'map' | 'tour' | 'reset_view';
export type DockSecondaryActionId =
  | 'characters'
  | 'journal'
  | 'dialogue'
  | 'gallery'
  | 'camera'
  | 'lighting'
  | 'reduced_motion'
  | 'backoffice';

export interface DockActionCopy {
  moreTools: Record<LanguageCode, string>;
  lessTools: Record<LanguageCode, string>;
  tourButton: Record<LanguageCode, string>;
  resetView: Record<LanguageCode, string>;
  backOffice: Record<LanguageCode, string>;
}

export const DOCK_COPY: DockActionCopy = {
  moreTools: { he: 'עוד כלים', ar: 'أدوات إضافية', en: 'More Tools' },
  lessTools: { he: 'הסתר כלים', ar: 'إخفاء الأدوات', en: 'Hide Tools' },
  tourButton: { he: 'סיור', ar: 'جولة', en: 'Tour' },
  resetView: { he: 'איפוס מבט', ar: 'إعادة المنظور', en: 'Reset View' },
  backOffice: { he: 'ניהול תוכן', ar: 'لوحة الإدارة', en: 'Back Office' },
};

/**
 * Splits BottomDock cleanly into a calm primary row (4 core navigation actions)
 * and a collapsed-by-default secondary tools drawer ("עוד כלים").
 */
export const DOCK_PRIMARY_ACTIONS: readonly DockPrimaryActionId[] = [
  'hall',
  'map',
  'tour',
  'reset_view',
];

export const DOCK_SECONDARY_ACTIONS: readonly DockSecondaryActionId[] = [
  'characters',
  'journal',
  'dialogue',
  'gallery',
  'camera',
  'lighting',
  'reduced_motion',
  'backoffice',
];

export function isSecondaryActionVisible(
  id: DockSecondaryActionId,
  opts: { isJunior: boolean; classroomModeEnabled: boolean },
): boolean {
  if (id === 'backoffice' && opts.classroomModeEnabled) return false;
  if (opts.isJunior && (id === 'dialogue' || id === 'gallery' || id === 'camera' || id === 'lighting')) {
    return false;
  }
  return true;
}
