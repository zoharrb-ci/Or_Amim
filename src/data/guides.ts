import { stripNiqqud } from '../game/progression';
import type { LanguageCode } from '../types';
import { INTEGRATION_CODE, STATIONS, WELCOME_STORY_CARDS } from './content';

export type GuideTab = 'student' | 'teacher';

export interface StudentGuideCard {
  id: string;
  stepNumber: string;
  accentHex: string;
  title: string;
  text: string;
  tip: string;
  narrationText: string;
}

export interface TeacherGuideSection {
  id: string;
  kicker: string;
  title: string;
  bullets: string[];
  narrationText: string;
}

export interface GuideUiLabels {
  dialogAriaLabel: string;
  closeAriaLabel: string;
  tabListAriaLabel: string;
  studentTab: string;
  teacherTab: string;
  headerNote: string;
  listenLabel: string;
  listenFullStoryLabel: string;
  framingBadge: string;
  framingPartLabel: string;
  answerKeyToggle: string;
  ringOrderPrefix: string;
  cipherPrefix: string;
  adminTitle: string;
  adminDesc: string;
  adminCta: string;
  backToStory: string;
  backToEntrance: string;
  resetLabel: string;
  resetConfirm: string;
  resetYes: string;
  resetCancel: string;
  continueLabel: string;
  sanctuarySummaryTitle: string;
  sanctuarySummaryItems: Array<{
    order: string;
    direction: string;
    name: string;
    keyName: string;
    accentHex: string;
  }>;
}

export interface LocalizedGuideBundle {
  labels: GuideUiLabels;
  studentIntro: { title: string; subtitle: string };
  studentCards: StudentGuideCard[];
  teacherIntro: { title: string; subtitle: string };
  framingHeading: string;
  framingOpeningNote: string;
  teacherSections: TeacherGuideSection[];
  answerKeyNote: string;
}

