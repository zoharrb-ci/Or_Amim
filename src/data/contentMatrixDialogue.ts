import { DIALOGUE_CARDS } from './content';
import type {
  MatrixDialogueItem,
  PlaceId,
  UniversalIdeaId,
} from './contentMatrixTypes';

const TEMPLE_DIALOGUE_META: Record<
  string,
  {
    ideas: UniversalIdeaId[];
    placeId: PlaceId;
    tagAr: string;
    tagEn: string;
    titleAr: string;
    titleEn: string;
    citeAr: string;
    citeEn: string;
    storyAr: string;
    storyEn: string;
    storyHeExp: string;
    qAr: string;
    qEn: string;
    qHeExp: string;
  }
> = {
  dc_center: {
    ideas: ['hospitality', 'peace_unity'],
    placeId: 'temple_mount',
    tagAr: 'بوابة الافتتاح',
    tagEn: 'Opening Gate',
    titleAr: 'بيت المقدس — البيت المشترك',
    titleEn: 'The Temple — A Shared Home',
    citeAr: 'ذكريات من القدس',
    citeEn: 'Once in Jerusalem',
    storyAr: 'جاءت عائلات من كل أنحاء البلاد لتلتقي وتفرح معاً في مكان واحد.',
    storyEn: 'Families traveled from across the land to meet, share stories, and celebrate together.',
    storyHeExp: 'בית המקדש שימש מוקד עלייה לרגל ומפגש שבו שבטים וקבוצות שונות חלקו מרחב ציבורי משותף.',
    qAr: 'ما الذي يجعل صفّنا يشعر كبيت دافئ للجميع؟',
    qEn: 'What helps our classroom feel like a welcoming home for everyone?',
    qHeExp: 'אילו כללי אירוח והכלה הופכים מרחב ציבורי למקום שכולם מרגישים בו שייכים?',
  },
  dc_ground: {
    ideas: ['inner_stillness', 'dialogue_balance'],
    placeId: 'temple_mount',
    tagAr: 'بوابة 1 · حجر الأساس',
    tagEn: 'Gate 1 · Foundation Stone',
    titleAr: 'نتوقف قبل أن نغضب',
    titleEn: 'Pause Before Reacting',
    citeAr: 'التوقف والتنفس',
    citeEn: 'Hands & Breath Check',
    storyAr: 'عندما نشعر بالغضب — نتوقف، نثبّت أقدامنا على الأرض، ونأخذ نفساً هادئاً.',
    storyEn: 'When feelings run high, pause, plant your feet on the ground, and take a slow breath.',
    storyHeExp: 'עמידה יציבה ונשימה מודעת לפני תגובה מונעות הסלמה ומפנות מקום להקשבה ולבחירה שקולה.',
    qAr: 'ما الفرق بين الرد بغضب وبين التوقف والكلام بهدوء؟',
    qEn: 'What is the difference between reacting in anger and pausing to speak calmly?',
    qHeExp: 'כיצד עצירה קצרה משנה את איכות השיח כשעולים נושאים רגישים או חילוקי דעות?',
  },
  dc_choshen: {
    ideas: ['diversity', 'peace_unity'],
    placeId: 'temple_mount',
    tagAr: 'بوابة 2 · الصدرية',
    tagEn: 'Gate 2 · The Choshen',
    titleAr: '12 حجراً مختلفاً',
    titleEn: '12 Different Stones',
    citeAr: 'على قلب الكاهن الأعظم',
    citeEn: 'Over the Heart',
    storyAr: 'كل حجر بلون مختلف — ولا يقول حجر للآخر «أنت لا تنتمي إلى هنا».',
    storyEn: 'Each stone shines in its own color — no stone ever tells another it does not belong.',
    storyHeExp: 'שיבוץ אבנים שונות בחושן אחד מדגים שייכות שאינה דורשת אחידות ומכבדת את צבעו הייחודי של כל שבט.',
    qAr: 'لماذا سيكون مملاً لو كان الجميع متشابهين تماماً؟',
    qEn: 'Why would life be dull if everyone looked and thought the exact same way?',
    qHeExp: 'כיצד מבדילים בין „אחדות” לבין „אחידות” בכיתה ובחברה מגוונת?',
  },
  dc_maamadot: {
    ideas: ['dialogue_balance', 'covenant_trust'],
    placeId: 'temple_mount',
    tagAr: 'بوابة 3 · فرق الخدمة',
    tagEn: 'Gate 3 · Shared Roles',
    titleAr: 'نعمل معاً',
    titleEn: 'Working Together',
    citeAr: 'كهنة ولاويون وكل الناس',
    citeEn: 'Many Teams, One Purpose',
    storyAr: 'الجميع مهم — من يقود في المقدمة ومن يساعد بهدوء.',
    storyEn: 'Everyone matters — both the person leading in front and the friend helping quietly.',
    storyHeExp: 'מנגנון המעמדות חיבר מנהיגים, אמנים ונציגי עם בחלוקת תפקידים משותפת ואחריות הדדית.',
    qAr: 'كيف نشعر عندما نمنح كل شخص دوراً مهماً؟',
    qEn: 'How does it feel when everyone is given a real role to contribute?',
    qHeExp: 'איזה תפקיד שקט או מאחורי הקלעים חשוב לכם להוקיר יותר בקבוצה שלכם?',
  },
  dc_eged: {
    ideas: ['light_wisdom', 'peace_unity'],
    placeId: 'temple_mount',
    tagAr: 'بوابة 4 · المنورة',
    tagEn: 'Gate 4 · Seven-Branched Menorah',
    titleAr: 'نور السلام',
    titleEn: 'Light of Peace',
    citeAr: 'قليل من النور يبدّد كثيراً من الظلام',
    citeEn: 'A Little Light Goes Far',
    storyAr: 'كل شعلة تضيف دفئاً، وكلمة طيبة واحدة تساوي الكثير.',
    storyEn: 'Each branch adds warm light, and one kind word can brighten a whole room.',
    qAr: 'أي نور أستطيع أن أحمله غداً صباحاً إلى الصف؟',
    qEn: 'What kind light can I bring into class tomorrow morning?',
    storyHeExp: 'אור המנורה משמש דימוי לתרומה האישית של כל אחד — מילה טובה, הקשבה ומעשה של חסד — לאקלים של שלום.',
    qHeExp: 'איזו יוזמה קטנה של אור והוגנות תוכל לשנות את האווירה בקהילה או בכיתה?',
  },
};

