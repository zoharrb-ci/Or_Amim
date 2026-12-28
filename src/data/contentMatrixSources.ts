import bahaiGardensImg from '../assets/images/hub_bahai_gardens_1797890491769.jpg';
import bedouinHospitalityImg from '../assets/images/hub_bedouin_hospitality_1797890490031.jpg';
import christianSepulchreImg from '../assets/images/hub_christian_sepulchre_1797890489565.jpg';
import circassianGalileeImg from '../assets/images/hub_circassian_galilee_1797890491008.jpg';
import druzeCourtyardImg from '../assets/images/hub_druze_courtyard_1797890489322.jpg';
import islamDomeRockImg from '../assets/images/hub_islam_dome_rock_1797890489522.jpg';
import { HISTORICAL_SOURCES } from './content';
import type {
  HallCommunityId,
  MatrixSourceItem,
  PlaceId,
  UniversalIdeaId,
} from './contentMatrixTypes';
import { GLOSSARY_ITEMS } from './glossary';

export const COMMUNITY_ILLUSTRATIONS: Record<HallCommunityId, string> = {
  judaism: `${import.meta.env.BASE_URL}assets/aistudio/temple_c18c5e1f.jpg`,
  islam: islamDomeRockImg,
  christianity: christianSepulchreImg,
  druze: druzeCourtyardImg,
  bedouin: bedouinHospitalityImg,
  circassian: circassianGalileeImg,
  bahai: bahaiGardensImg,
};

const TEMPLE_SOURCE_META: Record<
  string,
  {
    ideas: UniversalIdeaId[];
    placeId: PlaceId;
    titleAr: string;
    titleEn: string;
    subAr: string;
    subEn: string;
    descArJunior: string;
    descArExplorer: string;
    descEnJunior: string;
    descEnExplorer: string;
    descHeExplorer: string;
    noteAr: string;
    noteEn: string;
    tagAr: string;
    tagEn: string;
  }
> = {
  temple_facade: {
    ideas: ['peace_unity', 'hospitality'],
    placeId: 'temple_mount',
    titleAr: 'واجهة الهيكل الثاني',
    titleEn: 'Second Temple Facade',
    subAr: 'نموذج متحف إسرائيل',
    subEn: 'Israel Museum Model',
    descArJunior: 'بوابة واسعة من الحجر الأبيض والذهب. ترحب بالجميع ليلتقوا معاً.',
    descArExplorer: 'واجهة معمارية من الحجر الجيري الأبيض والذهب، ترمز للقاء الجامع والذاكرة التاريخية.',
    descEnJunior: 'A wide white stone and gold gate. It welcomes people to gather together.',
    descEnExplorer: 'A monumental limestone and gold facade symbolizing communal gathering and shared heritage.',
    descHeExplorer: 'חזית מאבן ירושלמית וזהב ששימשה מוקד עלייה לרגל ומפגש ציבורי רחב בירושלים העתיקה.',
    noteAr: 'ابحث في العالم عن العمودين الذهبيين وصدرية الحوشن.',
    noteEn: 'Look for the two golden pillars and the Choshen emblem.',
    tagAr: 'جبل الموريا',
    tagEn: 'Mount Moriah',
  },
  high_priest: {
    ideas: ['diversity', 'covenant_trust'],
    placeId: 'temple_mount',
    titleAr: 'رداء الكاهن الأعظم',
    titleEn: 'High Priest’s Vestments',
    subAr: 'ثمانية أثواب خاصة',
    subEn: 'Eight Sacred Garments',
    descArJunior: 'على قلب الكاهن صدرية فيها 12 حجراً ملوناً. كل حجر يذكرنا أن كل طفل مهم.',
    descArExplorer: 'تُظهر الصدرية ذات الاثني عشر حجراً فكرة حمل تنوّع القبائل والمجتمع معاً بمسؤولية.',
    descEnJunior: 'On his heart rests a breastplate with 12 bright stones. Each stone matters.',
    descEnExplorer: 'The twelve-stone Choshen expresses carrying diverse communities together on the heart.',
    descHeExplorer: 'חושן המשפט שעל לב הכהן הגדול מדגיש את הרעיון של ייצוג מגוון קהילות באחריות אחת.',
    noteAr: 'الصدرية على القلب تذكير بالمحبة والقبول.',
    noteEn: 'Resting over the heart reminds us to welcome everyone.',
    tagAr: 'بوابة 2',
    tagEn: 'Gate 2',
  },
  choshen_stones: {
    ideas: ['diversity', 'peace_unity'],
    placeId: 'temple_mount',
    titleAr: 'أحجار الصدرية الـ12',
    titleEn: 'The 12 Choshen Stones',
    subAr: '4 صفوف × 3 أعمدة',
    subEn: '4 Rows × 3 Columns',
    descArJunior: 'كل حجر بلون مختلف واسم مختلف. معاً يصبحون لوحة جميلة واحدة.',
    descArExplorer: 'تجمع الاثنا عشر حجراً ألواناً وأسماءً متمايزة ضمن إطار ذهبي متكامل واحد.',
    descEnJunior: 'Each stone has its own color and name. Together they make one whole frame.',
    descEnExplorer: 'Twelve distinct stones preserve unique colors and identities inside one shared setting.',
    descHeExplorer: '12 אבנים נפרדות בשיבוץ אחד משמשות משל לכך שאחדות אמיתית שומרת על הייחוד של כל פרט.',
    noteAr: 'كل محطة تضيف مفتاحاً إلى شريط التقدم.',
    noteEn: 'Each station adds a token to your progress bar.',
    tagAr: 'بوابة 2 والختام',
    tagEn: 'Gate 2 & Finale',
  },
  golden_menorah: {
    ideas: ['light_wisdom', 'peace_unity'],
    placeId: 'temple_mount',
    titleAr: 'المنورة الذهبية',
    titleEn: 'The Golden Menorah',
    subAr: 'سبعة فروع من النور',
    subEn: 'Seven Branches of Light',
    descArJunior: 'سبعة فروع تخرج من جذع واحد. كل كلمة طيبة تضيف نوراً جديداً.',
    descArExplorer: 'ترمز المنورة ذات السبعة فروع إلى الحكمة واليقظة وتكامل الأصوات نحو النور.',
    descEnJunior: 'Seven branches grow from one stem. Each kind word adds warm light.',
    descEnExplorer: 'The seven-branched Menorah symbolizes wisdom, vigilance, and light shared from a common root.',
    descHeExplorer: 'מנורת שבעת הקנים צומחת מגזע אחד ומסמלת אור, חכמה ורציפות של דורות בירושלים.',
    noteAr: 'كل كلمة لطيفة تشبه شعلة جديدة.',
    noteEn: 'Every kind word adds another steady flame.',
    tagAr: 'بوابة 4',
    tagEn: 'Gate 4',
  },
  knesset_menorah: {
    ideas: ['peace_unity', 'light_wisdom'],
    placeId: 'temple_mount',
    titleAr: 'منورة الكنيست',
    titleEn: 'The Knesset Menorah',
    subAr: 'رمز عبر الأجيال في القدس',
    subEn: 'Living Symbol in Jerusalem',
    descArJunior: 'مكتوب عليها: ليس بالقوة بل بالروح والحكمة والاحترام.',
    descArExplorer: 'نحت تاريخي في القدس يؤكد قيمة الروح والحكمة بدلاً من العنف والقوة.',
    descEnJunior: 'It reminds us: not by force, but by wisdom, kindness, and spirit.',
    descEnExplorer: 'A modern Jerusalem landmark highlighting spirit, wisdom, and peace over force.',
    descHeExplorer: 'ציטוט מנבואת זכריה („לא בחיל ולא בכוח”) מדגיש פתרון מחלוקות בחכמה ובשלום.',
    noteAr: 'رمز للسلام والأمل حتى اليوم.',
    noteEn: 'A symbol of peace and wisdom alive today.',
    tagAr: 'بوابة 4',
    tagEn: 'Gate 4',
  },
  tiferet_plan: {
    ideas: ['inner_stillness', 'hospitality'],
    placeId: 'temple_mount',
    titleAr: 'باحات الهيكل',
    titleEn: 'Temple Courtyards Plan',
    subAr: 'مخطط تاريخي',
    subEn: 'Historical Diagram',
    descArJunior: 'ترى الدرج والحوض في الباحة الخارجية. في الوسط يوجد مكان هادئ.',
    descArExplorer: 'يعرض المخطط التدرج بين الساحات الخارجية وحوض التطهير والقدس الداخلي.',
    descEnJunior: 'See the steps and outdoor water basin. Inside is a quiet center.',
    descEnExplorer: 'The diagram maps the progression from open gathering courtyards to the quiet inner core.',
    descHeExplorer: 'התרשים ממחיש את ההדרגה מהחצרות הציבוריות והכיור שבחוץ אל המרכז השקט שבלב המבנה.',
    noteAr: 'التوقف قبل الرد هو سر البوابة الأولى.',
    noteEn: 'Pausing before reacting is the secret of Gate 1.',
    tagAr: 'بوابة 1',
    tagEn: 'Gate 1',
  },
  gates_plan: {
    ideas: ['dialogue_balance', 'peace_unity'],
    placeId: 'temple_mount',
    titleAr: 'أبواب من كل الاتجاهات',
    titleEn: 'Gates From Every Direction',
    subAr: 'الجميع يستطيع الدخول',
    subEn: 'Open Approaches',
    descArJunior: 'في الهيكل أبواب من كل جهة. هكذا يعمل الجميع معاً.',
    descArExplorer: 'تؤكد المداخل المتعددة قيمة المشاركة وتعاون المجموعات المختلفة في مساحة واحدة.',
    descEnJunior: 'Gates opened on every side so everyone could join and help together.',
    descEnExplorer: 'Multiple gates express shared access and collaboration across different groups.',
    descHeExplorer: 'הפתחים מארבע רוחות השמים מדגישים שיתוף פעולה בין קבוצות שונות במרחב משותף.',
    noteAr: 'التعاون يحفظ التوازن في البوابة الثالثة.',
    noteEn: 'Teamwork preserves balance in Gate 3.',
    tagAr: 'بوابة 3',
    tagEn: 'Gate 3',
  },
  courtyard_3d: {
    ideas: ['peace_unity', 'dialogue_balance'],
    placeId: 'hall_of_communities',
    titleAr: 'منظور علوي للباحة',
    titleEn: 'Aerial View of the Courtyard',
    subAr: 'أربع زوايا حول المركز',
    subEn: 'Four Corners Around the Center',
    descArJunior: 'مثل عالمنا في اللعبة: أربع محطات تلتقي عند المركز.',
    descArExplorer: 'يتقاطع التصميم مع عالم اللعبة حيث تتجه المحطات الأربع نحو قاعة الطوائف.',
    descEnJunior: 'Just like our game world: four stops connect to the center.',
    descEnExplorer: 'Mirrors our 3D world where all four sanctuaries face the central Hall.',
    descHeExplorer: 'כמו בעולם התלת־ממדי שלנו, ארבעת המוקדים פונים פנימה אל היכל העדות שבמרכז.',
    noteAr: 'كل المسارات تربطنا بالمركز.',
    noteEn: 'Every path connects us back to the center.',
    tagAr: 'الخريطة',
    tagEn: 'Map',
  },
};

const GLOSSARY_I18N: Record<
  string,
  {
    ideas: UniversalIdeaId[];
    placeId: PlaceId;
    titleAr: string;
    titleEn: string;
    subAr: string;
    subEn: string;
    descAr: string;
    descEn: string;
    descHeExp: string;
    noteAr: string;
    noteEn: string;
    tagAr: string;
    tagEn: string;
  }
