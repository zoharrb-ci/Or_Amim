import mountMoriahImg from '../assets/images/mount_moriah_1797799967035.jpg';
import foundationStoneImg from '../assets/images/foundation_stone_inner_1797801036041.jpg';
import copperLaverImg from '../assets/images/copper_laver_1797799965049.jpg';
import altarCourtyardImg from '../assets/images/altar_courtyard_1797799967258.jpg';
import unityHandsImg from '../assets/images/unity_hands_1797799967577.jpg';
import respectDiversityImg from '../assets/images/respect_diversity_1797799967840.jpg';
import secretCipherImg from '../assets/images/secret_cipher_1797799968402.jpg';
import type { HistoricalSource } from '../types';

export interface GlossaryItem extends HistoricalSource {
  isGlossary: true;
  shortTerm: string;
}

/**
 * Illustrated kid-friendly glossary ("מִילּוֹן מוּשָּׂגִים: 12 אֲבָנִים, לֵב אֶחָד")
 * displayed inside the Sources Gallery Modal with Shofar narration support.
 * Uses relative BASE_URL paths for existing public assets and static ES imports
 * for generated illustrations so every image resolves cleanly on GitHub Pages subpaths.
 */
export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    id: 'gl_beit_hamikdash',
    isGlossary: true,
    shortTerm: 'בֵּית הַמִּקְדָּשׁ',
    title: 'בֵּית הַמִּקְדָּשׁ',
    subtitle: 'מֻשָּׂג 1 · הַבַּיִת הַמְּשֻׁתָּף',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/temple_c18c5e1f.jpg`,
    description:
      'בַּיִת מְיֻחָד שֶׁעָמַד פַּעַם בִּירוּשָׁלַיִם וְשִׁמֵּשׁ כְּ״בַּיִת מְשֻׁתָּף״ שֶׁל כָּל הָעָם. כֻּלָּם עָלוּ אֵלָיו בַּחַגִּים כְּדֵי לְהִפָּגֵשׁ, לִשְׂמֹחַ וְלִהְיוֹת יַחַד.',
    clueNote: 'מָקוֹם שֶׁמְּחַבֵּר אֶת כֻּלָּנוּ אֶל הַמֶּרְכָּז.',
    stationTag: 'פְּתִיחָה',
  },
  {
    id: 'gl_mount_moriah',
    isGlossary: true,
    shortTerm: 'הַר הַמּוֹרִיָּה',
    title: 'הַר הַמּוֹרִיָּה',
    subtitle: 'מֻשָּׂג 2 · יְרוּשָׁלַיִם',
    imageUrl: mountMoriahImg,
    description:
      'הָהָר בִּירוּשָׁלַיִם שֶׁעָלָיו בָּנוּ אֶת בֵּית הַמִּקְדָּשׁ.',
    clueNote: 'כָּל הַשְּׁבִילִים בַּמִּשְׂחָק עוֹלִים אֶל פִּסְגַּת הָהָר.',
    stationTag: 'הַר הַמּוֹרִיָּה',
  },
  {
    id: 'gl_high_priest',
    isGlossary: true,
    shortTerm: 'הַכֹּהֵן הַגָּדוֹל',
    title: 'הַכֹּהֵן הַגָּדוֹל',
    subtitle: 'מֻשָּׂג 3 · מַנְהִיג הַמִּקְדָּשׁ',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/191_6757218b.jpg`,
    description:
      'הַמַּנְהִיג שֶׁשֵּׁרֵת בְּבֵית הַמִּקְדָּשׁ וְקִבֵּל אֶת פְּנֵי הָעָם. הוּא לָבַשׁ בְּגָדִים מְיֻחָדִים, וְעַל לִבּוֹ הָיָה תָּלוּי הַחוֹשֶׁן.',
    clueNote: 'שִׂימוּ לֵב לַחוֹשֶׁן שֶׁתָּלוּי בְּדִיּוּק עַל הַלֵּב.',
    stationTag: 'שַׁעַר 2',
  },
  {
    id: 'gl_choshen',
    isGlossary: true,
    shortTerm: 'חוֹשֶׁן',
    title: 'חוֹשֶׁן (חוֹשֶׁן הַמִּשְׁפָּט)',
    subtitle: 'מֻשָּׂג 4 · 12 הָאֲבָנִים',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/Screenshot_2026-12-19_232632_0ea19375.png`,
    description:
      'מִשְׁבֶּצֶת זָהָב יָפָה שֶׁתָּלוּ עַל הַלֵּב שֶׁל הַכֹּהֵן הַגָּדוֹל. בַּחוֹשֶׁן הָיוּ 12 אֲבָנִים צִבְעוֹנִיּוֹת וְשׁוֹנוֹת — אַחַת לְכָל שֵׁבֶט — כְּדֵי לְהַזְכִּיר שֶׁכָּל אֶחָד מְיֻחָד וְשֶׁכֻּלָּנוּ חֲשׁוּבִים יַחַד.',
    clueNote: 'אַרְבַּע שׁוּרוֹת × שָׁלוֹשׁ אֲבָנִים = 12 אֲבָנִים.',
    stationTag: 'שַׁעַר 2',
  },
  {
    id: 'gl_even_hashtiyah',
    isGlossary: true,
    shortTerm: 'אֶבֶן הַשְּׁתִיָּה',
    title: 'אֶבֶן הַשְּׁתִיָּה',
    subtitle: 'מֻשָּׂג 5 · בְּמֶרְכַּז הַמִּקְדָּשׁ, בְּקֹדֶשׁ הַקֳּדָשִׁים',
    imageUrl: foundationStoneImg,
    description:
      'הַסֶּלַע הַיַּצִּיב וְהַחָזָק שֶׁנִּמְצָא בְּמֶרְכַּז בֵּית הַמִּקְדָּשׁ, בְּתוֹךְ קֹדֶשׁ הַקֳּדָשִׁים. הוּא מַזְכִּיר לָנוּ לַעֲמֹד יַצִּיב, לַעֲצֹר לְרֶגַע וּלְהֵרָגַע לִפְנֵי שֶׁפּוֹעֲלִים.',
    clueNote: 'מָקוֹם פְּנִימִי וְשָׁקֵט בְּלֵב הַמִּקְדָּשׁ — הַסּוֹד שֶׁל עֲצִירָה בְּשַׁעַר 1.',
    stationTag: 'קֹדֶשׁ הַקֳּדָשִׁים',
  },
  {
    id: 'gl_kiyor',
    isGlossary: true,
    shortTerm: 'הַכִּיּוֹר',
    title: 'הַכִּיּוֹר',
    subtitle: 'מֻשָּׂג 6 · בַּחוּץ בֶּחָצֵר, לִרְחִיצָה',
    imageUrl: copperLaverImg,
    description:
      'כְּלִי מַיִם גָּדוֹל שֶׁעָמַד בַּחוּץ, בַּחֲצַר הַמִּקְדָּשׁ (בֵּין הַמִּקְדָּשׁ לַמִּזְבֵּחַ). שָׁם הַכֹּהֲנִים רָחֲצוּ יָדַיִם וְרַגְלַיִם כְּדֵי לְהִתְנַקּוֹת וּלְהִתְרַעֲנֵן לִפְנֵי הָעֲבוֹדָה.',
    clueNote: 'בַּחוּץ בֶּחָצֵר — הַיָּדַיִם שֶׁלָּנוּ נוֹעֲדוּ לַעֲזֹר וּלְחַבֵּק.',
    stationTag: 'בֶּחָצֵר · שַׁעַר 1',
  },
  {
    id: 'gl_mizbeach',
    isGlossary: true,
    shortTerm: 'מִזְבֵּחַ הָעוֹלָה',
    title: 'מִזְבֵּחַ הָעוֹלָה',
    subtitle: 'מֻשָּׂג 7 · עֲבוֹדַת צֶוֶת',
    imageUrl: altarCourtyardImg,
    description:
      'בָּמָה גְּדוֹלָה מֵאֶבֶן בֶּחָצֵר שֶׁל בֵּית הַמִּקְדָּשׁ, שֶׁבָּהּ הַרְבֵּה אֲנָשִׁים עָבְדוּ יַחַד בְּשִׁתּוּף פְּעֻלָּה.',
    clueNote: 'כְּשֶׁמַּקְשִׁיבִים זֶה לָזֶה שׁוֹמְרִים עַל הָאִזּוּן.',
    stationTag: 'שַׁעַר 3',
  },
  {
    id: 'gl_maamadot',
    isGlossary: true,
    shortTerm: 'הַמַּעֲמָדוֹת',
    title: 'הַמַּעֲמָדוֹת',
    subtitle: 'מֻשָּׂג 8 · שִׁתּוּף פְּעֻלָּה',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/295_179c1427.jpg`,
    description:
      'קְבוּצוֹת שׁוֹנוֹת שֶׁל אֲנָשִׁים (כֹּהֲנִים, לְוִיִּים וְעוֹד אֲנָשִׁים מֵהָעָם) שֶׁעָבְדוּ יַחַד בְּבֵית הַמִּקְדָּשׁ. זֶה מְלַמֵּד שֶׁכְּשֶׁכָּל אֶחָד תּוֹרֵם אֶת הַחֵלֶק שֶׁלּוֹ — הַכֹּל עוֹבֵד טוֹב יוֹתֵר!',
    clueNote: 'כָּל תַּפְקִיד בַּכִּתָּה חָשׁוּב בְּאוֹתָהּ מִדָּה.',
    stationTag: 'שַׁעַר 3',
  },
  {
    id: 'gl_menorah',
    isGlossary: true,
    shortTerm: 'מְנוֹרַת 7 הַקָּנִים',
    title: 'מְנוֹרַת 7 הַקָּנִים',
    subtitle: 'מֻשָּׂג 9 · אוֹר שֶׁל שָׁלוֹם',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/_____-____-____-6_9e0cdc9f.jpg`,
    description:
      'מְנוֹרַת זָהָב יָפָה עִם 7 נֵרוֹת שֶׁהֵאִירָה בְּבֵית הַמִּקְדָּשׁ. כָּל נֵר מוֹסִיף עוֹד אוֹר, כְּמוֹ שֶׁכָּל מִלָּה טוֹבָה מוֹסִיפָה אוֹר וְשָׁלוֹם לַכִּתָּה.',
    clueNote: 'מְעַט אוֹר דּוֹחֶה הַרְבֵּה חֹשֶׁךְ!',
    stationTag: 'שַׁעַר 4',
  },
  {
    id: 'gl_unity',
    isGlossary: true,
    shortTerm: 'אַחְדוּת',
    title: 'אַחְדוּת',
    subtitle: 'מֻשָּׂג 10 · יַחַד כְּמוֹ צֶוֶת',
    imageUrl: unityHandsImg,
    description:
      'לִהְיוֹת יַחַד כְּמוֹ צֶוֶת אוֹ מִשְׁפָּחָה — לַעֲזֹר זֶה לָזֶה וּלְהַקְשִׁיב גַּם כְּשֶׁאֲנַחְנוּ שׁוֹנִים.',
    clueNote: 'יַחַד אֲנַחְנוּ חֲזָקִים וְשׁוֹמְרִים עַל שָׁלוֹם.',
    stationTag: 'שַׁעַר 3 וְסִיּוּם',
  },
  {
    id: 'gl_diversity',
    isGlossary: true,
    shortTerm: 'כָּבוֹד לַשּׁוֹנוּת',
    title: 'כָּבוֹד לַשּׁוֹנוּת',
    subtitle: 'מֻשָּׂג 11 · כָּל אֶחָד מְיֻחָד',
    imageUrl: respectDiversityImg,
    description:
      'לְהָבִין שֶׁלְּכָל יֶלֶד וְיַלְדָּה יֵשׁ צֶבַע, אוֹפִי וְכִשָּׁרוֹן מְיֻחָד שֶׁלּוֹ — וְלֹא צָרִיךְ שֶׁכֻּלָּם יִהְיוּ אוֹתוֹ דָּבָר.',
    clueNote: 'כְּמוֹ 12 הָאֲבָנִים הַשּׁוֹנוֹת בַּחוֹשֶׁן.',
    stationTag: 'שַׁעַר 2',
  },
  {
    id: 'gl_cipher',
    isGlossary: true,
    shortTerm: 'צוֹפֶן',
    title: 'צוֹפֶן',
    subtitle: 'מֻשָּׂג 12 · הַקּוֹד הַסּוֹדִי',
    imageUrl: secretCipherImg,
    description:
      'קוֹד סוֹדִי שֶׁמֻּרְכָּב מֵאוֹתִיּוֹת וּמִסְפָּרִים, שֶׁאוֹסְפִים אֶת הַתָּוִים שֶׁלּוֹ לְאֹרֶךְ הַמִּשְׂחָק כְּדֵי לִפְתֹּחַ אֶת שַׁעַר הַסִּיּוּם.',
    clueNote: 'עִקְבוּ אַחֲרֵי סַרְגֵּל הַהִתְקַדְּמוּת שֶׁלְּמַעְלָה כְּדֵי לִרְאוֹת אוֹתוֹ נִבְנֶה!',
    stationTag: 'סַרְגֵּל הִתְקַדְּמוּת',
  },
  {
    id: 'gl_integration_gate',
    isGlossary: true,
    shortTerm: 'שַׁעַר הָאִינְטֶגְרַצְיָה',
    title: 'שַׁעַר הָאִינְטֶגְרַצְיָה (שַׁעַר הַחִבּוּר)',
    subtitle: 'מֻשָּׂג 13 · שַׁעַר הַסִּיּוּם',
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/____________-______________-__________________950dc9b0.jpg`,
    description:
      'הַשַּׁעַר הָאַחֲרוֹן בְּסוֹף חֲדַר הַבְּרִיחָה, שֶׁבּוֹ מְחַבְּרִים אֶת כָּל 4 הַטַּבָּעוֹת וְהַצּוֹפֶן יַחַד לִיצִירַת שָׁלוֹם וְאַחְדוּת.',
    clueNote: 'מְחַכֶּה לָכֶם בְּרֹאשׁ הַמַּדְרֵגוֹת מוּל הַמִּקְדָּשׁ.',
    stationTag: 'שַׁעַר הַסִּיּוּם',
  },
];
