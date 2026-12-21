# פרומפט מלא להדבקה ב-Google AI Studio (מומלץ: Temperature 0.1–0.2)

אתה מהנדס Full-Stack ו-EdTech Senior המעדכן את הפרויקט **חושן-חוסן** (React + TypeScript + Vite + Three.js).

## משימה
שלב את הקבצים המצורפים בתיקיית ההרחבה (`src/types.ts`, `src/i18n/translations.ts`, `src/hooks/useThreeFaithsSession.ts`, `src/game/progression.test.ts`, `src/components/StationModal.tsx`, `src/components/IntegrationGateModal.tsx`) לתוך בסיס הקוד הקיים של `חושן-חוסן` כך שיתקיימו הדרישות הבאות:

1. **שלוש תחנות תלת-דתיות עם מסר אחדות משותף:**
   - בית המקדש (הר הבית) — אבן האחדות
   - כיפת הסלע — כיפת האור
   - כנסיית הקבר — נר התקווה
2. **שלוש שפות מלאות + RTL/LTR:**
   - עברית (`he`, `rtl`), ערבית (`ar`, `rtl`), אנגלית (`en`, `ltr`).
   - שמירה על מיקום קבוע של מפת הניווט (`RiddlesMapModal.tsx`) בעת מעבר בין RTL ל-LTR.
3. **חוויה רב-גילאית:**
   - `junior` (7–11) ו-`explorer` (12+) בכל תחנה, כולל רמזים, משוב מותאם ושמירת רפלקציה ביומן.
4. **שער אינטגרציה ותעודה:**
   - פתיחת `IntegrationGateModal` רק לאחר השלמת 3 התחנות ואיסוף 3 המפתחות.
   - הנפקת תעודת "שומרי החוסן והאחדות" תלת-לשונית להדפסה/PDF.
5. **אינטגרציה עם הקוד הקיים:**
   - חבר את `useThreeFaithsSession` ב-`src/App.tsx`.
   - ודא תאימות טיפוסים מלאה עם `src/three/TempleWorldEngine.ts`, `src/components/TopBar.tsx`, `src/components/WelcomeOverlay.tsx` ו-`src/components/PrintableJournal.tsx`.
   - הפעל את הבדיקות ב-`src/game/progression.test.ts` ותקן כל אי-התאמה מבלי להמציא מקורות היסטוריים/ארכיאולוגיים.
