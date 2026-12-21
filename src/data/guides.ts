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
      title: 'מַדְרִיךְ לַתַּלְמִיד — אֵיךְ חוֹקְרִים וּמַרְגִּישִׁים בְּ«אוֹר עַמִּים»?',
      subtitle:
        'מַטְּרַת הַמַּסָּע כְּפוּלָה: לְהַכִּיר מָסוֹרוֹת וַעֲרָכִים מְאַחֲדִים, וְלִלְמֹד בְּאֶמְצָעוּת הַגּוּף, הַנְּשִׁימָה וְהַקֶּשֶׁב — בַּקֶּצֶב שֶׁלָּכֶם.',
    },
    studentCards: [
      {
        id: 'student_move',
        stepNumber: '1',
        accentHex: '#38bdf8',
        title: 'אֵיךְ מְטַיְּלִים, מַאֲטִים וּמְזַהִים דְּמוּיוֹת?',
        text: 'הוֹלְכִים בְּעֶזְרַת הַחִצִּים בַּמִּקְלֶדֶת (אוֹ חִצֵּי הַמַּגָּע בַּנַּיָּד) וְגוֹרְרִים אֶת הַמָּסָךְ כְּדֵי לְהַבִּיט מִסָּבִיב. הַנָּבִיא בַּגְּלִימָה הַלְּבָנָה מַנְחֶה אֶתְכֶם לְהַגִּיעַ לַמּוֹקֵד הַבָּא. כְּשֶׁתִּתְקָרְבוּ לִדְמוּת תּוֹפִיעַ מֵעָלֶיהָ בּוּעַת דִּבּוּר קוֹמִיקְס, וְעַל בִּגְדֵי הַדְּמוּיוֹת רָקוּם סֵמֶל הָעֵדָה שֶׁלָּהֶן!',
        tip: 'אֵין מְהִירוּת נְכוֹנָה אוֹ טָעוּיוֹת: עִצְרוּ לִנְשִׁימָה קְטַנָּה, וְלַחֲצוּ עַל שֶׁלֶט הָאֶבֶן הַדּוּ־לְשׁוֹנִי בְּכָל מִבְנֶה.',
        narrationText:
          'מִתְקַדְּמִים בְּעֶזְרַת הַחִצִּים אוֹ לוֹחֲצִים עַל הַכַּפְתּוֹר עֲקֹב אַחֲרֵי הַנָּבִיא. אֵין מַה לְמַהֵר. כְּשֶׁתִּתְקָרְבוּ לִדְמוּת תּוֹפִיעַ בּוּעַת דִּבּוּר קוֹמִיקְס עִם שְׁמָהּ.',
      },
      {
        id: 'student_hall',
        stepNumber: '2',
        accentHex: '#d4a843',
        title: 'הֵיכַל הָעֵדוֹת וּמְגִלַּת הַזְּמַן (10 קְהִלּוֹת)',
        text: 'בְּמֶרְכַּז הָעוֹלָם עוֹמֵד הֵיכַל הָעֵדוֹת הַכִּפָּתִי עִם 7 נְצִיגִים בְּמַעְגָּל שְׁוַיְוֹנִי וְ־21 מְשִׂימוֹת סְמָלִים. מְגִלַּת הַזְּמַן הָאֹפְקִית מַצִּיגָה 16 תַּחֲנוֹת שֶׁל 10 קְהִלּוֹת וּמָסוֹרוֹת (יַהֲדוּת, אַסְלָאם, נַצְרוּת, דְּרוּזִים, שׁוֹמְרוֹנִים, בַּהָאִים, אַחְמַדִּים, צֶ׳רְקֶסִים, קָרָאִים וּבֶדוּאִים) — וּבְכָל תַּחֲנָה עֵרֶךְ מְאַחֵד, תַּרְגִּיל גּוּף קָצָר וּשְׁאֵלַת שִׂיחַ.',
        tip: 'הַחֲזִיתוֹת שֶׁל כָּל 4 הַמּוֹקְדִים פּוֹנוֹת פְּנִימָה אֶל הַהֵיכָל כְּדֵי לְהַזְמִין אֶת כֻּלָּם לְדִיאָלוֹג שֶׁל כָּבוֹד.',
        narrationText:
          'בְּמֶרְכַּז הָעוֹלָם עוֹמֵד הֵיכַל הָעֵדוֹת עִם מְגִלַּת זְמַן אֹפְקִית שֶׁל עֶשֶׂר קְהִלּוֹת. בְּכָל תַּחֲנָה תִּמְצְאוּ עֵרֶךְ מְאַחֵד, תַּרְגִּיל גּוּף קָצָר וּשְׁאֵלָה לְשִׂיחַ.',
      },
      {
        id: 'student_sanctuaries_virtues',
        stepNumber: '3',
        accentHex: '#10b981',
        title: 'לְמִידָה בַּגּוּף בְּרָמוֹת בְּחִירָה (1–3) וְ־4 הַסְּגֻלּוֹת',
        text: 'סְבִיב הַהֵיכָל נִמְצָאִים 4 מּוֹקְדִים (בֵּית הַמִּקְדָּשׁ, כִּפַּת הַסֶּלַע, כְּנֵסִיַּת הַקֶּבֶר וּמַקָּאם נַבִּי שׁוּעֵיב) וְ־4 תַּחֲנוֹת סְגֻלָּה: הַאֲטָה וְשֶׁקֶט פְּנִימִי, שׁוֹנוּת, אִזּוּן וְשָׁלוֹם. בִּלְשׁוֹנִית «לְמִידָה בַּגּוּף» מְחַכִּים 8 מֻשְּׂגֵי גּוּף וְ־4 מְשִׂימוֹת חֶקֶר עִם 3 רָמוֹת בְּחִירָה (רָמָה 1, 2, 3).',
        tip: 'שׁוּם דָּבָר אֵינוֹ חוֹבָה וְאֵין קְנָסוֹת! בָּחֲרוּ רַק אֶת הַצַּעַד שֶׁנּוֹחַ לָכֶם — כָּל נִסָּיוֹן קָטָן נֶחְשָׁב. הַשְׁלָמַת כָּל סְגֻלָּה מַדְלִיקָה טַבַּעַת אוֹר בַּכִּפָּה.',
        narrationText:
          'סְבִיב הַהֵיכָל אַרְבָּעָה מוֹקְדִים וְאַרְבַּע סְגֻלּוֹת: הַאֲטָה וְשֶׁקֶט פְּנִימִי, שׁוֹנוּת, אִזּוּן וְשָׁלוֹם. בִּלְשׁוֹנִית לְמִידָה בַּגּוּף תִּמְצְאוּ שְׁמוֹנָה תַּרְגִּילֵי גּוּף וְאַרְבַּע מְשִׂימוֹת בִּשְׁלוֹשׁ רָמוֹת בְּחִירָה לְלֹא חוֹבָה.',
      },
      {
        id: 'student_audio',
        stepNumber: '4',
        accentHex: '#f59e0b',
        title: 'שָׂפָה, נִקּוּד, שׁוֹפָר וְ־40 דְּמוּיוֹת',
        text: 'אֶפְשָׁר לְהַחֲלִיף בְּכָל רֶגַע בֵּין עִבְרִית (עִם נִקּוּד לִצְעִירִים), עֲרָבִית וְאַנְגְּלִית. לַחֲצוּ עַל כַּפְתּוֹר הַשּׁוֹפָר כְּדֵי לִשְׁמֹעַ הַקְרָאָה בְּ־3 מְהִירוּיוֹת (בֵּין צַב לְאַרְנָב). בַּמַּאֲגָר מְחַכּוֹת 40 דְּמוּיוֹת עִם כַּרְטִיסִיּוֹת מֵידָע, עֲרָכִים וּמַנְגִּינוֹת מַסָרְתִּיּוֹת.',
        tip: 'רְאוּ אֶת הַכֹּהֵן הַגָּדוֹל: חוֹשֶׁן 12 הָאֲבָנִים שֶׁלּוֹ מֻצָּג בְּמָלֵא עַל חֲזִית בִּגְדוֹ, וְסֵמֶל הַמְּנוֹרָה רָקוּם עַל הַגָּב.',
        narrationText:
          'בְּכָל כַּרְטִיסִיָּה יֵשׁ כַּפְתּוֹר שׁוֹפָר לְהַקְרָאָה בְּשָׁלוֹשׁ מְהִירוּיוֹת בֵּין צַב לְאַרְנָב. אֶפְשָׁר לְהַחֲלִיף שָׂפָה וּלְהַכִּיר אַרְבָּעִים דְּמוּיוֹת.',
      },
      {
        id: 'student_tools',
        stepNumber: '5',
        accentHex: '#a855f7',
        title: 'מֶרְכַּז אוֹר עַמִּים הַמְּאֻחָד וּתְעוּדַת שַׁגְרִיר/ת',
        text: 'בַּסַּרְגֵּל הַתַּחְתּוֹן נִפְתָּח מֶרְכַּז אוֹר עַמִּים הַמְּאֻחָד עִם 6 לְשׁוֹנִיּוֹת: «מְקוֹרוֹת», «דְּמוּיוֹת», «שִׂיחַ», «מַפָּה», «לְמִידָה בַּגּוּף» וְ«מַטְרִיצָה» — עִם סִנּוּן לְפִי עֵדָה, רַעְיוֹן אוּנִיבֶרְסָלִי וּמָקוֹם. בְּסוֹף הַמַּסָּע נִתָּן לִשְׁמֹר כַּרְטִיס זֶרַע בַּיּוֹמָן וּלְהַדְפִּיס תְּעוּדַת «שַׁגְרִיר/ת אוֹר עַמִּים».',
        tip: 'רְצִיתֶם לַחֲזֹר לַהַתְחָלָה אוֹ לְקַבֵּל זְמַן לְמַחֲשָׁבָה? הַכַּפְתּוֹרִים לְמַטָּה זְמִינִים תָּמִיד.',
        narrationText:
          'מֶרְכַּז אוֹר עַמִּים מְאַחֵד אֶת הַמְּקוֹרוֹת, הַדְּמוּיוֹת, הַשִּׂיחַ, הַמַּפָּה, הַלְּמִידָה בַּגּוּף וְהַמַּטְרִיצָה בְּחַלּוֹן אֶחָד.',
      },
    ],
    teacherIntro: {
      title: 'מַדְרִיךְ לַמּוֹרֶה — הַנְחָיַת «אוֹר עַמִּים» (לְמִידָה כְּפוּלָה וּמְעֻגֶּנֶת גּוּף)',
      subtitle:
        'תְּלַת־לְשׁוֹנִי (HE / AR / EN) · רַב־גִּילָאִי (7–11 וְ־12+) · לְמִידָה בִּבְחִירָה מֻדְרֶגֶת לְלֹא תִּסְכּוּל · 45–60 דַּקּוֹת',
    },
    framingHeading: 'סִפּוּר הַמִּסְגֶּרֶת לַמּוֹרֶה (לְהַקְרָאָה בִּפְתִיחַת הַשִּׁעוּר)',
    framingOpeningNote:
      'מַטְּרַת הַלְּמִידָה הִיא כְּפוּלָה: הַכָּרַת מָסוֹרוֹת בְּחִבּוּר עֶרְכִּי, מְאַחֵד וְדִיאָלוֹגִי — בְּהַכְוָנָה לִלְמִידָה מְעֻגֶּנֶת גּוּף (הַאֲטָה, נְשִׁימָה, קֶשֶׁב וְרִבּוּי זָוִיּוֹת). לִפְנֵי הַכְּנִיסָה לָעוֹלָם הַתְּלַת־מְמַדִּי, קִרְאוּ אֶת סִפּוּר הַמִּסְגֶּרֶת בְּקוֹל הַנָּבִיא בַּגְּלִימָה הַלְּבָנָה וְהַדְגִּישׁוּ כִּי אֵין קְנָסוֹת וְשׁוּם תַּרְגִּיל גּוּף אֵינוֹ חוֹבָה.',
    teacherSections: [
      {
        id: 'teacher_goals',
        kicker: 'מַטְּרַת הַלְּמִידָה הַכְּפוּלָה וְאֶתִיקָה',
        title: 'חִבּוּר מָסוֹרוֹת לַעֲרָכִים מְאַחֲדִים, לְמִידָה מְעֻגֶּנֶת גּוּף וּגְבוּלוֹת',
        bullets: [
          'מַטָּרָה כְּפוּלָה: (1) הַכָּרַת מָסוֹרוֹת, מְקוֹמוֹת וּסְמָלִים בְּחִבּוּר עֶרְכִּי וְדִיאָלוֹגִי; (2) לְמִידָה מְעֻגֶּנֶת גּוּף (הַאֲטָה וְשֶׁקֶט פְּנִימִי, שְׁתִיקָה וְהַקְשָׁבָה, רִבּוּי זָוִיּוֹת, כִּבּוּד גְּבוּלוֹת, טִקְסֵי חִלּוּפִים, יְצִיבוּת גּוּפִית וְדִיאָלוֹג בְּקַטָּן).',
          'מֻדְרָג, בִּבְחִירָה וּלְלֹא תִּסְכּוּל: 8 מֻשְּׂגֵי הַגּוּף וְ־4 הַמְּשִׂימוֹת הַמֻּרְחָבוֹת מְצִיעִים 3 רָמוֹת הִתְנַסּוּת (1/2/3). אֵין קְנָסוֹת, אֵין נִקּוּד שְׁלִילִי וְאֵין חוֹבַת בִּצּוּעַ — כָּל צַעַד שֶׁנִּבְחַר נֶחְשָׁב לְהַצְלָחָה.',
          'שְׂפַת גִּיל וְנִקּוּד: מִשְׁפָּטִים קְצָרִים וּפְשׁוּטִים עִם נִקּוּד וְהַקְרָאָה בְּ־3 מְהִירוּיוֹת (צַב ← אַרְנָב) לְגִיל 7–11, וְרֹבֶד מֻרְחָב לְגִיל 12+, בְּ־3 שָׂפוֹת (HE/AR/EN) עִם תְּמִיכַת RTL/LTR.',
          'גְּבוּלוֹת אֶתִיִּים וְדְמוּיוֹת: בָּעֵדָה הַדְּרוּזִית מֻצָּגִים רַק סְמָלִים פּוּמְבִּיִּים מֻכָּרִים (דֶּגֶל חֲמֵשֶׁת הַצְּבָעִים וְעֵץ הַזַּיִת) לְלֹא חֲטִיטָה בְּסוֹדוֹת דָּתִיִּים, עִם הַפְרָדָה שְׁקוּפָה בֵּין דְּמוּיוֹת הִיסְטוֹרִיּוֹת לְאַרְכֵטִיפּוֹסִים.',
        ],
        narrationText:
          'מַדְרִיךְ לַמּוֹרֶה. מַטְּרַת הַלְּמִידָה הִיא כְּפוּלָה: הַכָּרַת מָסוֹרוֹת בְּחִבּוּר עֶרְכִּי וְדִיאָלוֹגִי, וּלְמִידָה מְעֻגֶּנֶת גּוּף בִּבְחִירָה מֻדְרֶגֶת וּלְלֹא תִּסְכּוּל.',
      },
      {
        id: 'teacher_stages',
        kicker: 'אַרְכִיטֶקְטוּרַת הָעוֹלָם וּמְגִלַּת הַזְּמַן',
        title: 'הֵיכַל הָעֵדוֹת, מְגִלַּת 10 הַקְּהִלּוֹת, 4 הַמּוֹקְדִים וְ־4 הַסְּגֻלּוֹת',
        bullets: [
          'בַּמֶּרְכָּז [0,0,0] — הֵיכַל הָעֵדוֹת: 7 נְצִיגִים סְבִיב «אֲרִיג הָאוֹר», 21 מְשִׂימוֹת סְמָלִים וּמְגִלַּת זְמַן אֹפְקִית מְחֻדֶּשֶׁת (16 תַּחֲנוֹת שֶׁל 10 קְהִלּוֹת: יַהֲדוּת, אַסְלָאם, נַצְרוּת, דְּרוּזִים, שׁוֹמְרוֹנִים, בַּהָאִים, אַחְמַדִּים, צֶ׳רְקֶסִים, קָרָאִים וּבֶדוּאִים) — כָּל תַּחֲנָה מְחַבֶּרֶת עֵרֶךְ מְאַחֵד, תַּרְגִּיל גּוּף וּשְׁאֵלַת שִׂיחַ.',
          '4 הַמּוֹקְדִים בְּרַדְיוּס 30 מֶ׳: בֵּית הַמִּקְדָּשׁ [0,0,-30], כִּפַּת הַסֶּלַע [-30,0,0], כְּנֵסִיַּת הַקֶּבֶר [30,0,0] וּמַקָּאם נַבִּי שׁוּעֵיב [0,0,30] — כָּל מוֹקֵד עִם 3 תַּת־תַּחֲנוֹת (מָקוֹר, סֵמֶל, אַחְדוּת).',
          '4 תַּחֲנוֹת הַסְּגֻלּוֹת בְּרַדְיוּס 16 מֶ׳: הַאֲטָה וְשֶׁקֶט פְּנִימִי, שׁוֹנוּת, אִזּוּן וְשָׁלוֹם. כָּל סְגֻלָּה מַדְלִיקָה טַבַּעַת אוֹר בְּכִפַּת הַהֵיכָל.',
          `שִׁמּוּר תֹּכֶן הַמִּקְדָּשׁ הַמְּקוֹרִי: 4 שַׁעֲרֵי הַסְּגֻלּוֹת (${STATIONS.map((s) => s.ringName).join(', ')}) וְצֹפֶן שַׁעַר «חוֹשֶׁן הַשָּׁלוֹם» נִשְׁמְרוּ בְּמַפְתֵּחַ הַמּוֹרֶה לְמַטָּה.`,
        ],
        narrationText:
          'בַּמֶּרְכָּז עוֹמֵד הֵיכַל הָעֵדוֹת עִם מְגִלַּת זְמַן שֶׁל עֶשֶׂר קְהִלּוֹת. סְבִיבוֹ אַרְבַּע תַּחֲנוֹת סְגֻלָּה וְאַרְבַּעַת הַמּוֹקְדִים הַקְּדוֹשִׁים.',
      },
      {
        id: 'teacher_visuals_chars',
        kicker: 'מֶרְכַּז אוֹר עַמִּים וְהַמַּטְרִיצָה הַגְּמִישָׁה',
        title: '6 לְשׁוֹנִיּוֹת מְאֻחָדוֹת, 8 מֻשְּׂגֵי גּוּף, 4 מְשִׂימוֹת וְ־40 דְּמוּיוֹת',
        bullets: [
          'מֶרְכַּז אוֹר עַמִּים הַמְּאֻחָד מְרַכֵּז 6 לְשׁוֹנִיּוֹת עִם סִנּוּן מְשֻׁתָּף (עֵדָה / רַעְיוֹן אוּנִיבֶרְסָלִי / מָקוֹם): מְקוֹרוֹת, דְּמוּיוֹת, שִׂיחַ, מַפָּה, לְמִידָה בַּגּוּף וּמַטְרִיצָה (יִצּוּא/יִבּוּא).',
          'בִּלְשׁוֹנִית «לְמִידָה בַּגּוּף» 4 מְשִׂימוֹת חֶקֶר (מַצְפֵּן הַגּוּף, פְּסֵיפַס צִיר הַזְּמַן, מַעְבֶּדֶת גְּבוּלוֹת וְכָבוֹד, זֶרַע לִתְעוּדָה אִישִׁית) וְ־8 מֻשְּׂגֵי גּוּף מְחֻבָּרִים נוֹשָׂאִית לָעֵדוֹת.',
          'בַּקָּטָלוֹג 40 דְּמוּיוֹת עִם סְמָלִים מְזַהִים עַל בִּגְדֵיהֶן (וְחוֹשֶׁן 12 הָאֲבָנִים עַל חֲזִית הַכֹּהֵן הַגָּדוֹל). בּוּעוֹת דִּבּוּר קוֹמִיקְס מוֹפִיעוֹת רַק בְּהִתְקָרְבוּת.',
          'הַמַּטְרִיצָה הַפְּתוּחָה (CONTENT_MATRIX_SCHEMA.md) מְאַפְשֶׁרֶת לְהוֹסִיף מְקוֹרוֹת, דְּמוּיוֹת, שִׂיחַ וּמְשִׂימוֹת בְּ־3 שָׂפוֹת וּבְ־2 רְמוֹת גִּיל בְּקַלּוּת.',
        ],
        narrationText:
          'מֶרְכַּז אוֹר עַמִּים הַמְּאֻחָד כּוֹלֵל שֵׁשׁ לְשׁוֹנִיּוֹת, שְׁמוֹנָה מֻשְּׂגֵי גּוּף, אַרְבַּע מְשִׂימוֹת מֻרְחָבוֹת וְאַרְבָּעִים דְּמוּיוֹת.',
      },
      {
        id: 'teacher_facilitation',
        kicker: 'הַנְחָיָה בַּכִּתָּה, בְּדִיקַת כָּבוֹד וְסִיּוּם',
        title: 'עֲבוֹדָה מְשֻׁתֶּפֶת, מַעְבֶּדֶת גְּבוּלוֹת וּתְעוּדַת זֶרַע אִישִׁי',
        bullets: [
          'הַתְחִילוּ בִּשְׁתֵּי דַּקּוֹת שֶׁל «הַאֲטָה וְשֶׁקֶט פְּנִימִי» וַעֲבֹדוּ בְּזוּגוֹת עִם אוֹזְנִיּוֹת לְשִׁלּוּב הַקְרָאָה, שִׂיחַ קָצָר וְתַרְגִּילֵי גּוּף עֲדִינִים.',
          'שַׁלְּבוּ אֶת מְגִלַּת הַזְּמַן (10 קְהִלּוֹת) כְּדֵי לְזַהוֹת מָסֹרֶת סְפֵצִיפִית לְצַד עֵרֶךְ אוּנִיבֶרְסָלִי מְשֻׁתָּף.',
          'לִפְנֵי הַנְפָּקַת הַתְּעוּדָה בְּשַׁעַר הַסִּיּוּם, הַתַּלְמִידִים עוֹנִים עַל 3 שְׁאֵלוֹת בְּדִיקַת כָּבוֹד יִשּׂוּמִיּוֹת (צְנִיעוּת, שֶׁקֶט, כִּבּוּד גְּבוּלוֹת וְצִלּוּם).',
          'סַיְּמוּ בְּשְׁמִירַת «זֶרַע תְּעוּדָה» אִישִׁי (מָקוֹם, מֻשַּׂג גּוּף אֶחָד שֶׁעָזַר וּשְׁאֵלַת הֶמְשֵׁךְ) וּבְהַדְפָּסַת תְּעוּדַת «שַׁגְרִיר/ת אוֹר עַמִּים».',
        ],
        narrationText:
          'מֻמְלָץ לִפְתֹּחַ בְּרֶגַע שֶׁל הַאֲטָה וְשֶׁקֶט פְּנִימִי, לַעֲבֹד בְּזוּגוֹת, לַעֲנוֹת עַל שָׁלוֹשׁ שְׁאֵלוֹת כָּבוֹד וּלְסַיֵּם בִּתְעוּדַת זֶרַע אִישִׁי.',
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
      title: 'دليل الطالب — كيف نستكشف ونشعر في «نور الأمم»؟',
      subtitle:
        'هدف الرحلة مزدوج: التعرّف على التقاليد والقيم الموحِّدة، والتعلّم عبر الجسد والتنفس والإصغاء — بالوتيرة التي تناسبك.',
    },
    studentCards: [
      {
        id: 'student_move',
        stepNumber: '1',
        accentHex: '#38bdf8',
        title: 'كيف نتحرك ونتمهل ونتعرّف على الشخصيات؟',
        text: 'استخدم أسهم لوحة المفاتيح (أو أزرار اللمس على الهاتف) واسحب الشاشة للنظر حولك. يرشدك الدليل بردائه الأبيض نحو المحطة التالية. عند الاقتراب من أي شخصية تظهر فوقها فقاعة حوار بأسلوب القصص المصوّرة، وعلى ثياب جميع الشخصيات شعار طائفتها مطرزاً.',
        tip: 'لا توجد سرعة صحيحة أو أخطاء: خذ نفساً هادئاً واقرأ اللوحة الحجرية ثنائية اللغة على واجهة كل مبنى.',
        narrationText:
          'تقدم بالأسهم أو اضغط على زر المتابعة. لا حاجة للاستعجال. عند الاقتراب من أي شخصية ستظهر فقاعة حوار باسمها.',
      },
      {
        id: 'student_hall',
        stepNumber: '2',
        accentHex: '#d4a843',
        title: 'قاعة الطوائف ومخطوطة الزمن (10 جماعات)',
        text: 'في المركز تقف قاعة الطوائف ذات القبة مع 7 ممثلين في دائرة متكافئة و21 مهمة رموز. تعرض مخطوطة الزمن الأفقية 16 محطة لـ 10 جماعات وتقاليد (اليهودية، الإسلام، المسيحية، الدروز، السامريون، البهائيون، الأحمديون، الشركس، القراؤون، والبدو) — ومع كل محطة قيمة موحِّدة، وإشارة جسدية قصيرة، وسؤال حوار.',
        tip: 'تتجه واجهات المحطات الأربع نحو القاعة في الوسط لتدعو الجميع إلى حوار محترم.',
        narrationText:
          'في المركز تقف قاعة الطوائف ومخطوطة الزمن لعشر جماعات. في كل محطة تجد قيمة موحِّدة وتمرين جسد قصير وسؤالاً للحوار.',
      },
      {
        id: 'student_sanctuaries_virtues',
        stepNumber: '3',
        accentHex: '#10b981',
        title: 'التعلّم الجسدي بمستويات اختيارية (1–3) والفضائل الأربع',
        text: 'تحيط بالقاعة 4 محطات (الهيكل، قبة الصخرة، كنيسة القيامة، ومقام النبي شعيب) و4 محطات فضائل: التمهل والسكينة، التنوع، التوازن، والسلام. داخل تبويب «تعلّم جسدي» تنتظرك 8 مفاهيم جسدية و4 مهام بحثية بـ 3 مستويات اختيارية (1، 2، 3).',
        tip: 'لا شيء إجبارياً ولا توجد عقوبات! اختر الخطوة المريحة لك — كل محاولة صغيرة تُحتسب. إتمام كل فضيلة يضيء حلقة نور في القبة.',
        narrationText:
          'حول القاعة أربع محطات وأربع فضائل: التمهل والسكينة، التنوع، التوازن، والسلام. وفي تبويب التعلّم الجسدي ثمانية مفاهيم وأربع مهام بثلاثة مستويات اختيارية دون إجبار.',
      },
      {
        id: 'student_audio',
        stepNumber: '4',
        accentHex: '#f59e0b',
        title: 'اللغة والتشكيل والقراءة الصوتية و40 شخصية',
        text: 'يمكنك التبديل في أي وقت بين العبرية (مع تشكيل للصغار) والعربية والإنجليزية، والاستماع عبر زر القراءة بـ 3 سرعات (بين السلحفاة والأرنب). يضم الدليل 40 شخصية مع بطاقات معلومات وقيم وموسيقى تقليدية هادئة.',
        tip: 'تم الحفاظ على صدرية الكاهن الأعظم بأحجارها الاثني عشر كاملةً في المقدمة، مع شعار المنورة على الظهر.',
        narrationText:
          'في كل بطاقة زر للقراءة بثلاث سرعات بين السلحفاة والأرنب. يمكنك تغيير اللغة والتعرف على أربعين شخصية.',
      },
      {
        id: 'student_tools',
        stepNumber: '5',
        accentHex: '#a855f7',
        title: 'مركز نور الأمم الموحّد وشهادة السفير',
        text: 'يفتح الشريط السفلي مركز نور الأمم الموحّد بـ 6 تبويبات: «المصادر»، «الشخصيات»، «الحوار»، «الخريطة»، «تعلّم جسدي»، و«المصفوفة» — مع تصفية مشتركة حسب الطائفة والفكرة العالمية والمكان. في النهاية احفظ بذرة الشهادة واطبع شهادة «سفير/ة نور الأمم».',
        tip: 'هل ترغب في العودة للبداية؟ استخدم أزرار العودة في أسفل هذه النافذة في أي وقت.',
        narrationText:
          'يجمع مركز نور الأمم المصادر والشخصيات والحوار والخريطة والتعلّم الجسدي والمصفوفة في نافذة واحدة.',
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
        title: '6 تبويبات موحّدة، 8 مفاهيم جسدية، 4 مهام و40 شخصية',
        bullets: [
          'يجمع مركز نور الأمم الموحّد 6 تبويبات مع تصفية مشتركة (الطائفة / الفكرة العالمية / المكان): المصادر، الشخصيات، الحوار، الخريطة، تعلّم جسدي، والمصفوفة (تصدير/استيراد).',
          'في تبويب «تعلّم جسدي» 4 مهام بحثية (بوصلة الجسد، فسيفساء الزمن، مختبر الحدود والاحترام، وبذرة الشهادة) مع 8 مفاهيم جسدية مرتبطة موضوعياً بالطوائف.',
          'يضم الكتالوج 40 شخصية بشعارات مطرزة على الملابس (مع بقاء صدرية الكاهن الأعظم ظاهرة في الأمام)، وفقاعات حوار تظهر عند الاقتراب فقط.',
          'تتيح المصفوفة المفتوحة (CONTENT_MATRIX_SCHEMA.md) إضافة مصادر وشخصيات وحوارات ومهام جديدة بثلاث لغات وفئتين عمريتين بسهولة.',
        ],
        narrationText:
          'يضم مركز نور الأمم الموحّد ستة تبويبات وثمانية مفاهيم جسدية وأربع مهام موسّعة وأربعين شخصية.',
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
      title: 'Student Guide — How to Explore & Feel Light of Nations',
      subtitle:
        'A dual-purpose journey: know diverse traditions and unifying values, and learn through body, breath, and listening — at your own pace.',
    },
    studentCards: [
      {
        id: 'student_move',
        stepNumber: '1',
        accentHex: '#38bdf8',
        title: 'How to Move, Slow Down & Meet Characters',
        text: 'Use the arrow keys (or touch arrows on mobile) to walk and drag to look around. Follow the guide in the white robe to reach the next stop. When you walk near a character, a comic-style speech bubble appears, and every character wears their embroidered community emblem.',
        tip: 'There is no right speed and no mistakes: take a gentle breath and notice each sanctuary’s dual-language stone plaque.',
        narrationText:
          'Walk using the arrow keys or tap Follow the Guide. There is no rush. When you approach a character, a comic speech bubble pops up with their name.',
      },
      {
        id: 'student_hall',
        stepNumber: '2',
        accentHex: '#d4a843',
        title: 'Hall of Communities & 10-Community Scroll of Time',
        text: 'At the center stands the domed Hall of Communities with 7 equal representatives and 21 symbol missions. The horizontal Scroll of Time presents 16 milestones across 10 communities and traditions (Jewish, Muslim, Christian, Druze, Samaritan, Bahá’í, Ahmadiyya, Circassian, Karaite, and Bedouin) — each with a unifying value, a short body cue, and a dialogue prompt.',
        tip: 'All four sanctuaries face inward toward the Hall to invite everyone into respectful shared dialogue.',
        narrationText:
          'In the center stands the Hall of Communities with the ten-community Scroll of Time. Each stop shares a unifying value, a short body cue, and a dialogue question.',
      },
      {
        id: 'student_sanctuaries_virtues',
        stepNumber: '3',
        accentHex: '#10b981',
        title: 'Embodied Learning (Opt-In Levels 1–3) & 4 Virtues',
        text: 'Around the Hall stand 4 sanctuaries (The Temple, Dome of the Rock, Church of the Holy Sepulchre, and Maqam Nabi Shu’ayb) and 4 Virtue Stations: Slowing Down & Stillness, Diversity, Balance, and Peace. In the Embodied Learning tab you’ll find 8 somatic concepts and 4 extended missions with 3 opt-in levels (1, 2, 3).',
        tip: 'Nothing is mandatory and there are no penalties! Try only the step that feels comfortable — every small try counts. Each Virtue lights a ring in the Hall dome.',
        narrationText:
          'Four sanctuaries and four virtues surround the Hall: Slowing Down and Stillness, Diversity, Balance, and Peace. Inside Embodied Learning, eight concepts and four missions offer three opt-in levels with zero penalties.',
      },
      {
        id: 'student_audio',
        stepNumber: '4',
        accentHex: '#f59e0b',
        title: 'Language, Niqqud, Narration & 40 Characters',
        text: 'Switch anytime between Hebrew (with optional niqqud for ages 7–11), Arabic, and English. Tap the Shofar audio button to hear text read aloud at 3 speeds (turtle to rabbit). Browse 40 characters with info cards, values, and gentle traditional music cues.',
        tip: 'The High Priest keeps his full 12-stone Choshen breastplate visible in front, with the Menorah emblem embroidered on his back cloak.',
        narrationText:
          'Every card includes a Shofar button with three reading speeds between turtle and rabbit. Switch languages anytime and meet forty characters.',
      },
      {
        id: 'student_tools',
        stepNumber: '5',
        accentHex: '#a855f7',
        title: 'Unified Explorer Hub & Ambassador Certificate',
        text: 'The bottom dock opens the unified Light of Nations Hub with 6 tabs: Sources, Characters, Dialogue, Map, Embodied Learning, and Matrix — all sharing filters by community, universal idea, and place. Finish by saving your Journal seed and printing a 1-page Ambassador certificate.',
        tip: 'Want to start fresh or pause for reflection? Use the navigation buttons at the bottom of this guide anytime.',
        narrationText:
          'The unified Hub brings together sources, characters, dialogue, map, embodied learning, and the open matrix in one place.',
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
        title: '6 Unified Tabs, 8 Somatic Concepts, 4 Missions & 40 Characters',
        bullets: [
          'The Unified Explorer Hub gathers 6 tabs sharing one filter bar (community / universal idea / place): Sources, Characters, Dialogue, Map, Embodied Learning, and Matrix (export/import).',
          'Inside Embodied Learning live 4 extended missions (Body Compass, Timeline Mosaic, Respect & Boundary Lab, and Personal Certificate Seed) plus 8 somatic concepts thematically linked to communities.',
          'Includes 40 documented characters wearing embroidered community emblems (keeping the High Priest’s 12-stone Choshen unobstructed in front), with comic speech bubbles appearing only on approach.',
          'The open schema (CONTENT_MATRIX_SCHEMA.md) lets educators easily add new trilingual, dual-age sources, characters, dialogue cards, and missions.',
        ],
        narrationText:
          'The Unified Hub offers six tabs, eight somatic concepts, four extended missions, and forty characters connected by an open trilingual matrix.',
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
