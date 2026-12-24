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
    },
    note: {
      junior: { he: 'שִׂימוּ לֵב לָאֲרִיחִים הַכְּחֻלִּים וְלָעֵצִים בֶּחָצֵר.', ar: 'انتبهوا إلى البلاط الأزرق وأشجار الزيتون في الباحة.', en: 'Notice the blue tiles and peaceful olive trees.' },
      explorer: { he: 'בביקור במתחם שומרים על שקט, לבוש צנוע וכללי גישה מקובלים.', ar: 'تحفظ الزيارة الهدوء واللباس المحتشم وآداب المكان.', en: 'Respectful visits honor quietness, modest dress, and access guidelines.' },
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
    },
    note: {
      junior: { he: 'שׁוֹמְרִים עַל קוֹל שָׁקֵט כְּדֵי לְכַבֵּד אֶת הַמִּתְפַּלְּלִים.', ar: 'نحافظ على الهدوء احتراماً للمصلين.', en: 'Keep voices soft inside to honor everyone praying.' },
      explorer: { he: 'דוגמה חיה להסכמות ותיקות של חיים משותפים במרחב מקודש.', ar: 'مثال حي للاتفاقات التاريخية حول التعايش في المكان المقدس.', en: 'A living example of historic shared stewardship inside one sacred site.' },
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
    },
    note: {
      junior: { he: 'כָּל דּוֹר מְעַבִּיר סִפּוּר וְאֻמָּנוּת לַדּוֹר הַבָּא.', ar: 'ينقل كل جيل القصة والحرفة للجيل القادم.', en: 'Each generation passes stories and crafts onward.' },
      explorer: { he: 'שימור זהות וזיכרון תרבותי מתוך קהילה פתוחה ומכבדת.', ar: 'حفظ الهوية والذاكرة الثقافية داخل مجتمع منفتح.', en: 'Sustaining living heritage with openness and dignity.' },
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

export const UNIFIED_SOURCES: MatrixSourceItem[] = [
  ...mappedTempleSources,
  ...mappedTempleGlossary,
  ...OTHER_COMMUNITIES_SOURCES,
];

export function getUnifiedSourceById(id: string): MatrixSourceItem | undefined {
  return UNIFIED_SOURCES.find((s) => s.id === id);
}
