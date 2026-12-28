import { BookOpen, HelpCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import { LANGUAGE_DIRECTION } from '../i18n/translations';
import type { LanguageCode } from '../types';

export type HelpTopicId =
  | 'world_hud'
  | 'welcome'
  | 'guided_tour'
  | 'hall_communities'
  | 'timeline_scroll'
  | 'explorer_hub'
  | 'station_mission'
  | 'virtue_mission'
  | 'character_dialog'
  | 'journal'
  | 'integration_gate'
  | 'backoffice_shell'
  | 'backoffice_editor';

interface HelpTopicContent {
  title: Record<LanguageCode, string>;
  summary: Record<LanguageCode, string>;
  bullets: Record<LanguageCode, string[]>;
}

const HELP_TOPICS: Record<HelpTopicId, HelpTopicContent> = {
  world_hud: {
    title: {
      he: 'הדרכה מהירה בעולם אור עמים',
      ar: 'إرشاد سريع في عالم نور الأمم',
      en: 'Quick Guide to the Or Amim World',
    },
    summary: {
      he: 'אפשר לטייל בחופשיות בעולם או להתקדם עם המדריך לאורך סרגל המשימות האנכי.',
      ar: 'يمكنكم التجوّل بحرية في العالم أو التقدّم مع المرشد عبر شريط المهام العمودي.',
      en: 'Explore the world freely or follow the Guide step by step along the vertical mission progress bar.',
    },
    bullets: {
      he: [
        'תנועה: חיצים או WASD · התקרבו לתחנה או לדמות ולחצו E (או לחיצה ישירה).',
        'נקודת מבט: לחצו על כפתור נקודת המבט למעלה (או מקש C) כדי להחליף זווית ראייה.',
        'סיור מודרך: לחצו על סרגל ההתקדמות האנכי או מקש G בכל רגע כדי לחזור למדריך.',
      ],
      ar: [
        'الحركة: الأسهم أو WASD · اقتربوا من محطة أو شخصية واضغطوا E (أو انقروا مباشرة).',
        'نقطة الرؤية: اضغطوا زر نقطة الرؤية بالأعلى (أو مفتاح C) لتبديل الكاميرا.',
        'الجولة الموجّهة: اضغطوا شريط التقدّم العمودي أو مفتاح G في أي وقت للعودة إلى المرشد.',
      ],
      en: [
        'Move with Arrow keys or WASD · Approach a station or figure and press E (or click directly).',
        'Viewpoint: Click the Viewpoint button in the top bar (or press C) to switch camera views.',
        'Guided Tour: Click the vertical progress rail or press G anytime to return to the Guide.',
      ],
    },
  },
  welcome: {
    title: {
      he: 'איך מתחילים את המסע?',
      ar: 'كيف نبدأ الرحلة؟',
      en: 'How to Start Your Journey',
    },
    summary: {
      he: 'בחרו שפת ממשק, קבוצת גיל (7–11 או 12+) ודמות, והיכנסו לסיור.',
      ar: 'اختاروا لغة الواجهة والفئة العمرية (7–11 أو 12+) والشخصية، ثم ابدؤوا الجولة.',
      en: 'Pick your interface language, age group (7–11 or 12+), and character, then enter the world.',
    },
    bullets: {
      he: [
        'בגילאי 7–11 בעברית אפשר להפעיל ניקוד והקראה בבחירת מהירות איטי–מהיר.',
        'אפשר לבחור סיור מודרך בין המשימות או לצאת לחקירה עצמאית מתי שתרצו.',
        'ניתן לשנות שפה, גיל או לחזור למסך הפתיחה בכל שלב מהסרגל העליון.',
      ],
      ar: [
        'يمكن اختيار جولة موجّهة بين المهام أو الانطلاق في استكشاف مستقل متى شئتم.',
        'يمكنكم تبديل اللغة أو الفئة العمرية أو العودة إلى الشاشة الأولى في أي لحظة.',
        'كل خطوة تُحفظ تلقائياً ولا توجد أي نقاط سلبية.',
      ],
      en: [
        'Choose a guided tour across missions or explore the world independently at any moment.',
        'You can switch language, age group, or return to the welcome screen anytime from the top bar.',
        'Progress saves automatically and there are no penalties.',
      ],
    },
  },
  guided_tour: {
    title: {
      he: 'הסיור המודרך והסיור העצמאי',
      ar: 'الجولة الموجّهة والاستكشاف المستقل',
      en: 'Guided Tour & Free Exploration',
    },
    summary: {
      he: 'המדריך מציע מסלול ברור בין המשימות עם סרגל התקדמות אנכי — והבחירה תמיד בידיים שלכם.',
      ar: 'يقترح المرشد مساراً واضحاً بين المهام مع شريط تقدّم عمودي — والاختيار دائماً بيدكم.',
      en: 'The Guide offers a clear step-by-step path across missions with a vertical progress bar — and you are always in control.',
    },
    bullets: {
      he: [
        'בסרגל האנכי רואים מה הושלם, מהי המשימה המומלצת עכשיו ומה מחכה בהמשך.',
        'רוצים לצאת לסיור ומשימות עצמאיות? פשוט סגרו את המדריך וטיילו בחופשיות בעולם.',
        'רוצים לחזור לסיור המודרך? לחצו על סרגל ההתקדמות האנכי או על מקש G.',
      ],
      ar: [
        'يعرض الشريط العمودي ما أنجزتموه، والمهمة المقترحة الآن، والمحطات القادمة.',
        'هل تريدون استكشافاً مستقلاً؟ أغلقوا نافذة المرشد وتجوّلوا بحرية في العالم.',
        'للعودة إلى الجولة الموجّهة في أي وقت: اضغطوا شريط التقدّم العمودي أو مفتاح G.',
      ],
      en: [
        'The vertical progress bar shows completed stops, the recommended next mission, and upcoming steps.',
        'Want independent exploration? Close the Guide and explore any mission, site, or figure freely.',
        'Return to the Guided Tour anytime by clicking the vertical rail or pressing G.',
      ],
    },
  },
  hall_communities: {
    title: {
      he: 'הדרכה להיכל העדות',
      ar: 'إرشاد قاعة الطوائف',
      en: 'Hall of Communities Guide',
    },
    summary: {
      he: 'בהיכל העדות מכירים 7+ קהילות, את ציר הזמן לפי סדר התקופות ואת 21 משימות הסמלים.',
      ar: 'في قاعة الطوائف تتعرّفون إلى المجتمعات، الخط الزمني، ومهام الرموز الـ21.',
      en: 'Inside the Hall you can explore communities, the chronological timeline, and 21 symbol missions.',
    },
    bullets: {
      he: [
        'מעגל הקהילות: בחרו קהילה כדי לקרוא ערכים, שיח והצעת סיור לשמירה ביומן.',
        'ציר הזמן: גררו את הקלף עם העכבר משמאל לימין (מלפנה״ס ערכים שליליים ועד לספירה).',
        'משימות הסמלים: גלו 3 סמלים ערכיים לכל קהילה ואספו הישגים.',
      ],
      ar: [
        'دائرة المجتمعات: اختاروا مجتمعاً لقراءة القيم والحوار واقتراح زيارة ميدانية.',
        'الخط الزمني: اسحبوا المخطوطة بالفأرة من اليسار إلى اليمين (من قبل الميلاد السالبة إلى الميلادي).',
        'مهام الرموز: اكتشفوا 3 رموز قيمية لكل مجتمع.',
      ],
      en: [
        'Communities Circle: Select any community to explore values, dialogue, and field tour ideas.',
        'Timeline: Drag the parchment with your mouse from left (negative BCE) to right (ascending CE).',
        'Symbol Missions: Discover 3 value-based symbols for each community.',
      ],
    },
  },
  timeline_scroll: {
    title: {
      he: 'איך משתמשים בגלילת הזמן?',
      ar: 'كيف نستخدم لفافة الزمن؟',
      en: 'How to Use the Scroll of Time',
    },
    summary: {
      he: 'ציר הזמן מסודר משמאל לימין: מערכים שליליים לפני הספירה (לפנה״ס) ועד שנים עולות לספירה.',
      ar: 'الخط الزمني مرتّب من اليسار إلى اليمين: من القيم السالبة قبل الميلاد حتى السنوات المتزايدة ميلادياً.',
      en: 'Events run left-to-right in strict chronological order: from negative BCE values up to increasing CE years.',
    },
    bullets: {
      he: [
        'גררו את הקלף עם העכבר (לחיצה וגרירה), גללו בגלגלת, או לחצו על הנקודות בתחתית.',
        'אפשר לסנן לפי תקופה (לפנה״ס, ביזנטי־אסלאמי, עת חדשה) או לפי קהילה.',
        'בכל כרטיסייה תמצאו גם ערך משותף, רגע תרגול רגוע וכפתור הקראה.',
      ],
      ar: [
        'اسحبوا المخطوطة بالفأرة، أو مرروا بعجلة الفأرة، أو اضغطوا النقاط في الأسفل.',
        'يمكنكم التصفية حسب الحقبة التاريخية أو حسب المجتمع.',
        'في كل بطاقة توجد قيمة مشتركة، لحظة هدوء، وزر استماع.',
      ],
      en: [
        'Click and drag the parchment with your mouse, use your scroll wheel, or click the dots below.',
        'Filter by historical era (BCE, Byzantine–Islamic, Modern) or by community.',
        'Each milestone includes a shared value, a calm practice, and an audio narration button.',
      ],
    },
  },
  explorer_hub: {
    title: {
      he: 'הדרכה למרכז הסיור והמאגרים',
      ar: 'إرشاد مركز الجولة والمصادر',
      en: 'Tour Hub & Explorer Guide',
    },
    summary: {
      he: 'כל המקורות, הדמויות, קלפי השיח, תרגילי הנשימה ומפת המשימות במקום אחד.',
      ar: 'جميع المصادر والشخصيات وبطاقات الحوار وتمارين الهدوء وخريطة المهام في مكان واحد.',
      en: 'All sources, figures, dialogue cards, calm practices, and the missions map in one unified hub.',
    },
    bullets: {
      he: [
        'עברו בין הלשוניות למעלה כדי לחקור מפה, מקורות, דמויות, קלפי שיח ותרגילי הקשבה.',
        'השתמשו במסננים לפי קהילה, רעיון משותף או מקום כדי למצוא קשרים חדשים.',
        'ניתן לקפוץ ישירות מכרטיסייה או מהמפה אל האתר התלת־ממדי בעולם.',
      ],
      ar: [
        'تنقّلوا بين التبويبات بالأعلى لاستكشاف الخريطة والمصادر والشخصيات وبطاقات الحوار.',
        'استخدموا التصفية حسب المجتمع أو القيمة المشتركة أو المكان.',
        'يمكنكم الانتقال مباشرة من البطاقة أو الخريطة إلى الموقع ثلاثي الأبعاد.',
      ],
      en: [
        'Switch tabs at the top to explore the Map, Sources, Figures, Dialogue Cards, and Calm Practices.',
        'Filter by community, shared idea, or place to uncover connections.',
        'Jump directly from a card or map pin to its 3D location in the world.',
      ],
    },
  },
  station_mission: {
    title: {
      he: 'הדרכה למשימת תחנה',
      ar: 'إرشاد مهمة المحطة',
      en: 'Station Mission Guide',
    },
    summary: {
      he: 'קראו את סיפור המקום, ענו על אתגר קצר ורשמו מחשבה אישית כדי לאסוף מפתח אחדות.',
      ar: 'اقرؤوا قصة المكان، أجيبوا عن تحدٍّ قصير، واكتبوا تأملاً شخصياً لجمع مفتاح وحدة.',
      en: 'Read the site’s story, try a brief discovery challenge, and write a short reflection to earn a Unity Key.',
    },
    bullets: {
      he: [
        'אפשר להאזין לטקסט בכפתור ההקראה ולהחליף רמת גיל (7–11 / 12+) בכל רגע.',
        'אין תשובות „מכשילות” — אפשר לנסות שוב ולהתקדם ברוגע.',
        'בסיום המשימה המפתח נשמר מיד והמחשבה שלכם נכנסת ליומן.',
      ],
      ar: [
        'يمكنكم الاستماع للنص عبر زر الاستماع وتبديل الفئة العمرية في أي وقت.',
        'لا توجد إجابات عقابية — يمكنكم المحاولة مجدداً بهدوء.',
        'عند الإكمال يُحفظ المفتاح تلقائياً وتُضاف ملاحظتكم إلى السجل.',
      ],
      en: [
        'Use the audio button to listen aloud and switch age tier (7–11 / 12+) anytime.',
        'There are no penalties — you can retry calmly as many times as you like.',
        'Completing the stop unlocks its Unity Key and saves your reflection in the Journal.',
      ],
    },
  },
  virtue_mission: {
    title: {
      he: 'הדרכה לתחנת סגולה',
      ar: 'إرشاد محطة الفضيلة',
      en: 'Virtue Station Guide',
    },
    summary: {
      he: 'תחנות הסגולה מאירות את טבעות האור בהיכל העדות דרך תרגול רגוע ושאלה קצרה.',
      ar: 'تُضيء محطات الفضيلة حلقات النور في قاعة الطوائف عبر تمرين هادئ وسؤال قصير.',
      en: 'Virtue stops light up the concentric rings inside the Hall through a calm practice and short question.',
    },
    bullets: {
      he: [
        'נסו את רגע הנשימה או ההקשבה המוצע בכרטיס.',
        'בחרו תשובה מתוך האפשרויות כדי להשלים את טבעת האור.',
        'אפשר לחזור לכל תחנת סגולה גם אחרי ההשלמה.',
      ],
      ar: [
        'جرّبوا لحظة التنفس أو الإصغاء المقترحة في البطاقة.',
        'اختاروا إجابة لإضاءة حلقة النور في القاعة.',
        'يمكنكم العودة إلى أي محطة فضيلة لاحقاً في أي وقت.',
      ],
      en: [
        'Try the brief breathing or listening practice shown on the card.',
        'Pick a response to illuminate this virtue’s light ring in the Hall.',
        'You can revisit any virtue station anytime.',
      ],
    },
  },
  character_dialog: {
    title: {
      he: 'הדרכה לשיח עם דמות',
      ar: 'إرشاد الحوار مع الشخصية',
      en: 'Character Dialogue Guide',
    },
    summary: {
      he: 'הכירו דמויות מההיסטוריה והמסורת, האזינו למסרים שלהן ועברו בין מאגר הדמויות.',
      ar: 'تعرّفوا إلى شخصيات من التاريخ والتراث واستمعوا إلى رسائلها وتنقّلوا بينها.',
      en: 'Meet historical and heritage figures, listen to their messages, and browse across communities.',
    },
    bullets: {
      he: [
        'לחצו על כפתור ההקראה כדי לשמוע את הדמות, או על סמל המוזיקה לנעימת הקהילה.',
        'אפשר לעבור למעלה בין „מאגר הדמויות” לבין „דמויות המקרא”.',
        'השתמשו ברשימת הדמויות כדי לדלג בקלות לדמות הבאה.',
      ],
      ar: [
        'اضغطوا زر الاستماع لسماع الشخصية، أو زر الموسيقى لنغمة المجتمع.',
        'يمكنكم التبديل بالأعلى بين «موسوعة الشخصيات» و«شخصيات التراث».',
        'اختاروا أي شخصية من القائمة للانتقال إليها مباشرة.',
      ],
      en: [
        'Click Listen to hear the figure speak, or click the music button for a community cue.',
        'Switch between the Community Compendium and Biblical Figures tabs at the top.',
        'Pick any figure from the list to jump directly to their card.',
      ],
    },
  },
  journal: {
    title: {
      he: 'הדרכה ליומן המסע',
      ar: 'إرشاد سجل الرحلة',
      en: 'Travel Journal Guide',
    },
    summary: {
      he: 'כל המחשבות שכתבתם בתחנות נשמרות כאן — אפשר לסנן, להעתיק או להדפיס ל־PDF.',
      ar: 'تُحفظ هنا كل التأملات التي كتبتموها في المحطات — يمكنكم تصفيتها أو نسخها أو طباعتها PDF.',
      en: 'All reflections you write at stations are saved here — filter, copy, or print to PDF anytime.',
    },
    bullets: {
      he: [
        'סננו את הרשומות לפי תחנה באמצעות הכפתורים למעלה.',
        'לחצו על „העתק הכל” או „הדפס PDF” כדי לשמור את היומן שלכם.',
        'אפשר למחוק רשומה בודדת בלחיצה על סמל האשפה.',
      ],
      ar: [
        'صفّوا الملاحظات حسب المحطة باستخدام الأزرار في الأعلى.',
        'اضغطوا «نسخ الكل» أو «طباعة PDF» لحفظ سجلكم.',
        'يمكن حذف أي ملاحظة فردية بالضغط على رمز الحذف.',
      ],
      en: [
        'Filter entries by station using the buttons at the top.',
        'Click Copy All or Print PDF to save or share your reflections.',
        'Delete any individual entry with its trash button.',
      ],
    },
  },
  integration_gate: {
    title: {
      he: 'הדרכה לשער הסיום והתעודה',
      ar: 'إرشاد بوابة الختام والشهادة',
      en: 'Final Gate & Certificate Guide',
    },
    summary: {
      he: 'לאחר השלמת 3 תחנות לפחות, עונים על 3 שאלות כבוד קצרות ומדפיסים תעודת שגריר/ת אור עמים.',
      ar: 'بعد إكمال 3 محطات على الأقل، أجيبوا عن 3 أسئلة احترام قصيرة واطبعوا شهادة سفير نور الأمم.',
      en: 'After completing at least 3 stations, answer 3 brief respect questions and print your Ambassador Certificate.',
    },
    bullets: {
      he: [
        'ענו על 3 שאלות הכבוד ההדדי כדי לפתוח את כפתור ההדפסה.',
        'אפשר לבחור משפט סיכום אישי ולהוסיף אותו לתעודה.',
        'התעודה מודפסת בתלת־לשוניות (עברית, ערבית ואנגלית) ללא שמירת פרטים אישיים.',
      ],
      ar: [
        'أجيبوا عن أسئلة الاحترام الثلاثة لفتح زر طباعة الشهادة.',
        'يمكنكم إضافة جملة ختامية شخصية لتظهر في الشهادة.',
        'تُطبع الشهادة بثلاث لغات (العبرية والعربية والإنجليزية) دون حفظ بيانات شخصية.',
      ],
      en: [
        'Complete the 3 mutual-respect questions to unlock the print button.',
        'Optionally add a personal closing reflection sentence to your certificate.',
        'The certificate prints trilingually (Hebrew, Arabic, English) with zero PII stored.',
      ],
    },
  },
  backoffice_shell: {
    title: {
      he: 'הדרכה למערכת ה־Back Office הבינלאומית',
      ar: 'إرشاد لوحة الإدارة الدولية (Back Office)',
      en: 'International Back Office Guide',
    },
    summary: {
      he: 'מערכת שיתופית לעריכת מושגים, כרטיסיות, משימות, דמויות וציר הזמן בכל שפה עם בקרת אישורים.',
      ar: 'منصة تعاونية لتحرير المفاهيم والبطاقات والمهام والشخصيات والخط الزمني بكل لغة مع مراجعة ونشر.',
      en: 'Collaborative studio for editing concepts, cards, missions, figures, and timeline milestones across languages with review control.',
    },
    bullets: {
      he: [
        'ספריית תכנים: בחרו סוג תוכן, שכבה (L1–L4) ומסנני ראיות/בטיחות, והשוו מול שפת מקור.',
        'המלצות וביקורת עמיתים: הציעו שיפורים וקשרי ידע; עורכים ומנהלי תחום מאמתים לפני פרסום חי.',
        'שימוש ב־LearnLM לפי צורך: היעזרו ב־LearnLM לניסוח מדורג, פיגומים ושאלות שיח כטיוטה בלבד — לעולם ללא דריסה אוטומטית של תוכן מאומת.',
        'ניהול צוות ושפות (מנהל־על): הקצו עמיתים, עורכים, מבקרים ומנהלי תחום לפי שפות, קהילות ושכבות.',
      ],
      ar: [
        'مكتبة المحتوى: اختاروا نوع المحتوى والطبقة (L1–L4) وفلاتر الأدلة والسلامة وقارنوا بلغة المرجع.',
        'التوصيات ومراجعة الأقران: اقترحوا تحسينات وروابط معرفية؛ يوثّقها المحررون ومديرو المجالات قبل النشر.',
        'استخدام LearnLM عند الحاجة: استعينوا بـ LearnLM لصياغة متدرجة وأسئلة حوار كمسودات فقط دون الكتابة فوق المحتوى الموثّق.',
        'إدارة الفريق واللغات (للمدير العام): تعيين الأقران والمحررين والمراجعين ومديري المجالات حسب اللغات والطبقات.',
      ],
      en: [
        'Content Library: Filter by content type, layer (L1–L4), evidence, and safety status for side-by-side editing.',
        'Recommendations & Peer Review: Propose edits and knowledge edges; editors and domain managers verify before live publish.',
        'LearnLM as needed: Use LearnLM to scaffold phrasing, analogies, and dialogue prompts as drafts only — never auto-overwriting verified content.',
        'Team & Languages (Super-Admin): Assign peer, editor, reviewer, and domain manager roles by language, community, and layer.',
      ],
    },
  },
  backoffice_editor: {
    title: {
      he: 'מדריך עריכת מושגים ותכנים',
      ar: 'دليل تحرير المفاهيم والمحتوى',
      en: 'Concept & Content Editing Guide',
    },
    summary: {
      he: 'כללי כתיבה, תרגום, בטיחות L2/L3 ושימוש מושכל ב־LearnLM עבור לומדים בגילאי עד 9, 9–14 ו־14+.',
      ar: 'إرشادات الكتابة والترجمة وسلامة L2/L3 والاستخدام المدروس لـ LearnLM للفئات العمرية المختلفة.',
      en: 'Writing, translation, L2/L3 safety, and thoughtful LearnLM guidelines for ages under 9, 9–14, and 14+.',
    },
    bullets: {
      he: [
        'שפה לתלמידים: כתבו בגובה העיניים, קצר ובהיר — ללא מונחים פדגוגיים או אקדמיים.',
        'התאמת גיל ופיגומים (LearnLM): הפחיתו עומס קוגניטיבי בצעירים, הוסיפו בחירה וסקרנות ב־9–14, ושאלות אתיות ב־14+.',
        'למידה כפולה ובטיחות L2/L3: חברו מסורת וערך לתרגול גופני/רגשי רגוע ואמתו השתתפות מדורגת לפני סימון Editor Verified.',
        'ביסוס ו־RespectCheck: סמנו תוצרי LearnLM כ־ai_draft או המלצה, הפרידו בין מסורת למחקר ושמרו על גבולות כל קהילה.',
      ],
      ar: [
        'لغة مناسبة للطلاب: اكتبوا بلغة واضحة ومباشرة دون مصطلحات أكاديمية معقّدة.',
        'التكييف العمري (LearnLM): خفّفوا العبء المعرفي للصغار، وأضيفوا الاختيار والفضول لـ 9–14، والتحليل الأخلاقي لـ 14+.',
        'التعلّم المزدوج وسلامة L2/L3: اربطوا القصة بلحظة هدوء وتنفس ووثّقوا المشاركة المتدرجة قبل الاعتماد النهائي.',
        'التوثيق و־RespectCheck: وسِموا مخرجات LearnLM كمسودة ai_draft أو توصية، وميّزوا بين التراث والبحث مع احترام خصوصية كل طائفة.',
      ],
      en: [
        'Student-facing voice: Keep copy warm, clear, and concrete — avoid pedagogical or academic jargon.',
        'Age scaffolding (LearnLM): Reduce cognitive load under 9, add choice and curiosity for 9–14, and invite ethical synthesis for 14+.',
        'Dual focus & L2/L3 safety: Pair tradition/story with calm grounding cues and verify graduated opt-in before Editor Verified.',
        'Evidence & RespectCheck: Mark LearnLM outputs as ai_draft/recommendations, distinguish tradition from research, and honor community boundaries.',
      ],
    },
  },
};

const BUTTON_COPY = {
  helpLabel: { he: 'הדרכה', ar: 'إرشاد', en: 'Help' },
  close: { he: 'סגירה', ar: 'إغلاق', en: 'Close' },
  openFullGuide: { he: 'למדריך המלא', ar: 'افتح الدليل الكامل', en: 'Open Full Guide' },
};

interface HelpGuidanceButtonProps {
  topic: HelpTopicId;
  language: LanguageCode;
  /** 'dark' matches dark HUD/modals; 'light' matches warm parchment / stone-50 modals */
  theme?: 'dark' | 'light';
  /** Optional text label next to the icon */
  showLabel?: boolean;
  /** Optional custom label text */
  customLabel?: string;
  /** Optional callback to open the full Guide modal from the popover */
  onOpenFullGuide?: () => void;
  className?: string;
}

/**
 * Reusable contextual guidance icon button + localized help overlay.
 * Automatically renders in the active interface language (he / ar / en).
 */
export function HelpGuidanceButton({
  topic,
  language,
  theme = 'dark',
  showLabel = false,
  customLabel,
  onOpenFullGuide,
  className = '',
}: HelpGuidanceButtonProps) {
  const [open, setOpen] = useState(false);
  const { formatHebrew } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);
  const dir = LANGUAGE_DIRECTION[language];
  const content = HELP_TOPICS[topic];
  const label = customLabel ?? BUTTON_COPY.helpLabel[language];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open]);

  const btnCls =
    theme === 'light'
      ? 'border-stone-300 bg-white/90 hover:bg-amber-100/80 text-stone-700 hover:text-amber-950'
      : 'border-sky-400/35 bg-sky-500/15 hover:bg-sky-500/30 text-sky-200 hover:text-white';

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        title={`${label}: ${content.title[language]}`}
        aria-label={`${label}: ${content.title[language]}`}
        aria-expanded={open}
        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border transition-colors cursor-pointer shrink-0 ${
          showLabel ? 'px-2.5 py-1.5 text-xs font-bold' : 'p-1.5'
        } ${btnCls} ${className}`}
      >
        <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        {showLabel && <span className="whitespace-nowrap">{fmt(label)}</span>}
      </button>

      {open && (
        <div
          dir={dir}
          role="dialog"
          aria-modal="true"
          aria-label={content.title[language]}
          className="no-print fixed inset-0 z-[70] bg-[#050a14]/70 flex items-center justify-center p-4"
          onClick={(e) => {
            e.stopPropagation();
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            className={`hud-surface-strong w-full max-w-md rounded-2xl border border-sky-400/40 shadow-2xl overflow-hidden ${
              dir === 'rtl' ? 'text-right' : 'text-left'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 px-5 py-4 border-b hairline-divider bg-sky-950/40">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-300 shrink-0">
                  <HelpCircle className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#f8f3e8] leading-snug">
                  {fmt(content.title[language])}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={BUTTON_COPY.close[language]}
                className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3.5 text-sm text-stone-200">
              <p className="text-xs sm:text-sm text-amber-100/95 leading-relaxed font-medium">
                {fmt(content.summary[language])}
              </p>
              <ul className="space-y-2 text-xs sm:text-[13px] text-stone-200 leading-relaxed">
                {content.bullets[language].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0"
                    />
                    <span>{fmt(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="px-5 py-3 border-t hairline-divider bg-slate-950/60 flex items-center justify-between gap-2">
              {onOpenFullGuide ? (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenFullGuide();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 text-sky-100 text-xs font-bold cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{fmt(BUTTON_COPY.openFullGuide[language])}</span>
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
              >
                {fmt(BUTTON_COPY.close[language])}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
