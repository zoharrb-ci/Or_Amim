# חבילת שדרוג מלאה לאור עמים (מוכנה ל־AI Studio / GitHub)

החבילה כוללת קבצי TypeScript ו־CSS מודולריים שניתן להוסיף למאגר `zoharrb-ci/Or_Amim` (ענף `main`):

1. `src/index.css` — טרנזיציות מיקרו (`modal-enter`, `dock-drawer-transition`) ללא `backdrop-filter` מעל WebGL.
2. `src/three/graphicsProfiles.ts` — פרופיל איכות דינמי (`low`/`medium`/`high`), `stepLightingExposure` והגדרות `EffectComposer`/Bloom בטוחות ל־Software GL.
3. `src/components/MissionHeader.tsx` — עוגן בהירות דידאקטית („למה זה כאן / מה עושים / מה גילינו”) ל־`StationModal` ו־`VirtueStationModal`.
4. `src/components/MatrixFilterBar.tsx` — סרגל סינון אחיד (`עדה`, `רעיון אוניברסלי`, `מוקד/מקום`) ל־`UnifiedExplorerModal`.
5. `src/components/GateReadinessSummary.tsx` — כרטיס מוכנות למעגל הסיום ב־`IntegrationGateModal`.
6. `src/components/DockMenuConfig.ts` — חלוקת `BottomDock` לשורה ראשית ומגירת „עוד כלים”.
7. `src/components/backoffice/backofficeNavigation.ts` — קיבוץ `BackOfficeModal` ל־4 קבוצות ניווט + בדיקת נעילה לפי תפקיד (RBAC).
8. `src/components/ClassroomModeDrawer.tsx` — מצב כיתה והנחיה למנחה המופרד מכלי התשתית של Back-Office.