const mappedTempleDialogue: MatrixDialogueItem[] = DIALOGUE_CARDS.map((card) => {
  const m = TEMPLE_DIALOGUE_META[card.id];
  return {
    id: card.id,
    communityId: 'judaism',
    universalIdeas: m?.ideas ?? ['peace_unity'],
    placeId: m?.placeId ?? 'temple_mount',
    tag: { he: card.tag, ar: m?.tagAr ?? card.tag, en: m?.tagEn ?? card.tag },
    title: { he: card.title, ar: m?.titleAr ?? card.title, en: m?.titleEn ?? card.title },
    sourceCite: { he: card.sourceCite, ar: m?.citeAr ?? card.sourceCite, en: m?.citeEn ?? card.sourceCite },
    story: {
      junior: { he: card.story, ar: m?.storyAr ?? card.story, en: m?.storyEn ?? card.story },
      explorer: { he: m?.storyHeExp ?? card.story, ar: m?.storyAr ?? card.story, en: m?.storyEn ?? card.story },
    },
    question: {
      junior: { he: card.question, ar: m?.qAr ?? card.question, en: m?.qEn ?? card.question },
      explorer: { he: m?.qHeExp ?? card.question, ar: m?.qAr ?? card.question, en: m?.qEn ?? card.question },
    },
    linkedSourceId: card.sourceId,
  };
});

/**
 * 12 new trilingual, age-adapted Dialogue Cards covering Islam, Christianity,
 * Druze (public values only), Bedouin, Circassian, and Bahá’í.
 */