export const LOCALIZED_GUIDES: Record<LanguageCode, LocalizedGuideBundle> = {
  he: {
    labels: {
      dialogAriaLabel: 'מַדְרִיךְ לַתַּלְמִיד וְלַמּוֹרֶה',
      closeAriaLabel: 'סְגִירַת הַמַּדְרִיךְ',
      tabListAriaLabel: 'בְּחִירַת מַדְרִיךְ',
      studentTab: 'מַדְרִיךְ לַתַּלְמִיד',
      teacherTab: 'מדריך למורה',
      headerNote: 'תלת-לשוני (עברית / العربية / English) · לתלמידים עם ניקוד והקראה, למורה ללא ניקוד',
      listenLabel: 'שְׁמַע',
      listenFullStoryLabel: 'הַשְׁמַע אֶת כָּל הַסִּפּוּר',
      framingBadge: 'סיפור המסגרת לכיתה',
      framingPartLabel: 'חלק',
      answerKeyToggle: 'מפתח הצופן והטבעות למורה (מוסתר מהתלמידים)',
      ringOrderPrefix: 'טבעת',
      cipherPrefix: 'צופן שער הסיום:',
      adminTitle: 'מדדי שימוש פדגוגיים אנונימיים (ללא פרטים מזהים)',
      adminDesc:
        'התפלגות שפות, שכבות גיל, זמני שהייה בתחנות, בדיקות כבוד וסיורים שנשמרו.',
      adminCta: 'למדדי השימוש',
      backToStory: 'חֲזָרָה לְסִפּוּר הַמִּסְגֶּרֶת',
      backToEntrance: 'חֲזָרָה לַכְּנִיסָה',
      resetLabel: 'הַתְחָלָה מֵחָדָשׁ',
      resetConfirm: 'לְאַפֵּס הַכֹּל?',
      resetYes: 'כֵּן, מֵחָדָשׁ',
      resetCancel: 'בִּטּוּל',
      continueLabel: 'הַמְשֵׁךְ',
      sanctuarySummaryTitle: 'אַרְבַּעַת הַמּוֹקְדִים סְבִיב הֵיכַל הָעֵדוֹת',
      sanctuarySummaryItems: [
        {
          order: '1',
          direction: 'צָפוֹן',
          name: 'בֵּית הַמִּקְדָּשׁ (הַר הַמּוֹרִיָּה)',
          keyName: 'אֶבֶן הָאַחְדוּת',
          accentHex: '#D4A843',
        },
        {
          order: '2',
          direction: 'מַעֲרָב',
          name: 'כִּפַּת הַסֶּלַע',
          keyName: 'כִּפַּת הָאוֹר',
          accentHex: '#2E8B8B',
        },
        {
          order: '3',
          direction: 'מִזְרָח',
          name: 'כְּנֵסִיַּת הַקֶּבֶר',
          keyName: 'נֵר הַתִּקְוָה',
          accentHex: '#8C4A5A',
        },
        {
          order: '4',
          direction: 'דָּרוֹם',
          name: 'מַקָּאם נַבִּי שׁוּעֵיב (דְּרוּזִים)',
          keyName: 'אֶבֶן הַבְּרִית',
          accentHex: '#4E7A5B',
        },
      ],
    },
    studentIntro: {
      title: 'מַדְרִיךְ לַתַּלְמִיד — אֵיךְ מְטַיְּלִים בְּ«אוֹר עַמִּים»?',
      subtitle:
        'כָּאן מַכִּירִים אֲתָרִים, קְהִלּוֹת וְסִפּוּרִים, וְעוֹצְרִים לְרִגְעֵי נְשִׁימָה וְהַקְשָׁבָה — בַּקֶּצֶב שֶׁלָּכֶם.',
    },
    studentCards: [
      {
        id: 'student_move',
        stepNumber: '1',
        accentHex: '#38bdf8',
        title: 'אֵיךְ מְטַיְּלִים, מַחֲלִיפִים מַבָּט וּמְזַהִים דְּמוּיוֹת?',
        text: 'הוֹלְכִים בְּעֶזְרַת הַחִצִּים בַּמִּקְלֶדֶת (אוֹ חִצֵּי הַמַּגָּע בַּנַּיָּד) וְגוֹרְרִים אֶת הַמָּסָךְ כְּדֵי לְהַבִּיט מִסָּבִיב. בַּסַּרְגֵּל הָעֶלְיוֹן לְיַד כַּפְתּוֹר הַמַּדְרִיךְ וְהַבַּיִת אֶפְשָׁר לְהַחֲלִיף בְּכָל רֶגַע אֶת נְקֻדַּת הַמַּבָּט! הַנָּבִיא בַּגְּלִימָה הַלְּבָנָה מְלַוֶּה אֶתְכֶם, וּכְשֶׁתִּתְקָרְבוּ לִדְמוּת תּוֹפִיעַ מֵעָלֶיהָ בּוּעִית עִם שְׁמָהּ.',
        tip: 'אֵין מַה לְמַהֵר וְאֵין טָעוּיוֹת: קְחוּ נְשִׁימָה רְגוּעָה וְגַלּוּ כָּל מִבְנֶה בַּקֶּצֶב שֶׁלָּכֶם.',
        narrationText:
          'מִתְקַדְּמִים בְּעֶזְרַת הַחִצִּים אוֹ לוֹחֲצִים עַל הַכַּפְתּוֹר עֲקֹב אַחֲרֵי הַנָּבִיא. בַּסַּרְגֵּל הָעֶלְיוֹן אֶפְשָׁר לְהַחֲלִיף נְקֻדַּת מַבָּט בְּכָל רֶגַע.',
      },
      {
        id: 'student_hall',
        stepNumber: '2',
        accentHex: '#d4a843',
        title: 'הֵיכַל הָעֵדוֹת וּמְגִלַּת הַזְּמַן (10 קְהִלּוֹת)',
        text: 'בְּמֶרְכַּז הָעוֹלָם עוֹמֵד הֵיכַל הָעֵדוֹת עִם 7 נְצִיגִים בְּמַעְגָּל מְשֻׁתָּף וְ־21 מְשִׂימוֹת סְמָלִים. מְגִלַּת הַזְּמַן מַצִּיגָה 16 תַּחֲנוֹת שֶׁל 10 קְהִלּוֹת וּמָסוֹרוֹת — וּבְכָל תַּחֲנָה תִּמְצְאוּ עֵרֶךְ מְשֻׁתָּף, תַּרְגִּיל נְשִׁימָה קָצָר וּשְׁאֵלָה לְשִׂיחָה.',
        tip: 'כָּל 4 הָאֲתָרִים פּוֹנִים אֶל הַהֵיכָל בַּמֶּרְכָּז כְּדֵי לְהַזְמִין אֶת כֻּלָּם לְמִפְגָּשׁ מְכַבֵּד.',
        narrationText:
          'בְּמֶרְכַּז הָעוֹלָם עוֹמֵד הֵיכַל הָעֵדוֹת עִם מְגִלַּת זְמַן שֶׁל עֶשֶׂר קְהִלּוֹת. בְּכָל תַּחֲנָה תִּמְצְאוּ עֵרֶךְ מְשֻׁתָּף, תַּרְגִּיל קָצָר וּשְׁאֵלָה לְשִׂיחָה.',
      },
      {
        id: 'student_sanctuaries_virtues',
        stepNumber: '3',
        accentHex: '#10b981',
        title: 'תַּרְגִּילֵי נְשִׁימָה וְהַקְשָׁבָה וְ־4 הַסְּגֻלּוֹת',
        text: 'סְבִיב הַהֵיכָל עוֹמְדִים 4 אֲתָרִים (בֵּית הַמִּקְדָּשׁ, כִּפַּת הַסֶּלַע, כְּנֵסִיַּת הַקֶּבֶר וּמַקָּאם נַבִּי שׁוּעֵיב) וְ־4 תַּחֲנוֹת סְגֻלָּה: הַאֲטָה וְשֶׁקֶט פְּנִימִי, שׁוֹנוּת, אִזּוּן וְשָׁלוֹם. בִּלְשׁוֹנִית «נְשִׁימָה וְהַקְשָׁבָה» מְחַכִּים 8 תַּרְגִּילִים קְצָרִים וְ־4 מְשִׂימוֹת חֶקֶר לִבְחִירָה.',
        tip: 'שׁוּם דָּבָר אֵינוֹ חוֹבָה וְאֵין פְּסִילוֹת! בָּחֲרוּ רַק מָה שֶׁנּוֹחַ לָכֶם — כָּל נִסָּיוֹן קָטָן נֶחְשָׁב. כָּל סְגֻלָּה מַדְלִיקָה טַבַּעַת אוֹר בַּכִּפָּה.',
        narrationText:
          'סְבִיב הַהֵיכָל אַרְבָּעָה אֲתָרִים וְאַרְבַּע סְגֻלּוֹת: הַאֲטָה וְשֶׁקֶט פְּנִימִי, שׁוֹנוּת, אִזּוּן וְשָׁלוֹם. כָּל נִסָּיוֹן קָטָן נֶחְשָׁב.',
      },
      {
        id: 'student_audio',
        stepNumber: '4',
        accentHex: '#f59e0b',
        title: 'שָׂפָה, נִקּוּד, שׁוֹפָר וְ־65 דְּמוּיוֹת',
        text: 'אֶפְשָׁר לְהַחֲלִיף בְּכָל רֶגַע בֵּין עִבְרִית (עִם נִקּוּד לִצְעִירִים), עֲרָבִית וְאַנְגְּלִית. לַחֲצוּ עַל כַּפְתּוֹר הַשּׁוֹפָר כְּדֵי לִשְׁמֹעַ הַקְרָאָה בְּ־3 מְהִירוּיוֹת (בֵּין צַב לְאַרְנָב). בַּמַּאֲגָר מְחַכּוֹת 65 דְּמוּיוֹת — כּוֹלֵל 18 דְּמוּיוֹת מֶרְכָּזִיּוֹת בְּ־3 תְּקוּפוֹת — עִם כַּרְטִיסִיּוֹת סִפּוּר, עֲרָכִים וּמַנְגִּינוֹת מַסָרְתִּיּוֹת.',
        tip: 'רְאוּ אֶת הַכֹּהֵן הַגָּדוֹל: חוֹשֶׁן 12 הָאֲבָנִים שֶׁלּוֹ מֻצָּג בְּמָלֵא עַל חֲזִית בִּגְדוֹ, וְסֵמֶל הַמְּנוֹרָה רָקוּם עַל הַגָּב.',
        narrationText:
          'בְּכָל כַּרְטִיסִיָּה יֵשׁ כַּפְתּוֹר שׁוֹפָר לְהַקְרָאָה בְּשָׁלוֹשׁ מְהִירוּיוֹת בֵּין צַב לְאַרְנָב. אֶפְשָׁר לְהַחֲלִיף שָׂפָה וּלְהַכִּיר שִׁשִּׁים וְחָמֵשׁ דְּמוּיוֹת.',
      },
      {
        id: 'student_tools',
        stepNumber: '5',
        accentHex: '#a855f7',
        title: 'מֶרְכַּז הַסִּיּוּר וּתְעוּדַת שַׁגְרִיר/ת',
        text: 'מֵהַסַּרְגֵּל הַתַּחְתּוֹן נִפְתָּח מֶרְכַּז «אוֹר עַמִּים» עִם מְקוֹרוֹת, דְּמוּיוֹת, כַּרְטִיסֵי שִׂיחַ, מַפָּה וְתַרְגִּילֵי נְשִׁימָה וְהַקְשָׁבָה — עִם סִנּוּן לְפִי קְהִלָּה, עֵרֶךְ וּמָקוֹם. בְּסוֹף הַמַּסָּע אֶפְשָׁר לִשְׁמֹר מִשְׁפָּט בַּיּוֹמָן וּלְהַדְפִּיס תְּעוּדַת «שַׁגְרִיר/ת אוֹר עַמִּים».',
        tip: 'רְצִיתֶם לַחֲזֹר לַהַתְחָלָה אוֹ לְקַבֵּל זְמַן לְמַחֲשָׁבָה? הַכַּפְתּוֹרִים לְמַטָּה זְמִינִים תָּמִיד.',
        narrationText:
          'מֶרְכַּז אוֹר עַמִּים מְאַחֵד אֶת הַמְּקוֹרוֹת, הַדְּמוּיוֹת, כַּרְטִיסֵי הַשִּׂיחַ, הַמַּפָּה וְתַרְגִּילֵי הַנְּשִׁימָה בְּחַלּוֹן אֶחָד.',
      },
    ],
    teacherIntro: {
      title: 'מדריך למורה — הנחיית «אור עמים» (למידה כפולה ומעוגנת גוף)',
      subtitle:
        'תלת־לשוני (HE / AR / EN) · רב־גילאי (עד 9, 9–14 ו־14+) · למידה בבחירה מודרגת ללא תסכול · 45–60 דקות',
    },
    framingHeading: 'סיפור המסגרת למורה (להקראה בפתיחת השיעור)',
    framingOpeningNote:
      'מטרת הלמידה היא כפולה: הכרת מסורות בחיבור ערכי, מאחד ודיאלוגי — בהכוונה ללמידה מעוגנת גוף (האטה, נשימה, קשב וריבוי זוויות). לפני הכניסה לעולם התלת־ממדי, קראו את סיפור המסגרת בקול הנביא בגלימה הלבנה והדגישו כי אין קנסות ושום תרגיל גוף אינו חובה.',
    teacherSections: [
      {
        id: 'teacher_goals',
        kicker: 'מטרת הלמידה הכפולה ואתיקה',
        title: 'חיבור מסורות לערכים מאחדים, למידה מעוגנת גוף וגבולות',
        bullets: [
          'מטרה כפולה: (1) הכרת מסורות, מקומות וסמלים בחיבור ערכי ודיאלוגי; (2) למידה מעוגנת גוף (האטה ושקט פנימי, שתיקה והקשבה, ריבוי זוויות, כיבוד גבולות, טקסי חילופים, יציבות גופנית ודיאלוג בקטן).',
          'מודרג, בבחירה וללא תסכול: 8 מושגי הגוף ו־4 המשימות המורחבות מציעים 3 רמות התנסות (1/2/3). אין קנסות, אין ניקוד שלילי ואין חובת ביצוע — כל צעד שנבחר נחשב להצלחה.',
          'שפת גיל וניקוד: משפטים קצרים ופשוטים עם ניקוד והקראה ב־3 מהירויות (צב ← ארנב) לצעירים (עד גיל 9), הקשר היסטורי־תרבותי מדורג (9–14), וניתוח אתי מורחב (14+) ב־3 שפות (HE/AR/EN) עם רמות אנגלית A2–C1.',
          'גבולות אתיים ודמויות: בעדה הדרוזית מוצגים רק סמלים פומביים מוכרים (דגל חמשת הצבעים ועץ הזית) ללא חדירה לסודות דתיים, עם הפרדה שקופה בין דמויות היסטוריות לארכיטיפים.',
        ],
        narrationText:
          'מדריך למורה. מטרת הלמידה היא כפולה: הכרת מסורות בחיבור ערכי ודיאלוגי, ולמידה מעוגנת גוף בבחירה מודרגת וללא תסכול.',
      },
      {
        id: 'teacher_stages',
        kicker: 'ארכיטקטורת העולם ומגילת הזמן',
        title: 'היכל העדות, מגילת 10 הקהילות, 4 המוקדים ו־4 הסגולות',
        bullets: [
          'במרכז [0,0,0] — היכל העדות: 7 נציגים סביב «אריג האור», 21 משימות סמלים ומגילת זמן אופקית מחודשת (16 תחנות של 10 קהילות: יהדות, אסלאם, נצרות, דרוזים, שומרונים, בהאים, אחמדים, צ׳רקסים, קראים ובדואים) — כל תחנה מחברת ערך מאחד, תרגיל גוף ושאלת שיח.',
          '4 המוקדים ברדיוס 30 מ׳: בית המקדש [0,0,-30], כיפת הסלע [-30,0,0], כנסיית הקבר [30,0,0] ומקאם נבי שועייב [0,0,30] — כל מוקד עם 3 תתי־תחנות (מקור, סמל, אחדות).',
          '4 תחנות הסגולות ברדיוס 16 מ׳: האטה ושקט פנימי, שונות, איזון ושלום. כל סגולה מדליקה טבעת אור בכיפת ההיכל.',
          `שימור תוכן המקדש המקורי: 4 שערי הסגולות (${STATIONS.map((s) => stripNiqqud(s.ringName)).join(', ')}) וצופן שער «חושן השלום» נשמרו במפתח המורה למטה.`,
        ],
        narrationText:
          'במרכז עומד היכל העדות עם מגילת זמן של עשר קהילות. סביבו ארבע תחנות סגולה וארבעת המוקדים הקדושים.',
      },
      {
        id: 'teacher_visuals_chars',
        kicker: 'מרכז אור עמים והמטריצה הגמישה',
        title: '6 לשוניות מאוחדות, 8 מושגי גוף, 4 משימות ו־65 דמויות',
        bullets: [
          'מרכז אור עמים המאוחד מרכז 6 לשוניות עם סינון משותף (עדה / רעיון אוניברסלי / מקום): מקורות, דמויות, שיח, מפה, למידה בגוף ומטריצה (יצוא/יבוא).',
          'בלשונית «למידה בגוף» 4 משימות חקר (מצפן הגוף, פסיפס ציר הזמן, מעבדת גבולות וכבוד, זרע לתעודה אישית) ו־8 מושגי גוף מחוברים נושאית לעדות.',
          'בקטלוג 65 דמויות (18 דמויות מרכזיות ב־3 תקופות, 10 תנ״כיות, 30 דמויות עדות ו־7 נציגי היכל) עם סמלים מזהים וייצוג אור סמלי מכבד לנביא מוחמד.',
          'המטריצה הפתוחה (CONTENT_MATRIX_SCHEMA.md) מאפשרת להוסיף מקורות, דמויות, שיח ומשימות ב־3 שפות וב־3 רמות מורכבות בקלות.',
        ],
        narrationText:
          'מרכז אור עמים המאוחד כולל שש לשוניות, שמונה מושגי גוף, ארבע משימות מורחבות ושישים וחמש דמויות.',
      },
      {
        id: 'teacher_facilitation',
        kicker: 'הנחיה בכיתה, בדיקת כבוד וסיום',
        title: 'עבודה משותפת, מעבדת גבולות ותעודת זרע אישי',
        bullets: [
          'התחילו בשתי דקות של «האטה ושקט פנימי» ועבדו בזוגות עם אוזניות לשילוב הקראה, שיח קצר ותרגילי גוף עדינים.',
          'שלבו את מגילת הזמן (10 קהילות) כדי לזהות מסורת ספציפית לצד ערך אוניברסלי משותף.',
          'לפני הנפקת התעודה בשער הסיום, התלמידים עונים על 3 שאלות בדיקת כבוד יישומיות (צניעות, שקט, כיבוד גבולות וצילום).',
          'סיימו בשמירת «זרע תעודה» אישי (מקום, מושג גוף אחד שעזר ושאלת המשך) ובהדפסת תעודת «שגריר/ת אור עמים».',
        ],
        narrationText:
          'מומלץ לפתוח ברגע של האטה ושקט פנימי, לעבוד בזוגות, לענות על שלוש שאלות כבוד ולסיים בתעודת זרע אישי.',
      },
    ],
    answerKeyNote:
      'הצופן מורכב אוטומטית בסרגל העליון לפי סדר טבעות הסגולה (1 ← 2 ← 3 ← 4) ואינו מוצג בחלון הקוד עצמו.',
  },
  ar: {
    labels: {
      dialogAriaLabel: 'دليل الطالب والمعلم',
      closeAriaLabel: 'إغلاق الدليل',
      tabListAriaLabel: 'اختيار الدليل',
      studentTab: 'دليل الطالب',
      teacherTab: 'دليل المعلم',
      headerNote: 'ثلاثي اللغات (עברית / العربية / English) · مع قراءة صوتية',
      listenLabel: 'استمع',
      listenFullStoryLabel: 'استمع إلى القصة كاملة',
      framingBadge: 'القصة الإطارية للصف',
      framingPartLabel: 'جزء',
      answerKeyToggle: 'مفتاح الشيفرة والحلقات للمعلم (مخفي عن الطلاب)',
      ringOrderPrefix: 'حلقة',
      cipherPrefix: 'شيفرة بوابة الختام:',
      adminTitle: 'مؤشرات تربوية مجهولة الهوية (دون بيانات شخصية)',
      adminDesc:
        'توزيع اللغات، الفئات العمرية، أزمنة الزيارة في المحطات، فحص الاحترام، والجولات المحفوظة.',
      adminCta: 'عرض المؤشرات',
      backToStory: 'العودة إلى القصة الإطارية',
      backToEntrance: 'العودة إلى المدخل',
      resetLabel: 'البدء من جديد',
      resetConfirm: 'هل تريد إعادة الضبط؟',
      resetYes: 'نعم، ابدأ من جديد',
      resetCancel: 'إلغاء',
      continueLabel: 'متابعة',
      sanctuarySummaryTitle: 'المحطات الأربع حول قاعة الطوائف',
      sanctuarySummaryItems: [
        {
          order: '1',
          direction: 'الشمال',
          name: 'الهيكل (جبل الموريا)',
          keyName: 'حجر الوحدة',
          accentHex: '#D4A843',
        },
        {
          order: '2',
          direction: 'الغرب',
          name: 'قبة الصخرة',
          keyName: 'قبة النور',
          accentHex: '#2E8B8B',
        },
        {
          order: '3',
          direction: 'الشرق',
          name: 'كنيسة القيامة',
          keyName: 'شمعة الأمل',
          accentHex: '#8C4A5A',
        },
        {
          order: '4',
          direction: 'الجنوب',
          name: 'مقام النبي شعيب (الدروز)',
          keyName: 'حجر الميثاق',
          accentHex: '#4E7A5B',
        },
      ],
    },
    studentIntro: {
      title: 'دليل الطالب — كيف نستكشف «نور الأمم»؟',
      subtitle:
        'هنا نتعرّف إلى الأماكن والمجتمعات والقصص، ونتوقف للحظات تنفس وإصغاء — بالوتيرة التي تناسبك.',
    },
    studentCards: [
      {
        id: 'student_move',
        stepNumber: '1',
        accentHex: '#38bdf8',
        title: 'كيف نتحرك، نغيّر نقطة الرؤية ونلتقي بالشخصيات؟',
        text: 'استخدم أسهم لوحة المفاتيح (أو أزرار اللمس على الهاتف) واسحب الشاشة للنظر حولك. في الشريط العلوي بجانب زر الدليل والمنزل يمكنك تبديل نقطة الرؤية في أي لحظة. يرشدك الدليل بردائه الأبيض نحو المحطة التالية، وعند الاقتراب من أي شخصية تظهر فقاعة باسمها.',
        tip: 'لا حاجة للاستعجال ولا توجد أخطاء: خذ نفساً هادئاً واستكشف كل مكان بوتيرتك.',
        narrationText:
          'تقدم بالأسهم أو اضغط على زر المتابعة. يمكنك تبديل نقطة الرؤية من الشريط العلوي في أي وقت.',
      },
      {
        id: 'student_hall',
        stepNumber: '2',
        accentHex: '#d4a843',
        title: 'قاعة الطوائف ومخطوطة الزمن (10 مجتمعات)',
        text: 'في المركز تقف قاعة الطوائف مع 7 ممثلين في دائرة مشتركة و21 مهمة رموز. تعرض مخطوطة الزمن 16 محطة لعشر جماعات وتقاليد — وفي كل محطة تجد قيمة مشتركة وتمرين هدوء قصيراً وسؤالاً للحديث.',
        tip: 'تتجه واجهات الأماكن الأربعة نحو القاعة في الوسط لتدعو الجميع إلى لقاء محترم.',
        narrationText:
          'في المركز تقف قاعة الطوائف ومخطوطة الزمن لعشر جماعات. في كل محطة تجد قيمة مشتركة وتمرين هدوء وسؤالاً للحديث.',
      },
      {
        id: 'student_sanctuaries_virtues',
        stepNumber: '3',
        accentHex: '#10b981',
        title: 'تمارين الهدوء والإصغاء والفضائل الأربع',
        text: 'تحيط بالقاعة 4 أماكن رئيسية (الهيكل، قبة الصخرة، كنيسة القيامة، ومقام النبي شعيب) و4 محطات فضائل: التمهل والسكينة، التنوع، التوازن، والسلام. داخل تبويب «هدوء وإصغاء» تنتظرك 8 تمارين قصيرة و4 مهام اختيارية.',
        tip: 'لا شيء إجبارياً ولا توجد أخطاء! اختر فقط الخطوة المريحة لك — كل محاولة صغيرة تُحتسب. إتمام كل فضيلة يضيء حلقة نور في القبة.',
        narrationText:
          'حول القاعة أربعة أماكن وأربع فضائل: التمهل والسكينة، التنوع، التوازن، والسلام. كل محاولة صغيرة تُحتسب.',
      },
      {
        id: 'student_audio',
        stepNumber: '4',
        accentHex: '#f59e0b',
        title: 'اللغة والتشكيل والقراءة الصوتية و65 شخصية',
        text: 'يمكنك التبديل في أي وقت بين العبرية (مع تشكيل للصغار) والعربية والإنجليزية، والاستماع عبر زر القراءة بـ 3 سرعات (بين السلحفاة والأرنب). يضم الدليل 65 شخصية — منها 18 شخصية محورية عبر 3 حقب — مع بطاقات قصص وقيم وموسيقى تقليدية هادئة.',
        tip: 'تم الحفاظ على صدرية الكاهن الأعظم بأحجارها الاثني عشر كاملةً في المقدمة، مع شعار المنورة على الظهر.',
        narrationText:
          'في كل بطاقة زر للقراءة بثلاث سرعات بين السلحفاة والأرنب. يمكنك تغيير اللغة والتعرف على خمس وستين شخصية.',
      },
      {
        id: 'student_tools',
        stepNumber: '5',
        accentHex: '#a855f7',
        title: 'مركز الجولة وشهادة السفير',
        text: 'يفتح الشريط السفلي مركز «نور الأمم» مع المصادر والشخصيات وبطاقات الحوار والخريطة وتمارين الهدوء والإصغاء — مع تصفية حسب المجتمع والقيمة والمكان. في النهاية احفظ جملة في اليومية واطبع شهادة «سفير/ة نور الأمم».',
        tip: 'هل ترغب في العودة للبداية؟ استخدم أزرار العودة في أسفل هذه النافذة في أي وقت.',
        narrationText:
          'يجمع مركز نور الأمم المصادر والشخصيات وبطاقات الحوار والخريطة وتمارين الهدوء في نافذة واحدة.',
      },
    ],
    teacherIntro: {
      title: 'دليل المعلم — تيسير «نور الأمم» (هدف مزدوج وتعلّم جسدي)',
      subtitle:
        'ثلاثي اللغات (HE / AR / EN) · متعدد الأعمار (7–11 و12+) · خطوات اختيارية متدرّجة دون إحباط · 45–60 دقيقة',
    },
    framingHeading: 'القصة الإطارية للمعلم (للقراءة في افتتاح الحصة)',
    framingOpeningNote:
      'هدف التعلّم مزدوج: معرفة التقاليد في ارتباط قيمي موحِّد وحواري — بالتوجيه نحو تعلّم متجسّد (التمهل، التنفس، الإصغاء، وتعدّد المنظورات). قبل الدخول، اقرأ القصة الإطارية مع الطلاب وأكد أن لا شيء إجبارياً ولا توجد أي عقوبات.',
    teacherSections: [
      {
        id: 'teacher_goals',
        kicker: 'الهدف المزدوج والأخلاقيات',
        title: 'ربط التقاليد بالقيم الموحِّدة والتعلّم الجسدي والحدود',
        bullets: [
          'هدف مزدوج: (1) التعرّف على التقاليد والأماكن والرموز في إطار قيمي موحِّد وحواري؛ (2) تعلّم متجسّد يشمل التمهل والسكينة، الصمت والإصغاء، تعدّد الزوايا، احترام الحدود، طقوس الانتقال، الثبات الجسدي، والحوار المصغّر.',
          'متدرّج واختياري بلا إحباط: توفّر المفاهيم الجسدية الثمانية والمهام الأربع الموسّعة 3 مستويات تجربة (1/2/3). لا عقوبات ولا علامات سلبية ولا إلزام — كل خطوة يختارها الطالب تُحتسب.',
          'لغة ملائمة للعمر: جمل قصيرة ومبسّطة مع تشكيل وقراءة بـ 3 سرعات (سلحفاة ← أرنب) لعمر 7–11، وطبقة موسّعة لعمر 12+، بثلاث لغات (HE/AR/EN) مع دعم كامل RTL/LTR.',
          'ضوابط أخلاقية: في التراث الدرزي تُعرض الرموز العامة فقط (شعار الألوان الخمسة وشجرة الزيتون) دون الخوض في أي أسرار دينية، مع تمييز شفاف بين الشخصيات التاريخية والنماذج التربوية الرمزية.',
        ],
        narrationText:
          'دليل المعلم. هدف التعلّم مزدوج: معرفة التقاليد في رابط قيمي حواري، وتعلّم جسدي متدرّج واختياري دون إحباط أو عقوبات.',
      },
      {
        id: 'teacher_stages',
        kicker: 'تخطيط العالم ومخطوطة الزمن',
        title: 'قاعة الطوائف، مخطوطة 10 جماعات، المحطات الأربع والفضائل',
        bullets: [
          'في المركز [0,0,0] — قاعة الطوائف: 7 ممثلين حول «نسيج النور»، و21 مهمة رموز، ومخطوطة زمنية أفقية محدثة (16 محطة لـ 10 جماعات: اليهودية، الإسلام، المسيحية، الدروز، السامريون، البهائيون، الأحمديون، الشركس، القراؤون، والبدو) — تربط كل محطة قيمة موحِّدة وإشارة جسدية وسؤال حوار.',
          'المحطات الأربع على نصف قطر 30 متراً: الهيكل [0,0,-30]، قبة الصخرة [-30,0,0]، كنيسة القيامة [30,0,0]، ومقام النبي شعيب [0,0,30] — لكل منها 3 محطات فرعية (الأصل، الرمز، الوحدة).',
          'محطات الفضائل الأربع على نصف قطر 16 متراً: التمهل والسكينة، التنوع، التوازن، والسلام. كل فضيلة تضيء حلقة نور في قبة القاعة.',
          'تم الحفاظ على تسلسل حلقات الحوشن الأصلية ومفتاح الشيفرة في القسم المطوي أدناه للمعلم فقط.',
        ],
        narrationText:
          'تقف قاعة الطوائف في المركز مع مخطوطة زمنية لعشر جماعات، وتحيط بها أربع فضائل وأربع محطات مقدسة.',
      },
      {
        id: 'teacher_visuals_chars',
        kicker: 'المركز الموحّد والمصفوفة المرنة',
        title: '6 تبويبات موحّدة، 8 مفاهيم جسدية، 4 مهام و65 شخصية',
        bullets: [
          'يجمع مركز نور الأمم الموحّد 6 تبويبات مع تصفية مشتركة (الطائفة / الفكرة العالمية / المكان): المصادر، الشخصيات، الحوار، الخريطة، تعلّم جسدي، والمصفوفة (تصدير/استيراد).',
          'في تبويب «تعلّم جسدي» 4 مهام بحثية (بوصلة الجسد، فسيفساء الزمن، مختبر الحدود والاحترام، وبذرة الشهادة) مع 8 مفاهيم جسدية مرتبطة موضوعياً بالطوائف.',
          'يضم الكتالوج 65 شخصية (18 شخصية محورية عبر 3 حقب، 10 توراتية، 30 شخصية مجتمعات، و7 ممثلي القاعة) مع تمثيل رمزي بالنور فقط للنبي محمد احتراماً للتقليد الإسلامي.',
          'تتيح المصفوفة المفتوحة (CONTENT_MATRIX_SCHEMA.md) إضافة مصادر وشخصيات وحوارات ومهام جديدة بثلاث لغات وفئتين عمريتين بسهولة.',
        ],
        narrationText:
          'يضم مركز نور الأمم الموحّد ستة تبويبات وثمانية مفاهيم جسدية وأربع مهام موسّعة وخمساً وستين شخصية.',
      },
      {
        id: 'teacher_facilitation',
        kicker: 'التيسير الصفي وفحص الاحترام والختام',
        title: 'العمل الثنائي ومختبر الحدود وبذرة الشهادة',
        bullets: [
          'ابدأوا بدقيقتين من «التمهل والسكينة»، واعملوا في أزواج مع سماعات أذن لدمج القراءة الصوتية والحوار القصير وتمارين الجسد الهادئة.',
          'استخدموا مخطوطة الزمن (10 جماعات) لربط كل تقليد بقيمة إنسانية مشتركة وموحِّدة.',
          'قبل إصدار الشهادة في بوابة الختام، يجيب الطلاب عن 3 أسئلة تطبيقية في الاحترام (اللباس المحتشم، الهدوء، احترام الحدود والتصوير).',
          'اختموا بحفظ «بذرة شهادة» شخصية (مكان، مفهوم جسدي ساعدني، وسؤال متابعة) وطباعة شهادة «سفير/ة نور الأمم».',
        ],
        narrationText:
          'يُنصح بالبدء بلحظة تمهل وسكينة، والعمل في أزواج، وإكمال أسئلة الاحترام الثلاثة قبل طباعة بذرة الشهادة.',
      },
    ],
    answerKeyNote:
      'تتكوّن الشيفرة تلقائياً في الشريط العلوي بحسب ترتيب الحلقات (1 ← 2 ← 3 ← 4) ولا تظهر داخل نافذة الإدخال نفسها.',
  },
  en: {
    labels: {
      dialogAriaLabel: 'Student and Teacher Guide',
      closeAriaLabel: 'Close guide',
      tabListAriaLabel: 'Select guide',
      studentTab: 'Student Guide',
      teacherTab: 'Teacher Guide',
      headerNote: 'Trilingual (HE / AR / EN) · With audio narration',
      listenLabel: 'Listen',
      listenFullStoryLabel: 'Play full story',
      framingBadge: 'Framing Story for Class',
      framingPartLabel: 'Part',
      answerKeyToggle: 'Teacher Cipher & Ring Key (hidden from students)',
      ringOrderPrefix: 'Ring',
      cipherPrefix: 'Integration Gate Cipher:',
      adminTitle: 'Anonymous Pedagogical Insights (No personal data)',
      adminDesc:
        'Language distribution, age tiers, station dwell time, Respect Check results, and saved tour plans.',
      adminCta: 'Open Insights',
      backToStory: 'Back to Framing Story',
      backToEntrance: 'Back to Entrance',
      resetLabel: 'Start Over',
      resetConfirm: 'Reset all progress?',
      resetYes: 'Yes, reset',
      resetCancel: 'Cancel',
      continueLabel: 'Continue',
      sanctuarySummaryTitle: 'The 4 Sanctuaries Around the Hall of Communities',
      sanctuarySummaryItems: [
        {
          order: '1',
          direction: 'North',
          name: 'The Temple (Mount Moriah)',
          keyName: 'Stone of Unity',
          accentHex: '#D4A843',
        },
        {
          order: '2',
          direction: 'West',
          name: 'Dome of the Rock',
          keyName: 'Dome of Light',
          accentHex: '#2E8B8B',
        },
        {
          order: '3',
          direction: 'East',
          name: 'Church of the Holy Sepulchre',
          keyName: 'Candle of Hope',
          accentHex: '#8C4A5A',
        },
        {
          order: '4',
          direction: 'South',
          name: "Maqam Nabi Shu'ayb (Druze)",
          keyName: 'Stone of Covenant',
          accentHex: '#4E7A5B',
        },
      ],
    },
    studentIntro: {
      title: 'Student Guide — How to Explore Light of Nations',
      subtitle:
        'Discover places, communities, and stories, and pause for calm breathing and listening — at your own pace.',
    },
    studentCards: [
      {
        id: 'student_move',
        stepNumber: '1',
        accentHex: '#38bdf8',
        title: 'How to Move, Switch Viewpoint & Meet Characters',
        text: 'Use the arrow keys (or touch arrows on mobile) to walk and drag to look around. Use the Viewpoint toggle in the top bar right next to Guide and Home to switch views anytime. Follow the guide in the white robe, and walk close to any character to see their speech bubble.',
        tip: 'There is no rush and no mistakes: take a calm breath and explore each place at your own pace.',
        narrationText:
          'Walk using the arrow keys or tap Follow the Guide. You can switch your viewpoint anytime from the top bar next to Guide and Home.',
      },
      {
        id: 'student_hall',
        stepNumber: '2',
        accentHex: '#d4a843',
        title: 'Hall of Communities & 10-Community Scroll of Time',
        text: 'At the center stands the Hall of Communities with 7 representatives sitting in one shared circle and 21 symbol missions. The Scroll of Time shares 16 milestones across 10 communities — each with a shared value, a brief calming exercise, and a question to talk about.',
        tip: 'All four landmarks face toward the Hall at the center to welcome everyone together.',
        narrationText:
          'In the center stands the Hall of Communities with the ten-community Scroll of Time. Each stop shares a value, a short calm practice, and a question.',
      },
      {
        id: 'student_sanctuaries_virtues',
        stepNumber: '3',
        accentHex: '#10b981',
        title: 'Calm & Listening Practices & 4 Virtues',
        text: 'Around the Hall stand 4 landmarks (The Temple, Dome of the Rock, Church of the Holy Sepulchre, and Maqam Nabi Shu’ayb) and 4 Virtue Stations: Slowing Down & Stillness, Diversity, Balance, and Peace. Inside the Calm & Listening tab await 8 short exercises and 4 exploration missions.',
        tip: 'Nothing is mandatory and there are no penalties! Try only what feels comfortable — every small try counts. Each Virtue lights a ring in the Hall dome.',
        narrationText:
          'Four landmarks and four virtues surround the Hall: Slowing Down and Stillness, Diversity, Balance, and Peace. Every small try counts.',
      },
      {
        id: 'student_audio',
        stepNumber: '4',
        accentHex: '#f59e0b',
        title: 'Language, Niqqud, Narration & 65 Characters',
        text: 'Switch anytime between Hebrew (with optional niqqud for ages 7–11), Arabic, and English. Tap the Shofar audio button to hear text read aloud at 3 speeds (turtle to rabbit). Browse 65 characters — including 18 key historical figures across 3 eras — with story cards, values, and gentle traditional melodies.',
        tip: 'The High Priest keeps his full 12-stone Choshen breastplate visible in front, with the Menorah emblem embroidered on his back cloak.',
        narrationText:
          'Every card includes a Shofar button with three reading speeds between turtle and rabbit. Switch languages anytime and meet sixty-five characters.',
      },
      {
        id: 'student_tools',
        stepNumber: '5',
        accentHex: '#a855f7',
        title: 'Tour Hub & Ambassador Certificate',
        text: 'The bottom bar opens the Light of Nations Hub with Sources, Characters, Dialogue Cards, Map, and Calm & Listening — all filterable by community, shared value, and place. Finish by saving a sentence in your Journal and printing your Ambassador certificate.',
        tip: 'Want to start fresh or pause for a moment? Use the navigation buttons at the bottom of this guide anytime.',
        narrationText:
          'The Hub brings together sources, characters, dialogue cards, the map, and calm practices in one place.',
      },
    ],
    teacherIntro: {
      title: 'Teacher Guide — Facilitating Light of Nations (Dual Goal & Embodied)',
      subtitle:
        'Trilingual (HE / AR / EN) · Multi-age (7–11 & 12+) · Graduated opt-in, zero-frustration design · 45–60 minutes',
    },
    framingHeading: 'Framing Story for the Teacher (Read Aloud to Open)',
    framingOpeningNote:
      'The learning goal is dual: knowing traditions through unifying, dialogic values — paired with body-grounded learning (slowing down, breath, listening, and multiple perspectives). Read the framing story aloud before entering the 3D space and emphasize that there are no penalties and no embodied exercise is mandatory.',
    teacherSections: [
      {
        id: 'teacher_goals',
        kicker: 'Dual Learning Goal & Ethics',
        title: 'Traditions Linked to Unifying Values, Embodied Learning & Boundaries',
        bullets: [
          'Dual purpose: (1) understanding traditions, places, and symbols through unifying, dialogic values; (2) body-grounded learning covering slowing down & stillness, silence & listening, perspective-taking, respectful boundaries, transition rituals, grounding, and small-group dialogue.',
          'Graduated opt-in, zero frustration: all 8 somatic concepts and 4 extended missions offer 3 opt-in levels (1/2/3). No penalties, no negative scores, and nothing mandatory — every chosen step counts.',
          'Age-adapted & trilingual: short, plain sentences with Hebrew niqqud and 3-speed narration (turtle → rabbit) for ages 7–11, plus expanded depth for 12+, across HE/AR/EN with full RTL/LTR support.',
          'Ethical safeguards: for the Druze community, only public symbols (five-color emblem, olive tree) are shown with no probing of secret doctrines; historical figures and educational archetypes are clearly distinguished.',
        ],
        narrationText:
          'Teacher guide. The learning goal is dual: knowing traditions through unifying dialogic values, and graduated opt-in embodied learning with zero penalties.',
      },
      {
        id: 'teacher_stages',
        kicker: '3D Spatial Layout & Scroll of Time',
        title: 'Hall of Communities, 10-Community Scroll, 4 Sanctuaries & 4 Virtues',
        bullets: [
          'Center [0,0,0] — Hall of Communities: 7 equal representatives around the Fabric of Light, 21 symbol missions, and the rebuilt horizontal Scroll of Time (16 milestones across 10 communities: Jewish, Muslim, Christian, Druze, Samaritan, Bahá’í, Ahmadiyya, Circassian, Karaite, and Bedouin) — each pairing a unifying value, body cue, and dialogue prompt.',
          '4 Sanctuaries at R = 30m: The Temple North [0,0,-30], Dome of the Rock West [-30,0,0], Church of the Holy Sepulchre East [30,0,0], and Maqam Nabi Shu’ayb South [0,0,30] — each with 3 sub-stations (Origin, Symbol, Unity).',
          '4 Virtue Stations at R = 16m: Slowing Down & Stillness, Diversity, Balance, and Peace. Each lights one concentric ring in the Hall dome.',
          'The original Temple Mount 4-gate progression and cipher remain intact inside the collapsible Teacher Answer Key below.',
        ],
        narrationText:
          'The Hall of Communities sits at the center with the ten-community Scroll of Time, surrounded by four Virtue Stations and four inward-facing sanctuaries.',
      },
      {
        id: 'teacher_visuals_chars',
        kicker: 'Unified Hub & Extensible Matrix',
        title: '6 Unified Tabs, 8 Somatic Concepts, 4 Missions & 65 Characters',
        bullets: [
          'The Unified Explorer Hub gathers 6 tabs sharing one filter bar (community / universal idea / place): Sources, Characters, Dialogue, Map, Embodied Learning, and Matrix (export/import).',
          'Inside Embodied Learning live 4 extended missions (Body Compass, Timeline Mosaic, Respect & Boundary Lab, and Personal Certificate Seed) plus 8 somatic concepts thematically linked to communities.',
          'Includes 65 documented characters (18 key figures across 3 faiths × 3 eras, 10 Temple figures, 30 community figures, and 7 Hall representatives) with respectful symbolic light-only representation for Prophet Muhammad.',
          'The open schema (CONTENT_MATRIX_SCHEMA.md) lets educators easily add new trilingual, dual-age sources, characters, dialogue cards, and missions.',
        ],
        narrationText:
          'The Unified Hub offers six tabs, eight somatic concepts, four extended missions, and sixty-five characters connected by an open trilingual matrix.',
      },
      {
        id: 'teacher_facilitation',
        kicker: 'Classroom Facilitation, Respect Check & Wrap-Up',
        title: 'Pair Work, Boundary Lab & Certificate Seed',
        bullets: [
          'Open with two minutes of Slowing Down & Stillness, and pair students with headphones to blend narration, short dialogue, and gentle embodied cues.',
          'Use the 10-community Scroll of Time to connect each tradition’s unique heritage with a shared universal value.',
          'Before printing the certificate at the Hall dome Integration Gate, students complete 3 applied Respect Check questions (modesty, quiet demeanor, boundaries, and photography etiquette).',
          'Wrap up by saving a personal Certificate Seed (one place, one helpful body concept, one follow-up question) and printing the 1-page Light of Nations Ambassador certificate.',
        ],
        narrationText:
          'Open with Slowing Down and Stillness, work in pairs, complete the three Respect Check questions, and wrap up with a personal Certificate Seed.',
      },
    ],
    answerKeyNote:
      'The cipher builds automatically in the top bar according to ring order (1 → 2 → 3 → 4) and is never revealed inside the lock dialog itself.',
  },
};