> = {
  gl_beit_hamikdash: {
    ideas: ['peace_unity', 'hospitality'],
    placeId: 'temple_mount',
    titleAr: 'بيت المقدس (الهيكل)',
    titleEn: 'The Temple (Beit HaMikdash)',
    subAr: 'مصطلح 1 · البيت المشترك',
    subEn: 'Term 1 · Shared House',
    descAr: 'بيت تاريخي في القدس اجتمع فيه الناس للصلاة واللقاء والفرح معاً.',
    descEn: 'A historic center in Jerusalem where people gathered to pray, meet, and celebrate together.',
    descHeExp: 'בית המקדש שימש בירושלים כמוקד עלייה לרגל, זיכרון ומפגש ציבורי של העם.',
    noteAr: 'مكان يربطنا جميعاً بالمركز.',
    noteEn: 'A landmark connecting paths toward the center.',
    tagAr: 'الافتتاح',
    tagEn: 'Opening',
  },
  gl_mount_moriah: {
    ideas: ['inner_stillness', 'covenant_trust'],
    placeId: 'temple_mount',
    titleAr: 'جبل الموريا',
    titleEn: 'Mount Moriah',
    subAr: 'مصطلح 2 · القدس',
    subEn: 'Term 2 · Jerusalem',
    descAr: 'الجبل في القدس الذي يحمل ذاكرة دينية وتاريخية عميقة.',
    descEn: 'The hilltop in Jerusalem carrying deep historical and spiritual memory.',
    descHeExp: 'הר המוריה הוא מוקד מסורת וזיכרון בלב ירושלים העתיקה לאורך הדורות.',
    noteAr: 'كل الدروب تصعد نحو القمة.',
    noteEn: 'All pathways in the journey rise toward this ridge.',
    tagAr: 'جبل الموريا',
    tagEn: 'Mount Moriah',
  },
  gl_high_priest: {
    ideas: ['covenant_trust', 'diversity'],
    placeId: 'temple_mount',
    titleAr: 'الكاهن الأعظم',
    titleEn: 'The High Priest',
    subAr: 'مصطلح 3 · قيادة ومسؤولية',
    subEn: 'Term 3 · Leadership & Care',
    descAr: 'القائد الذي استقبل الناس في الهيكل وحمل صدرية الأحجار الاثني عشر على قلبه.',
    descEn: 'The leader who served at the Temple wearing the 12-stone Choshen over his heart.',
    descHeExp: 'הכהן הגדול ייצג אחריות ציבורית, כבוד לבני האדם ונשיאת שמות השבטים על הלב.',
    noteAr: 'الصدرية فوق القلب علامة للرعاية.',
    noteEn: 'The breastplate rests over the heart as a sign of care.',
    tagAr: 'بوابة 2',
    tagEn: 'Gate 2',
  },
  gl_choshen: {
    ideas: ['diversity', 'peace_unity'],
    placeId: 'temple_mount',
    titleAr: 'الصدرية (حوشن المشפט)',
    titleEn: 'Choshen (Breastplate)',
    subAr: 'مصطلح 4 · 12 حجراً',
    subEn: 'Term 4 · 12 Stones',
    descAr: 'إطار ذهبي فيه 12 حجراً مختلفاً. كل حجر يرمز إلى مجموعة مهمة.',
    descEn: 'A golden frame holding 12 colorful stones — one for each tribe, all honored equally.',
    descHeExp: 'חושן המשפט כלל 12 אבנים שונות והמחיש אחדות שאינה מוחקת את הייחוד של כל שבט.',
    noteAr: '4 صفوف × 3 أحجار = 12 حجراً.',
    noteEn: '4 rows × 3 columns = 12 distinct stones.',
    tagAr: 'بوابة 2',
    tagEn: 'Gate 2',
  },
  gl_even_hashtiyah: {
    ideas: ['inner_stillness', 'covenant_trust'],
    placeId: 'temple_mount',
    titleAr: 'حجر الأساس (إيفن هَشْتياه)',
    titleEn: 'Foundation Stone',
    subAr: 'مصطلح 5 · السكينة في المركز',
    subEn: 'Term 5 · Still Center',
    descAr: 'صخرة ثابتة في قلب الموقع تذكرنا بالوقوف بهدوء والتفكير قبل الفعل.',
    descEn: 'A steady bedrock at the inner core reminding us to pause and breathe before acting.',
    descHeExp: 'אבן השתייה מסמלת יציבות ומוקד של שקט פנימי בלב המקום המקודש.',
    noteAr: 'سر التوقف الهادئ في البوابة الأولى.',
    noteEn: 'Reminds us of mindful pausing in Gate 1.',
    tagAr: 'قدس الأقداس',
    tagEn: 'Inner Core',
  },
  gl_kiyor: {
    ideas: ['inner_stillness', 'hospitality'],
    placeId: 'temple_mount',
    titleAr: 'الحوض النحاسي (الكيور)',
    titleEn: 'Copper Laver (Kiyor)',
    subAr: 'مصطلح 6 · في الباحة الخارجية',
    subEn: 'Term 6 · Outer Courtyard',
    descAr: 'وعاء ماء كبير في الباحة الخارجية لغسل اليدين والقدمين قبل الخدمة.',
    descEn: 'A large outdoor water basin where hands and feet were washed before service.',
    descHeExp: 'הכיור עמד בחצר הפתוחה וסימל היטהרות, רעננות ומוכנות למעשים טובים.',
    noteAr: 'أيدينا خُلقت للمساعدة لا للأذى.',
    noteEn: 'Our hands are meant for helping and welcoming.',
    tagAr: 'الباحة · بوابة 1',
    tagEn: 'Courtyard · Gate 1',
  },
  gl_mizbeach: {
    ideas: ['dialogue_balance', 'peace_unity'],
    placeId: 'temple_mount',
    titleAr: 'المذبح الحجري',
    titleEn: 'Stone Altar',
    subAr: 'مصطلح 7 · العمل الجماعي',
    subEn: 'Term 7 · Teamwork',
    descAr: 'منصة حجرية واسعة عمل حولها كثير من الناس معاً بتعاون.',
    descEn: 'A wide stone platform in the courtyard where many people cooperated smoothly.',
    descHeExp: 'סביב המזבח פעלו קבוצות רבות בתיאום הדדי — דוגמה לשיתוף פעולה והקשבה.',
    noteAr: 'الإصغاء يحفظ التوازن.',
    noteEn: 'Listening carefully preserves balance.',
    tagAr: 'بوابة 3',
    tagEn: 'Gate 3',
  },
  gl_maamadot: {
    ideas: ['dialogue_balance', 'diversity'],
    placeId: 'temple_mount',
    titleAr: 'فرق الخدمة (المعمادوت)',
    titleEn: 'Service Groups (Maamadot)',
    subAr: 'مصطلح 8 · التعاون',
    subEn: 'Term 8 · Shared Roles',
    descAr: 'مجموعات مختلفة ساعدت معاً في الهيكل. كل دور كان مهماً.',
    descEn: 'Different community groups sharing tasks together — every role mattered equally.',
    descHeExp: 'המעמדות שילבו כהנים, לויים ונציגי עם בתורנות ובאחריות אזרחית משותפת.',
    noteAr: 'لكل طالب دور مهم في الصف.',
    noteEn: 'Every student’s contribution matters in class.',
    tagAr: 'بوابة 3',
    tagEn: 'Gate 3',
  },
  gl_menorah: {
    ideas: ['light_wisdom', 'peace_unity'],
    placeId: 'temple_mount',
    titleAr: 'المنورة ذات السبعة فروع',
    titleEn: 'Seven-Branched Menorah',
    subAr: 'مصطلح 9 · نور السلام',
    subEn: 'Term 9 · Light of Peace',
    descAr: 'منارة ذهبية بسبع شعلات. كل كلمة طيبة تشبه شمعة تضيف نوراً.',
    descEn: 'A golden lampstand with seven lights. Every kind word adds warmth and clarity.',
    descHeExp: 'המנורה משמשת סמל של חכמה, ערנות ואור משותף המגרש חושך וניכור.',
    noteAr: 'قليل من النور يبدّد كثيراً من الظلام.',
    noteEn: 'A little light dispels much darkness.',
    tagAr: 'بوابة 4',
    tagEn: 'Gate 4',
  },
  gl_unity: {
    ideas: ['peace_unity', 'hospitality'],
    placeId: 'hall_of_communities',
    titleAr: 'الوحدة',
    titleEn: 'Unity',
    subAr: 'مصطلح 10 · فريق واحد',
    subEn: 'Term 10 · Together as a Team',
    descAr: 'أن نساعد بعضنا ونصغي باحترام حتى عندما نكون مختلفين.',
    descEn: 'Working together, helping each other, and listening warmly even when we differ.',
    descHeExp: 'אחדות בוגרת היא שיתוף פעולה מתמשך המבוסס על אמון והקשבה לנקודות מבט שונות.',
    noteAr: 'معاً نحفظ السلام.',
    noteEn: 'Together we are stronger and kinder.',
    tagAr: 'بوابة 3 والختام',
    tagEn: 'Gate 3 & Finale',
  },
  gl_diversity: {
    ideas: ['diversity', 'dialogue_balance'],
    placeId: 'hall_of_communities',
    titleAr: 'احترام التنوع',
    titleEn: 'Respect for Diversity',
    subAr: 'مصطلح 11 · لكل إنسان لونه',
    subEn: 'Term 11 · Every Voice Is Unique',
    descAr: 'لكل طفل قصة وموهبة مختلفة. لا نحتاج أن نصبح متشابهين.',
    descEn: 'Every child has a unique color, story, and talent — differences enrich us.',
    descHeExp: 'כבוד לשונות מכיר בזכות של כל קהילה ואדם לשמר זהות ייחודית במרחב המשותף.',
    noteAr: 'مثل أحجار الصدرية الـ12.',
    noteEn: 'Just like the 12 distinct stones of the Choshen.',
    tagAr: 'بوابة 2',
    tagEn: 'Gate 2',
  },
  gl_cipher: {
    ideas: ['light_wisdom', 'inner_stillness'],
    placeId: 'hall_of_communities',
    titleAr: 'الشيفرة (المفتاح)',
    titleEn: 'Unity Cipher',
    subAr: 'مصطلح 12 · جمع المفاتيح',
    subEn: 'Term 12 · Journey Sequence',
    descAr: 'رمز صغير نجمعه خطوة بخطوة لنفتح بوابة الختام.',
    descEn: 'A gentle sequence of clues collected along the journey to open the final gate.',
    descHeExp: 'הצופן נבנה משלבי הלמידה ומזמין חיבור בין ידע, הקשבה והתנהגות מכבדת.',
    noteAr: 'تابع شريط التقدم في الأعلى.',
    noteEn: 'Watch the top progress bar as you unlock stops.',
    tagAr: 'شريط التقدم',
    tagEn: 'Progress Bar',
  },
  gl_integration_gate: {
    ideas: ['peace_unity', 'covenant_trust'],
    placeId: 'hall_of_communities',
    titleAr: 'بوابة الختام والتكامل',
    titleEn: 'Integration Gate',
    subAr: 'مصطلح 13 · محطة الختام',
    subEn: 'Term 13 · Closing Gate',
    descAr: 'المحطة الأخيرة حيث نجمع كل ما تعلمناه ونعاهد أنفسنا على الاحترام والسلام.',
    descEn: 'The final doorway uniting all four rings, respect rules, and your ambassador pledge.',
    descHeExp: 'שער הסיום משלב בין ידע מן העבר לבדיקת כבוד יישומית ולהתחייבות אישית לשיח מכבד.',
    noteAr: 'تنتظرك داخل قبة قاعة الطوائف.',
    noteEn: 'Awaits inside the domed Hall of Communities.',
    tagAr: 'بوابة الختام',
    tagEn: 'Final Gate',
  },
};

const mappedTempleSources: MatrixSourceItem[] = HISTORICAL_SOURCES.map((src) => {
  const meta = TEMPLE_SOURCE_META[src.id];
  return {
    id: src.id,
    kind: 'source',
    communityId: 'judaism',
    universalIdeas: meta?.ideas ?? ['light_wisdom'],
    placeId: meta?.placeId ?? 'temple_mount',
    stationTag: { he: src.stationTag, ar: meta?.tagAr ?? src.stationTag, en: meta?.tagEn ?? src.stationTag },
    title: { he: src.title, ar: meta?.titleAr ?? src.title, en: meta?.titleEn ?? src.title },
    subtitle: { he: src.subtitle, ar: meta?.subAr ?? src.subtitle, en: meta?.subEn ?? src.subtitle },
    description: {
      junior: { he: src.description, ar: meta?.descArJunior ?? src.description, en: meta?.descEnJunior ?? src.description },
      explorer: { he: meta?.descHeExplorer ?? src.description, ar: meta?.descArExplorer ?? src.description, en: meta?.descEnExplorer ?? src.description },
    },
    note: {
      junior: { he: src.clueNote, ar: meta?.noteAr ?? src.clueNote, en: meta?.noteEn ?? src.clueNote },
      explorer: { he: src.clueNote, ar: meta?.noteAr ?? src.clueNote, en: meta?.noteEn ?? src.clueNote },
    },
    imageUrl: src.imageUrl,
  };
});

const mappedTempleGlossary: MatrixSourceItem[] = GLOSSARY_ITEMS.map((item) => {
  const meta = GLOSSARY_I18N[item.id];
  return {
    id: item.id,
    kind: 'glossary',
    communityId: 'judaism',
    universalIdeas: meta?.ideas ?? ['light_wisdom'],
    placeId: meta?.placeId ?? 'temple_mount',
    stationTag: { he: item.stationTag, ar: meta?.tagAr ?? item.stationTag, en: meta?.tagEn ?? item.stationTag },
    title: { he: item.title, ar: meta?.titleAr ?? item.title, en: meta?.titleEn ?? item.title },
    subtitle: { he: item.subtitle, ar: meta?.subAr ?? item.subtitle, en: meta?.subEn ?? item.subtitle },
    description: {
      junior: { he: item.description, ar: meta?.descAr ?? item.description, en: meta?.descEn ?? item.description },
      explorer: { he: meta?.descHeExp ?? item.description, ar: meta?.descAr ?? item.description, en: meta?.descEn ?? item.description },
    },
    note: {
      junior: { he: item.clueNote, ar: meta?.noteAr ?? item.clueNote, en: meta?.noteEn ?? item.clueNote },
      explorer: { he: item.clueNote, ar: meta?.noteAr ?? item.clueNote, en: meta?.noteEn ?? item.clueNote },
    },
    imageUrl: item.imageUrl,
  };
});

/**
 * 18 rich trilingual, age-adapted Sources & Glossary items across the other 6 Hall communities.
 * Druze entries strictly showcase public exterior architecture, olive tree, and 5-color emblem.
 */
