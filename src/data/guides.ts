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
      teacherTab: 'מַדְרִיךְ לַמּוֹרֶה',
      headerNote: 'תְּלַת־לְשׁוֹנִי (עִבְרִית / العربية / English) · מְנֻקָּד מָלֵא עִם הַקְרָאָה בְּשׁוֹפָר',
      listenLabel: 'שְׁמַע',
      listenFullStoryLabel: 'הַשְׁמַע אֶת כָּל הַסִּפּוּר',
      framingBadge: 'סִפּוּר הַמִּסְגֶּרֶת לַכִּתָּה',
      framingPartLabel: 'חֵלֶק',
      answerKeyToggle: 'מַפְתֵּחַ הַצֹּפֶן וְהַטַּבָּעוֹת לַמּוֹרֶה (מוּסְתָּר מֵהַתַּלְמִידִים)',
      ringOrderPrefix: 'טַבַּעַת',
      cipherPrefix: 'צֹפֶן שַׁעַר הַסִּיּוּם:',
      adminTitle: 'מַדְּדֵי שִׁמּוּשׁ פֶּדָגוֹגִיִּים אָנוֹנִימִיִּים (לְלֹא פְּרָטִים מְזַהִים)',
      adminDesc:
        'הִתְפַּלְּגוּת שָׂפוֹת, שִׁכְבוֹת גִּיל, זְמַנֵּי שְׁהִיָּה בַּתַּחֲנוֹת, בְּדִיקוֹת כָּבוֹד וְסִיּוּרִים שֶׁנִּשְׁמְרוּ.',
      adminCta: 'לְמַדְּדֵי הַשִּׁמּוּשׁ',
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
      title: 'מַדְרִיךְ לַתַּלְמִיד — אֵיךְ מְשַׂחֲקִים בְּ«אוֹר עַמִּים»?',
      subtitle:
        'כָּל מָה שֶׁצָּרִיךְ לָדַעַת כְּדֵי לְטַיֵּל בֵּין הֵיכַל הָעֵדוֹת, 4 הַמּוֹקְדִים, 4 הַסְּגֻלּוֹת וְ־40 הַדְּמוּיוֹת.',
    },
    studentCards: [
      {
        id: 'student_move',
        stepNumber: '1',
        accentHex: '#38bdf8',
        title: 'אֵיךְ מְטַיְּלִים וּמְזַהִים דְּמוּיוֹת וּמִבְנִים?',
        text: 'הוֹלְכִים בְּעֶזְרַת הַחִצִּים בַּמִּקְלֶדֶת (אוֹ חִצֵּי הַמַּגָּע בַּנַּיָּד) וְגוֹרְרִים אֶת הַמָּסָךְ כְּדֵי לְהַבִּיט מִסָּבִיב. הַנָּבִיא בַּגְּלִימָה הַלְּבָנָה מַנְחֶה אֶתְכֶם — לַחֲצוּ עַל «עֲקֹב אַחֲרֵי הַנָּבִיא» כְּדֵי לְהַגִּיעַ לַמּוֹקֵד הַבָּא. כְּשֶׁתִּתְקָרְבוּ לִדְמוּת תּוֹפִיעַ מֵעָלֶיהָ בּוּעַת דִּבּוּר בְּסִגְנוֹן קוֹמִיקְס, וְעַל כָּל בִּגְדֵי הַדְּמוּיוֹת רָקוּם סֵמֶל הָעֵדָה שֶׁלָּהֶן!',
        tip: 'עַל חֲזִית כָּל מִבְנֶה מֻצָּג שֶׁלֶט אֶבֶן דּוּ־לְשׁוֹנִי: שְׁמוֹ בִּשְׂפַת הַמָּקוֹר וּבִשְׂפַת הַמִּמְשָׁק שֶׁבְּחַרְתֶּם.',
        narrationText:
          'מִתְקַדְּמִים בְּעֶזְרַת הַחִצִּים בַּמִּקְלֶדֶת אוֹ לוֹחֲצִים עַל הַכַּפְתּוֹר עֲקֹב אַחֲרֵי הַנָּבִיא. אֲנִי בַּגְּלִימָה הַלְּבָנָה אֵלֵךְ לִפְנֵיכֶם. כְּשֶׁתִּתְקָרְבוּ לִדְמוּת תּוֹפִיעַ בּוּעַת דִּבּוּר קוֹמִיקְס עִם שְׁמָהּ.',
      },
      {
        id: 'student_hall',
        stepNumber: '2',
        accentHex: '#d4a843',
        title: 'הֵיכַל הָעֵדוֹת וְצִיר הַזְּמַן בַּמֶּרְכָּז',
        text: 'בְּמֶרְכַּז הָעוֹלָם עוֹמֵד הֵיכַל הָעֵדוֹת הַכִּפָּתִי. בְּתוֹכוֹ מְחַכִּים 7 נְצִיגִים בְּמַעְגָּל שְׁוַיְוֹנִי (יַהֲדוּת, אַסְלָאם, נַצְרוּת, דְּרוּזִים, בֶּדוּאִים, צֶ׳רְקֶסִים וּבַהָאִים), צִיר זְמַן הִיסְטוֹרִי לִפְנֵי הַסְּפִירָה וְאַחֲרֶיהָ, וְ־21 מְשִׂימוֹת יֶדַע עַל 3 סְמָלִים עֶרְכִּיִּים לְכָל עֵדָה.',
        tip: 'הַחֲזִיתוֹת שֶׁל כָּל 4 הַמּוֹקְדִים פּוֹנוֹת פְּנִימָה אֶל הַהֵיכָל כְּדֵי לְהַזְמִין אֶת כֻּלָּם לְשִׂיחַ מְשֻׁתָּף.',
        narrationText:
          'בְּמֶרְכַּז הָעוֹלָם עוֹמֵד הֵיכַל הָעֵדוֹת. שָׁם פּוֹגְשִׁים שִׁבְעָה נְצִיגֵי עֵדוֹת, חוֹקְרִים אֶת צִיר הַזְּמַן וּפוֹתְרִים עֶשְׂרִים וְאַחַת מְשִׂימוֹת עַל סְמָלִים עֶרְכִּיִּים.',
      },
      {
        id: 'student_sanctuaries_virtues',
        stepNumber: '3',
        accentHex: '#10b981',
        title: '4 הַמּוֹקְדִים, 4 הַסְּגֻלּוֹת וּפְתִיחַת הַכִּפָּה',
        text: 'סְבִיב הַהֵיכָל נִמְצָאִים 4 מּוֹקְדִים: בֵּית הַמִּקְדָּשׁ (צָפוֹן), כִּפַּת הַסֶּלַע (מַעֲרָב), כְּנֵסִיַּת הַקֶּבֶר (מִזְרָח) וּמַקָּאם נַבִּי שׁוּעֵיב (דָּרוֹם). בְּכָל מּוֹקֵד יֵשׁ 3 תַּת־תַּחֲנוֹת (מָקוֹר, סֵמֶל, אַחְדוּת). בַּמֶּרְחָב שֶׁבֵּין הַמּוֹקְדִים לַהֵיכָל פְּזוּרוֹת 4 תַּחֲנוֹת הַסְּגֻלּוֹת: עֲצִירָה, שׁוֹנוּת, אִזּוּן וְשָׁלוֹם.',
        tip: 'הַשְׁלָמַת כָּל תַּחֲנַת סְגֻלָּה מַדְלִיקָה טַבַּעַת אוֹר בְּכִפַּת הֵיכַל הָעֵדוֹת! בְּשַׁעַר הַסִּיּוּם מְחַכּוֹת 3 שְׁאֵלוֹת כָּבוֹד יִשּׂוּמִיּוֹת לְפְנֵי קַבָּלַת הַתְּעוּדָה.',
        narrationText:
          'סְבִיב הַהֵיכָל נִמְצָאִים אַרְבָּעָה מוֹקְדִים: בֵּית הַמִּקְדָּשׁ, כִּפַּת הַסֶּלַע, כְּנֵסִיַּת הַקֶּבֶר וּמַקָּאם נַבִּי שׁוּעֵיב. בֵּינֵיהֶם תִּמְצְאוּ אַרְבַּע תַּחֲנוֹת סְגֻלָּה שֶׁמַּדְלִיקוֹת אֶת טַבְּעוֹת הָאוֹר בַּכִּפָּה.',
      },
      {
        id: 'student_audio',
        stepNumber: '4',
        accentHex: '#f59e0b',
        title: 'שְׂפַת הַמִּמְשָׁק, הַשּׁוֹפָר וְ־40 הַדְּמוּיוֹת',
        text: 'אֶפְשָׁר לְהַחֲלִיף בְּכָל רֶגַע בֵּין עִבְרִית, עֲרָבִית וְאַנְגְּלִית, וְלִשְׁמֹעַ הַקְרָאָה בְּכַפְתּוֹר הַשּׁוֹפָר («שְׁמַע»). בַּקָּטָלוֹג מְחַכּוֹת 40 דְּמוּיוֹת (10 תַּנַּ״כִיּוֹת, 10 נוֹצְרִיּוֹת, 10 מֻסְלְמִיּוֹת וְ־10 דְּרוּזִיּוֹת) עִם כַּרְטִיסִיּוֹת מֵידָע, עֲרָכִים וּמַנְגִּינוֹת מַסָרְתִּיּוֹת.',
        tip: 'רְאוּ אֶת הַכֹּהֵן הַגָּדוֹל: חוֹשֶׁן 12 הָאֲבָנִים שֶׁלּוֹ מֻצָּג בְּמָלֵא עַל חֲזִית בִּגְדוֹ, וְסֵמֶל הַמְּנוֹרָה רָקוּם עַל הַגָּב.',
        narrationText:
          'בְּכָל כַּרְטִיסִיָּה יֵשׁ כַּפְתּוֹר שׁוֹפָר לְהַקְרָאָה קוֹלִית. אֶפְשָׁר לְהַחֲלִיף שָׂפָה וּלְהַכִּיר אַרְבָּעִים דְּמוּיוֹת מֵאַרְבַּע הַמָּסוֹרוֹת.',
      },
      {
        id: 'student_tools',
        stepNumber: '5',
        accentHex: '#a855f7',
        title: 'כַּפְתּוֹרֵי עֵזֶר, מַפָּה וּתְעוּדַת שַׁגְרִיר/ת אוֹר עַמִּים',
        text: 'בַּסַּרְגֵּל הַתַּחְתּוֹן מְחַכִּים: «מַפָּה» (לְדִלּוּג מָהִיר לְכָל מוֹקֵד, סְגֻלָּה אוֹ הֵיכָל), «הֵיכַל הָעֵדוֹת», «דְּמוּיוֹת», «תְּמוּנוֹת» (מִלּוֹן וּמְקוֹרוֹת), «שִׂיחַ» וְ«יוֹמָן». בְּסוֹף הַמַּסָּע נִתָּן לְהַדְפִּיס תְּעוּדַת «שַׁגְרִיר/ת אוֹר עַמִּים» בְּעַמּוּד אֶחָד מְסֻדָּר.',
        tip: 'רְצִיתֶם לַחֲזֹר לַהַתְחָלָה? לַחֲצוּ עַל «חֲזָרָה לַכְּנִיסָה» אוֹ «חֲזָרָה לְסִפּוּר הַמִּסְגֶּרֶת» לְמַטָּה.',
        narrationText:
          'בַּסַּרְגֵּל הַתַּחְתּוֹן תִּמְצְאוּ אֶת הַמַּפָּה, הֵיכַל הָעֵדוֹת, הַדְּמוּיוֹת, גַּלֶּרְיַת הַתְּמוּנוֹת, כַּרְטִיסִיּוֹת הַשִּׂיחַ וְהַיּוֹמָן הָאִישִׁי שֶׁנִּתָּן לְהַדְפִּיס כִּתְעוּדָה.',
      },
    ],
    teacherIntro: {
      title: 'מַדְרִיךְ לַמּוֹרֶה — הַנְחָיַת הַחֲוָיָה «אוֹר עַמִּים»',
      subtitle:
        'תְּלַת־לְשׁוֹנִי (עִבְרִית / עֲרָבִית / אַנְגְּלִית) · רַב־גִּילָאִי (7–11 וְ־12+) · מֶשֶׁךְ מֻמְלָץ: 45–60 דַּקּוֹת',
    },
    framingHeading: 'סִפּוּר הַמִּסְגֶּרֶת לַמּוֹרֶה (לְהַקְרָאָה בִּפְתִיחַת הַשִּׁעוּר)',
    framingOpeningNote:
      'לִפְנֵי שֶׁהַתַּלְמִידִים נִכְנָסִים לָעוֹלָם הַתְּלַת־מְמַדִּי, מֻמְלָץ לִקְרֹא אִתָּם יַחַד אֶת סִפּוּר הַמִּסְגֶּרֶת (אוֹ לְהַשְׁמִיעַ בְּקוֹל הַנָּבִיא בַּגְּלִימָה הַלְּבָנָה). הַסִּפּוּר מְחַבֵּר בֵּין «אֲרִיג הָאוֹר / הַחוֹשֶׁן הַמְּשֻׁתָּף» לְבֵין מַסָּע שֶׁל הַקְשָׁבָה, רֶפְלֶקְצְיָה וְכִבּוּד גְּבוּלוֹת בֵּין הַתַּרְבֻּיּוֹת וְהָעֵדוֹת.',
    teacherSections: [
      {
        id: 'teacher_goals',
        kicker: 'מַטְרוֹת הַפְּעִילוּת וְאֶתִיקָה',
        title: 'מִבְנֶה פֶּדָגוֹגִי, רִבּוּי קוֹלוֹת וְכִבּוּד גְּבוּלוֹת',
        bullets: [
          'הַחֲוָיָה מַפְגִּישָׁה שֵׁמוֹת, מְקוֹמוֹת קְדוֹשִׁים, עֲרָכִים וּמַנְגִּינוֹת שֶׁל יַהֲדוּת, אַסְלָאם, נַצְרוּת וְהָעֵדָה הַדְּרוּזִית — וּבְהֵיכַל הָעֵדוֹת גַּם אֶת הַבֶּדוּאִים, הַצֶּ׳רְקֶסִים וְהַבַּהָאִים.',
          'מֻתְאֶמֶת לִשְׁתֵּי שִׁכְבוֹת גִּיל (צְעִירִים 7–11 וְנוֹעַר/מְבֻגָּרִים 12+) וּבִשְׁלוֹשׁ שָׂפוֹת (עִבְרִית מְנֻקֶּדֶת, עֲרָבִית וְאַנְגְּלִית) עִם הֲתָאמַת RTL/LTR מְלֵאָה.',
          'כְּלָלֵי כָּבוֹד וּשְׁמִירָה עַל גְּבוּלוֹת: בָּעֵדָה הַדְּרוּזִית מֻצָּגִים רַק סְמָלִים פּוּמְבִּיִּים מֻכָּרִים (דֶּגֶל חֲמֵשֶׁת הַצְּבָעִים וְעֵץ הַזַּיִת) לְלֹא חֲטִיטָה בְּסוֹדוֹת דָּתִיִּים, וְנִמְנָעִים מִטַּעֲנוֹת בִּלְעָדִיּוּת אוֹ סְטֶרֵאוֹטִיפִּים.',
          'הַנָּבִיא בַּגְּלִימָה הַלְּבָנָה מְלַוֶּה אֶת הַמַּסָּע וּמַצִּיג דְּמוּיוֹת בְּהַפְרָדָה שְׁקוּפָה בֵּין דְּמוּיוֹת הִיסְטוֹרִיּוֹת לְאַרְכֵטִיפּוֹסִים חִנּוּכִיִּים.',
        ],
        narrationText:
          'מַדְרִיךְ לַמּוֹרֶה. הַחֲוָיָה מְפַגִּישָׁה שֶׁבַע קְהִלּוֹת וְאַרְבָּעָה מוֹקְדִים בְּכָבוֹד הֲדָדִי, בִּשְׁלוֹשׁ שָׂפוֹת וּבִשְׁתֵּי שִׁכְבוֹת גִּיל, עִם שְׁמִירָה מְלֵאָה עַל גְּבוּלוֹת אֶתִיִּים.',
      },
      {
        id: 'teacher_stages',
        kicker: 'אַרְכִיטֶקְטוּרַת הָעוֹלָם',
        title: '4 הַמּוֹקְדִים, הֵיכַל הָעֵדוֹת וְ־4 תַּחֲנוֹת הַסְּגֻלּוֹת',
        bullets: [
          'בַּמֶּרְכָּז [0,0,0] — הֵיכַל הָעֵדוֹת: מַעְגַּל 7 נְצִיגִים סְבִיב «אֲרִיג הָאוֹר», צִיר זְמַן הִיסְטוֹרִי (לִפְנֵי הַסְּפִירָה וְאַחֲרֶיהָ) וְ־21 מְשִׂימוֹת יֶדַע עַל 3 סְמָלִים לְכָל עֵדָה.',
          '4 הַמּוֹקְדִים בְּרַדְיוּס 30 מֶ׳ (עִם שִׁלְטֵי אֶבֶן דּוּ־לְשׁוֹנִיִּים עַל הַחֲזִיתוֹת וְ־3 תַּת־תַּחֲנוֹת: מָקוֹר, סֵמֶל, אַחְדוּת): בֵּית הַמִּקְדָּשׁ בַּצָּפוֹן [0,0,-30], כִּפַּת הַסֶּלַע בַּמַּעֲרָב [-30,0,0], כְּנֵסִיַּת הַקֶּבֶר בַּמִּזְרָח [30,0,0] וּמַקָּאם נַבִּי שׁוּעֵיב בַּדָּרוֹם [0,0,30].',
          '4 תַּחֲנוֹת הַסְּגֻלּוֹת בְּרַדְיוּס 16 מֶ׳: עֲצִירָה (נְשִׁימָה וְקֶשֶׁב), שׁוֹנוּת (רִבּוּי נְקֻדּוֹת מַבָּט), אִזּוּן (דִּיאָלוֹג הוֹגֵן) וְשָׁלוֹם (יִשּׁוּב מַחֲלוֹקוֹת). כָּל סְגֻלָּה מַדְלִיקָה טַבַּעַת בְּכִפַּת הַהֵיכָל.',
          `שִׁמּוּר תֹּכֶן הַמִּקְדָּשׁ הַמְּקוֹרִי: 4 שַׁעֲרֵי הַסְּגֻלּוֹת (${STATIONS.map((s) => s.ringName).join(', ')}) וְצֹפֶן שַׁעַר «חוֹשֶׁן הַשָּׁלוֹם» נִשְׁמְרוּ בִּמְלוֹאָם בְּתֹוךְ הַסִּפּוּר וּבְמַפְתֵּחַ הַמּוֹרֶה לְמַטָּה.`,
        ],
        narrationText:
          'בַּמֶּרְכָּז עוֹמֵד הֵיכַל הָעֵדוֹת, סְבִיבוֹ אַרְבַּע תַּחֲנוֹת סְגֻלָּה בְּרַדְיוּס שֵׁשׁ עֶשְׂרֵה מֶטֶר, וּבְרַדְיוּס שְׁלוֹשִׁים מֶטֶר עוֹמְדִים אַרְבַּעַת הַמּוֹקְדִים בְּאַרְבַּע רוּחוֹת הַשָּׁמַיִם.',
      },
      {
        id: 'teacher_visuals_chars',
        kicker: 'עִצּוּב חָזוּתִי וְדְמוּיוֹת',
        title: '40 דְּמוּיוֹת, סְמָלִים עַל בְּגָדִים וּבוּעוֹת דִּבּוּר',
        bullets: [
          'בַּקָּטָלוֹג 40 דְּמוּיוֹת מְלֵאוֹת: 10 דְּמוּיוֹת תַּנַּ״כִיּוֹת (בַּיִת רִאשׁוֹן וְשֵׁנִי), 10 נוֹצְרִיּוֹת, 10 מֻסְלְמִיּוֹת וְ־10 דְּרוּזִיּוֹת — עִם כַּרְטִיסִיּוֹת מֵידָע, עֲרָכִים וְשִׁיחַ.',
          'סְמָלִים מְזַהִים עַל הַבְּגָדִים: עַל חֲזִית וְגַב גְּלִימַת כָּל דְּמוּת רָקוּם סֵמֶל הָעֵדָה שֶׁלָּהּ (מְנוֹרָה, סַהַר וְכוֹכָב, צְלָב, מָגֵן חֲמֵשֶׁת הַצְּבָעִים, דַּלָּה, חִצִּים וְכוֹכָבִים, אוֹ כּוֹכַב תִּשְׁעַת הַקְּרָנִים). לַכֹּהֵן הַגָּדוֹל נִשְׁמַר הַחוֹשֶׁן מוּאָר בַּחֲזִית.',
          'צִמְצוּם עֹמֶס חָזוּתִי: תַּגִּיּוֹת שֵׁמוֹת שְׁחֹרוֹת הוּסְרוּ; בּוּעַת דִּבּוּר קוֹמִיקְס מוֹפִיעָה רַק בְּהִתְקָרְבוּת לַדְּמוּת.',
          'שִׁלְטֵי מִבְנִים דּוּ־לְשׁוֹנִיִּים: בְּחֲזִית כָּל מִבְנֶה מוֹפִיעַ שְׁמוֹ בִּשְׂפַת הַמָּקוֹר (עִבְרִית / עֲרָבִית / יְוָנִית) לְצַד שְׁמוֹ בִּשְׂפַת הַמִּמְשָׁק הַנִּבְחֶרֶת.',
        ],
        narrationText:
          'בַּמִּשְׂחָק אַרְבָּעִים דְּמוּיוֹת הַלּוֹבְשׁוֹת אֶת סִמְלֵי קְהִלּוֹתֵיהֶן. בּוּעוֹת דִּבּוּר קוֹמִיקְס מוֹפִיעוֹת רַק בְּהִתְקָרְבוּת, וְשִׁלְטֵי הַמִּבְנִים מְצִיגִים דּוּ־לְשׁוֹנִיּוּת בִּשְׂפַת הַמָּקוֹר וּבִשְׂפַת הַמִּמְשָׁק.',
      },
      {
        id: 'teacher_facilitation',
        kicker: 'הַנְחָיָה בַּכִּתָּה וְסִיּוּם',
        title: 'שַׁעַר בְּדִיקַת הַכָּבוֹד, הַדְפָּסָה וּפְעִילוּת כִּתָּתִית',
        bullets: [
          'מוּמְלָץ לַעֲבֹד בְּזוּגוֹת עִם אוֹזְנִיּוֹת כְּדֵי לְשַׁלֵּב דִּיּוּן, הַקְרָאָה קוֹלִית וּמוּזִיקָה מְאֻפְיֶנֶת לְכָל עֵדָה.',
          'עִצְרוּ בְּהֵיכַל הָעֵדוֹת לְמִפְגָּשׁ עִם צִיר הַזְּמַן וּמְשִׂימוֹת הַסְּמָלִים, וּפִתְחוּ אֶת מִלּוֹן הַמּוּשָּׂגִים וְהַמְּקוֹרוֹת בְּעֵת הַצֹּרֶךְ.',
          'לִפְנֵי הַנְפָּקַת הַתְּעוּדָה בְּשַׁעַר הַסִּיּוּם שֶׁבְּכִפַּת הַהֵיכָל, עוֹנִים הַתַּלְמִידִים עַל 3 שְׁאֵלוֹת בְּדִיקַת כָּבוֹד יִשּׂוּמִיּוֹת (לְדוּגְמָה: צְנִיעוּת, שֶׁקֶט וְאִסּוּר צִלּוּם בִּמְקוֹמוֹת קְדוֹשִׁים).',
          'בַּסִּיּוּם נִתָּן לְהַדְפִּיס תְּעוּדַת «שַׁגְרִיר/ת אוֹר עַמִּים» בְּעַמּוּד אֶחָד מְסֻדָּר וְלִפְתֹּחַ מַעְגַּל שִׂיחַ כִּתָּתִי עִם כַּרְטִיסִיּוֹת הַשִּׂיחַ.',
        ],
        narrationText:
          'מֻמְלָץ לַעֲבֹד בְּזוּגוֹת עִם אוֹזְנִיּוֹת. לִפְנֵי הַתְּעוּדָה בְּשַׁעַר הַסִּיּוּם עוֹנִים הַתַּלְמִידִים עַל שָׁלוֹשׁ שְׁאֵלוֹת כָּבוֹד יִשּׂוּמִיּוֹת, וּמַדְפִּיסִים תְּעוּדָה בְּעַמּוּד אֶחָד.',
      },
    ],
    answerKeyNote:
      'הַצֹּפֶן מֻרְכָּב אוֹטוֹמָטִית בַּסַּרְגֵּל הָעֶלְיוֹן לְפִי סֵדֶר טַבְּעוֹת הַסְּגֻלָּה (1 ← 2 ← 3 ← 4) וְאֵינוֹ מֻצָּג בְּחַלּוֹן הַקּוֹד עַצְמוֹ.',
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
      title: 'دليل الطالب — كيف نلعب في «نور الأمم»؟',
      subtitle:
        'كل ما تحتاج معرفته للتجول بين قاعة الطوائف والمحطات الأربع والفضائل الأربع و40 شخصية.',
    },
    studentCards: [
      {
        id: 'student_move',
        stepNumber: '1',
        accentHex: '#38bdf8',
        title: 'كيف نتحرك ونتعرّف على الشخصيات والمباني؟',
        text: 'استخدم أسهم لوحة المفاتيح (أو أزرار اللمس على الهاتف) واسحب الشاشة للنظر حولك. يرشدك الدليل بردائه الأبيض — اضغط على زر المتابعة للوصول إلى المحطة التالية. عند الاقتراب من أي شخصية تظهر فوقها فقاعة حوار بأسلوب القصص المصوّرة، وعلى ثياب جميع الشخصيات شعار طائفتها مطرزاً من الأمام والخلف.',
        tip: 'تحمل واجهة كل مبنى ديني لوحة حجرية ثنائية اللغة: الاسم بلغته الأصلية وباللغة التي اخترتها في الواجهة.',
        narrationText:
          'تقدم باستخدام الأسهم أو اضغط على زر المتابعة. عند الاقتراب من أي شخصية ستظهر فقاعة حوار باسمها، وستجد شعار طائفتها على ملابسها.',
      },
      {
        id: 'student_hall',
        stepNumber: '2',
        accentHex: '#d4a843',
        title: 'قاعة الطوائف والخط الزمني في المركز',
        text: 'في مركز العالم تقف قاعة الطوائف ذات القبة. بداخلها يجلس 7 ممثلين في دائرة متكافئة (اليهودية، الإسلام، المسيحية، الموحّدون الدروز، البدو، الشركس، والبهائيون)، مع خط زمني تاريخي قبل الميلاد وبعده، و21 مهمة معرفية حول 3 رموز قيمية لكل طائفة.',
        tip: 'تتجه واجهات المحطات الأربع نحو القاعة في الوسط لتدعو الجميع إلى الحوار المشترك.',
        narrationText:
          'في المركز تقف قاعة الطوائف، وفيها سبعة ممثلين وخط زمني تاريخي وإحدى وعشرون مهمة معرفية عن رموز الطوائف وقيمها.',
      },
      {
        id: 'student_sanctuaries_virtues',
        stepNumber: '3',
        accentHex: '#10b981',
        title: 'المحطات الأربع والفضائل الأربع وإضاءة القبة',
        text: 'تحيط بالقاعة 4 محطات: الهيكل (شمالاً)، قبة الصخرة (غرباً)، كنيسة القيامة (شرقاً)، ومقام النبي شعيب (جنوباً). تضم كل محطة 3 محطات فرعية (الأصل، الرمز، الوحدة). وبين القاعة والمحطات تتوزع 4 محطات للفضائل: التوقف، التنوع، التوازن، والسلام.',
        tip: 'إتمام كل فضيلة يضيء حلقة ضوء في قبة قاعة الطوائف! وفي بوابة الختام تجيب عن 3 أسئلة تطبيقية في الاحترام قبل استلام الشهادة.',
        narrationText:
          'حول القاعة أربع محطات رئيسية وبينها أربع محطات فضائل: التوقف والتنوع والتوازن والسلام. كل فضيلة تضيء حلقة نور في قبة القاعة.',
      },
      {
        id: 'student_audio',
        stepNumber: '4',
        accentHex: '#f59e0b',
        title: 'اللغة الثلاثية والقراءة الصوتية و40 شخصية',
        text: 'يمكنك التبديل في أي وقت بين العبرية والعربية والإنجليزية، والاستماع إلى الشرح عبر زر القراءة. يضم الدليل 40 شخصية (10 توراتية، 10 مسيحية، 10 مسلمة، و10 درزية) مع بطاقات معلومات وقيم وموسيقى تقليدية هادئة.',
        tip: 'تم الحفاظ على صدرية الكاهن الأعظم بأحجارها الاثني عشر كاملةً في المقدمة، مع شعار المنورة على الظهر.',
        narrationText:
          'يمكنك تغيير لغة اللعبة في أي وقت والاستماع إلى النصوص، والتعرف على أربعين شخصية من التقاليد المختلفة.',
      },
      {
        id: 'student_tools',
        stepNumber: '5',
        accentHex: '#a855f7',
        title: 'أدوات المساعدة والخريطة وشهادة السفير',
        text: 'في الشريط السفلي تجد: «الخريطة» (للتنقل السريع)، «قاعة الطوائف»، «الشخصيات»، «الصور» (القاموس والمصادر)، «الحوار»، و«اليوميات». في نهاية الرحلة يمكنك طباعة شهادة «سفير/ة نور الأمم» في صفحة واحدة مرتّبة.',
        tip: 'هل ترغب في العودة للبداية؟ استخدم أزرار العودة إلى المدخل أو القصة الإطارية أسفل هذه النافذة.',
        narrationText:
          'في الشريط السفلي تجد الخريطة وقاعة الطوائف والشخصيات والصور وبطاقات الحوار واليوميات التي يمكن طباعتها كشهادة في نهاية الرحلة.',
      },
    ],
    teacherIntro: {
      title: 'دليل المعلم — تيسير تجربة «نور الأمم»',
      subtitle:
        'ثلاثي اللغات (עברית / العربية / English) · متعدد الأعمار (7–11 و12+) · المدة المقترحة: 45–60 دقيقة',
    },
    framingHeading: 'القصة الإطارية للمعلم (للقراءة في افتتاح الحصة)',
    framingOpeningNote:
      'قبل دخول الطلاب إلى العالم ثلاثي الأبعاد، يُوصى بقراءة القصة الإطارية معاً. تربط القصة بين «نسيج النور / الحوشن المشترك» ورحلة من الإصغاء والتأمل واحترام الحدود بين الثقافات والطوائف.',
    teacherSections: [
      {
        id: 'teacher_goals',
        kicker: 'الأهداف التربوية والأخلاقيات',
        title: 'البنية التربوية وتعدد الأصوات واحترام الحدود',
        bullets: [
          'تجمع التجربة أسماء وقيم وموسيقى ومواقع مقدسة لليهودية والإسلام والمسيحية والطائفة الدرزية، وتضيف داخل قاعة الطوائف البدو والشركس والبهائيين.',
          'ملائمة لفئتين عمريتين (7–11 و12+) وبثلاث لغات (العبرية المشكولة، العربية، والإنجليزية) مع دعم كامل لاتجاه النص RTL/LTR.',
          'ضوابط الاحترام والأخلاقيات: في التراث الدرزي تُعرض الرموز العامة فقط (شعار الألوان الخمسة وشجرة الزيتون) دون الخوض في أي أسرار دينية، مع منع التعميمات أو ادّعاءات التفوّق.',
          'يميز المحتوى بشفافية بين الشخصيات التاريخية والنماذج التربوية الرمزية (الأركيتيب).',
        ],
        narrationText:
          'دليل المعلم. تجمع التجربة سبع جماعات وأربع محطات في إطار من الاحترام المتبادل وثلاث لغات وفئتين عمريتين مع الالتزام الصارم بحدود الخصوصية والوقار.',
      },
      {
        id: 'teacher_stages',
        kicker: 'تخطيط العالم ثلاثي الأبعاد',
        title: 'المحطات الأربع وقاعة الطوائف ومحطات الفضائل',
        bullets: [
          'في المركز [0,0,0] — قاعة الطوائف: دائرة من 7 ممثلين حول «نسيج النور»، خط زمني تاريخي (ق.م → م)، و21 مهمة معرفية لثلاثة رموز لكل طائفة.',
          'المحطات الأربع على نصف قطر 30 متراً (بلوحات واجهة ثنائية اللغة و3 محطات فرعية: الأصل، الرمز، الوحدة): الهيكل شمالاً [0,0,-30]، قبة الصخرة غرباً [-30,0,0]، كنيسة القيامة شرقاً [30,0,0]، ومقام النبي شعيب جنوباً [0,0,30].',
          'محطات الفضائل الأربع على نصف قطر 16 متراً: التوقف (التنفس والإصغاء)، التنوع (تعدد وجهات النظر)، التوازن (الحوار العادل)، والسلام (حل الخلافات). كل فضيلة تضيء حلقة في قبة القاعة.',
          'تم الحفاظ على تسلسل حلقات الحوشن الأصلية ومفتاح الشيفرة في القسم المطوي أدناه للمعلم فقط.',
        ],
        narrationText:
          'تقف قاعة الطوائف في المركز، تحيط بها أربع محطات للفضائل على نصف قطر ستة عشر متراً، ثم المحطات الأربع الرئيسية على نصف قطر ثلاثين متراً.',
      },
      {
        id: 'teacher_visuals_chars',
        kicker: 'التصميم البصري والشخصيات',
        title: '40 شخصية، الشعارات المطرزة وفقاعات الحوار',
        bullets: [
          'يحتوي الكتالوج على 40 شخصية: 10 شخصيات توراتية، 10 مسيحية، 10 مسلمة، و10 درزية — مع بطاقات معلومات وقيم وحوار.',
          'شعارات الطوائف على الملابس: يظهر شعار كل طائفة مطرزاً على صدر وظهر رداء الشخصية (مع إبقاء صدرية الكاهن الأعظم ظاهرة بالكامل في الأمام).',
          'تقليل الازدحام البصري: أُزيلت اللافتات السوداء الثابتة، وتظهر فقاعة حوار بأسلوب القصص المصوّرة عند الاقتراب من الشخصية فقط.',
          'لوحات مبانٍ ثنائية اللغة: تحمل واجهة كل مبنى اسمه بلغته الأصلية (العبرية / العربية / اليونانية) إلى جانب اسمه بلغة الواجهة المختارة.',
        ],
        narrationText:
          'يضم العالم أربعين شخصية تحمل شعارات طوائفها على ملابسها، وتظهر فقاعات الحوار عند الاقتراب فقط، كما تعرض واجهات المباني اسمها بلغتها الأصلية ولغة الواجهة.',
      },
      {
        id: 'teacher_facilitation',
        kicker: 'التيسير الصفي والختام',
        title: 'فحص الاحترام والشهادة المطبوعة والنشاط الصفي',
        bullets: [
          'يُوصى بالعمل في أزواج مع سماعات أذن للاستفادة من القراءة الصوتية والموسيقى الهادئة لكل تقليد.',
          'توقفوا داخل قاعة الطوائف لاستكشاف الخط الزمني ومهام الرموز، واستخدموا قاموس المصطلحات والمصادر عند الحاجة.',
          'قبل إصدار الشهادة في بوابة الختام داخل القبة، يجيب الطلاب عن 3 أسئلة تطبيقية في الاحترام (مثل اللباس المحتشم، الهدوء، وآداب التصوير في الأماكن المقدسة).',
          'في الختام يمكن طباعة شهادة «سفير/ة نور الأمم» في صفحة واحدة وفتح دائرة نقاش صفية باستخدام بطاقات الحوار.',
        ],
        narrationText:
          'يُنصح بالعمل في أزواج مع سماعات أذن. قبل طباعة الشهادة في صفحة واحدة، يجيب الطلاب عن ثلاثة أسئلة تطبيقية حول آداب الاحترام.',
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
      title: 'Student Guide — How to Play Light of Nations',
      subtitle:
        'Everything you need to explore the Hall of Communities, 4 Sanctuaries, 4 Virtue Stations, and 40 characters.',
    },
    studentCards: [
      {
        id: 'student_move',
        stepNumber: '1',
        accentHex: '#38bdf8',
        title: 'How to Move and Spot Characters & Buildings',
        text: 'Use the arrow keys (or touch arrows on mobile) to walk and drag to look around. Follow the guide in the white robe to reach the next stop. When you walk near a character, a comic-style speech bubble appears above them, and every character wears their community emblem embroidered on the front and back of their clothing.',
        tip: 'Each sanctuary displays a dual-language stone plaque on its facade showing its original source-language name alongside your chosen UI language.',
        narrationText:
          'Walk using the arrow keys or tap Follow the Guide. When you approach a character, a comic speech bubble pops up with their name, and you can spot their community emblem on their clothing.',
      },
      {
        id: 'student_hall',
        stepNumber: '2',
        accentHex: '#d4a843',
        title: 'The Hall of Communities & Central Timeline',
        text: 'At the center stands the domed Hall of Communities. Inside, 7 representatives sit in an equal circle (Jewish, Muslim, Christian, Druze, Bedouin, Circassian, and Bahá’í), alongside a BCE-to-CE historical timeline and 21 symbol-value missions (3 emblems for each community).',
        tip: 'All four sanctuaries face inward toward the Hall to invite everyone into shared dialogue.',
        narrationText:
          'In the center stands the Hall of Communities, with seven representatives, a historical timeline, and twenty-one symbol missions exploring shared values.',
      },
      {
        id: 'student_sanctuaries_virtues',
        stepNumber: '3',
        accentHex: '#10b981',
        title: '4 Sanctuaries, 4 Virtue Stations & Dome Rings',
        text: 'Around the Hall stand 4 sanctuaries: The Temple (North), Dome of the Rock (West), Church of the Holy Sepulchre (East), and Maqam Nabi Shu’ayb (South). Each offers 3 sub-stations (Origin, Symbol, Unity). In the open space between the Hall and sanctuaries sit 4 Virtue Stations: Pause, Diversity, Balance, and Peace.',
        tip: 'Completing each Virtue Station lights one concentric ring in the Hall dome! At the Integration Gate, answer 3 practical Respect Check questions to earn your certificate.',
        narrationText:
          'Four sanctuaries surround the Hall, and four Virtue Stations sit in between: Pause, Diversity, Balance, and Peace. Each lights a ring in the dome.',
      },
      {
        id: 'student_audio',
        stepNumber: '4',
        accentHex: '#f59e0b',
        title: 'Trilingual Switching, Narration & 40 Characters',
        text: 'Switch anytime between Hebrew, Arabic, and English, and tap the Shofar audio button to hear text read aloud. Browse 40 characters (10 biblical, 10 Christian, 10 Muslim, and 10 Druze) with info cards, values, and gentle traditional music cues.',
        tip: 'The High Priest keeps his full 12-stone Choshen breastplate visible in front, with the Menorah emblem embroidered on his back cloak.',
        narrationText:
          'Switch languages anytime, listen to narration with the audio button, and meet forty characters across four traditions.',
      },
      {
        id: 'student_tools',
        stepNumber: '5',
        accentHex: '#a855f7',
        title: 'Helpful Tools, Map & Ambassador Certificate',
        text: 'The bottom dock gives quick access to the Map, Hall of Communities, Characters, Images (glossary & historical sources), Dialogue Cards, and your Journal. Finish the journey to print a compact 1-page Light of Nations Ambassador certificate.',
        tip: 'Need to start fresh or reread the story? Use the buttons along the bottom of this guide.',
        narrationText:
          'Use the bottom dock to open the map, Hall of Communities, characters, image glossary, dialogue cards, and your printable certificate.',
      },
    ],
    teacherIntro: {
      title: 'Teacher Guide — Facilitating Light of Nations',
      subtitle:
        'Trilingual (HE / AR / EN) · Multi-age (7–11 & 12+) · Recommended duration: 45–60 minutes',
    },
    framingHeading: 'Framing Story for the Teacher (Read Aloud to Open)',
    framingOpeningNote:
      'Before students enter the 3D space, read the framing story together (or play the audio narration). It connects the shared "Fabric of Light / Hoshen" metaphor to listening, reflection, and respecting boundaries across traditions and communities.',
    teacherSections: [
      {
        id: 'teacher_goals',
        kicker: 'Pedagogical Goals & Ethics',
        title: 'Learning Framework, Plural Voices & Respectful Boundaries',
        bullets: [
          'Brings together stories, sanctuaries, values, and musical cues of Judaism, Islam, Christianity, and the Druze community — plus Bedouin, Circassian, and Bahá’í representation inside the Hall of Communities.',
          'Supports two age tiers (Junior 7–11 and Explorer 12+) across three languages (vocalized Hebrew, Arabic, and English) with full RTL/LTR adaptation.',
          'Ethical safeguards: for the Druze community, only public symbols (five-color emblem, olive tree) are shown with no probing of secret doctrines; exclusivity claims and stereotypes are actively avoided.',
          'Transparently distinguishes historical figures from educational archetype characters.',
        ],
        narrationText:
          'Teacher guide. The experience unites seven communities and four sanctuaries in three languages and two age tiers, grounded in mutual respect and ethical boundaries.',
      },
      {
        id: 'teacher_stages',
        kicker: '3D Spatial Layout',
        title: '4 Sanctuaries, Hall of Communities & 4 Virtue Stations',
        bullets: [
          'Center [0,0,0] — Hall of Communities: an equal circle of 7 representatives around the Fabric of Light, a BCE→CE historical timeline, and 21 value-symbol missions (7×3).',
          '4 Sanctuaries at R = 30m (dual-language facade plaques + 3 sub-stations: Origin, Symbol, Unity): The Temple North [0,0,-30], Dome of the Rock West [-30,0,0], Church of the Holy Sepulchre East [30,0,0], and Maqam Nabi Shu’ayb South [0,0,30].',
          '4 Virtue Stations at R = 16m: Pause (breath & attention), Diversity (multiple perspectives), Balance (dialogic fairness), and Peace (conflict resolution). Each lights one ring in the Hall dome.',
          'The original Temple Mount 4-gate progression and cipher remain intact inside the collapsible Teacher Answer Key below.',
        ],
        narrationText:
          'The Hall of Communities stands at the center, four Virtue Stations orbit at sixteen meters, and the four sanctuaries face inward at thirty meters.',
      },
      {
        id: 'teacher_visuals_chars',
        kicker: 'Visual Clarity & Character Design',
        title: '40 Characters, Clothing Emblems & Comic Speech Bubbles',
        bullets: [
          'Includes 40 documented characters: 10 biblical figures, 10 Christian, 10 Muslim, and 10 Druze — each with bilingual/trilingual info, value, and dialogue cards.',
          'Embroidered clothing emblems: each character displays their community emblem on the front and back of their garment (while keeping the High Priest’s 12-stone Choshen unobstructed in front).',
          'Reduced visual clutter: heavy dark floating nameplates were removed; comic-style speech bubbles appear only when approaching a character.',
          'Dual-language building plaques: every sanctuary displays its original source-language name (Hebrew, Arabic, or Greek) paired with the selected UI language.',
        ],
        narrationText:
          'Forty characters wear embroidered community emblems on their garments. Comic speech bubbles appear only on approach, and building plaques display both original and UI languages.',
      },
      {
        id: 'teacher_facilitation',
        kicker: 'Classroom Facilitation & Wrap-Up',
        title: 'Respect Check Gate, 1-Page Certificate & Discussion',
        bullets: [
          'Best experienced in pairs with headphones to support narration and each tradition’s gentle music cue.',
          'Pause inside the Hall of Communities to inspect the BCE→CE timeline and symbol missions, and open the Glossary & Historical Sources when helpful.',
          'Before printing the certificate at the Hall dome Integration Gate, students complete 3 applied Respect Check questions (modesty, quiet demeanor, and photography etiquette).',
          'Wrap up by printing the compact 1-page Light of Nations Ambassador certificate and hosting a reflection circle with the Dialogue Cards.',
        ],
        narrationText:
          'Pairs with headphones work best. Before printing the one-page Ambassador certificate, students complete three practical Respect Check questions.',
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