// Backwards-compatible Hebrew exports used by existing modules and unit tests.
export const STUDENT_GUIDE_INTRO = LOCALIZED_GUIDES.he.studentIntro;
export const STUDENT_GUIDE_CARDS: StudentGuideCard[] = LOCALIZED_GUIDES.he.studentCards;
export const TEACHER_GUIDE_INTRO = LOCALIZED_GUIDES.he.teacherIntro;

export const TEACHER_FRAMING_STORY = {
  heading: LOCALIZED_GUIDES.he.framingHeading,
  openingNote: LOCALIZED_GUIDES.he.framingOpeningNote,
  cards: WELCOME_STORY_CARDS,
  fullNarrationText: WELCOME_STORY_CARDS.map((c) => c.narrationText).join(' '),
};

export const TEACHER_GUIDE_SECTIONS: TeacherGuideSection[] = LOCALIZED_GUIDES.he.teacherSections;

export const TEACHER_ANSWER_KEY = {
  cipher: INTEGRATION_CODE,
  rings: STATIONS.map((st, idx) => ({
    order: idx + 1,
    ringName: st.ringName,
    gateName: st.name,
    hex: st.hex,
    codeChar: st.codeChar,
  })),
  note: LOCALIZED_GUIDES.he.answerKeyNote,
};