const OTHER_COMMUNITIES_SOURCES: MatrixSourceItem[] = [
  // ── Islam (3) ──
  {
    id: 'isl_dome_of_rock_src',
    kind: 'source',
    communityId: 'islam',
    universalIdeas: ['light_wisdom', 'inner_stillness'],
    placeId: 'dome_of_the_rock',
    stationTag: { he: 'מערב · כיפת הסלע', ar: 'غرب · قبة الصخرة', en: 'West · Dome of the Rock' },
    title: { he: 'כִּפַּת הַסֶּלַע — יְצִירַת פְּסִיפָס וְאוֹר', ar: 'قبة الصخرة — فن الفسيفساء والنور', en: 'Dome of the Rock — Mosaics & Light' },
    subtitle: { he: 'מאה 7 לספירה · 687–691', ar: 'القرن 7 م · 687–691', en: '7th c. CE · 687–691' },
    description: {
      junior: {
        he: 'מִבְנֶה מְתֻמָּן מֻזְהָב עִם אֲרִיחִים כְּחֻלִּים וּפְסִיפָסִים. הוּא מַזְמִין שֶׁקֶט, יֹפִי וְהִתְבּוֹנְנוּת.',
        ar: 'مبنى مثمّن بقبة ذهبية وبلاط أزرق وفسيفساء. يدعو إلى الهدوء والجمال والتأمل.',
        en: 'An octagonal golden dome with blue tiles and mosaics. It invites calm wonder.',
      },
      explorer: {
        he: 'כיפת הסלע, שהושלמה בירושלים בשנת 691 לספירה בתקופה האומיית, היא מופת של צורות מתומנות, אמנות הכתב ופסיפסים המשקפים אור.',
        ar: 'تُعدّ قبة الصخرة (691 م) تحفة معمارية أموية مثمّنة تجمع الهندسة والخط العربي والفسيفساء المتلألئة بالنور.',
        en: 'Completed in 691 CE during the Umayyad period, the Dome of the Rock is a masterpiece of octagonal geometry, calligraphy, and light-catching mosaics.',
      },
      deep: {
        he: 'כיפת הסלע (687–691/2 לספירה, בימי הח׳ליף האומיי עבד אל־מלכ) הוקמה על הר הבית / אל־חראם א־שריף סביב הסלע הקדום, תוך התכתבות אדריכלית ישירה בקוטר הכיפה ובצורתה עם הרוטונדה של כנסיית הקבר (335). בשנת 1552 חופו קירותיה החיצוניים באריחי איזניק ביזמת סולימאן המפואר.',
        ar: 'شُيّدت قبة الصخرة (687–691 م في عهد عبد الملك بن مروان) فوق الصخرة المشرفة بحوار معماري مباشر مع قبة الروتوندا في كنيسة القيامة، وزُيّنت عام 1552 ببلاط إزنيق في عهد سليمان القانوني.',
        en: 'Built under Umayyad Caliph Abd al-Malik (687–691/2 CE) over the sacred bedrock, the Dome of the Rock directly converses in proportion and geometry with the Holy Sepulchre’s Rotunda (335 CE); in 1552 Suleiman the Magnificent clad its exterior in Iznik tiles.',
      },
    },
    note: {
      junior: { he: 'שִׂימוּ לֵב לָאֲרִיחִים הַכְּחֻלִּים וְלָעֵצִים בֶּחָצֵר.', ar: 'انتبهوا إلى البلاط الأزرق وأشجار الزيتون في الباحة.', en: 'Notice the blue tiles and peaceful olive trees.' },
      explorer: { he: 'בביקור במתחם שומרים על שקט, לבוש צנוע וכללי גישה מקובלים.', ar: 'تحفظ الزيارة الهدوء واللباس المحتشم وآداب المكان.', en: 'Respectful visits honor quietness, modest dress, and access guidelines.' },
      deep: { he: 'מוקד משותף למסורות האסלאם והיהדות (אבן השתייה) המדגים חפיפת קדושה מרחבית לאורך 1,300 שנה.', ar: 'موقع تتقاطع فيه الذاكرة التاريخية والعمارة بين التقاليد على مدى أكثر من 1300 عام.', en: 'A landmark of overlapping sacred geography linking architectural heritage across more than 1,300 years.' },
    },
    imageUrl: islamDomeRockImg,
  },
  {
    id: 'isl_gl_geometry',
    kind: 'glossary',
    communityId: 'islam',
    universalIdeas: ['diversity', 'light_wisdom'],
    placeId: 'dome_of_the_rock',
    stationTag: { he: 'מילון · אסלאם', ar: 'قاموس · الإسلام', en: 'Glossary · Islam' },
    title: { he: 'אֻמָּנוּת צוּרוֹת מֻסְלְמִית (עִטּוּר כּוֹכָבִי)', ar: 'الهندسة الإسلامية والزخرفة النجمية', en: 'Geometric Star Patterns' },
    subtitle: { he: 'סדר, יופי ואיזון', ar: 'نظام وجمال وتوازن', en: 'Order, Beauty & Balance' },
    description: {
      junior: {
        he: 'צוּרוֹת מְצֻיָּרוֹת שֶׁחוזְרוֹת עַל עַצְמָן בְּסֵדֶר יָפֶה. כָּל קַו מַשְׁלִים אֶת חֲבֵרוֹ.',
        ar: 'أشكال هندسية متكررة بترتيب جميل. كل خط يكمل الآخر.',
        en: 'Repeating star shapes drawn with care. Every line fits together with the next.',
      },
      explorer: {
        he: 'אמנות הפסיפס והכוכבים הצורניים באסלאם מבטאת איזון ושלמות בין ריבוי צורות למבנה אחד שלם.',
        ar: 'يعبّر فن الزخرفة الهندسية والنجوم عن الانسجام بين تعدد الأشكال ووحدة التكوين.',
        en: 'Islamic geometric art expresses harmony where many distinct facets compose one unified pattern.',
      },
    },
    note: {
      junior: { he: 'גַּם בַּכִּתָּה כָּל אֶחָד מַשְׁלִים אֶת הָאַחֵר.', ar: 'في الصف أيضاً يكمل كل واحد الآخر.', en: 'In class too, every person helps complete the picture.' },
      explorer: { he: 'חיבור בין חשבון, יופי אמנותי והתבוננות שקטה.', ar: 'لقاء الرياضيات والجمال والتأمل الهادئ.', en: 'Where mathematics, aesthetics, and quiet contemplation meet.' },
    },
  },
  {
    id: 'isl_gl_hospitality',
    kind: 'glossary',
    communityId: 'islam',
    universalIdeas: ['hospitality', 'peace_unity'],
    placeId: 'dome_of_the_rock',
    stationTag: { he: 'מילון · אסלאם', ar: 'قاموس · الإسلام', en: 'Glossary · Islam' },
    title: { he: 'סָלָאם וְהַכְנָסַת אוֹרְחִים', ar: 'السلام وإكرام الضيف', en: 'Salam & Hospitality' },
    subtitle: { he: 'ברכת שלום יום־יומית', ar: 'تحية سلام يومية', en: 'Daily Greeting of Peace' },
    description: {
      junior: {
        he: 'בִּרְכַּת «סָלָאם» אוֹמֶרֶת שָׁלוֹם. כְּשֶׁפּוֹגְשִׁים שָׁכֵן מְבָרְכִים אוֹתוֹ בְּחֹם.',
        ar: 'تحية «سلام» تعني الأمان والسلام. نحيي بها الجيران والضيوف بمحبة.',
        en: 'The greeting “Salam” wishes peace. Neighbors welcome guests with warmth and tea.',
      },
      explorer: {
        he: 'הברכה „אס־סלאם עליכום” (שלום עליכם) ואירוח נדיב מהווים יסוד מרכזי ביחסי שכנות ואחווה.',
        ar: 'تمثل تحية «السلام عليكم» وإكرام الضيف أساساً مركزياً لحسن الجوار والأخوة.',
        en: 'The greeting “As-salamu alaykum” and generous hospitality anchor good neighborliness.',
      },
    },
    note: {
      junior: { he: 'בִּרְכַּת שָׁלוֹם פּוֹתַחַת כָּל לֵב.', ar: 'تحية السلام تفتح كل قلب.', en: 'A peaceful greeting opens every door.' },
      explorer: { he: 'דומה לברכת „שלום עליכם” בעברית — שורש לשוני וערכי משותף.', ar: 'تشبه تحية «شالوم» العبرية — جذر لغوي وقيمي مشترك.', en: 'Cognate with Hebrew “Shalom” — a shared linguistic and ethical root.' },
    },
  },

  // ── Christianity (3) ──
  {
    id: 'chr_sepulchre_src',
    kind: 'source',
    communityId: 'christianity',
    universalIdeas: ['light_wisdom', 'dialogue_balance'],
    placeId: 'church_of_the_holy_sepulchre',
    stationTag: { he: 'מזרח · כנסיית הקבר', ar: 'شرق · كنيسة القيامة', en: 'East · Holy Sepulchre' },
    title: { he: 'כְּנֵסִיַּת הַקֶּבֶר — נֵר הַתִּקְוָה וְהָאוּלָם הֶעָגֹל', ar: 'كنيسة القيامة — شمعة الأمل والروتوندا', en: 'Church of the Holy Sepulchre — Rotunda & Light' },
    subtitle: { he: '335 לספירה · ירושלים העתיקה', ar: '335 م · القدس القديمة', en: '335 CE · Old City Jerusalem' },
    description: {
      junior: {
        he: 'כְּנֵסִיָּה עַתִּיקָה עִם כִּפָּה עֲגֻלָּה וְנֵרוֹת חַמִּים. עֵדוֹת רַבּוֹת שׁוֹתְפוֹת בָּהּ בְּכָבוֹד.',
        ar: 'كنيسة عريقة بقبة مستديرة وشموع دافئة. تشترك فيها طوائف متعددة باحترام.',
        en: 'An ancient sunlit Rotunda glowing with warm candles. Many traditions share it carefully.',
      },
      explorer: {
        he: 'נחנכה בשנת 335 לספירה ומשמשת מוקד צליינות מרכזי. הסדרי שמירת הסדר הקיים (1852) מסדירים בה שיתוף פעולה בין עדות נוצריות רבות.',
        ar: 'دُشّنت عام 335 م وتعدّ مركز حج رئيسياً، حيث تنظّم ترتيبات الوضع القائم (1852) التعاون بين الطوائف المسيحية.',
        en: 'Dedicated in 335 CE, the church is a central pilgrimage landmark where Status Quo agreements guide cooperation among diverse Christian communities.',
      },
      deep: {
        he: 'נחנכה ב־335 לספירה בימי קונסטנטינוס, שוקמה ב־1047 לאחר הריסתה בידי אל־חאכם (1009), ומוחזקת מאז 1187 במשמרת מפתחות של משפחות ג׳ודה ונוסייבה המוסלמיות. הפרמאנים העות׳מאניים (1690, 1740, 1757), צו הסטטוס קוו (1852) וחוזי פריז (1856) וברלין (1878) מסדירים בה את זכויות שש העדות הנוצריות, עד לשיפוץ המשותף ב־2016–2017.',
        ar: 'دُشّنت عام 335 م، ورُمّمت عام 1047، وتحتفظ عائلتا جودة ونسيبة بمفاتيحها منذ 1187؛ وتنظّم الفرمانات العثمانية ومرسوم الوضع القائم (1852) ومعاهدتا باريس وبرلين التعاون بين الطوائف الست حتى ترميم 2016–2017.',
        en: 'Dedicated in 335 CE under Constantine, rebuilt in 1047 after 1009, its keys have been safeguarded by the Muslim Joudeh and Nuseibeh families since Saladin (1187). Ottoman Firmans (1690–1757), the 1852 Status Quo decree, and the Treaties of Paris (1856) and Berlin (1878) govern shared rights across six Christian communities through the 2016–2017 restoration.',
      },
    },
    note: {
      junior: { he: 'שׁוֹמְרִים עַל קוֹל שָׁקֵט כְּדֵי לְכַבֵּד אֶת הַמִּתְפַּלְּלִים.', ar: 'نحافظ على الهدوء احتراماً للمصلين.', en: 'Keep voices soft inside to honor everyone praying.' },
      explorer: { he: 'דוגמה חיה להסכמות ותיקות של חיים משותפים במרחב מקודש.', ar: 'مثال حي للاتفاقات التاريخية حول التعايش في المكان المقدس.', en: 'A living example of historic shared stewardship inside one sacred site.' },
      deep: { he: 'ממחישה כיצד הסדרים רב־דוריים, שמירת מפתחות בין־דתית ושיקום משותף משמרים אתר מקודש לכלל העדות.', ar: 'تُظهر كيف تحفظ الاتفاقات المتوارثة وحراسة المفاتيح المشتركة قداسة الموقع وسلامه.', en: 'Illustrates how multi-generational treaties, interfaith key custody, and joint conservation protect a shared sanctuary.' },
    },
    imageUrl: christianSepulchreImg,
  },
  {
    id: 'chr_gl_status_quo',
    kind: 'glossary',
    communityId: 'christianity',
    universalIdeas: ['dialogue_balance', 'covenant_trust'],
    placeId: 'church_of_the_holy_sepulchre',
    stationTag: { he: 'מילון · נצרות', ar: 'قاموس · المسيحية', en: 'Glossary · Christianity' },
    title: { he: 'הֶסְכֵּם שְׁמִירַת הַסֵּדֶר הַקַּיָּם (חַיִּים מְשֻׁתָּפִים)', ar: 'الوضع القائم (اتفاق التعايش)', en: 'Status Quo Stewardship' },
    subtitle: { he: 'כללים משותפים למניעת מחלוקת', ar: 'قواعد مشتركة لتجنب الخلاف', en: 'Shared Rules for Harmony' },
    description: {
      junior: {
        he: 'כְּלָלִים שֶׁכֻּלָּם מַסְכִּימִים עֲלֵיהֶם כְּדֵי לַחְלֹק מָקוֹם חָשׁוּב בְּשָׁלוֹם.',
        ar: 'قواعد يتفق عليها الجميع لمشاركة مكان مهم بسلام.',
        en: 'Clear agreed rules that help different groups share one important place peacefully.',
      },
      explorer: {
        he: 'הסדרי שמירת הסדר הקיים (1757, 1852, 1856, 1878) מגדירים אחריות ולוחות זמנים משותפים כדי לצמצם חיכוכים ולשמור על שלום.',
        ar: 'تحدّد ترتيبات الوضع القائم (1757–1878) المسؤوليات والمواعيد المشتركة لتخفيف التوتر وحفظ السلام.',
        en: 'Historical Status Quo decrees establish shared responsibilities and schedules to prevent friction and preserve calm.',
      },
    },
    note: {
      junior: { he: 'כְּמוֹ תּוֹרָנוּת מְשֻׁתֶּפֶת בַּכִּתָּה.', ar: 'مثل تنظيم الأدوار في الصف.', en: 'Like taking fair turns inside a classroom.' },
      explorer: { he: 'אמנות השמירה על הסכמות קיימות כתשתית לאמון.', ar: 'احترام الاتفاقات القائمة كبنية أساسية للثقة.', en: 'Keeping agreed boundaries strengthens lasting trust.' },
    },
  },
  {
    id: 'chr_gl_candle',
    kind: 'glossary',
    communityId: 'christianity',
    universalIdeas: ['light_wisdom', 'peace_unity'],
    placeId: 'church_of_the_holy_sepulchre',
    stationTag: { he: 'מילון · נצרות', ar: 'قاموس · المسيحية', en: 'Glossary · Christianity' },
    title: { he: 'נֵר הַתִּקְוָה', ar: 'شمعة الأمل', en: 'Candle of Hope' },
    subtitle: { he: 'סמל לחמלה ולאור', ar: 'رمز للرحمة والنور', en: 'Symbol of Compassion & Light' },
    description: {
      junior: {
        he: 'אֲנָשִׁים מַדְלִיקִים נֵר קָטָן כְּדֵי לְבַקֵּשׁ שָׁלוֹם, בְּרִיאוּת וְתִקְוָה.',
        ar: 'يوقد الناس شمعة صغيرة طلباً للسلام والأمل والمحبة.',
        en: 'Visitors light a small candle as a quiet wish for peace, healing, and hope.',
      },
      explorer: {
        he: 'הדלקת נרות וחמלה לאחר מבטאים את הערך של תקווה המתחדשת גם בזמנים מאתגרים.',
        ar: 'يعبّر إيقاد الشموع والرحمة عن الأمل المتجدد حتى في الأوقات الصعبة.',
        en: 'Candle-lighting and compassionate action express hope enduring through difficult times.',
      },
    },
    note: {
      junior: { he: 'לֶהָבָה אַחַת מַדְלִיקָה עוֹד לֶהָבָה.', ar: 'شعلة واحدة تضيء شعلة أخرى.', en: 'One small flame can kindly light another.' },
      explorer: { he: 'סמל משותף לכל אדם המחבר מסורות רבות סביב האור.', ar: 'رمز إنساني يجمع تقاليد عديدة حول النور.', en: 'A universal metaphor connecting traditions through light.' },
    },
  },

  // ── Druze (3 — STRICTLY PUBLIC EXTERIOR & SYMBOLS ONLY) ──
  {
    id: 'drz_nabi_shuayb_src',
    kind: 'source',
    communityId: 'druze',
    universalIdeas: ['covenant_trust', 'hospitality'],
    placeId: 'nabi_shuayb',
    stationTag: { he: 'דרום · מקאם נבי שועייב', ar: 'جنوب · مقام النبي شعيب', en: 'South · Maqam Nabi Shu’ayb' },
    title: { he: 'חֲצַר מַקָּאם נַבִּי שׁוּעֵיב וְעֵץ הַזַּיִת', ar: 'باحة مقام النبي شعيب وشجرة الزيتون', en: 'Maqam Nabi Shu’ayb Courtyard & Olive Tree' },
    subtitle: { he: 'מבנה חיצוני ציבורי בגליל', ar: 'الساحة العامة في الجليل', en: 'Public Exterior Courtyard · Galilee' },
    description: {
      junior: {
        he: 'חָצֵר גְּדוֹלָה מֵאֶבֶן בְּהָרֵי הַגָּלִיל עִם עֵץ זַיִת עַתִּיק. שָׁם מַקִּירִים עַל כָּבוֹד וְאֵירוּחַ.',
        ar: 'ساحة حجرية واسعة في الجليل مع شجرة زيتون عريقة، ترحب بالزوار باحترام وضيافة.',
        en: 'A peaceful limestone courtyard in the Galilee hills with an ancient olive tree welcoming visitors respectfully.',
      },
      explorer: {
        he: 'איור של המרחב הציבורי והחיצוני בלבד של מקאם נבי שועייב בגליל (שוקם בשנות ה־80 של המאה ה־19) — מוקד עלייה לרגל שנתי באפריל, המגלם אירוח, נאמנות ושורשיות.',
        ar: 'توضيح للمساحة الخارجية العامة فقط من مقام النبي شعيب في الجليل، وهو موقع زيارة سنوية في نيسان يرمز للضيافة والوفاء والأصالة.',
        en: 'Depicting strictly the public exterior courtyard of Maqam Nabi Shu’ayb in the Galilee (restored in the 1880s), honoring hospitality, loyalty, and deep roots.',
      },
    },
    note: {
      junior: { he: 'מְכַבְּדִים פְּרָטִיּוּת, שֶׁקֶט וְלְבוּשׁ צָנוּעַ.', ar: 'نحترم الخصوصية والهدوء واللباس المحتشم.', en: 'Honor privacy, quietness, and modest dress.' },
      explorer: { he: 'כלל כבוד: מציגים סמלים ומרחב חיצוני גלויים בלבד, ללא חטטנות בסודות דתיים.', ar: 'ضابط أخلاقي: عرض الرموز العامة والساحة الخارجية فقط دون الخوض في الأسرار الدينية.', en: 'Ethical rule: public courtyard and emblems only — no probing of private doctrines.' },
    },
    imageUrl: druzeCourtyardImg,
  },
  {
    id: 'drz_gl_five_colors',
    kind: 'glossary',
    communityId: 'druze',
    universalIdeas: ['diversity', 'covenant_trust'],
    placeId: 'nabi_shuayb',
    stationTag: { he: 'מילון · דרוזים', ar: 'قاموس · الموحدون الدروز', en: 'Glossary · Druze' },
    title: { he: 'דֶּגֶל חֲמֵשֶׁת הַצְּבָעִים', ar: 'علم الألوان الخمسة', en: 'Five-Color Public Emblem' },
    subtitle: { he: 'סמל ציבורי גלוי של העדה', ar: 'رمز عام معروف للطائفة', en: 'Recognized Public Emblem' },
    description: {
      junior: {
        he: 'סֵמֶל צִבְעוֹנִי שֶׁמּוּצָג בְּגָלוּי: יָרֹק, אָדֹם, צָהֹב, כָּחֹל וְלָבָן. הוּא מַזְכִּיר עֶרְכִּים טוֹבִים.',
        ar: 'شعار عام بخمسة ألوان: أخضر وأحمر وأصفر وأزرق وأبيض، يذكّرنا بالقيم الحميدة.',
        en: 'A public emblem with five colors: green, red, yellow, blue, and white — standing for moral harmony.',
      },
      explorer: {
        he: 'הסמל הציבורי הגלוי בן חמשת הצבעים מבטא ערכים מוסריים משותפים לכל אדם וערבות הדדית בלי לחשוף נכסים פנימיים של העדה.',
        ar: 'يعبّر شعار الألوان الخمسة العام عن قيم إنسانية وتكافل اجتماعي مع احترام الخصوصية الداخلية.',
        en: 'The public five-color emblem expresses universal moral balance and solidarity while fully respecting inner privacy.',
      },
    },
    note: {
      junior: { he: 'חֲמִשָּׁה צְבָעִים שֶׁחַיִּים יַחַד בְּאִזּוּן וּבְהִשְׁתַּלְּבוּת.', ar: 'خمسة ألوان تجتمع في انسجام.', en: 'Five colors standing together in balance.' },
      explorer: { he: 'סמל ציבורי מכובד המשקף שייכות ושיתוף.', ar: 'رمز عام يعكس الانتماء والتكافل.', en: 'A respectful public symbol reflecting community solidarity.' },
    },
  },
  {
    id: 'drz_gl_olive_diwan',
    kind: 'glossary',
    communityId: 'druze',
    universalIdeas: ['hospitality', 'peace_unity'],
    placeId: 'nabi_shuayb',
    stationTag: { he: 'מילון · דרוזים', ar: 'قاموس · الموحدون الدروز', en: 'Glossary · Druze' },
    title: { he: 'עֵץ הַזַּיִת וּבֵית הַדִּיוָואן', ar: 'شجرة الزيتون وبيت الديوان', en: 'Olive Tree & Hospitality Hall' },
    subtitle: { he: 'שורשים, אמת ואירוח', ar: 'أصالة وصدق وضيافة', en: 'Roots, Truth & Welcome' },
    description: {
      junior: {
        he: 'עֵץ הַזַּיִת חָזָק וְצוֹמֵחַ שָׁנִים רַבּוֹת. בֵּית הַדִּיוָואן הוּא מָקוֹם שֶׁמְּאַרְחִים בּוֹ חֲבֵרִים.',
        ar: 'شجرة الزيتون قوية ومعمرة. والديوان مكان يجتمع فيه الناس للضيافة والحوار.',
        en: 'The olive tree grows strong across generations. The public hospitality hall welcomes guests warmly.',
      },
      explorer: {
        he: 'עץ הזית בגליל מסמל שורשיות וחוסן, ואילו אולם האירוח הציבורי (הדיוואן) מבטא חיי קהילה פתוחים וערבות הדדית.',
        ar: 'ترمز شجرة الزيتون إلى الثبات والصمود، ويجسّد بيت الديوان روح الضيافة والتعاون المجتمعي.',
        en: 'The Galilee olive tree signifies rooted resilience, while the public diwan hall anchors community hospitality.',
      },
    },
    note: {
      junior: { he: 'מִפְגָּשׁ נָעִים בּוֹנֶה חֲבֵרוּת אֲמִתִּית.', ar: 'اللقاء الطيب يبني صداقة حقيقية.', en: 'Kind gatherings build lasting friendship.' },
      explorer: { he: 'אמת, אירוח ונאמנות הם אבני היסוד הציבוריות של המסורת.', ar: 'الصدق والضيافة والوفاء من أبرز القيم العامة للتراث.', en: 'Truthfulness, hospitality, and loyalty guide public life.' },
    },
  },

  // ── Bedouin (3) ──
  {
    id: 'bed_hospitality_src',
    kind: 'source',
    communityId: 'bedouin',
    universalIdeas: ['hospitality', 'peace_unity'],
    placeId: 'negev',
    stationTag: { he: 'הנגב · מורשת בדואית', ar: 'النقب · التراث البدوي', en: 'Negev · Bedouin Heritage' },
    title: { he: 'אוֹהֶל הָאֵירוּחַ הַבֶּדְוִי וּכְלִי הַדַּלַּה', ar: 'بيت الضيافة البدوي ودلّة القهوة', en: 'Bedouin Hospitality Tent & Dallah' },
    subtitle: { he: 'מסורת מדברית בנגב', ar: 'تقاليد الضيافة في النقب', en: 'Negev Desert Hospitality' },
    description: {
      junior: {
        he: 'בְּאוֹהֶל הָאֵירוּחַ שֶׁבַּמִּדְבָּר מְקַבְּלִים אוֹרֵחַ עִם קָפֶה חַם וְתְמָרִים. כָּל אֶחָד מֻזְמָן.',
        ar: 'في بيت الضيافة الصحراوي يُستقبل الضيف بالقهوة الساخنة والتمر. الجميع مرحّب بهم.',
        en: 'Inside the desert hospitality tent, guests are welcomed with warm coffee and dates.',
      },
      explorer: {
        he: 'אוהל האירוח (שִׁיג) וטקס הגשת הקפה מקנקן הדלה בנגב מבטאים נדיבות, שוויון בפני המארח ויישוב מחלוקות בכבוד.',
        ar: 'يمثّل بيت الضيافة وتقديم القهوة من الدلّة النحاسية قيماً عريقة في الكرم واحترام الضيف وإصلاح ذات البين.',
        en: 'The traditional woven tent (shig) and dallah coffee ritual express desert generosity, dignified welcome, and peaceful mediation.',
      },
    },
    note: {
      junior: { he: 'הָאוֹרֵחַ יוֹשֵׁב תָּמִיד בַּמָּקוֹם הַמְּכֻבָּד.', ar: 'للضيف دائماً مكانة مكرّمة.', en: 'A guest is always given an honored seat.' },
      explorer: { he: 'מסורת האירוח היא שפה אזרחית של קבלת השונה ושכנות.', ar: 'تقاليد الضيافة لغة مدنية للتقارب وحسن الجوار.', en: 'Hospitality builds a civic language of mutual care.' },
    },
    imageUrl: bedouinHospitalityImg,
  },
  {
    id: 'bed_gl_dallah',
    kind: 'glossary',
    communityId: 'bedouin',
    universalIdeas: ['hospitality', 'dialogue_balance'],
    placeId: 'negev',
    stationTag: { he: 'מילון · בדואים', ar: 'قاموس · البدو', en: 'Glossary · Bedouin' },
    title: { he: 'דַּלַּה וּכְלִי הַסִּפְלוֹן (פִּנְגַ׳אן)', ar: 'الدلّة والفنجان', en: 'Dallah & Coffee Cup (Finjan)' },
    subtitle: { he: 'טקס הקשבה ושיחה', ar: 'طقس الإصغاء والحوار', en: 'Ritual of Welcome & Dialogue' },
    description: {
      junior: {
        he: 'קַנְקַן פְּלִיז מַבְרִיק לִמְזִיגַת קָפֶה לָאוֹרְחִים. כְּשֶׁיּוֹשְׁבִים יַחַד מַקְשִׁיבִים יוֹתֵר טוֹב.',
        ar: 'إبريق نحاسي لامع لصب القهوة للضيوف. الجلوس معاً يفتح باب الإصغاء.',
        en: 'A gleaming brass pot used to pour coffee for guests. Sitting together helps everyone listen.',
      },
      explorer: {
        he: 'סביב קנקן הדלה מתקיימת שיחה שקולה שבה זקנים וצעירים מקשיבים ומכבדים את כללי הבית.',
        ar: 'يدور حول الدلّة حوار متزن يصغي فيه الكبار والصغار باحترام لآداب المجلس.',
        en: 'Around the dallah unfolds unhurried dialogue honoring both elders and guests.',
      },
    },
    note: {
      junior: { he: 'טִפָּה שֶׁל סַבְלָנוּת שׁוֹוָה הֲמוֹן.', ar: 'لحظة صبر تصنع فرقاً كبيراً.', en: 'Patience makes conversations warmer.' },
      explorer: { he: 'מרחב להפחתת מתח ולבניית הסכמה.', ar: 'مساحة لتهدئة الخلاف وبناء التفاهم.', en: 'A calm setting for resolving differences.' },
    },
  },
  {
    id: 'bed_gl_sulha',
    kind: 'glossary',
    communityId: 'bedouin',
    universalIdeas: ['peace_unity', 'covenant_trust'],
    placeId: 'negev',
    stationTag: { he: 'מילון · בדואים', ar: 'قاموس · البدو', en: 'Glossary · Bedouin' },
    title: { he: 'סֻלְחָה (פִּיּוּס וְהַקְשָׁבָה)', ar: 'الصلحة (المصالحة والإصغاء)', en: 'Sulha (Traditional Reconciliation)' },
    subtitle: { he: 'יישוב מחלוקות בכבוד', ar: 'حل الخلافات باحترام', en: 'Restoring Peace With Dignity' },
    description: {
      junior: {
        he: 'כְּשֶׁיֵּשׁ רִיב, מְבִיאִים חֲבֵרִים מְכֻבָּדִים שֶׁעוֹזְרִים לְהַשְׁלִים וּלְלַחוֹץ יָד.',
        ar: 'عند وقوع خلاف، يساعد الوسطاء المحترمون على المصالحة وعودة الود.',
        en: 'When arguments happen, respected mediators help everyone forgive and shake hands.',
      },
      explorer: {
        he: 'מנגנון גישור חברתי עתיק המבוסס על הקשבה לכל הצדדים, הכרה בפגיעה והשבת אמון הדדי.',
        ar: 'آلية وساطة اجتماعية عريقة تقوم على سماع الجميع والاعتراف بالحق وإعادة بناء الثقة.',
        en: 'A time-honored mediation practice grounded in listening to all sides and restoring trust.',
      },
    },
    note: {
      junior: { he: 'לְהַשְׁלִים זֶה סִימָן שֶׁל כֹּחַ.', ar: 'المصالحة علامة قوة.', en: 'Making peace takes real courage.' },
      explorer: { he: 'מקביל לערכי גישור ושלום ברחבי המזרח התיכון.', ar: 'يتقاطع مع قيم الوساطة والسلام في المنطقة.', en: 'Echoes mediation traditions across the region.' },
    },
  },

  // ── Circassian (3) ──
  {
    id: 'cir_kfar_kama_src',
    kind: 'source',
    communityId: 'circassian',
    universalIdeas: ['covenant_trust', 'hospitality'],
    placeId: 'galilee',
    stationTag: { he: 'גליל · כפר כמא וריחאניה', ar: 'الجليل · كفر كما والريحانية', en: 'Galilee · Kfar Kama & Rehaniya' },
    title: { he: 'חֲצַר אַבְנֵי בַּזֶּלֶת וּמוֹרֶשֶׁת צֶ׳רְקֶסִית', ar: 'فناء الحجر البازلتي والتراث الشركسي', en: 'Basalt Courtyard & Circassian Heritage' },
    subtitle: { he: 'כפר כמא (1878) וריחאניה', ar: 'كفر كما (1878) والريحانية', en: 'Kfar Kama (1878) & Rehaniya' },
    description: {
      junior: {
        he: 'בְּגָלִיל יֵשׁ כְּפָרִים יָפִים מֵאֶבֶן וְעֵץ. שָׁם שׁוֹמְרִים עַל הַשָּׂפָה, הָאֲרִיגָה וְהַכָּבוֹד.',
        ar: 'في الجليل قرى جميلة من الحجر والخشب تحفظ اللغة والحرف والاحترام.',
        en: 'Peaceful stone-and-wood villages in the Galilee keep Adyghe language, weaving, and courtesy alive.',
      },
      explorer: {
        he: 'בכפר כמא (נוסד 1878) ובריחאניה נשמרים השפה האדיגית, אדריכלות הבזלת והאבן ומלאכת האריגה המסורתית לצד כללי הכבוד החברתיים.',
        ar: 'في كفر كما (1878) والريحانية تُصان اللغة الأديغية وعمارة البازلت والحرف التقليدية إلى جانب قانون الخابزة.',
        en: 'In Kfar Kama (1878) and Rehaniya, communities preserve the Adyghe language, basalt architecture, woven crafts, and ethical courtesy.',
      },
      deep: {
        he: 'הציר האחוד מחבר בין שתי תקופות במורשת הצ׳רקסית בארץ: במאות 14–15 הקימו הסולטנים הממלוכים־בורג׳ים (שמוצאם צ׳רקסי) מדרסות ואכסניות סביב הר הבית בירושלים; ובמאה ה־19, לאחר גלות הקווקז (1864), נוסדו כפר כמא (1878) וריחאניה בגליל תוך שימור השפה האדיגית וקוד האדיגה חאבזה.',
        ar: 'يربط الخط الموحّد بين حقبتَين: بصمة السلاطين المماليك البرجيين (ذوي الأصول الشركسية) في عمارة القدس (القرنان 14–15)، وتأسيس كفر كما (1878) والريحانية في الجليل عقب تهجير 1864.',
        en: 'The unified timeline links two Circassian chapters in the land: Burji Mamluk sultans (largely Circassian) building madrasas and arcades in 14th–15th c. Jerusalem, and the 1878 founding of Kfar Kama and Rehaniya after the 1864 Caucasus exile.',
      },
    },
    note: {
      junior: { he: 'כָּל דּוֹר מְעַבִּיר סִפּוּר וְאֻמָּנוּת לַדּוֹר הַבָּא.', ar: 'ينقل كل جيل القصة والحرفة للجيل القادم.', en: 'Each generation passes stories and crafts onward.' },
      explorer: { he: 'שימור זהות וזיכרון תרבותי מתוך קהילה פתוחה ומכבדת.', ar: 'حفظ الهوية والذاكرة الثقافية داخل مجتمع منفتح.', en: 'Sustaining living heritage with openness and dignity.' },
      deep: { he: 'מדגים רציפות היסטורית בין תרבות הקווקז, ירושלים הממלוכית וחיי הקהילה בגליל בן־זמננו.', ar: 'يجسّد استمرارية تاريخية بين القوقاز والقدس المملوكية والجليل المعاصر.', en: 'Connects Caucasian heritage, Mamluk Jerusalem, and living Galilean village culture.' },
    },
    imageUrl: circassianGalileeImg,
  },
  {
    id: 'cir_gl_khabze',
    kind: 'glossary',
    communityId: 'circassian',
    universalIdeas: ['covenant_trust', 'inner_stillness'],
    placeId: 'galilee',
    stationTag: { he: 'מילון · צ׳רקסים', ar: 'قاموس · الشركس', en: 'Glossary · Circassian' },
    title: { he: 'אֲדִיגֶה חַאבְּזֶה (כְּלָלֵי הַכָּבוֹד)', ar: 'أديغة خابزة (قانون الاحترام)', en: 'Adyghe Khabze (Code of Honor)' },
    subtitle: { he: 'נימוס, איפוק וכבוד לזולת', ar: 'الأدب وضبط النفس والاحترام', en: 'Courtesy, Restraint & Respect' },
    description: {
      junior: {
        he: 'חֹק חֶבְרָתִי יָפֶה שֶׁמְּלַמֵּד לְכַבֵּד מְבֻגָּרִים, לִשְׁמֹר עַל נִימוּס וְלִשְׁלֹט בַּכַּעַס.',
        ar: 'قانون اجتماعي يعلّم احترام الكبار واللطف وضبط الغضب.',
        en: 'An ethical code teaching respect for elders, kindness, and calm self-control.',
      },
      explorer: {
        he: 'אדיגה חאבזה הם כללי התנהגות מסורתיים עתיקים המדגישים כבוד הדדי, נדיבות, איפוק בשעת כעס ויושרה.',
        ar: 'أديغة خابزة منظومة أخلاقية عريقة تؤكد الاحترام المتبادل والكرم وضبط النفس والصدق.',
        en: 'Adyghe Khabze is an ancient ethical code valuing mutual respect, modesty, restraint, and honesty.',
      },
    },
    note: {
      junior: { he: 'נִימוּס פָּשׁוּט עוֹשֶׂה אֶת הַכִּתָּה נְעִימָה.', ar: 'الأدب البسيط يجعل الصف أجمل.', en: 'Everyday courtesy makes every room welcoming.' },
      explorer: { he: 'קו מחבר ברור אל סגולת העצירה והאיפוק.', ar: 'صلة واضحة بفضيلة التوقف وضبط النفس.', en: 'Connects directly to the virtue of mindful pause.' },
    },
  },
  {
    id: 'cir_gl_flag',
    kind: 'glossary',
    communityId: 'circassian',
    universalIdeas: ['diversity', 'peace_unity'],
    placeId: 'galilee',
    stationTag: { he: 'מילון · צ׳רקסים', ar: 'قاموس · الشركس', en: 'Glossary · Circassian' },
    title: { he: 'סֵמֶל שְׁנֵים עָשָׂר הַכּוֹכָבִים וְשָׁלֹשׁ הַחִצִּים', ar: 'شعار الاثني عشر نجماً والأسهم الثلاثة', en: 'Twelve Stars & Three Arrows Emblem' },
    subtitle: { he: 'אחדות של 12 שבטים ושלום', ar: 'وحدة 12 قبيلة والسلام', en: 'Unity of 12 Tribes & Peace' },
    description: {
      junior: {
        he: '12 כּוֹכָבִים שֶׁל אוֹר וְחִצִּים קְשׁוּרִים יַחַד. הֵם מַזְכִּירִים לַעֲבֹד בְּיַחַד בְּשָׁלוֹם.',
        ar: 'اثنا عشر نجماً وثلاثة أسهم معقودة معاً ترمز للوحدة والسلام.',
        en: 'Twelve golden stars and three crossed arrows tied together remind everyone of peaceful unity.',
      },
      explorer: {
        he: 'הסמל (1838) מציג 12 כוכבים לשבטים האדיגיים ו־3 חיצים מוצלבים המסמלים אחדות ושאיפה לשלום.',
        ar: 'يعرض العلم (1838) اثني عشر نجماً للقبائل الأديغية وثلاثة أسهم ترمز للوحدة والسلام.',
        en: 'Adopted in 1838, the 12 stars honor the historic Adyghe tribes while the three crossed arrows represent unity and peace.',
      },
    },
    note: {
      junior: { he: 'גַּם כָּאן 12 מְיֻחָדִים מִתְחַבְּרִים יַחַד.', ar: 'هنا أيضاً يجتمع اثنا عشر عنصراً معاً.', en: 'Another emblem uniting twelve distinct parts.' },
      explorer: { he: 'מעניין להשוות את סמל ה־12 לסמל 12 אבני החושן.', ar: 'مقارنة لافتة بين الاثني عشر نجماً وأحجار الصدرية.', en: 'An intriguing parallel with the 12-stone breastplate.' },
    },
  },

  // ── Bahá’í (3) ──
  {
    id: 'bah_gardens_src',
    kind: 'source',
    communityId: 'bahai',
    universalIdeas: ['inner_stillness', 'peace_unity'],
    placeId: 'haifa_acre',
    stationTag: { he: 'חיפה ועכו · גני הבהאים', ar: 'حيفا وعكا · الحدائق البهائية', en: 'Haifa & Acre · Terraced Gardens' },
    title: { he: 'הַגַּנִּים הַמְּדֹרָגִים בְּחֵיפָה וּבְעַכּוֹ', ar: 'الحدائق المدرّجة في حيفا وعكا', en: 'Symmetrical Gardens of Haifa & Acre' },
    subtitle: { he: 'שלווה, יופי ואחדות האנושות', ar: 'سكينة وجمال ووحدة الإنسانية', en: 'Serenity, Beauty & Human Unity' },
    description: {
      junior: {
        he: 'גַּנִּים יְרֻקִּים עִם פְּרָחִים וּמַדְרֵגוֹת לְבָנוֹת מוּל הַיָּם. מָקוֹם שָׁקֵט לַחֲשֹׁב עַל שָׁלוֹם.',
        ar: 'حدائق خضراء بسلالم بيضاء وزهور أمام البحر. مكان هادئ للتفكير في السلام.',
        en: 'Symmetrical green gardens with flowers and white stairs overlooking the sea — a quiet place for peace.',
      },
      explorer: {
        he: 'המרכז הבהאי העולמי בחיפה ובעכו (ייסוד 1844; הגעה לעכו 1868) מטפח גנים מדורגים המבטאים איזון, שקט ואחדות האנושות.',
        ar: 'يجسّد المركز البهائي في حيفا وعكا (1844 / 1868) عبر حدائقه المدرّجة التوازن والسكينة ووحدة البشرية.',
        en: 'Anchored in Haifa and Acre (founded 1844; Acre 1868), the terraced gardens embody symmetry, calm reflection, and the unity of humanity.',
      },
    },
    note: {
      junior: { he: 'נְשִׁימָה עֲמֻקָּה בְּגַן יָרוֹק מַרְגִּיעָה אֶת הַלֵּב.', ar: 'نَفَس عميق في الحديقة يريح القلب.', en: 'A quiet breath in a garden calms the mind.' },
      explorer: { he: 'אדריכלות גנים ונוף המקשרת סדר צורני לשלום פנימי.', ar: 'تصميم يربط التناسق الهندسي بالسكينة الداخلية.', en: 'Landscape symmetry designed to invite inner peace.' },
    },
    imageUrl: bahaiGardensImg,
  },
  {
    id: 'bah_gl_nine_star',
    kind: 'glossary',
    communityId: 'bahai',
    universalIdeas: ['diversity', 'light_wisdom'],
    placeId: 'haifa_acre',
    stationTag: { he: 'מילון · בהאים', ar: 'قاموس · البهائية', en: 'Glossary · Bahá’í' },
    title: { he: 'כּוֹכַב תִּשְׁעַת הַקְּרָנִים', ar: 'النجمة ذات التسعة رؤوس', en: 'Nine-Pointed Star' },
    subtitle: { he: 'שלמות ואחדות מגוונת', ar: 'الكمال والوحدة المتنوعة', en: 'Wholeness & Unity in Diversity' },
    description: {
      junior: {
        he: 'כּוֹכָב עִם 9 קְרָנִים שׁוֹנוֹת שֶׁמְּחֻבָּרוֹת לְמֶרְכָּז אֶחָד. הוּא מְלַמֵּד שֶׁכֻּלָּנוּ מִשְׁפָּחָה אַחַת.',
        ar: 'نجمة ذات 9 رؤوس متصلة بمركز واحد، تذكّرنا بأن البشر أسرة واحدة.',
        en: 'A star with nine equal rays meeting at one center — reminding us all people share one earth.',
      },
      explorer: {
        he: 'הספרה 9 מסמלת שלמות והכללה — אחדות של עמים ותרבויות רבות בתוך מכלול אנושי אחד.',
        ar: 'يرمز الرقم 9 إلى الكمال والشمول — وحدة الشعوب والثقافات ضمن عائلة إنسانية واحدة.',
        en: 'The number nine symbolizes wholeness and inclusion — diverse peoples united as one human family.',
      },
    },
    note: {
      junior: { he: 'כָּל קֶרֶן עוֹזֶרֶת לַכּוֹכָב לְהָאִיר.', ar: 'كل شعاع يساعد النجمة على الإضاءة.', en: 'Every ray helps the star shine evenly.' },
      explorer: { he: 'ביטוי חזותי לרעיון „אחדות בריבוי”.', ar: 'تعبير بصري عن مبدأ «الوحدة في التنوع».', en: 'A geometric expression of unity in diversity.' },
    },
  },
  {
    id: 'bah_gl_oneness',
    kind: 'glossary',
    communityId: 'bahai',
    universalIdeas: ['peace_unity', 'dialogue_balance'],
    placeId: 'haifa_acre',
    stationTag: { he: 'מילון · בהאים', ar: 'قاموس · البهائية', en: 'Glossary · Bahá’í' },
    title: { he: 'אֲחִידוּת הָאֱנוֹשׁוּת וְהִתְיַעֲצוּת', ar: 'وحدة الإنسانية والتشاور', en: 'Oneness & Consultation' },
    subtitle: { he: 'חיפוש אמת משותף', ar: 'البحث المشترك عن الحقيقة', en: 'Shared Search for Understanding' },
    description: {
      junior: {
        he: 'מַקְשִׁיבִים לְרַעְיוֹנוֹת שֶׁל כֻּלָּם כְּדֵי לִמְצֹא פִּתְרוֹן טוֹב יוֹתֵר יַחַד.',
        ar: 'نصغي لأفكار الجميع لإيجاد حل أفضل معاً.',
        en: 'Listening to everyone’s ideas helps a group discover a wiser solution together.',
      },
      explorer: {
        he: 'עקרון ההתייעצות הבהאי מעודד הצגת דעה בענווה והקשבה פתוחה, במטרה להגיע לאמת משותפת ולא לניצחון בוויכוח.',
        ar: 'يشجّع مبدأ التشاور على طرح الرأي بتواضع والإصغاء بانفتاح بهدف الوصول إلى فهم مشترك.',
        en: 'Consultation encourages offering ideas humbly and listening openly to reach shared truth rather than win an argument.',
      },
    },
    note: {
      junior: { he: 'שְׁנֵי רָאשִׁים חוֹקְרִים טוֹב מֵאֶחָד.', ar: 'عقلان يفكران معاً أفضل من واحد.', en: 'Thinking together brings clearer answers.' },
      explorer: { he: 'מתחבר ישירות לסגולת האיזון והשיח ההוגן.', ar: 'يتصل مباشرة بفضيلة التوازن والحوار العادل.', en: 'Connects directly with the virtue of balanced dialogue.' },
    },
  },
];