const OTHER_COMMUNITIES_DIALOGUE: MatrixDialogueItem[] = [
  // Islam (2)
  {
    id: 'dc_isl_light',
    communityId: 'islam',
    universalIdeas: ['light_wisdom', 'inner_stillness'],
    placeId: 'dome_of_the_rock',
    tag: { he: 'מערב · כיפת הסלע', ar: 'غرب · قبة الصخرة', en: 'West · Dome of the Rock' },
    title: { he: 'אוֹר וּסְדָרִים בַּפְּסִיפָס', ar: 'النور والتناغم في الفسيفساء', en: 'Light & Pattern in Mosaic' },
    sourceCite: { he: 'אדריכלות ואור (691 לספירה)', ar: 'العمارة والنور (691 م)', en: 'Architecture & Light (691 CE)' },
    story: {
      junior: {
        he: 'אָמָּנִים סִדְּרוּ אֲלָפִים שֶׁל אֲרִיחִים קְטַנִּים כְּדֵי לְקַבֵּל אֶת אוֹר הַשֶּׁמֶשׁ בְּשֶׁקֶט.',
        ar: 'رتّب الفنانون آلاف القطع الصغيرة لتعكس نور الشمس بهدوء وجمال.',
        en: 'Artisans placed thousands of tiny tiles so sunlight reflects calmly across the walls.',
      },
      explorer: {
        he: 'כל אריח בכיפת הסלע קטן כשלעצמו, אך כשהאריחים מסודרים בכבוד ובאיזון הם יוצרים פסיפס מרהיב המתגלה באור.',
        ar: 'كل قطعة فسيفساء صغيرة بمفردها، لكنها بالتكامل والنظام تشكّل عملاً بديعاً يضيء في النور.',
        en: 'Each mosaic tile is small alone, yet balanced arrangement turns countless parts into radiant harmony.',
      },
    },
    question: {
      junior: {
        he: 'אֵיזֶה חֵלֶק קָטָן וּמְיֻחָד אַתֶּם מוֹסִיפִים לַפְּסִיפָס שֶׁל הַכִּתָּה?',
        ar: 'ما القطعة الصغيرة المميزة التي تضيفونها إلى فسيفساء الصف؟',
        en: 'What small, special piece do you add to your class mosaic?',
      },
      explorer: {
        he: 'כיצד דמיון בין פסיפס מתומן לחברה מגוונת עוזר לנו לראות יופי גם בשונות?',
        ar: 'كيف يساعدنا تشبيه الفسيفساء في رؤية الجمال داخل التنوع؟',
        en: 'How does the mosaic metaphor help us appreciate harmony inside difference?',
      },
    },
    linkedSourceId: 'isl_dome_of_rock_src',
  },
  {
    id: 'dc_isl_salam',
    communityId: 'islam',
    universalIdeas: ['hospitality', 'peace_unity'],
    placeId: 'dome_of_the_rock',
    tag: { he: 'מערב · שכנות וברכה', ar: 'غرب · الجيرة والتحية', en: 'West · Greeting & Peace' },
    title: { he: 'מִלָּה שֶׁל שָׁלוֹם בַּפֶּתַח', ar: 'كلمة سلام عند المدخل', en: 'A Word of Peace at the Door' },
    sourceCite: { he: 'סלאם · שלום · Peace', ar: 'سلام · شالوم · Peace', en: 'Salam · Shalom · Peace' },
    story: {
      junior: {
        he: 'כְּשֶׁפּוֹתְחִים דֶּלֶת לְשָׁכֵן אוֹמְרִים «סָלָאם» אוֹ «שָׁלוֹם». זֶה גּוֹרֵם לְהַרְגִּישׁ בָּטוּחַ.',
        ar: 'عندما نرحب بالجار نقول «سلام». هذه الكلمة تجعل الجميع يشعرون بالأمان.',
        en: 'When greeting a neighbor, saying “Salam” or “Shalom” helps everyone feel safe and welcome.',
      },
      explorer: {
        he: 'בערבית ובעברית, ברכת הפתיחה היומיומית מאחלת שלום — שורש לשוני משותף המזמין פתיחת לב לפני כל שיחה.',
        ar: 'في العربية والعبرية، تبدأ التحية اليومية بتمنّي السلام — جذر مشترك يفتح القلب قبل الحوار.',
        en: 'In both Arabic and Hebrew, the everyday greeting wishes peace — a shared root inviting trust before conversation begins.',
      },
    },
    question: {
      junior: {
        he: 'אֵיךְ מְבָרְכִים חָבֵר חָדָשׁ בַּבֹּקֶר כְּדֵי שֶׁיִּשְׂמַח?',
        ar: 'كيف نحيّي صديقاً جديداً في الصباح ليبتسم؟',
        en: 'How can you greet a new classmate in the morning so they feel glad?',
      },
      explorer: {
        he: 'מדוע מחוות פתיחה קטנות ודומות בין שפות מפחיתות ניכור במרחב ציבורי?',
        ar: 'لماذا تخفف التحيات المشتركة البسيطة من التباعد في الأماكن العامة؟',
        en: 'Why do small shared greetings lower distance between neighbors in public spaces?',
      },
    },
    linkedSourceId: 'isl_dome_of_rock_src',
  },

  // Christianity (2)
  {
    id: 'dc_chr_candle',
    communityId: 'christianity',
    universalIdeas: ['light_wisdom', 'peace_unity'],
    placeId: 'church_of_the_holy_sepulchre',
    tag: { he: 'מזרח · כנסיית הקבר', ar: 'شرق · كنيسة القيامة', en: 'East · Holy Sepulchre' },
    title: { he: 'אוֹר שֶׁל תִּקְוָה וְחֶמְלָה', ar: 'نور الأمل والرحمة', en: 'Light of Hope & Kindness' },
    sourceCite: { he: 'האולם העגול בירושלים (335 לספירה)', ar: 'الروتوندا في القدس (335 م)', en: 'The Rotunda (335 CE)' },
    story: {
      junior: {
        he: 'בְּתוֹךְ הָאוּלָם הֶעָגֹל מַדְלִיקִים נֵרוֹת קְטַנִּים. גַּם אִישׁ שֶׁעָצוּב מְקַבֵּל תִּקְוָה.',
        ar: 'داخل الروتوندا يضيء الناس شموعاً صغيرة لتنير القلب بالأمل والسكينة.',
        en: 'Inside the Rotunda, soft candles remind visitors of hope and gentle care.',
      },
      explorer: {
        he: 'אור הנרות בכנסיית הקבר מסמל תקווה שאינה כבית וחמלה כלפי כל אדם, גם ברגעים של אי־ודאות.',
        ar: 'يرمز ضوء الشموع في كنيسة القيامة إلى الأمل الدائم والرحمة نحو الآخرين في كل الأوقات.',
        en: 'Glowing lamps in the Rotunda symbolize enduring hope and compassion even in uncertain times.',
      },
    },
    question: {
      junior: {
        he: 'מָה נוֹתֵן לָכֶם תִּקְוָה כְּשֶׁיֵּשׁ יוֹם קָשֶׁה?',
        ar: 'ما الذي يمنحكم الأمل عندما يكون اليوم صعباً؟',
        en: 'What gives you hope on a hard day?',
      },
      explorer: {
        he: 'אילו מחוות יומיומיות משדרות חמלה ותקווה לאחרים בסביבתכם?',
        ar: 'ما المبادرات اليومية التي تبعث الأمل والرحمة حولكم؟',
        en: 'Which everyday actions bring calm hope to people around you?',
      },
    },
    linkedSourceId: 'chr_sepulchre_src',
  },
  {
    id: 'dc_chr_status_quo',
    communityId: 'christianity',
    universalIdeas: ['dialogue_balance', 'covenant_trust'],
    placeId: 'church_of_the_holy_sepulchre',
    tag: { he: 'מזרח · שמירת הסדר הקיים', ar: 'شرق · الوضع القائم', en: 'East · Status Quo' },
    title: { he: 'כְּלָלִים מְשֻׁתָּפִים לְשָׁמְרַת הַשָּׁלוֹם', ar: 'قواعد مشتركة لحفظ السلام', en: 'Shared Rules for Peace' },
    sourceCite: { he: 'הסדרי שמירת הסדר הקיים (1852)', ar: 'ترتيبات الوضع القائم (1852)', en: 'Status Quo Agreements (1852)' },
    story: {
      junior: {
        he: 'כַּמָּה קְבוּצוֹת חוֹלְקוֹת בַּיִת חָשׁוּב אֶחָד. כְּדֵי לֹא לָרִיב הֵן קוֹבְעוֹת זְמַנִּים בְּשָׁלוֹם.',
        ar: 'تشترك عدة جماعات في مكان واحد مهم، وتتفق على أوقات وأدوار بسلام.',
        en: 'Several communities share one sacred place by agreeing on fair times and clear rules.',
      },
      explorer: {
        he: 'הסדרי שמירת הסדר הקיים ממחישים כיצד שמירה על כללים מוסכמים מאפשרת למסורות שונות לחלוק מרחב אחד לאורך מאות שנים.',
        ar: 'تُظهر ترتيبات الوضع القائم كيف يسمح احترام القواعد المشتركة بتعايش الجماعات في مكان واحد عبر القرون.',
        en: 'Status Quo stewardship shows how honoring clear agreements enables distinct groups to share one space for centuries.',
      },
    },
    question: {
      junior: {
        he: 'אֵיזֶה כְּלַל הַגְנָה אוֹ תּוֹרָנוּת עוֹזֵר בַּחֲצַר הַבֵּית סֵפֶר?',
        ar: 'أي قاعدة أو دور يساعدنا في اللعب بسلام في ساحة المدرسة؟',
        en: 'What fair-turn rule helps everyone play peacefully in the schoolyard?',
      },
      explorer: {
        he: 'מה קורה לאמון כשכולם מכבדים הסכם משותף לעומת כשצד אחד מנסה לשנותו לבדו?',
        ar: 'ماذا يحدث للثقة حين نحترم الاتفاق المشترك مقارنة بتغييره منفرداً؟',
        en: 'How does trust grow when groups keep shared agreements instead of changing them alone?',
      },
    },
    linkedSourceId: 'chr_sepulchre_src',
  },

  // Druze (2 — PUBLIC VALUES ONLY)
  {
    id: 'dc_drz_hospitality',
    communityId: 'druze',
    universalIdeas: ['hospitality', 'covenant_trust'],
    placeId: 'nabi_shuayb',
    tag: { he: 'דרום · מקאם נבי שועייב', ar: 'جنوب · مقام النبي شعيب', en: 'South · Maqam Nabi Shu’ayb' },
    title: { he: 'שָׁרָשִׁים שֶׁל אֱמֶת וְאֵירוּחַ', ar: 'جذور الصدق والضيافة', en: 'Roots of Truth & Hospitality' },
    sourceCite: { he: 'עץ הזית וחצר האירוח בגליל', ar: 'شجرة الزيتون وباحة الضيافة', en: 'Olive Tree & Public Courtyard' },
    story: {
      junior: {
        he: 'בֶּחָצֵר הַגְּדוֹלָה עוֹמֵד עֵץ זַיִת עַתִּיק. אוֹרְחִים מִתְקַבְּלִים בְּכָבוֹד, שֶׁקֶט וְאֱמֶת.',
        ar: 'في الساحة العامة شجرة زيتون عريقة. يُستقبل الزوار باحترام وهدوء وصدق.',
        en: 'In the sunlit courtyard stands an old olive tree. Visitors are greeted with kindness, quiet, and honesty.',
      },
      explorer: {
        he: 'במסורת הציבורית של העדה הדרוזית, עץ הזית וחצר האירוח בגליל מסמלים שורשים עמוקים, נאמנות לחברים וקבלת פנים מכובדת.',
        ar: 'في التراث العام للموحدين الدروز، ترمز شجرة الزيتون وساحة الضيافة إلى الأصالة والوفاء وحسن الاستقبال.',
        en: 'Public Druze heritage highlights the olive tree and welcoming courtyard as emblems of rootedness, loyalty, and dignified care.',
      },
    },
    question: {
      junior: {
        he: 'מָה אוֹמְרִים לְחָבֵר כְּדֵי לְהַרְאוֹת לוֹ שֶׁמְּכַבְּדִים אֶת הַפְּרָטִיּוּת שֶׁלּוֹ?',
        ar: 'كيف نظهر لصديقنا أننا نحترم خصوصيته وهدوءه؟',
        en: 'How can you show a friend you respect their privacy and feelings?',
      },
      explorer: {
        he: 'מדוע סקרנות אמיתית תמיד מכבדת גם את הגבול שקהילה בוחרת לשמור לעצמה?',
        ar: 'لماذا يحترم الفضول الصادق الحدود التي تختار الجماعة الحفاظ عليها؟',
        en: 'Why does genuine curiosity always respect the boundaries a community keeps private?',
      },
    },
    linkedSourceId: 'drz_nabi_shuayb_src',
  },
  {
    id: 'dc_drz_colors',
    communityId: 'druze',
    universalIdeas: ['diversity', 'peace_unity'],
    placeId: 'nabi_shuayb',
    tag: { he: 'דרום · ערבות הדדית', ar: 'جنوب · التكافل', en: 'South · Five-Color Emblem' },
    title: { he: 'חֲמִשָּׁה צְבָעִים — בְּיַחַד בְּאִזּוּן', ar: 'خمسة ألوان — معاً بتوازن', en: 'Five Colors in Balance' },
    sourceCite: { he: 'הסמל הציבורי של חמשת הצבעים', ar: 'شعار الألوان الخمسة العام', en: 'Public Five-Color Emblem' },
    story: {
      junior: {
        he: 'יָרֹק, אָדֹם, צָהֹב, כָּחֹל וְלָבָן יַחַד עַל דֶּגֶל אֶחָד — כָּל צֶבַע חָשׁוּב בַּקְּבוּצָה.',
        ar: 'الأخضر والأحمر والأصفر والأزرق والأبيض معاً — لكل لون دوره المهم.',
        en: 'Green, red, yellow, blue, and white share one emblem — each color has its place.',
      },
      explorer: {
        he: 'דגל חמשת הצבעים הגלוי משקף איזון מוסרי וערבות הדדית: כאשר כוח אחד אינו דורס את האחר נוצרת יציבות.',
        ar: 'يعكس علم الألوان الخمسة العام الانسجام الأخلاقي والتكافل حين تحترم كل قيمة الأخرى.',
        en: 'The public five-color emblem reflects moral harmony where no value overwhelms the others.',
      },
    },
    question: {
      junior: {
        he: 'לָמָּה כֵּיף שֶׁבְּקְבוּצָה אַחַת יֵשׁ הַרְבֵּה כִּשְׁרוֹנוֹת וְצְבָעִים?',
        ar: 'لماذا يصبح الفريق أجمل حين يضم مواهب متنوعة؟',
        en: 'Why is a team better when everyone brings a different strength?',
      },
      explorer: {
        he: 'אילו ערכים צריכים להתקיים יחד כדי לשמור על ערבות הדדית בקהילה?',
        ar: 'ما القيم التي يجب أن تتكامل معاً لحفظ التكافل داخل المجتمع؟',
        en: 'Which values must balance one another to keep a community supportive?',
      },
    },
    linkedSourceId: 'drz_nabi_shuayb_src',
  },

  // Bedouin (2)
  {
    id: 'dc_bed_tent',
    communityId: 'bedouin',
    universalIdeas: ['hospitality', 'dialogue_balance'],
    placeId: 'negev',
    tag: { he: 'הנגב · אוהל אירוח', ar: 'النقب · بيت الضيافة', en: 'Negev · Hospitality Tent' },
    title: { he: 'כּוֹס קָפֶה וְהַקְשָׁבָה בַּמִּדְבָּר', ar: 'فنجان قهوة وإصغاء في الصحراء', en: 'A Cup of Coffee & Listening' },
    sourceCite: { he: 'מסורת הדלה והאירוח בנגב', ar: 'تراث الدلّة والضيافة', en: 'Negev Dallah Tradition' },
    story: {
      junior: {
        he: 'בַּמִּדְבָּר הַחַם פּוֹתְחִים אוֹהֶל לְכָל עוֹבֵר אֹרַח. קֹדֶם נוֹתְנִים מַיִם וְקָפֶה, וְאָז שׁוֹאֲלִים שְׁאֵלוֹת.',
        ar: 'في الصحراء يفتح البيت لكل عابر. يُقدّم له الماء والقهوة أولاً ثم يدور الحديث.',
        en: 'In the desert, guests are greeted with shade and coffee first — questions come only after rest.',
      },
      explorer: {
        he: 'מסורת האירוח הבדואית מלמדת כי כבוד לאדם מתחיל במתן ביטחון, שתיית קפה משותפת והקשבה ללא חיפזון.',
        ar: 'تعلّمنا الضيافة البدوية أن احترام الإنسان يبدأ بالأمان والترحيب والإصغاء المتأني.',
        en: 'Bedouin hospitality teaches that honoring another person starts with safety, welcome, and unhurried listening.',
      },
    },
    question: {
      junior: {
        he: 'אֵיךְ מְזַמְּנִים יֶלֶד שֶׁיּוֹשֵׁב לְבַד בַּהַפְסָקָה לָבוֹא וּלְשַׂחֵק?',
        ar: 'كيف ندعو زميلاً يجلس وحده في الاستراحة للعب معنا؟',
        en: 'How can you warmly invite someone sitting alone at recess?',
      },
      explorer: {
        he: 'מדוע סבלנות והאטת הקצב משנות את איכות השיחה עם אדם זר?',
        ar: 'لماذا يغيّر الصبر والهدوء جودة الحوار مع من لا نعرفه؟',
        en: 'Why does slowing down transform conversations with someone new?',
      },
    },
    linkedSourceId: 'bed_hospitality_src',
  },
  {
    id: 'dc_bed_sulha',
    communityId: 'bedouin',
    universalIdeas: ['peace_unity', 'covenant_trust'],
    placeId: 'negev',
    tag: { he: 'הנגב · סולחה וגישור', ar: 'النقب · الصلحة والوساطة', en: 'Negev · Reconciliation' },
    title: { he: 'לְגַשֵּׁר בִּמְקוֹם לְהַמְשִׁיךְ רִיב', ar: 'الوساطة بدل استمرار الخلاف', en: 'Bridging Instead of Arguing' },
    sourceCite: { he: 'מסורת יישוב מחלוקות בכבוד', ar: 'تقاليد إصلاح ذات البين', en: 'Traditional Mediation' },
    story: {
      junior: {
        he: 'גַּם חֲבֵרִים טוֹבִים רָבִים לִפְעָמִים. שׁוֹלְחִים אָדָם שָׁקֵט שֶׁיַּעֲזֹר לְכֻלָּם לְהַקְשִׁיב.',
        ar: 'حتى الأصدقاء يختلفون أحياناً. يساعد وسيط هادئ الجميع على الإصغاء والمصالحة.',
        en: 'Even good friends disagree sometimes. A calm helper listens to both sides to restore peace.',
      },
      explorer: {
        he: 'הסולחה המכובדת מדגישה פתרון קהילתי השומר על כבוד שני הצדדים ומאפשר חזרה לחיים משותפים.',
        ar: 'تبرز الصلحة قيمة الحل المجتمعي الذي يحفظ كرامة الطرفين ويعيد الود.',
        en: 'Community reconciliation safeguards dignity on both sides so neighbors can move forward.',
      },
    },
    question: {
      junior: {
        he: 'מָה הַמִּשְׁפָּט הָרִאשׁוֹן שֶׁעוֹזֵר לְהַשְׁלִים אַחֲרֵי מְרִיבָה?',
        ar: 'ما الجملة الأولى التي تساعد على المصالحة بعد خلاف؟',
        en: 'What first sentence helps friends make peace after a disagreement?',
      },
      explorer: {
        he: 'מה ההבדל בין „לנצח בוויכוח” לבין „להצליח להשלים בכבוד”?',
        ar: 'ما الفرق بين «الفوز بالجدال» و«المصالحة بكرامة»؟',
        en: 'What separates “winning an argument” from “making peace with dignity”?',
      },
    },
    linkedSourceId: 'bed_hospitality_src',
  },

  // Circassian (2)
  {
    id: 'dc_cir_khabze',
    communityId: 'circassian',
    universalIdeas: ['covenant_trust', 'inner_stillness'],
    placeId: 'galilee',
    tag: { he: 'גליל · אדיגה חאבזה', ar: 'الجليل · أديغة خابزة', en: 'Galilee · Adyghe Khabze' },
    title: { he: 'שׁוֹמְרִים עַל אִפּוּק וְעַל כָּבוֹד', ar: 'حفظ ضبط النفس والاحترام', en: 'Calm Restraint & Courtesy' },
    sourceCite: { he: 'כפר כמא (1878) וריחאניה', ar: 'كفر كما (1878) والريحانية', en: 'Kfar Kama (1878) & Rehaniya' },
    story: {
      junior: {
        he: 'בְּתַרְבּוּת הַצֶּ׳רְקֶסִית לוֹמְדִים לָתֵת כָּבוֹד לִזְקֵנִים וּלְדַבֵּר בְּשֶׁקֶט גַּם כְּשֶׁקָּשֶׁה.',
        ar: 'في التراث الشركسي نتعلم احترام الكبار والتحدث بهدوء ولطف.',
        en: 'Circassian tradition teaches respecting elders and speaking calmly even when upset.',
      },
      explorer: {
        he: 'כללי הכבוד של האדיגה חאבזה רואים באיפוק ובנימוס לא חולשה אלא ביטוי של שליטה עצמית, אומץ ודאגה לאחר.',
        ar: 'يرى قانون أديغة خابزة أن ضبط النفس والأدب علامة قوة وشجاعة واحترام للآخرين.',
        en: 'Adyghe Khabze views restraint and courtesy not as weakness, but as self-mastery and courage.',
      },
    },
    question: {
      junior: {
        he: 'אֵיךְ מְרַגִּיעִים אֶת הַקּוֹל כְּשֶׁמִּישֶׁהוּ מַכְעִיס?',
        ar: 'كيف نحافظ على هدوء صوتنا عندما يغضبنا أحد؟',
        en: 'How do you keep your voice calm when someone bothers you?',
      },
      explorer: {
        he: 'כיצד כבוד למבוגרים ואיפוק משנים את האקלים בקהילה צפופה?',
        ar: 'كيف يؤثر احترام الكبار وضبط النفس في مناخ المجتمع؟',
        en: 'How do elder respect and self-restraint shape trust inside a close-knit community?',
      },
    },
    linkedSourceId: 'cir_kfar_kama_src',
  },
  {
    id: 'dc_cir_heritage',
    communityId: 'circassian',
    universalIdeas: ['diversity', 'light_wisdom'],
    placeId: 'galilee',
    tag: { he: 'גליל · שפה ומורשת', ar: 'الجليل · اللغة والتراث', en: 'Galilee · Living Heritage' },
    title: { he: 'לִשְׁמֹר עַל שָׂפָה וְסִפּוּר', ar: 'حفظ اللغة والقصة', en: 'Keeping Language & Story Alive' },
    sourceCite: { he: 'השפה האדיגית בגליל', ar: 'اللغة الأديغية في الجليل', en: 'Adyghe Language in the Galilee' },
    story: {
      junior: {
        he: 'יְלָדִים בִּכְפַר כְּמָא לֹמְדִים שְׁלוֹשׁ שָׂפוֹת וְרִקּוּדִים עַתִּיקִים. כָּל מִלָּה הִיא אוֹצָר.',
        ar: 'يتعلم أطفال كفر كما لغات متعددة ورقصات تراثية. كل كلمة كنز.',
        en: 'Children in Kfar Kama learn multiple languages and folk dances — every word is a treasure.',
      },
      explorer: {
        he: 'שמירה על שפת האם לצד שפות המדינה מאפשרת לקהילה לחיות בגאווה בתוך חברה רב־תרבותית.',
        ar: 'يمكّن حفظ اللغة الأم إلى جانب اللغات الأخرى المجتمع من المشاركة بثقة في حياة متعددة الثقافات.',
        en: 'Preserving a mother tongue alongside shared languages lets a community thrive inside a diverse society.',
      },
    },
    question: {
      junior: {
        he: 'אֵיזֶה סִפּוּר אוֹ שִׁיר מֵהַמִּשְׁפָּחָה שֶׁלָּכֶם אַתֶּם אוֹהֲבִים בִּמְיֻחָד?',
        ar: 'ما القصة أو الأغنية العائلية التي تحبونها أكثر؟',
        en: 'Which family story or song do you love sharing most?',
      },
      explorer: {
        he: 'מדוע שימור שפה קטנה חשוב לאנושות כולה ולא רק לדובריה?',
        ar: 'لماذا يفيد حفظ اللغات الأقل انتشاراً الإنسانية جمعاء؟',
        en: 'Why does keeping heritage languages alive enrich everyone, not only their speakers?',
      },
    },
    linkedSourceId: 'cir_kfar_kama_src',
  },

  // Bahá’í (2)
  {
    id: 'dc_bah_garden',
    communityId: 'bahai',
    universalIdeas: ['inner_stillness', 'peace_unity'],
    placeId: 'haifa_acre',
    tag: { he: 'חיפה ועכו · גני שלום', ar: 'حيفا وعكا · حدائق السلام', en: 'Haifa & Acre · Gardens' },
    title: { he: 'גַּן אֶחָד, הַרְבֵּה פְּרָחִים', ar: 'حديقة واحدة وزهور كثيرة', en: 'One Garden, Many Flowers' },
    sourceCite: { he: 'המרכז הבהאי (חיפה ועכו)', ar: 'المركز البهائي (حيفا وعكا)', en: 'Terraced Gardens (Haifa & Acre)' },
    story: {
      junior: {
        he: 'דַּמְיְנוּ גַּן שֶׁכָּל הַפְּרָחִים בּוֹ אֲדֻמִּים. מָה יָפֶה יוֹתֵר? גַּן עִם הַרְבֵּה צְבָעִים!',
        ar: 'تخيّل حديقة بلون واحد فقط. كم هي أجمل حين تتلوّن بأزهار مختلفة!',
        en: 'Imagine a garden with only one flower color. How much brighter is a garden full of colors!',
      },
      explorer: {
        he: 'דימוי „הפרחים בגן אחד” מדגיש כי שונות תרבותית ודתית אינה מקור לפילוג אלא ליופי ולצמיחה משותפת.',
        ar: 'يوضّح تشبيه «الأزهار في حديقة واحدة» أن التنوع مصدر جمال وغنى لا تفرقة.',
        en: 'The “flowers of one garden” image views cultural diversity as beauty and growth rather than division.',
      },
    },
    question: {
      junior: {
        he: 'אֵיזֶה „פֶּרַח” אוֹ תְּכוּנָה טוֹבָה אַתֶּם מְבִיאִים לַגַּן הַמְּשֻׁתָּף?',
        ar: 'أي «زهرة» أو صفة جميلة تضيفونها إلى حديقتنا المشتركة؟',
        en: 'Which “flower” or kind quality do you bring to our shared garden?',
      },
      explorer: {
        he: 'איזה טיפוח יומיומי נדרש כדי שגן אנושי מגוון ימשיך לפרוח?',
        ar: 'ما العناية اليومية المطلوبة لتظل حديقة التنوع مزهرة؟',
        en: 'What daily care keeps a diverse human garden flourishing?',
      },
    },
    linkedSourceId: 'bah_gardens_src',
  },
  {
    id: 'dc_bah_consultation',
    communityId: 'bahai',
    universalIdeas: ['dialogue_balance', 'light_wisdom'],
    placeId: 'haifa_acre',
    tag: { he: 'חיפה ועכו · התייעצות', ar: 'حيفا وعكا · التشاور', en: 'Haifa & Acre · Consultation' },
    title: { he: 'חוֹקְרִים וּמַקְשִׁיבִים יַחַד', ar: 'نفكر ونستشير معاً', en: 'Thinking & Consulting Together' },
    sourceCite: { he: 'עקרון ההתייעצות הבהאי', ar: 'مبدأ التشاور البهائي', en: 'Principle of Consultation' },
    story: {
      junior: {
        he: 'כְּשֶׁיֵּשׁ שְׁאֵלָה, כָּל אֶחָד מַצִּיעַ רַעְיוֹן בְּשֶׁקֶט. בַּסּוֹף בּוֹחֲרִים יַחַד אֶת הַפִּתְרוֹן הֲכִי טוֹב.',
        ar: 'عندما يطرح سؤال، يقدم كل واحد فكرة بهدوء ثم نختار الحل الأفضل معاً.',
        en: 'When facing a problem, everyone shares an idea calmly, then the group picks the wisest path.',
      },
      explorer: {
        he: 'התייעצות בונה מבקשת לשים רעיונות במרכז ולהיפרד מן הגאווה: ברגע שרעיון נאמר, הוא שייך לקבוצה כולה.',
        ar: 'يضع التشاور البنّاء الأفكار في المركز بعيداً عن التعصب للرأي الشخصي.',
        en: 'Constructive consultation treats ideas as shared gifts belonging to the whole group once voiced.',
      },
    },
    question: {
      junior: {
        he: 'אֵיךְ מַרְגִּישִׁים כְּשֶׁמַּקְשִׁיבִים לָרַעְיוֹן שֶׁלָּנוּ עַד הַסּוֹף?',
        ar: 'كيف نشعر عندما يصغي الآخرون لفكرتنا حتى النهاية؟',
        en: 'How does it feel when your friends listen to your idea all the way to the end?',
      },
      explorer: {
        he: 'כמה קל או קשה לשחרר רעיון אישי לטובת רעיון קבוצתי טוב יותר?',
        ar: 'ما مدى سهولة تقبّل فكرة جماعية أفضل من فكرتنا الخاصة؟',
        en: 'How can a group let go of personal ego to welcome a better shared solution?',
      },
    },
    linkedSourceId: 'bah_gardens_src',
  },
];

export const UNIFIED_DIALOGUE_CARDS: MatrixDialogueItem[] = [
  ...mappedTempleDialogue,
  ...OTHER_COMMUNITIES_DIALOGUE,
];