export const PROJECT_INVITATION_LINKS = {
  projectWebsite: 'https://zoharrb-ci.github.io/Or_Amim/',
  etacche: 'https://etacche.com/',
  gordonGraduate:
    'https://www.gordon.ac.il/contentpage/%D7%9C%D7%99%D7%9E%D7%95%D7%93%D7%99_%D7%9E%D7%95%D7%A1%D7%9E%D7%9A',
} as const;

export interface ProjectInvitationContent {
  kicker: string;
  title: string;
  editorCta: string;
  narrationText: string;
  segments: Array<{ text: string; href?: string }>;
}

export const PROJECT_INVITATION_COPY: Record<LanguageCode, ProjectInvitationContent> = {
  he: {
    kicker: 'על הפרויקט והצטרפות שותפים',
    title: 'הזמנה לעורכים ולשותפים חינוכיים בפרויקט אור עמים',
    editorCta: 'הצטרפות כעורכי תוכן (Back Office)',
    narrationText:
      'אנו מזמינים מחנכים, חוקרים, אמנים ועורכי תוכן מכל העולם להצטרף לפיתוח הפתוח של פרויקט אור עמים, סביבת למידה תלת־ממדית, תלת־לשונית ומבוססת גוף למורשת רב־תרבותית, שפותחה בשיתוף פז רוזן וזוהר רבינוביץ׳ כחלק מיוזמת eTACCHE, בהדרכתה של ד״ר אריאלה לונברג, מנהלת המסלול לתואר שני בטכנולוגיות למידה במכללה האקדמית גורדון. אנו מבקשים תרומות מדויקות של סמלים ציבוריים, הקשרים היסטוריים, כרטיסיות דמויות ומשימות מדורגות, תוך שמירה קפדנית על גבולות אתיים וכיבוד סודיות דתית, ובפרט בעדה הדרוזית.',
    segments: [
      { text: 'אנו מזמינים מחנכים, חוקרים, אמנים ועורכי תוכן מכל העולם להצטרף לפיתוח הפתוח של ' },
      { text: 'פרויקט אור עמים', href: PROJECT_INVITATION_LINKS.projectWebsite },
      {
        text: ', סביבת למידה תלת־ממדית, תלת־לשונית ומבוססת גוף למורשת רב־תרבותית, שפותחה בשיתוף פז רוזן וזוהר רבינוביץ׳ כחלק מיוזמת ',
      },
      { text: 'eTACCHE', href: PROJECT_INVITATION_LINKS.etacche },
      { text: ', בהדרכתה של ד״ר אריאלה לונברג, מנהלת ' },
      {
        text: 'המסלול לתואר שני בטכנולוגיות למידה',
        href: PROJECT_INVITATION_LINKS.gordonGraduate,
      },
      { text: ' ' },
      { text: 'במכללה האקדמית גורדון', href: PROJECT_INVITATION_LINKS.gordonGraduate },
      {
        text: '. אנו מבקשים תרומות מדויקות של סמלים ציבוריים, הקשרים היסטוריים, כרטיסיות דמויות ומשימות מדורגות, תוך שמירה קפדנית על גבולות אתיים וכיבוד סודיות דתית, ובפרט בעדה הדרוזית.',
      },
    ],
  },
  ar: {
    kicker: 'عن المشروع وانضمام الشركاء',
    title: 'دعوة للمحرّرين والشركاء التربويين في مشروع نور الأمم',
    editorCta: 'الانضمام كمحرّري محتوى (Back Office)',
    narrationText:
      'ندعو المربّين والباحثين والفنانين ومحرّري المحتوى حول العالم للمساهمة في التطوير المفتوح لمشروع نور الأمم، وهو بيئة تعلّم ثلاثية الأبعاد ومتعددة اللغات وقائمة على التجربة الجسدية للتراث المتنوّع، بمشاركة باز روزن وزوهار رابينوفيتش ضمن مبادرة eTACCHE، وتحت إشراف د. أريئيلا لونبيرغ، رئيسة مسار الماجستير في تقنيات التعلّم في كلية غوردون الأكاديمية. نرحّب بإضافات موثّقة حول الرموز العامة والسياقات التاريخية وبطاقات الشخصيات والمهام التدريجية، مع الالتزام الصارم بالحدود الأخلاقية واحترام الخصوصية الدينية، ولا سيما لدى الطائفة الدرزية.',
    segments: [
      { text: 'ندعو المربّين والباحثين والفنانين ومحرّري المحتوى حول العالم للمساهمة في التطوير المفتوح ل' },
      { text: 'مشروع نور الأمم', href: PROJECT_INVITATION_LINKS.projectWebsite },
      {
        text: '، وهو بيئة تعلّم ثلاثية الأبعاد ومتعددة اللغات وقائمة على التجربة الجسدية للتراث المتنوّع، بمشاركة باز روزن وزوهار رابينوفيتش ضمن مبادرة ',
      },
      { text: 'eTACCHE', href: PROJECT_INVITATION_LINKS.etacche },
      { text: '، وتحت إشراف د. أريئيلا لونبيرغ، رئيسة ' },
      {
        text: 'مسار الماجستير في تقنيات التعلّم',
        href: PROJECT_INVITATION_LINKS.gordonGraduate,
      },
      { text: ' في ' },
      { text: 'كلية غوردون الأكاديمية', href: PROJECT_INVITATION_LINKS.gordonGraduate },
      {
        text: '. نرحّب بإضافات موثّقة حول الرموز العامة والسياقات التاريخية وبطاقات الشخصيات والمهام التدريجية، مع الالتزام الصارم بالحدود الأخلاقية واحترام الخصوصية الدينية، ولا سيما لدى الطائفة الدرزية.',
      },
    ],
  },
  en: {
    kicker: 'About the Project & Contributors',
    title: 'Call for Editors and Educational Contributors in the Or Amim Project',
    editorCta: 'Join as Content Editors (Back Office)',
    narrationText:
      'We invite educators, researchers, artists, and content editors worldwide to contribute to the open development of the Or Amim Project, a trilingual, embodied 3D heritage learning environment created with Paz Rozen and Zohar Rabinowitz within the eTACCHE initiative, under the guidance of Dr. Ariella Lunenberg, Head of the M.Ed. Track in Learning Technologies at Gordon Academic College. Contributions are welcome for public heritage symbols, historical context, character cards, and graduated tasks, while strictly upholding ethical boundaries and religious confidentiality, especially for the Druze community.',
    segments: [
      {
        text: 'We invite educators, researchers, artists, and content editors worldwide to contribute to the open development of the ',
      },
      { text: 'Or Amim Project', href: PROJECT_INVITATION_LINKS.projectWebsite },
      {
        text: ', a trilingual, embodied 3D heritage learning environment created with Paz Rozen and Zohar Rabinowitz within the ',
      },
      { text: 'eTACCHE', href: PROJECT_INVITATION_LINKS.etacche },
      { text: ' initiative, under the guidance of Dr. Ariella Lunenberg, Head of the ' },
      {
        text: 'M.Ed. Track in Learning Technologies',
        href: PROJECT_INVITATION_LINKS.gordonGraduate,
      },
      { text: ' at ' },
      { text: 'Gordon Academic College', href: PROJECT_INVITATION_LINKS.gordonGraduate },
      {
        text: '. Contributions are welcome for public heritage symbols, historical context, character cards, and graduated tasks, while strictly upholding ethical boundaries and religious confidentiality, especially for the Druze community.',
      },
    ],
  },
};

