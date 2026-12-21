export type GalleryTab = 'glossary' | 'sources' | 'all';

export interface ProphetSourceTip {
  id: string;
  headline: string;
  text: string;
  ctaLabel: string;
  targetTab: GalleryTab;
}

export const PROPHET_SOURCE_TIPS: readonly ProphetSourceTip[] = [
  {
    id: 'tip_glossary_intro',
    headline: 'סוֹד קָטָן מֵהַנָּבִיא!',
    text: 'הֵצִיצוּ בְּמִלּוֹן הַמּוּשָּׂגִים וּבַתְּמוּנוֹת — שָׁם תִּמְצְאוּ הֶסְבֵּרִים פְּשׁוּטִים עַל הַר הַמּוֹרִיָּה וְהַחוֹשֶׁן!',
    ctaLabel: 'פְּתַח מִלּוֹן מוּשָּׂגִים',
    targetTab: 'glossary',
  },
  {
    id: 'tip_even_kiyor',
    headline: 'מָה זֶה אֶבֶן הַשְּׁתִיָּה?',
    text: 'רוֹצִים לִרְאוֹת אֶת אֶבֶן הַשְּׁתִיָּה בְּקֹדֶשׁ הַקֳּדָשִׁים וְאֶת הַכִּיּוֹר שֶׁבַּחוּץ בֶּחָצֵר? הַתְּמוּנוֹת בַּגַּלֶּרְיָה מְחַכּוֹת לָכֶם!',
    ctaLabel: 'הַבִּיטוּ בַּתְּמוּנוֹת',
    targetTab: 'glossary',
  },
  {
    id: 'tip_choshen_sources',
    headline: 'תִּגְלוּ אֶת 12 הָאֲבָנִים!',
    text: 'בְּגַלֶּרְיַת הַמְּקוֹרוֹת מְחַכּוֹת תְּמוּנוֹת אֲמִתִּיּוֹת שֶׁל בֵּית הַמִּקְדָּשׁ וְשֶׁל חוֹשֶׁן הַכֹּהֵן הַגָּדוֹל!',
    ctaLabel: 'לַמְּקוֹרוֹת הַהִיסְטוֹרִיִּים',
    targetTab: 'sources',
  },
  {
    id: 'tip_menorah_maamadot',
    headline: 'עֵזֶר לַחִידוֹת!',
    text: 'מִתְקַשִּׁים בְּאַחַת הַחִידוֹת? לַחֲצוּ לְהָצִיץ בַּמַּעֲמָדוֹת וּבִמְנוֹרַת שִׁבְעַת הַקָּנִים!',
    ctaLabel: 'גַּלּוּ בַּגַּלֶּרְיָה',
    targetTab: 'all',
  },
  {
    id: 'tip_unity_diversity',
    headline: 'כָּל אֶחָד מְיֻחָד!',
    text: 'רוֹצִים לְהָבִין לָמָּה אַחְדוּת וְכָבוֹד לַשּׁוֹנוּת כָּל כָּךְ חֲשׁוּבִים? כָּל הַתְּשׁוּבוֹת בַּמִּלּוֹן!',
    ctaLabel: 'לִלְמֹד בַּמִּלּוֹן',
    targetTab: 'glossary',
  },
];

/**
 * Pure selector returning the next rotating Prophet comic tip index.
 */
export function pickNextProphetTip(currentIndex: number): {
  index: number;
  tip: ProphetSourceTip;
} {
  const len = PROPHET_SOURCE_TIPS.length;
  const nextIdx = ((currentIndex % len) + len) % len;
  return { index: nextIdx, tip: PROPHET_SOURCE_TIPS[nextIdx] };
}

/**
 * Pure helper detecting static hosts (e.g., GitHub Pages) where `/api/tts` is absent
 * so the client falls back cleanly to browser SpeechSynthesis with zero 404 logs.
 */
export function isStaticNoBackendHost(hostname: string): boolean {
  const h = hostname.trim().toLowerCase();
  return h.endsWith('.github.io') || h === 'github.io';
}
