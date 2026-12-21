# GAME_SPEC_ADDENDUM.md — מפרט משלים לפרויקט „חושן-חוסן“

מסמך זה משלים את הפערים שזוהו בשלושת מסמכי ה-PDF הקודמים (`hoshen-hosen-organizer-interview.pdf`, `hoshen-hosen-characters-and-communities-compendium.pdf`, `hoshen-hosen-hall-of-communities.pdf`) ומחבר בין **מאפייני המשחק**, **הדמויות** ו**מהלך המשחק** לבין בסיס הקוד ב-`חושן-חוסן.zip`.

---

## 1. מאפייני משחק (Game Specs, 3D/Audio, UX, Admin & Privacy)

### 1.1 עוגני 3D ואודיו (`src/three/TempleWorldEngine.ts`, `spatialAudio.ts`, `prophetVoice.ts`)
* **קואורדינטות עוגן (Waypoints):**
  * `temple_mount`: `[-18, 0, -10]`, רדיוס אינטראקציה `5.5m`, תאורה חמה `#D4A843`.
  * `dome_of_the_rock`: `[0, 0, -16]`, רדיוס אינטראקציה `5.5m`, תאורה טורקיז/זהב `#2E8B8B`.
  * `church_of_the_holy_sepulchre`: `[18, 0, -10]`, רדיוס אינטראקציה `5.5m`, תאורה ארגמן/נרות `#8C4A5A`.
  * `nabi_shuayb_covenant`: `[0, 0, 14]`, רדיוס אינטראקציה `6.0m`, תאורה ירוק-אבן `#4E7A5B` (שער ברית/כבוד).
* **סנכרון אודיו לשלוש שפות (`he` / `ar` / `en`):** העברת `language` ו-`voiceProfile` אל `prophetVoice.ts` עם fallback שקט לצליל סביבתי ב-`spatialAudio.ts` אם נכס שמע חסר.

### 1.2 נגישות, קלט וקיבוע מפת הניווט (`RiddlesMapModal.tsx`)
* **קיבוע מפה ב-`RTL/LTR`:** `RiddlesMapModal.tsx` מעוגן ב-`inset-inline-start` / `data-dir-lock="true"` כך שהחלפת שפה בין עברית/ערבית לאנגלית לא תהפוך את מיקום המפה.
* **קיצורי מקלדת ונוחות תנועה:** `Esc` לסגירת מודאלים, `Tab` לניווט נגיש, ומתג `reducedMotion` להפחתת תנועת מצלמה ותנודות 3D.

### 1.3 לוח ניהול מצרפי (`AdminDashboardModal.tsx`) ופרטיות
* **סכימת טלמטריה אנונימית (ללא PII):**
  * `languageCounts`: מונה שימוש ב-`he`, `ar`, `en`.
  * `ageTierCounts`: מונה שימוש ב-`junior` (7–11) ו-`explorer` (12+).
  * `stationDwellSeconds`: חציון/ממוצע שניות שהייה בכל מוקד.
  * `selectedTourIds`: מזהי הצעות סיור שנבחרו.
* **ייצוא PDF וגופן `RTL`:** הגדרת `@font-face` מקומי עם fallback ל-`DejaVu Sans` / `Noto Sans Arabic` / `Arial`, וניקוי אוטומטי של שדות מזהים אם המשתמש בוחר „שיתוף כיתתי אנונימי”.

---