/**
 * 9 Unified Parallel Timeline Library Sources & Glossary entries (5 comparative sources + 4 glossary cards)
 * synthesizing the 4 pillars of the Unified Comparative Timeline with full 3-tier age depth (under_9, 9_14, 14_plus).
 */
const UNIFIED_TIMELINE_LIBRARY_ITEMS: MatrixSourceItem[] = [
  {
    id: 'src_unified_spatial_dialogue',
    kind: 'source',
    communityId: 'judaism',
    universalIdeas: ['peace_unity', 'diversity'],
    placeId: 'temple_mount',
    stationTag: { he: 'הציר האחוד · קו הרקיע של ירושלים', ar: 'الخط الموحّد · أفق القدس المشترك', en: 'Unified Timeline · Jerusalem Skyline' },
    title: { he: 'קְדֻשָּׁה בְּשְׁכֵנוּת: מִבֵּית הַמִּקְדָּשׁ לְכִפַּת הַסֶּלַע וּכְנֵסִיַּת הַקֶּבֶר', ar: 'قداسة متجاورة: من الهيكل إلى قبة الصخرة وكنيسة القيامة', en: 'Shared Sacred Skyline: Temple Mount, Dome of the Rock & Holy Sepulchre' },
    subtitle: { he: 'שיח מרחבי ובנייה לאורך הדורות', ar: 'حوار مكاني ومعماري عبر الأجيال', en: 'Spatial & Architectural Dialogue Across Ages' },
    description: {
      junior: {
        he: 'בְּיְרוּשָׁלַיִם עוֹמְדִים זֶה לְיַד זֶה הַכֹּתֶל, כִּפַּת הַסֶּלַע וּכְנֵסִיַּת הַקֶּבֶר. הָאֲבָנִים הַלְּבָנוֹת מַזְכִּירוֹת לָנוּ לִחְיוֹת יַחַד בְּכָבוֹד.',
        ar: 'في القدس تتجاور المعالم المقدسة وتذكّرنا حجارتها البيضاء بالعيش معاً باحترام وسلام.',
        en: 'In Jerusalem, sacred landmarks stand side by side — their bright stones remind us to live together with respect.',
      },
      explorer: {
        he: 'לאורך אלפי שנים נבנו בירושלים אתרים קדושים השוכנים בסמיכות מפליאה: אבן השתייה והכותל המערבי מהתקופה ההרודיאנית, כיפת האולם העגול של כנסיית הקבר (335), כיפת הסלע ומסגד אל־אקצא (687–691), קשתות ממלוכיות וחומות סולימאן (1537–1541).',
        ar: 'على مدى آلاف السنين تلاقت في القدس معالم مقدسة متجاورة: الحائط الغربي وتوسعة هيرودس، وقبة كنيسة القيامة (335 م)، وقبة الصخرة والأقصى (687–691 م)، وأقواس المماليك وأسوار سليمان.',
        en: 'Across millennia, Jerusalem’s landmarks rose in close dialogue: the Foundation Stone and Herodian Western Wall, the Holy Sepulchre Rotunda (335 CE), the Dome of the Rock and Al-Aqsa (687–691 CE), Mamluk arcades, and Suleiman’s walls (1537–1541).',
      },
      deep: {
        he: 'אחד הצירים המרכזיים במסמך האחוד הוא חפיפת הקדושה המרחבית והדיאלוג האדריכלי בין שלוש הדתות בירושלים: הרחבת הר הבית של הורדוס (22–19 לפנה״ס), האולם העגול של כנסיית הקבר (335), כיפת הסלע האומיית (687–691/2) המתכתבת במידותיה עם הרוטונדה, בניית המדרסות הממלוכיות־צ׳רקסיות, חשיפת הכותל לאחר רעש 1546, וחוק השמירה על המקומות הקדושים (1967).',
        ar: 'يُبرز الخط الموحّد الحوار المكاني والمعماري في القدس: منصة هيرودس (22–19 ق.م)، روتوندا كنيسة القيامة (335 م)، قبة الصخرة الأموية (687–691 م) المتحاورة هندسياً معها، مدارس المماليك البرجيين، وأسوار سليمان حتى قانون حماية الأماكن المقدسة (1967).',
        en: 'A central pillar of the Unified Document is tri-faith spatial sanctity and architectural dialogue: Herod’s platform (22–19 BCE), the Holy Sepulchre Rotunda (335 CE), the Umayyad Dome of the Rock (687–691/2) echoing the Rotunda’s proportions, Burji Mamluk madrasas, the 1546 quake exposing the Western Wall, and the 1967 Protection of Holy Places Law.',
      },
    },
    note: {
      junior: { he: 'מָקוֹם אֶחָד יָכוֹל לִהְיוֹת יָקָר לְהַרְבֵּה לְבָבוֹת.', ar: 'مكان واحد يمكن أن يكون عزيزاً على قلوب كثيرة.', en: 'One city can be dear to many hearts.' },
      explorer: { he: 'המבנים מדברים זה עם זה בצורות עגולות, בקשתות ובאבן ירושלמית אחת.', ar: 'تتحاور المباني بالقباب والأقواس والحجر المقدسي الواحد.', en: 'Domes, arches, and Jerusalem stone create a visual conversation across eras.' },
      deep: { he: 'הבנת שכבות האדריכלות מונעת ראייה חד־ממדית וממחישה שותפות היסטורית רציפה במרחב אחד.', ar: 'يكشف تتبّع الطبقات المعمارية تاريخاً مشتركاً متداخلاً لا أحادي البعد.', en: 'Reading architectural layers together reveals intertwined history rather than isolated silos.' },
    },
    imageUrl: COMMUNITY_ILLUSTRATIONS.judaism,
  },
  {
    id: 'src_medieval_philosophy_bridge',
    kind: 'source',
    communityId: 'islam',
    universalIdeas: ['light_wisdom', 'dialogue_balance'],
    placeId: 'dome_of_the_rock',
    stationTag: { he: 'הציר האחוד · גשר ההוגים (מאות 8–13)', ar: 'الخط الموحّد · جسر الفلاسفة (القرون 8–13)', en: 'Unified Timeline · Bridge of Thinkers (8th–13th c.)' },
    title: { he: 'גֶּשֶׁר הַסְּפָרִים וְהַחָכְמָה בֵּין שָׁלֹשׁ הַדָּתוֹת', ar: 'جسر الكتب والحكمة بين الأديان الثلاثة', en: 'Bridge of Books & Wisdom Across Three Faiths' },
    subtitle: { he: 'מבגדאד ואנדלוסיה ועד אירופה', ar: 'من بغداد والأندلس إلى أوروبا', en: 'From Baghdad & Andalusia to Europe' },
    description: {
      junior: {
        he: 'חֲכָמִים מֻסְלְמִים, יְהוּדִים וְנוֹצְרִים תִּרְגְּמוּ סְפָרִים מִשָּׂפָה לְשָׂפָה וְלָמְדוּ זֶה מִזֶּה שְׁאֵלוֹת חֲכָמוֹת.',
        ar: 'ترجم علماء مسلمون ويهود ومسيحيون الكتب من لغة إلى أخرى وتعلّم بعضهم من بعض.',
        en: 'Muslim, Jewish, and Christian scholars translated books across languages and learned from one another.',
      },
      explorer: {
        he: 'מתור הזהב של התרגום בבגדאד (786–833) ועד ספרד ואירופה במאות 10–13, הוגים משלוש הדתות קראו זה את ספרי זה: רב סעדיה גאון ורבי יהודה הלוי, אבן סינא, אל־ע׳זאלי ואבן רושד, הרמב״ם („מורה נבוכים”), ואלברטוס מגנוס ותומאס אקווינס.',
        ar: 'من عصر الترجمة في بغداد (786–833) إلى الأندلس وأوروبا، قرأ مفكرو الأديان الثلاثة كتب بعضهم: سعديا غاؤون، ابن سينا، الغزالي، ابن رشد، موسى بن ميمون، وألبرتوس ماغنوس وتوما الأكويني.',
        en: 'From Baghdad’s translation movement (786–833) to Andalusia and Europe, thinkers across all three faiths studied one another’s works: Saadia Gaon, Ibn Sina, al-Ghazali, Ibn Rushd, Maimonides, Yehuda Halevi, Albertus Magnus, and Thomas Aquinas.',
      },
      deep: {
        he: 'הציר האחוד מדגים הפריה פילוסופית מסונכרנת: מורשת אפלטון ואריסטו תורגמה לערבית (אל־כנדי, אל־פאראבי), הגיעה לשיאה באסלאם (אבן סינא, „הפלת הפילוסופים” לאל־ע׳זאלי ו„הפלת ההפלה” לאבן רושד), שוחחה עם ההגות היהודית (דאוד אל־מקמץ, רס״ג, ריה״ל, „מורה נבוכים” לרמב״ם וחסדאי קרשקש), ותורגמה ללטינית שם עיצבה את הסכולסטיקה הנוצרית (אלברטוס מגנוס ותומאס אקווינס).',
        ar: 'يُظهر الخط الموحّد تلاقحاً فلسفياً متزامناً: من ترجمة أرسطو وأفلاطون (الكندي والفارابي) إلى ذروة الفلسفة الإسلامية (ابن سينا، «تهافت الفلاسفة» للغزالي، «تهافت التهافت» لابن رشد) واليهودية (سعديا غاؤون، يهودا اللاوي، «دلالة الحائرين» لابن ميمون، حسداي قرقش) وصولاً إلى السكولاستية اللاتينية (ألبرتوس ماغنوس وتوما الأكويني).',
        en: 'The Unified Document traces synchronized intellectual cross-pollination: Greek classics translated into Arabic (al-Kindi, al-Farabi), flowering in Ibn Sina, al-Ghazali (*Incoherence of the Philosophers*), and Ibn Rushd (*Incoherence of the Incoherence*), engaging Jewish thinkers (al-Muqammis, Saadia Gaon, Halevi, Maimonides’ *Guide for the Perplexed*, Crescas), and translating into Latin to shape Christian Scholasticism (Albertus Magnus, Thomas Aquinas).',
      },
    },
    note: {
      junior: { he: 'חָכְמָה שֶׁחוֹלְקִים אוֹתָהּ גְּדֵלָה לְכֻלָּם.', ar: 'الحكمة التي نتشاركها تكبر للجميع.', en: 'Wisdom grows bigger whenever it is shared.' },
      explorer: { he: 'הרמב״ם ואבן רושד נולדו באותה עיר (קורדובה) ושניהם השפיעו עמוקות על תומאס אקווינס.', ar: 'وُلد ابن رشد وابن ميمون في قرطبة وأثّر كلاهما بعمق في توما الأكويني.', en: 'Both Maimonides and Ibn Rushd were born in Córdoba and deeply influenced Thomas Aquinas.' },
      deep: { he: 'מוכיח כי ההגות הדתית של שלוש המסורות צמחה כרשת שיח מתמדת ולא בעולמות מנותקים.', ar: 'يبرهن أن الفكر الديني والفلسفي للأديان الثلاثة نما كشبكة حوار متصلة لا جزر منفصلة.', en: 'Demonstrates that religious philosophy across Judaism, Islam, and Christianity grew as one interconnected conversation.' },
    },
    imageUrl: islamDomeRockImg,
  },
  {
    id: 'src_councils_and_status_quo',
    kind: 'source',
    communityId: 'christianity',
    universalIdeas: ['dialogue_balance', 'covenant_trust'],
    placeId: 'church_of_the_holy_sepulchre',
    stationTag: { he: 'הציר האחוד · ועידות, מפתחות והסכמים', ar: 'الخط الموحّد · المجامع والمفاتيح والاتفاقات', en: 'Unified Timeline · Councils, Keys & Accords' },
    title: { he: 'מִמַּפְתְּחוֹת כְּנֵסִיַּת הַקֶּבֶר עַד הֶסְדֵּרֵי הַשִּׁתּוּף', ar: 'من مفاتيح كنيسة القيامة إلى اتفاقات التعايش', en: 'From the Holy Sepulchre Keys to Shared Stewardship' },
    subtitle: { he: '325 · 1187 · 1757 · 1852 · 2017', ar: '325 · 1187 · 1757 · 1852 · 2017', en: '325 · 1187 · 1757 · 1852 · 2017' },
    description: {
      junior: {
        he: 'שְׁתֵּי מִשְׁפָּחוֹת בִּירוּשָׁלַיִם שׁוֹמְרוֹת כְּבָר מֵאוֹת שָׁנִים עַל הַמַּפְתֵּחַ שֶׁל כְּנֵסִיַּת הַקֶּבֶר וּפוֹתְחוֹת אֶת הַשַּׁעַר לְכֻלָּם בְּשָׁלוֹם.',
        ar: 'تحفظ عائلتان في القدس مفتاح كنيسة القيامة منذ قرون وتفتحان الباب للجميع بسلام.',
        en: 'For centuries, two Jerusalem families have kept the Holy Sepulchre key and opened its doors in peace for all.',
      },
      explorer: {
        he: 'לאחר שהתפצלו העדות הנוצריות בוועידות הקדומות (ניקיאה 325, אפסוס 431, כלקדון 451) ובפילוג 1054, נבנו מנגנוני אמון משותפים בירושלים: הפקדת מפתחות כנסיית הקבר בידי משפחות ג׳ודה ונוסייבה (1187), צווי השליטים העות׳מאנים (1690–1757), הסכמי 1852–1878 והשיפוץ המשותף ב־2016–2017.',
        ar: 'بعد تنوّع الكنائس منذ المجامع القديمة (325–451) وانشقاق 1054، نشأت آليات ثقة مشتركة في القدس: إيداع مفاتيح القيامة لدى عائلتَي جودة ونسيبة (1187)، والفرمانات العثمانية (1690–1757)، واتفاقات 1852–1878 وترميم 2016–2017.',
        en: 'As distinct churches emerged through early councils (325–451) and 1054, Jerusalem developed enduring trust frameworks: entrusting the Sepulchre keys to the Joudeh and Nuseibeh families (1187), Ottoman decrees (1690–1757), 1852–1878 agreements, and the 2016–2017 joint restoration.',
      },
      deep: {
        he: 'רצף משפטי־היסטורי ייחודי של 1,700 שנה: מוועידות ניקיאה (325), קונסטנטינופול (381), אפסוס (431), כלקדון (451), קונסטנטינופול II–IV וניקיאה II (787), דרך חוזה עומר (~638), משמרת המפתחות של צלאח א־דין (1187), זכויות הפרנציסקנים במאה ה־14, הפרמאנים (1690, 1740, 1757), צו הסטטוס קוו (1852), חוזי פריז (1856) וברלין (1878), דבר המלך במועצה (1924) ועד השיפוץ הבין־עדתי של האדיקולה (2016–2017).',
        ar: 'تسلسل قانوني وتاريخي فريد يمتد 1700 عام: من المجامع المسكونية والعهدة العمرية (638) وأمانة المفاتيح (1187) وحضور الفرنسيسكان والفرمانات العثمانية ومرسوم الوضع القائم (1852) ومعاهدتَي باريس وبرلين ومرسوم 1924 حتى ترميم 2016–2017.',
        en: 'A remarkable 1,700-year legal continuum: from early ecumenical councils (325–870) and the Pact of Umar (~638) through Saladin’s 1187 key custody, 14th-c. Franciscan rights, Ottoman Firmans (1690–1757), the 1852 Status Quo, Treaties of Paris (1856) & Berlin (1878), the 1924 Mandate Order in Council, to the 2016–2017 inter-denominational restoration.',
      },
    },
    note: {
      junior: { he: 'הַסְכָּמָה בְּרוּרָה שׁוֹמֶרֶת עַל שֶׁקֶט וְחֲבֵרוּת.', ar: 'الاتفاق الواضح يحفظ الهدوء والصداقة.', en: 'Clear agreements help everyone stay friends.' },
      explorer: { he: 'אמון בין־דתי אינו רק מילה יפה — הוא מתקיים מדי בוקר בפתיחת הדלת.', ar: 'الثقة بين الأديان ممارسة يومية حقيقية عند فتح الباب كل صباح.', en: 'Interfaith trust lives in daily practice each morning the doors open.' },
      deep: { he: 'מופת מחקרי לניהול מרחב משותף רווי רגישות באמצעות הסכמה היסטורית ומתווכים מוסכמים.', ar: 'نموذج تاريخي لإدارة الفضاءات المشتركة الحساسة عبر التوافق والوساطة الموثوقة.', en: 'A landmark case study in governing sensitive shared spaces through agreed rules and trusted custodians.' },
    },
    imageUrl: christianSepulchreImg,
  },
  {
    id: 'src_minority_communities_mosaic',
    kind: 'source',
    communityId: 'circassian',
    universalIdeas: ['diversity', 'hospitality'],
    placeId: 'hall_of_communities',
    stationTag: { he: 'הציר האחוד · פסיפס הקהילות והמיעוטים', ar: 'الخط الموحّد · فسيفساء المجتمعات والأقليات', en: 'Unified Timeline · Mosaic of Communities' },
    title: { he: 'שֶׁבַע וְעוֹד קְהִלּוֹת בְּצִיר הַזְּמַן הָאֶחָד', ar: 'فسيفساء المجتمعات والأقليات عبر العصور', en: 'Mosaic of Minority Communities Across the Ages' },
    subtitle: { he: 'שומרונים, קראים, דרוזים, בדואים, צ׳רקסים, בהאים ואחמדים', ar: 'السامريون، القراؤون، الدروز، البدو، الشركس، البهائيون والأحمديون', en: 'Samaritans, Karaites, Druze, Bedouins, Circassians, Bahá’ís & Ahmadis' },
    description: {
      junior: {
        he: 'בָּאָרֶץ חַיּוֹת יַחַד הַרְבֵּה קְהִלּוֹת מְיֻחָדוֹת — מֵהַר גְּרִיזִים וְעַד הַגָּלִיל, חֵיפָה וְהַנֶּגֶב. כָּל קְהִלָּה מְבִיאָה סִפּוּר וְאוֹר.',
        ar: 'تعيش في البلاد مجتمعات كثيرة مميزة من جبل جرزيم إلى الجليل وحيفا والنقب، ولكل مجتمع قصته ونوره.',
        en: 'Many unique communities share this land — from Mt. Gerizim to the Galilee, Haifa, and the Negev — each adding its own light.',
      },
      explorer: {
        he: 'ציר הזמן האחוד משלב בתוך ההיסטוריה הכללית גם את סיפורן של קהילות המיעוט: השומרונים בהר גריזים (ותעודת ההגנה מ־1841), הקראים בירושלים (מאה 8), הדרוזים (מאה 11), שבטי הבדואים בנגב ובגליל, הצ׳רקסים בכפר כמא ובריחאניה (1878), הבהאים בחיפה ובעכו (1868) והאחמדים בכבאביר (1934).',
        ar: 'يدمج الخط الزمني الموحّد قصص المجتمعات الأصيلة: السامريون (ووثيقة 1841)، القراؤون في القدس (القرن 8)، الدروز (القرن 11)، البدو، الشركس في كفر كما والريحانية (1878)، البهائيون (1868)، والأحمديون في الكبابير (1934).',
        en: 'The Unified Timeline weaves minority communities directly into regional history: Samaritans at Mt. Gerizim (and 1841 rescue), Karaites in Jerusalem (8th c.), Druze (11th c.), Bedouins in Negev & Galilee, Circassians in Kfar Kama & Rehaniya (1878), Bahá’ís in Haifa & Acre (1868), and Ahmadis in Kababir (1934).',
      },
      deep: {
        he: 'מבט משולב על שבע קהילות מיעוט לאורך התקופות: השומרונים (מגלות אשור 722 לפנה״ס ומרידות ביזנטיון 484 ועד 1841), היהדות הקראית (מאה 8, ישיבת ירושלים, חורבן 1071/1099 ושיקום 1250), העדה הדרוזית (מאה 11), הבדואים (מאות 16–19), הצ׳רקסים (ממלוכים־בורג׳ים, גלות 1864 וכפר כמא 1878), הבהאים (1844 / 1868) והאחמדים (1889 / מסגד מחמוד 1934).',
        ar: 'رؤية شاملة لسبع جماعات عبر العصور: السامريون (من 722 ق.م و484 م حتى 1841)، القراؤون (القرن 8 و1250)، الدروز (القرن 11)، البدو (القرون 16–19)، الشركس (المماليك البرجيون و1864 و1878)، البهائيون (1844/1868)، والأحمديون (1889/1934).',
        en: 'An integrated portrait of seven minority communities across eras: Samaritans (722 BCE, 484 CE revolts, 1841 protection), Karaites (8th c. Jerusalem academy, 1071/1099, 1250 revival), Druze (11th c.), Bedouins (16th–19th c.), Circassians (Burji Mamluks, 1864 exile, 1878 Galilee), Bahá’ís (1844/1868), and Ahmadis (1889 / Mahmood Mosque 1934).',
      },
    },
    note: {
      junior: { he: 'גַּם קְבוּצָה קְטַנָּה הִיא חֵלֶק חָשׁוּב מֵהַסִּפּוּר הַגָּדוֹל.', ar: 'حتى الجماعة الصغيرة جزء مهم من الحكاية الكبرى.', en: 'Even a small community is a precious part of the big story.' },
      explorer: { he: 'הסיפור של הארץ שלם רק כשמקשיבים גם לקולות של הקהילות הקטנות יותר.', ar: 'تكتمل صورة البلاد حين نصغي أيضاً لأصوات المجتمعات الأصغر.', en: 'The region’s story is whole only when smaller communities are heard too.' },
      deep: { he: 'הציר האחוד מסמן גם את פערי המחקר הפתוחים (היסטוריה כפרית דרוזית, תיעוד שבטי בדואי וקהילות מקומיות במאה ה־20) להרחבה עתידית.', ar: 'يحدّد الخط الموحّد أيضاً الفجوات البحثية المفتوحة حول القرى الدرزية والقبائل البدوية والمجتمعات المحلية في القرن العشرين لتوسيعها مستقبلاً.', en: 'The document also transparently flags open research gaps (Druze village archives, Bedouin tribal histories, 20th-c. local communities) for future expansion.' },
    },
    imageUrl: circassianGalileeImg,
  },
  {
    id: 'src_tradition_vs_research_method',
    kind: 'source',
    communityId: 'judaism',
    universalIdeas: ['light_wisdom', 'dialogue_balance'],
    placeId: 'hall_of_communities',
    stationTag: { he: 'הציר האחוד · איך קוראים זמן ומקורות', ar: 'الخط الموحّد · كيف نقرأ الزمن والمصادر', en: 'Unified Timeline · Reading Time & Sources' },
    title: { he: 'זִכָּרוֹן מָסוֹרְתִּי מוּל תֵּאוֹרוּךְ מֶחְקָרִי', ar: 'الذاكرة التراثية مقابل التأريخ البحثي', en: 'Traditional Memory vs. Historical Dating' },
    subtitle: { he: 'שקיפות, סקרנות וכבוד לשתי נקודות מבט', ar: 'شفافية وفضول واحترام لوجهتَي النظر', en: 'Transparency, Curiosity & Respectful Reading' },
    description: {
      junior: {
        he: 'לִפְעָמִים סִפּוּר מִשְׁפַּחְתִּי וְסֵפֶר הִיסְטוֹרְיָה סוֹפְרִים שָׁנִים בְּצוּרָה קְצָת שׁוֹנָה — אֶפְשָׁר לִלְמֹד וּלְכַבֵּד אֶת שְׁנֵיהֶם.',
        ar: 'أحياناً تحسب الذاكرة التراثية وكتب التاريخ السنوات بطريقتين مختلفتين — ويمكننا احترامهما معاً.',
        en: 'Sometimes family traditions and history books count years a little differently — we can learn respectfully from both.',
      },
      explorer: {
        he: 'בעת קריאת ציר הזמן האחוד אנו מבדילים בכבוד בין זיכרון מסורתי (איך קהילה מספרת את סיפורה מדור לדור) לבין מחקר עבר מבוסס ממצאים (לוחות שנה, כתובות ומבנים עתיקים) — למשל במשך ימי בית שני או בראשית הקהילה השומרונית.',
        ar: 'عند قراءة الخط الزمني الموحّد نميّز باحترام بين الذاكرة التراثية المتوارثة والتأريخ البحثي القائم على النقوش والآثار، مثل مدة الهيكل الثاني أو نشأة معبد جرزيم.',
        en: 'Reading the Unified Timeline means distinguishing respectfully between communal memory (how a tradition tells its story) and evidence-based historical dating (inscriptions, calendars, archaeology) — such as Second Temple years or Mt. Gerizim’s origins.',
      },
      deep: {
        he: 'המסמך האחוד מציג בשקיפות מלאה שלושה מוקדי פער מתודולוגיים: (1) בית שני — 420 שנה בכרונולוגיית חז״ל („סדר עולם”, חורבן בית ראשון ב־431 לפנה״ס) מול 585 שנה במחקר האקדמי (586 לפנה״ס – 70 לספירה); (2) מקדש הר גריזים — זיכרון שומרוני מימי המשכן מול תיארוך מחקרי לתקופה הפרסית־הלניסטית; (3) המאה ה־7 באסלאם — הערכות מסורתיות (כגון לידת מוחמד ~575, כיבוש ירושלים ~636–638) לצד דיון היסטוריוגרפי עכשווי.',
        ar: 'يعرض المسند الموحّد بشفافية ثلاث نقاط مقارنة منهجية: (1) مدة الهيكل الثاني (420 عاماً في تسلسل «سيدر عولام» مقابل 585 عاماً أكاديمياً بين 586 ق.م و70 م)، (2) معبد جبل جرزيم (الذاكرة السامرية مقابل الحقبة الفارسية الهلنستية)، (3) تأريخ القرن السابع المبكر في الإسلام (~575، ~636–638 م).',
        en: 'The Unified Document transparently highlights three methodological distinctions: (1) Second Temple duration — 420 years in classical rabbinic Seder Olam (First Temple destruction ~431 BCE) vs. 585 years in academic history (586 BCE – 70 CE); (2) Mt. Gerizim — Samaritan Tabernacle continuity vs. Persian–Hellenistic archaeological dating; (3) early 7th-c. Islamic chronology (~575 birth, ~636–638 Jerusalem) alongside modern historiography.',
      },
    },
    note: {
      junior: { he: 'סַקְרָנוּת וְכָבוֹד הוֹלְכִים תָּמִיד יַחַד.', ar: 'الفضول والاحترام يسيران دائماً معاً.', en: 'Curiosity and respect always walk hand in hand.' },
      explorer: { he: 'שקיפות במקורות מלמדת אותנו לשאול שאלות חכמות בלי לפגוע באמונה של איש.', ar: 'الشفافية في المصادر تعلّمنا طرح أسئلة ذكية دون المساس بإيمان أحد.', en: 'Source transparency teaches thoughtful inquiry without diminishing anyone’s faith.' },
      deep: { he: 'עיקרון מפתח בחינוך בין־דתי: הפרדה בין תיאור זיכרון מסורתי לתיארוך מדעי בונה אמינות ואמון.', ar: 'مبدأ أساسي في التربية الحوارية: التمييز الواضح بين الذاكرة الدينية والتأريخ الأكاديمي يبني الثقة.', en: 'Core interfaith pedagogy: separating traditional memory from academic dating builds intellectual honesty and trust.' },
    },
    minBand: '9_14',
  },
  // ── 4 Unified Timeline Glossary Entries ──
  {
    id: 'gl_unified_pact_of_umar',
    kind: 'glossary',
    communityId: 'islam',
    universalIdeas: ['covenant_trust', 'hospitality'],
    placeId: 'dome_of_the_rock',
    stationTag: { he: 'מילון · הציר האחוד', ar: 'قاموس · الخط الموحّد', en: 'Glossary · Unified Timeline' },
    title: { he: 'חוֹזֶה עוֹמֶר (הֶסְכֵּם הַגָּנָה בִּירוּשָׁלַיִם)', ar: 'العهدة العمرية (ميثاق الأمان في القدس)', en: 'Pact of Umar (Jerusalem Protection Covenant)' },
    subtitle: { he: 'סביב 636–638 לספירה', ar: 'نحو 636–638 م', en: '~636–638 CE' },
    description: {
      junior: {
        he: 'הַבְטָחָה עַתִּיקָה בִּירוּשָׁלַיִם לִשְׁמֹר עַל הַתּוֹשָׁבִים וְעַל בָּתֵּי הַתְּפִלָּה שֶׁלָּהֶם.',
        ar: 'عهد قديم في القدس لحماية السكان وأماكن عبادتهم بسلام.',
        en: 'An ancient promise in Jerusalem to protect residents and their houses of prayer.',
      },
      explorer: {
        he: 'כתב האמנה ההיסטורי שיוחס לח׳ליף עומר בן אל־ח׳טאב עם כניסת המוסלמים לירושלים (~638), אשר הבטיח את שלום התושבים, את שימור כנסיית הקבר ואת פתיחת העיר לשיבת משפחות יהודיות.',
        ar: 'الوثيقة التاريخية المنسوبة للخليفة عمر بن الخطاب عند دخول القدس (نحو 638 م)، والتي كفلت أمان السكان وحماية كنيسة القيامة وحرية العبادة.',
        en: 'The historic covenant associated with Caliph Umar upon entering Jerusalem (~638 CE), guaranteeing residents’ safety, preserving the Holy Sepulchre, and permitting Jewish return.',
      },
      deep: {
        he: '„העוהדה אל־עומריה” (~636–638 לספירה) היא מסמך היסטורי ומכונן במורשת ירושלים: על פי המסורת, עומר סירב להתפלל בתוך כנסיית הקבר כדי שלא תהפוך למסגד והתפלל בסמוך (מקום מסגד עומר). המסמך משמש עד היום נקודת ייחוס לדיון על הגנת מקומות קדושים.',
        ar: '«العهدة العمرية» (~636–638 م) وثيقة تأسيسية في ذاكرة القدس: وفق الرواية التراثية رفض عمر الصلاة داخل كنيسة القيامة صوناً لها وصلّى خارجها حيث أُقيم لاحقاً مسجد عمر.',
        en: 'The Covenant of Umar (~636–638 CE) is a foundational Jerusalem charter: tradition recounts Umar declining to pray inside the Holy Sepulchre so it would remain a church, praying outside instead (site of the Mosque of Umar).',
      },
    },
    note: {
      junior: { he: 'מְכַבְּדִים אֶת בֵּית הַתְּפִלָּה שֶׁל כָּל שָׁכֵן.', ar: 'نحترم مكان عبادة كل جار.', en: 'Respect every neighbor’s house of prayer.' },
      explorer: { he: 'נקודת מפגש מוקדמת בין שלוש הדתות בירושלים.', ar: 'محطة تلاقٍ مبكرة بين الأديان الثلاثة في القدس.', en: 'An early landmark of tri-faith encounter in Jerusalem.' },
      deep: { he: 'מהווה אבן דרך ראשונה בשרשרת ההסכמות הירושלמית הממשיכה אל צלאח א־דין (1187) והסטטוס קוו (1852).', ar: 'تشكل الحلقة الأولى في سلسلة المواثيق المقدسية الممتدة إلى صلاح الدين (1187) والوضع القائم (1852).', en: 'Forms the opening link in Jerusalem’s charter tradition continuing through Saladin (1187) and the Status Quo (1852).' },
    },
  },
  {
    id: 'gl_unified_golden_age_bridge',
    kind: 'glossary',
    communityId: 'islam',
    universalIdeas: ['light_wisdom', 'diversity'],
    placeId: 'hall_of_communities',
    stationTag: { he: 'מילון · הציר האחוד', ar: 'قاموس · الخط الموحّد', en: 'Glossary · Unified Timeline' },
    title: { he: 'תּוֹר הַזָּהָב שֶׁל הַתַּרְגּוּם וְהַמַּדָּע', ar: 'العصر الذهبي للترجمة والعلم', en: 'Golden Age of Translation & Science' },
    subtitle: { he: 'מאות 8–13 · בגדאד, ירושלים וקורדובה', ar: 'القرون 8–13 · بغداد والقدس وقرطبة', en: '8th–13th c. · Baghdad, Jerusalem & Córdoba' },
    description: {
      junior: {
        he: 'תְּקוּפָה מְיֻחֶדֶת שֶׁבָּהּ אֲנָשִׁים מִשָּׂפוֹת שׁוֹנוֹת תִּרְגְּמוּ סְפָרִים וְגִלּוּ דְּבָרִים חֲדָשִׁים בְּיַחַד.',
        ar: 'عصر مميز ترجم فيه الناس من لغات مختلفة الكتب واكتشفوا العلوم معاً.',
        en: 'A bright era when speakers of many languages translated books and made discoveries together.',
      },
      explorer: {
        he: 'מפעל רחב־היקף מן המאה ה־8 בבגדאד (הארון א־רשיד ואל־מאמון) ועד ספרד, שבו תורגמו ספרי רפואה, כוכבים ומתמטיקה לערבית, לעברית וללטינית בידי חכמים מוסלמים, נוצרים ויהודים.',
        ar: 'حركة علمية واسعة منذ القرن الثامن في بغداد (الرشيد والمأمون) حتى الأندلس، ترجم فيها علماء مسلمون ومسيحيون ويهود كتب الطب والفلك والفلسفة بين العربية والعبرية واللاتينية.',
        en: 'A vast movement from 8th-c. Baghdad (Harun al-Rashid & al-Ma’mun) to Spain, translating medicine, astronomy, and philosophy across Arabic, Hebrew, and Latin through Muslim, Christian, and Jewish cooperation.',
      },
      deep: {
        he: 'תנועת התרגום העבאסית (786–833) והמשכה האנדלוסי העבירו את חכמת יוון העתיקה דרך סורית וערבית (אל־כנדי, אל־פאראבי, אבן סינא, אבן רושד), אל הערבית־יהודית והעברית (רס״ג, הרמב״ם, משפחת אבן תיבון) ומשם ללטינית וללידת האוניברסיטאות והסכולסטיקה באירופה.',
        ar: 'نقلت حركة الترجمة العباسية (786–833) وامتدادها الأندلسي تراث اليونان عبر السريانية والعربية (الكندي، الفارابي، ابن سينا، ابن رشد) إلى العبرية (ابن ميمون وآل طبون) ثم اللاتينية والجامعات الأوروبية.',
        en: 'The Abbasid translation movement (786–833) and its Andalusian heirs transmitted Greek thought via Syriac and Arabic (al-Kindi, al-Farabi, Ibn Sina, Ibn Rushd) into Judeo-Arabic and Hebrew (Saadia, Maimonides, Ibn Tibbon) and onward into Latin universities and Scholasticism.',
      },
    },
    note: {
      junior: { he: 'כְּשֶׁלּוֹמְדִים שָׂפוֹת בּוֹנִים גְּשָׁרִים.', ar: 'تعلّم اللغات يبني الجسور.', en: 'Learning languages builds bridges.' },
      explorer: { he: 'דוגמה מרשימה לכך שתרבויות מפרות זו את זו.', ar: 'مثال رائع على إغناء الثقافات لبعضها البعض.', en: 'A shining example of how cultures enrich one another.' },
      deep: { he: 'מבלי גשר התרגום המשולש הזה, חלקים מרכזיים מהמדע והפילוסופיה העולמיים היו אובדים.', ar: 'لولا هذا الجسر الثلاثي للترجمة لضاعت أجزاء جوهرية من التراث العلمي والفلسفي العالمي.', en: 'Without this tri-faith translation bridge, vital chapters of world science and philosophy would have been lost.' },
    },
  },
  {
    id: 'gl_unified_samaritan_covenant',
    kind: 'glossary',
    communityId: 'judaism',
    universalIdeas: ['covenant_trust', 'diversity'],
    placeId: 'hall_of_communities',
    stationTag: { he: 'מילון · הציר האחוד', ar: 'قاموس · الخط الموحّد', en: 'Glossary · Unified Timeline' },
    title: { he: 'תְּעוּדַת הַהֲגָנָה שֶׁל 1841 (עַרְבוּת בֵּין־קְהִלָּתִית)', ar: 'وثيقة حماية السامريين (1841)', en: 'The 1841 Samaritan Protection Certificate' },
    subtitle: { he: 'הרב חיים אברהם גאגין והעדה השומרונית', ar: 'الحاخام حاييم غاغين والطائفة السامرية', en: 'Chief Rabbi Gagin & the Samaritans' },
    description: {
      junior: {
        he: 'מִכְתָּב אָמִיץ שֶׁכָּתַב הָרַב הָרָאשִׁי בִּירוּשָׁלַיִם כְּדֵי לְהָגֵן עַל הָעֵדָה הַשּׁוֹמְרוֹנִית הַקְּטַנָּה בִּשְׁכֶם.',
        ar: 'رسالة شجاعة كتبها الحاخام الأكبر في القدس لحماية الطائفة السامرية الصغيرة في نابلس.',
        en: 'A brave letter written by Jerusalem’s Chief Rabbi to protect the small Samaritan community in Nablus.',
      },
      explorer: {
        he: 'בשנת 1841 הוציא הראשון לציון הרב חיים אברהם גאגין תעודה רשמית המאשרת כי השומרונים הם ענף עתיק של שומרי תורה — מעשה אמיץ של ערבות הדדית בין־קהילתית שהציל את העדה בשעת סכנה.',
        ar: 'في عام 1841 أصدر الحاخام الأكبر حاييم أبراهام غاغين وثيقة رسمية تؤكد أن السامريين من أهل التوراة القدماء — مبادرة تضامن أنقذت الطائفة في وقت عصيب.',
        en: 'In 1841 Chief Rabbi Hayyim Abraham Gagin issued an official certificate recognizing the Samaritans as an ancient Torah community — a courageous act of solidarity that saved them in crisis.',
      },
      deep: {
        he: 'תעודת ההגנה מ־1841 מדגימה כיצד מחלוקת תיאולוגית עתיקת יומין (ירושלים מול הר גריזים, מאז 128 לפנה״ס) לא מנעה עמידה מוסרית ומשפטית אמיצה להצלת קהילת מיעוט בת כ־150 נפש בלבד בפני השלטונות העות׳מאניים.',
        ar: 'تبرهن وثيقة 1841 أن الخلاف التراثي القديم لم يمنع موقفاً أخلاقياً وقانونياً شجاعاً أنقذ أقلية تاريخية صغيرة أمام السلطات العثمانية.',
        en: 'The 1841 certificate shows how centuries-old theological disagreement (Jerusalem vs. Mt. Gerizim) did not prevent courageous moral and legal action to save a tiny minority community before Ottoman authorities.',
      },
    },
    note: {
      junior: { he: 'חָבֵר אֲמִתִּי עוֹזֵר גַּם כְּשֶׁחֲבֵרוֹ שׁוֹנֶה מִמֶּנּוּ.', ar: 'الصديق الحقيقي يساعد الآخر حتى لو اختلف عنه.', en: 'A true friend stands up for others even when they are different.' },
      explorer: { he: 'ערבות הדדית נמדדת ברגע שבו קבוצה קטנה זקוקה לתמיכה.', ar: 'يُقاس التضامن الحقيقي حين تحتاج جماعة صغيرة إلى من يقف معها.', en: 'Solidarity shines brightest when a small community needs an ally.' },
      deep: { he: 'מופת מתועד ליחסים בין רוב למיעוט במאה ה־19 בארץ ישראל.', ar: 'نموذج موثّق للعلاقة الأخلاقية بين الأغلبية والأقلية في القرن التاسع عشر.', en: 'A documented 19th-c. benchmark of ethical majority–minority solidarity.' },
    },
  },
  {
    id: 'gl_unified_modern_coexistence',
    kind: 'glossary',
    communityId: 'bahai',
    universalIdeas: ['peace_unity', 'dialogue_balance'],
    placeId: 'haifa_acre',
    stationTag: { he: 'מילון · הציר האחוד (מאות 20–21)', ar: 'قاموس · الخط الموحّد (القرنان 20–21)', en: 'Glossary · Unified Timeline (20th–21st c.)' },
    title: { he: 'הָגוּת הַשִּׂיחַ וְחַיֵּי קְהִלּוֹת בַּזְּמַן הֶחָדָשׁ', ar: 'فكر الحوار وحياة المجتمعات في العصر الحديث', en: 'Modern Dialogue & Coexistence Ethics' },
    subtitle: { he: 'בובר, השל, סולובייצ׳יק, זוהר ו„פקה אל־אקליאת”', ar: 'بوبر وهيشل وسولوفيتشيك وزوهار و«فقه الأقليات»', en: 'Buber, Heschel, Soloveitchik, Zohar & Fiqh al-Aqalliyyat' },
    description: {
      junior: {
        he: 'גַּם הַיּוֹם יֵשׁ מוֹרִים וַחֲכָמִים מִכָּל הַדָּתוֹת שֶׁכּוֹתְבִים אֵיךְ לִחְיוֹת יַחַד בְּכָבוֹד וּבְשָׁלוֹם.',
        ar: 'اليوم أيضاً يكتب معلمون ومفكرون من كل الديانات عن سبل العيش معاً باحترام وسلام.',
        en: 'Today too, teachers and thinkers from every faith write about living together with respect and peace.',
      },
      explorer: {
        he: 'במאות 20–21 ממשיך הגשר הרעיוני בין הדתות: הוגים יהודים (מרטין בובר, הרב השל, הרב סולובייצ׳יק ופרופ׳ צבי זוהר), תנועות שלום אחמדיות ובהאיות, וחשיבה מוסלמית חדשה על חיי שכנות ואזרחות משותפת בחברות מגוונות.',
        ar: 'في القرنَين العشرين والحادي والعشرين يتواصل الجسر الفكري: مفكرون يهود (بوبر، هيشل، سولوفيتشيك، تسفي زوهار)، ومبادرات سلام بهائية وأحمدية، واجتهاد إسلامي معاصر لحياة المواطنة والتعايش.',
        en: 'In the 20th–21st centuries, the bridge continues: Jewish thinkers (Buber, Heschel, Soloveitchik, Prof. Zvi Zohar), Bahá’í and Ahmadiyya peace initiatives, and modern Islamic reflections on neighborly citizenship in diverse societies.',
      },
      deep: {
        he: 'הציר האחוד מציב את ההגות בת־זמננו כהמשכו הישיר של גשר ימי הביניים: ביהדות — אחד העם והרב קוק (מאה 19), ובהמשך מרטין בובר („אני–אתה”), הרב יוסף דב סולובייצ׳יק, הרב אברהם יהושע השל ופרופ׳ צבי זוהר; ובאסלאם המודרני — צמיחת „פקה אל־אקליאת” (הלכת מיעוטים, כגון יוסוף אל־קרדאווי) העוסקת בשילוב נאמנות דתית עם חיים אזרחיים בחברה פלורליסטית.',
        ar: 'يصل الخط الموحّد الفكر المعاصر بجسر العصور الوسطى: في اليهودية بوبر وسولوفيتشيك وهيشل وتسفي زوهار، وفي الإسلام المعاصر تبلور «فقه الأقليات» (مثل يوسف القرضاوي) الذي يناقش الجمع بين الالتزام الديني والمواطنة المشتركة في مجتمع تعددي.',
        en: 'The Unified Document links contemporary thought directly to the medieval bridge: from Ahad Ha’am and Rav Kook to Martin Buber (*I and Thou*), Rabbi Soloveitchik, Rabbi Heschel, and Prof. Zvi Zohar, alongside modern Islamic *Fiqh al-Aqalliyyat* (jurisprudence of minorities, e.g., Yusuf al-Qaradawi) addressing faithful citizenship inside pluralistic societies.',
      },
    },
    note: {
      junior: { he: 'כָּל דּוֹר מוֹסִיף פֶּרֶק חָדָשׁ לְשָׁלוֹם.', ar: 'كل جيل يضيف فصلاً جديداً للسلام.', en: 'Every generation writes a new chapter of peace.' },
      explorer: { he: 'השיחה הבין־דתית ממשיכה להיכתב גם על ידיכם היום.', ar: 'الحوار بين الثقافات مستمر وتشاركون أنتم أيضاً في كتابته.', en: 'Interfaith dialogue is an ongoing story you help write today.' },
      deep: { he: 'סוגר את הציר האחוד מקדמת דנא אל הדילמות והאפשרויות של אזרחות משותפת במאה ה־21.', ar: 'يربط الخط الموحّد الماضي العريق بآفاق المواطنة المشتركة في القرن الحادي والعشرين.', en: 'Closes the unified arc by connecting antiquity to 21st-century civic pluralism.' },
    },
    minBand: '9_14',
  },
];

export const UNIFIED_SOURCES: MatrixSourceItem[] = [
  ...mappedTempleSources,
  ...mappedTempleGlossary,
  ...OTHER_COMMUNITIES_SOURCES,
  ...UNIFIED_TIMELINE_LIBRARY_ITEMS,
];

export function getUnifiedSourceById(id: string): MatrixSourceItem | undefined {
  return UNIFIED_SOURCES.find((s) => s.id === id);
}
