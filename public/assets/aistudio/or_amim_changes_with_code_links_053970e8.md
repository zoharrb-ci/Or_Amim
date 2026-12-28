# רשימת שינויים מוצעת עם קישור למקור בקוד — אור עמים (חושן-חוסן-3-הדתות)

הקובץ מבוסס על סריקת הארכיון המקומי (`חושן-חוסן-3-הדתות.zip`) ומקשר כל שינוי מוצע לקובץ, לשורות הרלוונטיות ולכתובת המקור במאגר `zoharrb-ci/Or_Amim` (ענף `main`).

| # | קובץ | שורות מאומתות בקוד | שינוי מוצע | קישור למקור |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `src/App.tsx` | `L165-L1542` (מתוך 1592) | סנכרון מצב Popover הקריאה, מצב כיתה וניתוב אחיד למודאלים. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/App.tsx#L165) |
| 2 | `src/components/TopBar.tsx` | `L26-L77` (מתוך 362) | ריכוז שפה, שכבת גיל, CEFR וניקוד/הקראה בתפריט נפתח מאוחד (Popover) והשארת 3 עוגנים קבועים. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/TopBar.tsx#L26) |
| 3 | `src/components/BottomDock.tsx` | `L41-L319` (מתוך 439) | פיצול לשורה ראשית (היכל, מפה, סיור, איפוס מבט) ולמגירת „עוד כלים” מקופלת כברירת מחדל. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/BottomDock.tsx#L41) |
| 4 | `src/components/WelcomeOverlay.tsx` | `L23-L130` (מתוך 397) | הדגשת כפתור „התחל מסע” ראשי וקיפול פקדי ההתאמה המתקדמים. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/WelcomeOverlay.tsx#L23) |
| 5 | `src/components/StationModal.tsx` | `L50-L305` (מתוך 1025) | הוספת כותרת יעד קבועה (למה כאן / מה עושים / מה גילינו) מעל עץ הכרטיסים. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/StationModal.tsx#L50) |
| 6 | `src/components/VirtueStationModal.tsx` | `L33-L207` (מתוך 479) | יישור תבנית יעד והתקדמות טבעת הסגולה עם `StationModal`. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/VirtueStationModal.tsx#L33) |
| 7 | `src/components/GuidedTourProgressRail.tsx` | `L9-L72` (מתוך 270) | שמירה על מסלול סיפור מינימלי והעברת העמקה ל־`UnifiedExplorerModal`. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/GuidedTourProgressRail.tsx#L9) |
| 8 | `src/components/UnifiedExplorerModal.tsx` | `L19-L246` (מתוך 670) | איחוד סרגל סינון עליון (עדה, רעיון אוניברסלי, מקום/תקופה) לכל הלשוניות. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/UnifiedExplorerModal.tsx#L19) |
| 9 | `src/components/IntegrationGateModal.tsx` | `L7-L385` (מתוך 642) | הוספת כרטיס סיכום ויזואלי של 4 מפתחות + 4 סגולות + משפט הקשבה לפני פתיחה. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/IntegrationGateModal.tsx#L7) |
| 10 | `src/components/GuideModal.tsx` | `L23-L376` (מתוך 608) | הוספת כפתור ייעודי ל„מצב כיתה” והפרדה ברורה מכלי התשתית של Back-Office. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/GuideModal.tsx#L23) |
| 11 | `src/components/AdminDashboardModal.tsx` | `L6-L266` (מתוך 274) | הכנת איחוד ככרטיסיית מדדים אנונימיים בתוך `BackOfficeModal` למניעת כפילות. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/AdminDashboardModal.tsx#L6) |
| 12 | `src/components/backoffice/BackOfficeModal.tsx` | `L69-L426` (מתוך 1394) | קיבוץ הלשוניות ל־4 קבוצות ניווט והצגת תג ממתינים לאישור. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/backoffice/BackOfficeModal.tsx#L69) |
| 13 | `src/components/backoffice/BackOfficeContentStudio.tsx` | `L56-L423` (מתוך 2020) | הסתרה/נעילה מפורשת של פעולות מעבר להיקף התפקיד והשכבה (RBAC). | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/backoffice/BackOfficeContentStudio.tsx#L56) |
| 14 | `src/components/backoffice/BackOfficeReviewQueue.tsx` | `L13-L77` (מתוך 267) | הדגשת השוואת לפני/אחרי ומונה פריטים ממתינים בראש הקבוצה. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/backoffice/BackOfficeReviewQueue.tsx#L13) |
| 15 | `src/components/backoffice/BackOfficeEditorsPanel.tsx` | `L26-L330` (מתוך 1484) | ריכוז הזמנות, בקשות והיקפי קהילה תחת קבוצת „צוות והרשאות”. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/backoffice/BackOfficeEditorsPanel.tsx#L26) |
| 16 | `src/components/backoffice/BackOfficeTrafficPanel.tsx` | `L35-L234` (מתוך 679) | שילוב מדדי תנועה אנונימיים וקישורי GitHub תחת „בקרה ופרטיות”. | [GitHub](https://github.com/zoharrb-ci/Or_Amim/blob/main/src/components/backoffice/BackOfficeTrafficPanel.tsx#L35) |

## פירוט נקודות עיגון מאומתות בקוד

### `src/App.tsx`
- שורה 165: `const [started, setStarted] = useState(false);`
- שורה 166: `const [hasEnteredWorld, setHasEnteredWorld] = useState(false);`
- שורה 176: `const [tourProgress, setTourProgress] = useState(0);`
- שורה 180: `const [muted, setMuted] = useState(false);`
- שורה 181: `const [volume, setVolume] = useState(0.65);`
- שורה 182: `const [dockCollapsed, setDockCollapsed] = useState(false);`

### `src/components/TopBar.tsx`
- שורה 26: `interface TopBarProps {`
- שורה 52: `export function TopBar({`

### `src/components/BottomDock.tsx`
- שורה 41: `interface BottomDockProps {`
- שורה 62: `onOpenAdmin?: () => void;`
- שורה 63: `onOpenBackOffice?: () => void;`
- שורה 93: `export function BottomDock({`
- שורה 114: `onOpenAdmin,`
- שורה 115: `onOpenBackOffice,`

### `src/components/WelcomeOverlay.tsx`
- שורה 23: `interface WelcomeOverlayProps {`
- שורה 56: `export function WelcomeOverlay({`
- שורה 72: `const [cardIdx, setCardIdx] = useState(0);`
- שורה 73: `const [confirmReset, setConfirmReset] = useState(false);`
- שורה 105: `role="dialog"`

### `src/components/StationModal.tsx`
- שורה 50: `export interface NextMissionCue {`
- שורה 55: `interface StationModalProps {`
- שורה 165: `export const StationModal: React.FC<StationModalProps> = ({`
- שורה 188: `const [showHint, setShowHint] = useState(false);`
- שורה 189: `const [reflection, setReflection] = useState('');`
- שורה 190: `const [showJuniorReflection, setShowJuniorReflection] = useState(false);`

### `src/components/VirtueStationModal.tsx`
- שורה 33: `interface VirtueStationModalProps {`
- שורה 122: `export function VirtueStationModal({`
- שורה 137: `const [showHint, setShowHint] = useState(false);`
- שורה 167: `const selectedOption: ChallengeOption | undefined = useMemo(`
- שורה 182: `role="dialog"`

### `src/components/GuidedTourProgressRail.tsx`
- שורה 9: `interface GuidedTourProgressRailProps {`
- שורה 36: `export function GuidedTourProgressRail({`
- שורה 47: `const [collapsed, setCollapsed] = useState(false);`

### `src/components/UnifiedExplorerModal.tsx`
- שורה 19: `isVisibleForBand,`
- שורה 20: `matchesMatrixFilter,`
- שורה 51: `interface UnifiedExplorerModalProps {`
- שורה 129: `export function UnifiedExplorerModal({`
- שורה 163: `const [showAdvancedFilters, setShowAdvancedFilters] = useState(`
- שורה 166: `const [showAllJuniorCommunities, setShowAllJuniorCommunities] = useState(`

### `src/components/IntegrationGateModal.tsx`
- שורה 7: `import { RESPECT_CHECK_QUESTIONS } from '../game/respectCheck';`
- שורה 19: `interface IntegrationGateModalProps {`
- שורה 151: `export const IntegrationGateModal: React.FC<IntegrationGateModalProps> = ({`
- שורה 161: `const [keeperName, setKeeperName] = useState('');`
- שורה 193: `const allCorrect = RESPECT_CHECK_QUESTIONS.every((q) => {`
- שורה 211: `role="dialog"`

### `src/components/GuideModal.tsx`
- שורה 23: `TEACHER_ANSWER_KEY,`
- שורה 34: `interface GuideModalProps {`
- שורה 42: `onOpenAdmin?: () => void;`
- שורה 43: `onOpenBackOffice?: () => void;`
- שורה 53: `export function GuideModal({`
- שורה 61: `onOpenAdmin,`

### `src/components/AdminDashboardModal.tsx`
- שורה 6: `interface AdminDashboardModalProps {`
- שורה 11: `onOpenBackOffice?: () => void;`
- שורה 54: `export function AdminDashboardModal({`
- שורה 59: `onOpenBackOffice,`
- שורה 93: `role="dialog"`
- שורה 238: `{onOpenBackOffice && (`

### `src/components/backoffice/BackOfficeModal.tsx`
- שורה 69: `canAuthorEditorialDraft,`
- שורה 71: `isDomainManagerOrAdmin,`
- שורה 107: `interface BackOfficeModalProps {`
- שורה 267: `export function BackOfficeModal({`
- שורה 281: `const [authReady, setAuthReady] = useState(!isFirebaseReady);`
- שורה 299: `const [staticHostConfirmed, setStaticHostConfirmed] = useState(false);`

### `src/components/backoffice/BackOfficeContentStudio.tsx`
- שורה 56: `canAuthorEditorialDraft,`
- שורה 80: `interface BackOfficeContentStudioProps {`
- שורה 345: `export function BackOfficeContentStudio({`
- שורה 361: `const canAuthor = canAuthorEditorialDraft(access.role);`
- שורה 362: `const editableLanguages = useMemo(`
- שורה 382: `const [searchQuery, setSearchQuery] = useState('');`

### `src/components/backoffice/BackOfficeReviewQueue.tsx`
- שורה 13: `interface BackOfficeReviewQueueProps {`
- שורה 52: `export function BackOfficeReviewQueue({`

### `src/components/backoffice/BackOfficeEditorsPanel.tsx`
- שורה 26: `interface BackOfficeEditorsPanelProps {`
- שורה 260: `export function BackOfficeEditorsPanel({`
- שורה 279: `const [inviteEmail, setInviteEmail] = useState('');`
- שורה 280: `const [inviteName, setInviteName] = useState('');`
- שורה 286: `const [inviteNote, setInviteNote] = useState('');`
- שורה 291: `const [reqName, setReqName] = useState('');`

### `src/components/backoffice/BackOfficeTrafficPanel.tsx`
- שורה 35: `interface BackOfficeTrafficPanelProps {`
- שורה 181: `export function BackOfficeTrafficPanel({`
- שורה 191: `const [excludeAutomated, setExcludeAutomated] = useState(true);`
- שורה 199: `const summary = useMemo(`
- שורה 204: `const maxDailyVisitors = useMemo(`
- שורה 209: `const maxSectionSeconds = useMemo(`