## 2. סכמת דמויות, כרטיסיות וסיורים (Characters & Tour Metadata)

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "HoshenHosenCharacterCard",
  "type": "object",
  "required": [
    "id",
    "communityId",
    "representationType",
    "ageTierRange",
    "names",
    "attireAndTraits",
    "musicCue",
    "redLineRule",
    "dialogueTree",
    "tourProposal"
  ],
  "properties": {
    "id": { "type": "string" },
    "communityId": {
      "enum": [
        "judaism",
        "islam",
        "christianity",
        "druze",
        "bedouin",
        "circassian",
        "bahai",
        "samaritans",
        "ahmadiyya",
        "armenians",
        "karaites"
      ]
    },
    "representationType": { "enum": ["historical", "archetype", "community"] },
    "ageTierRange": { "enum": ["junior_7_11", "explorer_12_plus", "all_ages"] },
    "avatarAsset": { "type": "string" },
    "voiceProfile": { "type": "string" },
    "names": {
      "type": "object",
      "required": ["he", "ar", "en"],
      "properties": { "he": { "type": "string" }, "ar": { "type": "string" }, "en": { "type": "string" } }
    },
    "attireAndTraits": { "type": "object" },
    "musicCue": { "type": "string" },
    "redLineRule": { "type": "string" },
    "dialogueTree": {
      "type": "object",
      "required": ["opening", "juniorPrompt", "explorerPrompt", "responses"],
      "properties": {
        "opening": { "type": "object" },
        "juniorPrompt": { "type": "object" },
        "explorerPrompt": { "type": "object" },
        "responses": { "type": "array" }
      }
    },
    "tourProposal": {
      "type": "object",
      "required": ["siteName", "region", "durationMinutes", "requiresVerification", "etiquetteRules"],
      "properties": {
        "siteName": { "type": "string" },
        "region": { "type": "string" },
        "durationMinutes": { "type": "integer", "minimum": 30 },
        "accessibilityNote": { "type": "string" },
        "requiresVerification": { "type": "boolean" },
        "etiquetteRules": { "type": "array", "items": { "type": "string" } }
      }
    }
  }
}
```

### 2.1 כלל סודיות דתית וקו אדום (במיוחד לעדה הדרוזית)
* לכל דמות מוגדר `redLineRule`. בעדה הדרוזית הקו האדום קובע שאין להציג „סודות דתיים פנימיים” או לייצר חידות שמנסות „לחשוף” טקסים סגורים; המוקד הוא ערכים ציבוריים (אירוח, כבוד, ברית, שירות).

---

## 3. מהלך משחק, מכונת מצבים ומנוע אי-דורסנות (Gameplay Loop)

### 3.1 מצבי סשן (State Machine)
`WELCOME` → `EXPLORING_WORLD` → `STATION_DIALOG` → `RESPECT_CHECK` → `JOURNAL_LOGGED` → `INTEGRATION_GATE_READY` → `CERTIFICATE_EXPORT`

* **דילוג בין מוקדים:** מותר בכל עת; ההתקדמות נשמרת פר-מוקד.
* **חזרה למוקד שהושלם:** פותחת מצב עיון/רפלקציה נוספת ללא שכפול מפתחות (`collectedTokens` נשאר ייחודי).
* **החלפת שפה או גיל באמצע סשן:** מעדכנת מיד את `dir`/`lang` ואת רמת השאלה, ושומרת את היסטוריית הרשומות הקיימות עם התיוג המקורי שלהן.

### 3.2 מנוע בדיקת אי-דורסנות (`RespectCheck`)
| רמת קלט | דוגמה לקלט בעייתי | פעולת המערכת | ניסוח חלופי מוצע |
| :--- | :--- | :--- | :--- |
| **אזהרה רכה (Warn)** | „המקום הזה שייך רק לנו” | חסימת אישור מיידי + הצגת שאלת איזון | „איך אפשר לנסח את החשיבות של המקום עבורנו בלי לבטל את הזיכרון של האחר?” |
| **חסימה מכבדת (Block)** | השפלה, קריאה גזענית או חטטנות בטקס סגור | אי-שמירה ביומן הקבוצתי + הפניה לכללי הכבוד | „היומן המשותף מיועד לדיאלוג; נסו לתאר תחושה או שאלה פתוחה.” |

### 3.3 תנאי פתיחת שער האינטגרציה (`IntegrationGateModal.tsx`)
* נפתח כאשר הושלמו 3 מוקדי ירושלים (`stone_of_unity`, `dome_of_light`, `candle_of_hope`) **או** הושלמו 3 מוקדים מתוך המפה כולל `nabi_shuayb_covenant` בתנאי שעברה בדיקת `RespectCheck` לפחות ברמה תקינה.
* **סבב סגירה קבוצתי:** כל משתתף בוחר אבן אחת מ-12 האבנים של „אריג האור”, מוסיף משפט הקשבה, והתעודה מאגדת רשומות מכל השפות (`he`/`ar`/`en`) עם מפתח סדר ברור.
