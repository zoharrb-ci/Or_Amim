import type {
  CommunityId,
  CommunitySymbolMission,
  SanctuarySubStation,
  StationId,
  TimelineMilestone,
  VirtueStation,
} from '../types';

/**
 * 4 Universal Virtue Stations arranged at R = 16m in the open space between
 * the central domed Hall of Communities (0,0,0) and the 4 Sanctuaries (R = 30m).
 * Completing each virtue lights the matching concentric ring in the Hall dome.
 */
export const VIRTUE_STATIONS: VirtueStation[] = [
  {
    id: 'pause',
    ringIndex: 0,
    coordinates3D: [-11.3, 0, -11.3],
    colorHex: '#38BDF8',
    title: {
      he: 'עצירה — נשימה וקשב',
      ar: 'التوقف — التنفس والإصغاء',
      en: 'Pause — Breath & Attention',
    },
    subtitle: {
      he: 'טבעת ראשונה בכיפה · שקט פנימי',
      ar: 'الحلقة الأولى في القبة · السكينة الداخلية',
      en: 'Ring 1 in the Dome · Inner Stillness',
    },
    ringLabel: {
      he: 'שקט פנימי',
      ar: 'السكينة الداخلية',
      en: 'Inner Stillness',
    },
    practicePrompt: {
      he: 'קחו שלוש נשימות איטיות: שאיפה 4 שניות, השהיה 2 שניות, נשיפה 4 שניות — לפני שמגיבים בשיחה רגישה.',
      ar: 'خذوا ثلاثة أنفاس هادئة: شهيق 4 ثوانٍ، توقف ثانيتين، زفير 4 ثوانٍ — قبل الرد في حوار حساس.',
      en: 'Take three slow breaths: inhale 4s, hold 2s, exhale 4s — before responding in a sensitive conversation.',
    },
    breathingGuide: {
      he: 'שאיפה · השהיה · נשיפה',
      ar: 'شهيق · توقف · زفير',
      en: 'Inhale · Hold · Exhale',
    },
    challenges: {
      junior: {
        prompt: {
          he: 'מה עושים רגע לפני שעונים כשמישהו אומר משהו שמפתיע או מכעיס אותנו?',
          ar: 'ماذا نفعل لحظة قبل الرد عندما يقول أحدهم شيئاً يفاجئنا أو يزعجنا؟',
          en: 'What helps right before replying when someone says something surprising or upsetting?',
        },
        hint: {
          he: 'חשבו על הפסקה קצרה של נשימה.',
          ar: 'فكروا في استراحة قصيرة للتنفس.',
          en: 'Think about taking a brief calming breath.',
        },
        options: [
          {
            id: 'breathe_first',
            label: {
              he: 'עוצרים, לוקחים נשימה עמוקה ומקשיבים עד הסוף',
              ar: 'نتوقف، نأخذ نفساً عميقاً ونصغي حتى النهاية',
              en: 'Pause, take a deep breath, and listen to the end',
            },
            isUnityAligned: true,
            feedback: {
              he: 'נפלא! הטבעת הראשונה בכיפת היכל העדות נדלקת באור כחול רגוע.',
              ar: 'رائع! أُضيئت الحلقة الأولى في قبة قاعة الطوائف بنور هادئ.',
              en: 'Wonderful! The first dome ring glows with calm blue light.',
            },
          },
          {
            id: 'shout_back',
            label: {
              he: 'קופצים ישר וצועקים חזק יותר',
              ar: 'نقاطع فوراً ونرفع صوتنا أكثر',
              en: 'Jump in immediately and speak louder',
            },
            isUnityAligned: false,
            feedback: {
              he: 'צעקה מונעת מאיתנו לשמוע. נסו עצירה קלה ונשימה.',
              ar: 'الصراخ يمنعنا من السماع. جرّبوا التوقف والتنفس.',
              en: 'Shouting stops us from listening. Try pausing for a breath.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'מתי עצירה קצרה עזרה לך לשמור על שיחה טובה?',
          ar: 'متى ساعدك التوقف القصير في الحفاظ على حوار جيد؟',
          en: 'When did a brief pause help you keep a conversation kind?',
        },
      },
      explorer: {
        prompt: {
          he: 'מדוע עצירה מודעת היא תנאי מוקדם לשיח בין־תרבותי במרחבים רגישים?',
          ar: 'لماذا يُعدّ التوقف الواعي شرطاً مسبقاً للحوار بين الثقافات في الأماكن الحساسة؟',
          en: 'Why is a mindful pause a prerequisite for intercommunal dialogue in sensitive spaces?',
        },
        hint: {
          he: 'עצירה מפנה מקום לבחירה מודעת במקום תגובה מהירה בלי מחשבה.',
          ar: 'التوقف يفتح مجالاً للاختيار الواعي بدل رد الفعل التلقائي.',
          en: 'Pausing creates space for intentional response rather than impulse.',
        },
        options: [
          {
            id: 'intentional_listening',
            label: {
              he: 'היא מאטה תגובה נמהרת ומאפשרת הקשבה סקרנית ומכבדת',
              ar: 'تُبطئ رد الفعل التلقائي وتتيح إصغاءً فضولياً ومحترماً',
              en: 'It slows automatic reaction and opens space for curious, respectful listening',
            },
            isUnityAligned: true,
            feedback: {
              he: 'מדויק! הטבעת הראשונה (שקט פנימי) מאירה כעת בכיפת ההיכל.',
              ar: 'دقيق! الحلقة الأولى (السكينة الداخلية) تضيء الآن في قبة القاعة.',
              en: 'Accurate! Ring 1 (Inner Stillness) now illuminates the Hall dome.',
            },
          },
          {
            id: 'avoid_dialogue',
            label: {
              he: 'כדי להימנע לגמרי משיחות עם אנשים שונים מאיתנו',
              ar: 'لتجنب الحوار تماماً مع المختلفين عنا',
              en: 'To avoid speaking with people who differ from us',
            },
            isUnityAligned: false,
            feedback: {
              he: 'עצירה אינה נסיגה — היא הכנה לנוכחות עמוקה ומכבדת.',
              ar: 'التوقف ليس انسحاباً — بل استعداد لحضور أعمق ومحترم.',
              en: 'Pausing is not withdrawal — it prepares us for deeper presence.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איזה הרגל של עצירה וקשב תרצה לאמץ בכיתה או במפגש קהילתי?',
          ar: 'أي عادة للتوقف والإصغاء ترغب في اعتمادها في الصف أو اللقاء المجتمعي؟',
          en: 'What pause-and-listen habit would you adopt in class or community gatherings?',
        },
      },
    },
  },
  {
    id: 'diversity',
    ringIndex: 1,
    coordinates3D: [11.3, 0, -11.3],
    colorHex: '#D4A843',
    title: {
      he: 'שונות — ריבוי נקודות מבט',
      ar: 'التنوع — تعدد وجهات النظر',
      en: 'Diversity — Multiple Perspectives',
    },
    subtitle: {
      he: 'טבעת שנייה בכיפה · ריבוי קולות',
      ar: 'الحلقة الثانية في القبة · تعدد الأصوات',
      en: 'Ring 2 in the Dome · Many Voices',
    },
    ringLabel: {
      he: 'ריבוי קולות',
      ar: 'تعدد الأصوات',
      en: 'Many Voices',
    },
    practicePrompt: {
      he: 'כמו אבנים שונות בחושן או צבעים בפסיפס, כל זיכרון ומסורת מוסיפים עומק שאי אפשר לראות לבד.',
      ar: 'مثل الأحجار المختلفة أو ألوان الفسيفساء، تضيف كل ذاكرة وتقليد عمقاً لا يُرى من زاوية واحدة.',
      en: 'Like distinct stones or mosaic tiles, each memory and tradition adds depth no single angle captures.',
    },
    challenges: {
      junior: {
        prompt: {
          he: 'אם כולם בכיתה רואים את אותו סיפור קצת אחרת, מה זה אומר?',
          ar: 'إذا رأى كل طالب في الصف القصة نفسها بطريقة مختلفة قليلاً، فماذا يعني ذلك؟',
          en: 'If everyone in class sees the same story a little differently, what does that mean?',
        },
        hint: {
          he: 'לכל אחד יש זווית מבט ייחודית ששווה להכיר.',
          ar: 'لكل شخص زاوية نظر فريدة تستحق المعرفة.',
          en: 'Everyone brings a unique perspective worth knowing.',
        },
        options: [
          {
            id: 'rich_mosaic',
            label: {
              he: 'שיש לנו פסיפס עשיר יותר של סיפורים ורעיונות',
              ar: 'أن لدينا فسيفساء أغنى من القصص والأفكار',
              en: 'We have a richer mosaic of stories and ideas',
            },
            isUnityAligned: true,
            feedback: {
              he: 'כל הכבוד! הטבעת השנייה בכיפת היכל העדות נדלקת בזהב חם.',
              ar: 'أحسنتم! أُضيئت الحلقة الثانية في قبة القاعة بنور ذهبي دافئ.',
              en: 'Well done! Ring 2 glows with warm gold inside the Hall dome.',
            },
          },
          {
            id: 'only_one_right',
            label: {
              he: 'שרק הדרך שלי נכונה וכל השאר טועים',
              ar: 'أن طريقتي فقط صحيحة والآخرين مخطئون',
              en: 'Only my way is right and everyone else is wrong',
            },
            isUnityAligned: false,
            feedback: {
              he: 'נסו לחשוב מה אנו מפסידים כשמקשיבים רק לקול אחד.',
              ar: 'فكروا بما نخسره حين نصغي لصوت واحد فقط.',
              en: 'Think about what we miss when only one voice is heard.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איזה סיפור חדש שמעת פעם מחבר ששונה ממך?',
          ar: 'ما القصة الجديدة التي سمعتها من صديق يختلف عنك؟',
          en: 'What new story have you heard from a friend with a different background?',
        },
      },
      explorer: {
        prompt: {
          he: 'כיצד מבדילים בין „אחדות” לבין „אחידות” בשיח על מקומות קדושים וקהילות?',
          ar: 'كيف نميّز بين «الوحدة» و«التماثل القسري» في الحوار حول الأماكن المقدسة والمجتمعات؟',
          en: 'How do we distinguish “unity” from “uniformity” when discussing sacred sites and communities?',
        },
        hint: {
          he: 'אחדות אמיתית מאפשרת לכל קול לשמור על צורתו הייחודית.',
          ar: 'الوحدة الحقيقية تتيح لكل صوت الاحتفاظ بهويته الفريدة.',
          en: 'True unity lets every voice retain its authentic shape.',
        },
        options: [
          {
            id: 'unity_preserves_identity',
            label: {
              he: 'אחדות שומרת על הייחוד של כל קהילה בתוך מסגרת של כבוד הדדי',
              ar: 'الوحدة تحفظ خصوصية كل مجتمع ضمن إطار من الاحترام المتبادل',
              en: 'Unity preserves each community’s uniqueness within a frame of mutual respect',
            },
            isUnityAligned: true,
            feedback: {
              he: 'מצוין! הטבעת השנייה (ריבוי קולות) דולקת כעת בכיפת ההיכל.',
              ar: 'ممتاز! الحلقة الثانية (تعدد الأصوات) تضيء الآن في قبة القاعة.',
              en: 'Excellent! Ring 2 (Many Voices) is now lit in the Hall dome.',
            },
          },
          {
            id: 'erase_differences',
            label: {
              he: 'אחדות מחייבת למחוק את סיפורי העבר והמנהגים השונים',
              ar: 'الوحدة تتطلب محو التاريخ والعادات المختلفة',
              en: 'Unity requires erasing distinct histories and customs',
            },
            isUnityAligned: false,
            feedback: {
              he: 'מחיקת שונות יוצרת אחידות שברירית, לא אמון מתמשך.',
              ar: 'محو الاختلاف يصنع تماثلاً هشاً لا ثقة دائمة.',
              en: 'Erasing differences creates fragile uniformity, not lasting trust.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'אילו נקודות מבט נוספות חסרות לעיתים בשיח הציבורי שאנו שומעים?',
          ar: 'أي وجهات نظر إضافية تغيب أحياناً عن الحوار العام الذي نسمعه؟',
          en: 'Which perspectives are sometimes missing from everyday public conversations?',
        },
      },
    },
  },
  {
    id: 'balance',
    ringIndex: 2,
    coordinates3D: [-11.3, 0, 11.3],
    colorHex: '#2E8B8B',
    title: {
      he: 'איזון — שיח מאוזן והוגן',
      ar: 'التوازن — توازن الحوار',
      en: 'Balance — Dialogic Balance',
    },
    subtitle: {
      he: 'טבעת שלישית בכיפה · איזון והגינות',
      ar: 'الحلقة الثالثة في القبة · التوازن والإنصاف',
      en: 'Ring 3 in the Dome · Balance & Fairness',
    },
    ringLabel: {
      he: 'איזון והגינות',
      ar: 'التوازن والإنصاف',
      en: 'Balance & Fairness',
    },
    practicePrompt: {
      he: 'איזון אמיתי מחזיק שני ערכים במקביל: גאווה בשורשים שלי וכבוד מלא לגבולות ולזכויות של השכן.',
      ar: 'التوازن الحقيقي يحمل قيمتين معاً: الفخر بجذوري والاحترام الكامل لحدود وحقوق جاري.',
      en: 'True balance holds two values at once: pride in my roots and full respect for my neighbor’s boundaries.',
    },
    challenges: {
      junior: {
        prompt: {
          he: 'כששתי קבוצות רוצות להשתמש באותה חצר משחקים, מהי הבחירה הכי מאוזנת?',
          ar: 'عندما ترغب مجموعتان في استخدام الساحة نفسها، ما هو الخيار الأكثر توازناً؟',
          en: 'When two groups want to use the same courtyard, what is the fairest choice?',
        },
        hint: {
          he: 'חשבו על כללים שמוסכמים על כולם.',
          ar: 'فكروا في قواعد يتفق عليها الجميع.',
          en: 'Think about rules agreed upon by everyone.',
        },
        options: [
          {
            id: 'fair_schedule',
            label: {
              he: 'קובעים יחד שעות וכללים הוגנים כך שלכולם יהיה מקום',
              ar: 'نتفق معاً على أوقات وقواعد عادلة تمنح مكاناً للجميع',
              en: 'Agree together on fair times and rules so everyone has space',
            },
            isUnityAligned: true,
            feedback: {
              he: 'יפה מאוד! הטבעת השלישית בכיפת היכל העדות נדלקת בטורקיז מאוזן.',
              ar: 'جميل جداً! أُضيئت الحلقة الثالثة في قبة القاعة بلون فيروزي متوازن.',
              en: 'Lovely! Ring 3 illuminates the Hall dome in balanced turquoise.',
            },
          },
          {
            id: 'first_takes_all',
            label: {
              he: 'מי שהגיע ראשון סוגר את הדלת לכל השאר',
              ar: 'من يصل أولاً يغلق الباب أمام الآخرين',
              en: 'Whoever arrives first locks the gate to everyone else',
            },
            isUnityAligned: false,
            feedback: {
              he: 'זה יוצר חוסר הוגנות וריב. נסו כלל שמשתף את כולם.',
              ar: 'هذا يخلق ظلماً وخلافاً. جرّبوا قاعدة تشمل الجميع.',
              en: 'That creates unfairness and friction. Try a shared rule.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איזה כלל הוגן עוזר לקבוצה שלך לעבוד טוב ביחד?',
          ar: 'أي قاعدة عادلة تساعد مجموعتك على العمل معاً بشكل جيد؟',
          en: 'What fair rule helps your group cooperate well?',
        },
      },
      explorer: {
        prompt: {
          he: 'מהו הלקח האזרחי מהסכמי „שמירת הסדר הקיים” ושמירת כללי כניסה באתרים משותפים?',
          ar: 'ما الدرس المدني من اتفاقات «الوضع القائم» وقواعد الدخول في المواقع المشتركة؟',
          en: 'What is the civic lesson of Status Quo agreements and access norms at shared sites?',
        },
        hint: {
          he: 'איזון נשען על כללים שקופים ואי־שינוי חד־צדדי.',
          ar: 'يستند التوازن إلى قواعد شفافة وعدم التغيير الأحادي.',
          en: 'Balance rests on transparent norms without unilateral changes.',
        },
        options: [
          {
            id: 'transparent_balance',
            label: {
              he: 'כללים מוסכמים ושקופים מונעים מחלוקת ומגנים על זכויות כל הצדדים',
              ar: 'القواعد المتفق عليها والشفافة تمنع النزاع وتحمي حقوق جميع الأطراف',
              en: 'Transparent, mutually agreed norms prevent friction and protect everyone’s rights',
            },
            isUnityAligned: true,
            feedback: {
              he: 'נכון! הטבעת השלישית (איזון והגינות) מאירה כעת בכיפת ההיכל.',
              ar: 'صحيح! الحلقة الثالثة (التوازن والإنصاف) تضيء الآن في قبة القاعة.',
              en: 'Right! Ring 3 (Balance & Fairness) is now lit in the Hall dome.',
            },
          },
          {
            id: 'strongest_decides',
            label: {
              he: 'הצד החזק בכל רגע קובע לבדו את כללי המרחב',
              ar: 'الطرف الأقوى في كل لحظة يقرر وحده قواعد المكان',
              en: 'Whichever side is strongest at the moment dictates the rules alone',
            },
            isUnityAligned: false,
            feedback: {
              he: 'שליטה חד־צדדית אינה מייצרת איזון או יציבות חברתית.',
              ar: 'القرار الأحادي لا يصنع توازناً أو استقراراً اجتماعياً.',
              en: 'Unilateral control does not build balance or lasting stability.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איך ניתן לשמור על איזון בין ביטוי עצמי לכיבוד מרחב של אחרים?',
          ar: 'كيف نحافظ على التوازن بين التعبير عن الذات واحترام مساحة الآخرين؟',
          en: 'How can we balance self-expression with respecting others’ space?',
        },
      },
    },
  },
  {
    id: 'peace',
    ringIndex: 3,
    coordinates3D: [11.3, 0, 11.3],
    colorHex: '#4E7A5B',
    title: {
      he: 'שלום — יישוב מחלוקות',
      ar: 'السلام — حل الخلافات',
      en: 'Peace — Conflict Resolution',
    },
    subtitle: {
      he: 'טבעת רביעית בכיפה · שלום ואחווה',
      ar: 'الحلقة الرابعة في القبة · السلام والأخوة',
      en: 'Ring 4 in the Dome · Peace & Kinship',
    },
    ringLabel: {
      he: 'שלום ואחווה',
      ar: 'السلام والأخوة',
      en: 'Peace & Kinship',
    },
    practicePrompt: {
      he: 'שלום אינו היעדר מחלוקת, אלא היכולת לבחור במילה בונה, בחמלה ובאחריות משותפת.',
      ar: 'السلام ليس غياب الخلاف، بل القدرة على اختيار الكلمة البنّاءة والرحمة والمسؤولية المشتركة.',
      en: 'Peace is not the absence of disagreement, but choosing constructive words, compassion, and shared care.',
    },
    challenges: {
      junior: {
        prompt: {
          he: 'איזה צעד קטן עוזר להשלים אחרי אי־הבנה בין חברים?',
          ar: 'أي خطوة صغيرة تساعد على الصلح بعد سوء فهم بين الأصدقاء؟',
          en: 'What small step helps mend things after a misunderstanding between friends?',
        },
        hint: {
          he: 'שואלים בכנות ומנסים להבין מה השני הרגיש.',
          ar: 'نسأل بصدق ونحاول فهم ما شعر به الآخر.',
          en: 'Ask kindly and try to understand how the other felt.',
        },
        options: [
          {
            id: 'listen_and_mend',
            label: {
              he: 'להקשיב לרגש של החבר, להתנצל אם פגענו ולהציע פתרון יחד',
              ar: 'الإصغاء لمشاعر الصديق والاعتذار عند الخطأ واقتراح حل معاً',
              en: 'Listen to how they felt, apologize if hurt was caused, and fix it together',
            },
            isUnityAligned: true,
            feedback: {
              he: 'מרגש! כל ארבע הטבעות מקרינות שלום ואחווה — הטבעת הרביעית דולקת בירוק זית!',
              ar: 'رائع! أُضيئت الحلقة الرابعة بلون أخضر زيتوني دافئ في قبة القاعة!',
              en: 'Heartwarming! Ring 4 shines olive green inside the Hall dome!',
            },
          },
          {
            id: 'ignore_forever',
            label: {
              he: 'לא לדבר איתם יותר ולהפיץ שמועות',
              ar: 'تجاهلهم إلى الأبد ونشر الشائعات',
              en: 'Stop speaking to them and spread rumors',
            },
            isUnityAligned: false,
            feedback: {
              he: 'נתק ושמועות מעמיקים את הפגיעה. נסו גישה בונה.',
              ar: 'القطيعة والشائعات تزيد الأذى. جرّبوا نهجاً بنّاءً.',
              en: 'Silence and rumors deepen hurt. Try a constructive step.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'איזה מעשה קטן של שלום תוכל לעשות כבר היום?',
          ar: 'أي عمل صغير للسلام يمكنك القيام به اليوم؟',
          en: 'What small act of peace can you offer today?',
        },
      },
      explorer: {
        prompt: {
          he: 'מה מאפיין יישוב מחלוקות בר־קיימא בין קהילות שכנות?',
          ar: 'ما الذي يميز حل الخلافات المستدام بين المجتمعات المتجاورة؟',
          en: 'What characterizes sustainable conflict resolution between neighboring communities?',
        },
        hint: {
          he: 'חפשו פתרון שמשמר את כבוד כל הצדדים ובונה אמון לעתיד.',
          ar: 'ابحثوا عن حل يحفظ كرامة جميع الأطراف ويبني ثقة للمستقبل.',
          en: 'Look for approaches that preserve dignity for all and build future trust.',
        },
        options: [
          {
            id: 'dignity_and_repair',
            label: {
              he: 'הכרה בכאב של האחר, תיקון הדדי ובניית מנגנוני מפגש מתמשכים',
              ar: 'الاعتراف بألم الآخر والترميم المتبادل وبناء آليات لقاء مستمرة',
              en: 'Acknowledging mutual pain, repairing harm, and sustaining ongoing dialogue',
            },
            isUnityAligned: true,
            feedback: {
              he: 'מדויק! הטבעת הרביעית (שלום ואחווה) דולקת כעת בכיפת היכל העדות.',
              ar: 'دقيق! الحلقة الرابعة (السلام والأخوة) تضيء الآن في قبة القاعة.',
              en: 'Well said! Ring 4 (Peace & Kinship) now illuminates the Hall dome.',
            },
          },
          {
            id: 'forced_silence',
            label: {
              he: 'השתקת המחלוקת בלי להקשיב לצרכים האמיתיים',
              ar: 'إسكات الخلاف دون الإصغاء للاحتياجات الحقيقية',
              en: 'Silencing disagreement without hearing real needs',
            },
            isUnityAligned: false,
            feedback: {
              he: 'השתקה אינה פיוס; שלום עמוק צומח מהקשבה ואחריות.',
              ar: 'الإسكات ليس مصالحة؛ السلام العميق ينمو بالإصغاء والمسؤولية.',
              en: 'Silence is not reconciliation; deep peace grows from listening and care.',
            },
          },
        ],
        reflectionQuestion: {
          he: 'מהו המשפט שתרצו להביא אל מעגל הפיוס וההקשבה?',
          ar: 'ما الجملة التي تودون إحضارها إلى دائرة المصالحة والإصغاء؟',
          en: 'What sentence would you bring into a circle of reconciliation?',
        },
      },
    },
  },
];

/**
 * 12 Value Sub-Stations (4 Sanctuaries x 3 Sub-Stations: origin, symbol, unity)
 */
export const SANCTUARY_SUB_STATIONS: SanctuarySubStation[] = [
  // === Temple Mount (North) ===
  {
    id: 'temple_mount_origin',
    stationId: 'temple_mount',
    kind: 'origin',
    order: 1,
    title: { he: '1. מסורת הר המוריה והברית', ar: '1. تراث جبل الموريا والميثاق', en: '1. Mount Moriah & Covenant' },
    story: {
      he: 'במסורת היהודית הר המוריה ואבן השתייה מציינים מוקד של תפילה וזיכרון: בית המקדש הראשון (מאה 10 לפנה״ס במסורת), הבית השני (מאה 6 לפנה״ס) והרחבת הורדוס (שלהי המאה ה־1 לפנה״ס).',
      ar: 'في التراث اليهودي يرمز جبل الموريا وحجر الأساس إلى الذاكرة والصلاة عبر الهيكل الأول (القرن 10 ق.م تقليدياً) والثاني وتوسعة هيرودس.',
      en: 'In Jewish tradition, Mount Moriah and the Foundation Stone anchor prayer and memory: the First Temple (trad. 10th c. BCE), Second Temple (6th c. BCE), and Herodian expansion (late 1st c. BCE).',
    },
    sourceNote: {
      he: 'תארוך משולב: זיכרון מסורתי לצד תיעוד מן העבר (ללא טענה למבנה קיים).',
      ar: 'تأريخ مزدوج: ذاكرة تقليدية إلى جانب توثيق تاريخي.',
      en: 'Combined framing: traditional memory alongside historical timeline.',
    },
    challenges: {
      junior: {
        prompt: { he: 'מה מסמלת אבן השתייה במסורת היהודית?', ar: 'ماذا يرمز حجر الأساس في التراث اليهودي؟', en: 'What does the Foundation Stone symbolize in Jewish tradition?' },
        hint: { he: 'מקום שמחבר לבבות לזיכרון ותפילה.', ar: 'مكان يربط القلوب بالذاكرة والصلاة.', en: 'A center linking hearts to memory and prayer.' },
        options: [
          { id: 'tm_o1', label: { he: 'עוגן של תפילה, זיכרון ושאיפה לטוב', ar: 'مرساة للصلاة والذاكرة والسعي للخير', en: 'An anchor of prayer, memory & goodness' }, isUnityAligned: true, feedback: { he: 'נכון! השורשים מעניקים יציבות שמאפשרת להקשיב לאחרים.', ar: 'صحيح! الجذور تمنح استقراراً يتيح الإصغاء.', en: 'Right! Roots give steadiness to listen to others.' } },
          { id: 'tm_o2', label: { he: 'קיר שסוגר בפני שכנים', ar: 'جدار يغلق أمام الجيران', en: 'A wall closed to neighbors' }, isUnityAligned: false, feedback: { he: 'נסו לחשוב על זיכרון שמאיר ולא מסתיר.', ar: 'فكروا في ذاكرة تضيء لا تحجب.', en: 'Think of memory as a lamp, not a wall.' } },
        ],
        reflectionQuestion: { he: 'איזה סיפור עתיק מהבית או מהקהילה יקר ללבך?', ar: 'أي قصة قديمة من عائلتك أو مجتمعك عزيزة على قلبك؟', en: 'What old family or community story is dear to you?' },
      },
      explorer: {
        prompt: { he: 'כיצד הבחנה ברורה בין מסורת לתיעוד מדויק מן העבר תורמת לשיח בוגר?', ar: 'كيف يسهم التمييز الواضح بين التراث والتوثيق التاريخي في حوار ناضج؟', en: 'How does distinguishing traditional memory from historical dating enrich dialogue?' },
        hint: { he: 'דיוק ושקיפות בונים אמון בין מאמינים לחוקרים.', ar: 'الدقة والشفافية تبنيان الثقة.', en: 'Accuracy and transparency build trust.' },
        options: [
          { id: 'tm_oe1', label: { he: 'מאפשרת לכבד את המשמעות הרוחנית תוך שמירה על יושרה ודיוק', ar: 'تتيح احترام المعنى الروحي مع الأمانة التاريخية', en: 'It honors spiritual meaning while keeping historical integrity' }, isUnityAligned: true, feedback: { he: 'מדויק — שקיפות מעמיקה את הכבוד ההדדי.', ar: 'دقيق — الشفافية تعمق الاحترام المتبادل.', en: 'Spot on — transparency deepens mutual respect.' } },
          { id: 'tm_oe2', label: { he: 'מבטלת את כל המסורות העתיקות', ar: 'تلغي جميع التقاليد القديمة', en: 'It erases ancient traditions' }, isUnityAligned: false, feedback: { he: 'הכבוד לזיכרון והדיוק בתיעוד משלימים זה את זה.', ar: 'احترام الذاكرة والدقة التاريخية يتكاملان.', en: 'Memory and historical care complement one another.' } },
        ],
        reflectionQuestion: { he: 'כיצד מחזיקים במקביל גם זהות שורשית מן העבר וגם כבוד לאחרים?', ar: 'كيف نحفظ الهوية التاريخية واحترام الآخر معاً؟', en: 'How do we hold both historical identity and respect for others?' },
      },
    },
  },
  {
    id: 'temple_mount_symbol',
    stationId: 'temple_mount',
    kind: 'symbol',
    order: 2,
    title: { he: '2. המנורה וחושן 12 האבנים', ar: '2. المنورة وصدرية الأحجار الـ12', en: '2. Menorah & 12-Stone Choshen' },
    story: {
      he: 'מנורת שבעת הקנים מסמלת אור, חוכמה וערנות, ואילו חושן 12 האבנים מזכיר כי שבטים וקולות שונים חקוקים יחד ונשמרים על הלב.',
      ar: 'ترمز المنورة ذات الفروع السبعة إلى النور والحكمة، وتذكرنا الأحجار الاثنا عشر بأن الأصوات المختلفة تُحفظ معاً.',
      en: 'The seven-branched Menorah symbolizes light and wisdom, while the 12-stone Choshen recalls diverse voices carried together over the heart.',
    },
    sourceNote: {
      he: 'מוקד סמל פומבי וחינוכי: ריבוי גוונים המייצרים אור אחד.',
      ar: 'رمز تربوي عام: تعدد الألوان يصنع نوراً واحداً.',
      en: 'Public educational symbol: diverse stones forming one shared light.',
    },
    challenges: {
      junior: {
        prompt: { he: 'למה בחושן יש 12 אבנים שונות ולא אבן אחת גדולה?', ar: 'لماذا تحتوي الصدرية على 12 حجراً مختلفاً وليس حجراً واحداً؟', en: 'Why are there 12 distinct stones instead of one giant stone?' },
        hint: { he: 'חשבו על כל החברים השונים בכיתה.', ar: 'فكروا في كل الأصدقاء المختلفين في الصف.', en: 'Think of all the different friends in a classroom.' },
        options: [
          { id: 'tm_s1', label: { he: 'כדי שכל אחד יקבל מקום של כבוד וירגיש שייך', ar: 'ليحصل كل واحد على مكانته ويشعر بالانتماء', en: 'So each one has an honored place and belongs' }, isUnityAligned: true, feedback: { he: 'בדיוק! זה הסוד של „אריג האור”.', ar: 'بالضبط! هذا سر «نسيج النور».', en: 'Exactly! That is the heart of the Fabric of Light.' } },
          { id: 'tm_s2', label: { he: 'כי אבן אחת לא הייתה צבעונית מספיק', ar: 'لأن حجراً واحداً لم يكن ملوناً كفاية', en: 'Because one stone was just not shiny enough' }, isUnityAligned: false, feedback: { he: 'היופי הוא בכך שכל אבן מייצגת קול אחר.', ar: 'الجمال في أن كل حجر يمثل صوتاً مختلفاً.', en: 'The beauty is that each stone represents a different voice.' } },
        ],
        reflectionQuestion: { he: 'איזו תכונה שלך היית בוחר לחקוק על אבן בחושן?', ar: 'أي صفة لك تختار أن تنقشها على حجر؟', en: 'What personal quality would you carve on a stone?' },
      },
      explorer: {
        prompt: { he: 'מהו הקשר בין דימוי המנורה לשיח חברתי בריא?', ar: 'ما العلاقة بين رمز المنورة والحوار الاجتماعي الصحي؟', en: 'How does the image of the Menorah connect to healthy social dialogue?' },
        hint: { he: 'קנים שונים המחוברים לגזע אחד משותף.', ar: 'فروع مختلفة متصلة بجذع مشترك.', en: 'Distinct branches anchored to a single stem.' },
        options: [
          { id: 'tm_se1', label: { he: 'קנים נפרדים שמאירים יחד מתוך עוגן ערכי משותף', ar: 'فروع مختلفة تضيء معاً من جذر قيمي مشترك', en: 'Distinct branches shining together from shared values' }, isUnityAligned: true, feedback: { he: 'יפה מאוד — הבדל וחיבור אינם סותרים.', ar: 'جميل — الاختلاف والترابط لا يتعارضان.', en: 'Well put — difference and connection coexist.' } },
          { id: 'tm_se2', label: { he: 'לדרוש מכל הקנים להתאחד למקל אחד', ar: 'مطالبة جميع الفروع أن تذوب في فرع واحد', en: 'Asking all branches to merge into one stick' }, isUnityAligned: false, feedback: { he: 'פיצול מבטל אור; אחידות כפויה מצמצמת חוכמה.', ar: 'الفرض القسري يضعف الحكمة.', en: 'Forced uniformity narrows wisdom.' } },
        ],
        reflectionQuestion: { he: 'איזה אור ייחודי הקבוצה שלך תורמת לסביבה?', ar: 'أي نور فريد تقدمه مجموعتك للمحيط؟', en: 'What unique light does your group contribute?' },
      },
    },
  },
  {
    id: 'temple_mount_unity',
    stationId: 'temple_mount',
    kind: 'unity',
    order: 3,
    title: { he: '3. ריבוי קולות וכללי שמירת הסדר הקיים', ar: '3. تعدد الأصوات وقواعد الوضع القائم', en: '3. Shared Voices & Status Quo' },
    story: {
      he: 'באזור הר הבית והעיר העתיקה נפגשים זיכרונות יקרים ליהודים, למוסלמים ולנוצרים. הסדרי שמירת הסדר הקיים מאפשרים שמירה על שקט, איפוק וכבוד הדדי.',
      ar: 'في محيط جبل الهيكل والبلدة القديمة تلتقي ذاكرات عزيزة على الجميع، وتساعد ترتيبات الوضع القائم على حفظ الهدوء والاحترام.',
      en: 'Around the Temple Mount and Old City, memories sacred to Jews, Muslims, and Christians meet; Status Quo norms preserve quiet and mutual respect.',
    },
    sourceNote: {
      he: 'הקשר חינוכי־אזרחי: כללי שכנות וכבוד הדדי.',
      ar: 'سياق تربوي مدني: قواعد الجوار والاحترام المتبادل.',
      en: 'Civic educational lens: neighborly norms and mutual respect.',
    },
    challenges: {
      junior: {
        prompt: { he: 'כשמקום חשוב למספר קבוצות שונות, מה הכי עוזר לשמור על שלום?', ar: 'حين يكون مكان مهماً لعدة مجموعات، ما أفضل ما يحفظ السلام؟', en: 'When a place matters to several communities, what helps keep peace?' },
        hint: { he: 'שימוש במילות כבוד וכללים מוסכמים.', ar: 'كلمات الاحترام والقواعد المتفق عليها.', en: 'Respectful words and agreed rules.' },
        options: [
          { id: 'tm_u1', label: { he: 'כיבוד הכללים המשותפים ודיבור עדין עם כל מבקר', ar: 'احترام القواعد المشتركة والكلام اللطيف مع كل زائر', en: 'Honoring shared rules and speaking gently with every visitor' }, isUnityAligned: true, feedback: { he: 'נכון! כך כולם מרגישים בטוחים ומכובדים.', ar: 'صحيح! هكذا يشعر الجميع بالأمان والاحترام.', en: 'Right! That helps everyone feel safe and respected.' } },
          { id: 'tm_u2', label: { he: 'לומר שהמקום רק שלנו', ar: 'القول إن المكان لنا وحدنا', en: 'Saying the place belongs only to us' }, isUnityAligned: false, feedback: { he: 'אמירה כזו מרחיקה לבבות.', ar: 'هذه العبارة تباعد القلوب.', en: 'That pushes hearts apart.' } },
        ],
        reflectionQuestion: { he: 'איזה כלל של שכנות טובה חשוב לך ביותר?', ar: 'أي قاعدة لحسن الجوار هي الأهم لديك؟', en: 'Which rule of good neighboring matters most to you?' },
      },
      explorer: {
        prompt: { he: 'מדוע הימנעות מטענות בלעדיות היא כלי לחוסן חברתי?', ar: 'لماذا يُعد تجنب ادعاءات الحصرية أداة للصمود الاجتماعي؟', en: 'Why does avoiding exclusivity claims build social resilience?' },
        hint: { he: 'הכרה בזיקה של האחר מפחיתה חרדה ומחזקת שותפות.', ar: 'الاعتراف بصلة الآخر يقلل التوتر ويعزز الشراكة.', en: 'Acknowledging another’s bond reduces fear and deepens partnership.' },
        options: [
          { id: 'tm_ue1', label: { he: 'מאפשרת למסורות שונות לחיות בשכנות בלי לאיים זו על זהותה של זו', ar: 'تتيح للتقاليد العيش بجوار دون تهديد الهوية', en: 'It lets traditions coexist without threatening one another’s identity' }, isUnityAligned: true, feedback: { he: 'כל הכבוד — זוהי ליבת „אור עמים”.', ar: 'أحسنتم — هذا جوهر «نور الأمم».', en: 'Well done — that is the heart of Light of Nations.' } },
          { id: 'tm_ue2', label: { he: 'היא מחלישה את הזהות האישית שלנו', ar: 'تُضعف هويتنا الشخصية', en: 'It weakens our own identity' }, isUnityAligned: false, feedback: { he: 'להפך: זהות בטוחה אינה חוששת מכבוד לאחר.', ar: 'على العكس: الهوية الواثقة لا تخشى احترام الآخر.', en: 'On the contrary: a secure identity welcomes honoring others.' } },
        ],
        reflectionQuestion: { he: 'איך מנסחים קשר עמוק למקום בלי לבטל את הזיכרון של השכן?', ar: 'كيف نصوغ ارتباطنا العميق بالمكان دون إلغاء ذاكرة الجار؟', en: 'How do we voice deep love for a place without erasing a neighbor’s memory?' },
      },
    },
  },

  // === Dome of the Rock (West) ===
  {
    id: 'dome_of_the_rock_origin',
    stationId: 'dome_of_the_rock',
    kind: 'origin',
    order: 1,
    title: { he: '1. אדריכלות אומיית (687–691) ומרחב ציבורי', ar: '1. العمارة الأموية (687–691) والفضاء العام', en: '1. Umayyad Craft (687–691) & Plaza' },
    story: {
      he: 'כיפת הסלע הוקמה בשנים 687–691 לספירה כפנינה אדריכלית מתומנת המעוטרת בפסיפסים ובכתובות באמנות הכתב (ובהן פסוקים מסורה 17) במתחם אל־חרם אל־שריף.',
      ar: 'بُنيت قبة الصخرة بين عامي 687 و691 للميلاد كتحفة مثمّنة مزينة بالفسيفساء والخط العربي في رحاب الحرم الشريف.',
      en: 'Completed between 687–691 CE, the Dome of the Rock stands as an octagonal jewel adorned with mosaics and calligraphy (including verses from Surah 17) on the Haram al-Sharif esplanade.',
    },
    sourceNote: {
      he: 'תיעוד אדריכלי ומאומת מן העבר (המאה ה־7 לספירה).',
      ar: 'توثيق معماري وتاريخي (القرن السابع للميلاد).',
      en: 'Historical and architectural literacy (7th century CE).',
    },
    challenges: {
      junior: {
        prompt: { he: 'איזו צורה מדויקת מרכיבה את הבניין של כיפת הסלע?', ar: 'أي شكل هندسي يتكون منه بناء قبة الصخرة؟', en: 'What geometric shape forms the base of the Dome of the Rock?' },
        hint: { he: 'ספרו שמונה צלעות שוות!', ar: 'عدّوا ثمانية أضلاع متساوية!', en: 'Count eight equal sides!' },
        options: [
          { id: 'dr_o1', label: { he: 'מתומן — שמונה צלעות מאוזנות', ar: 'مثمّن — ثمانية أضلاع متوازنة', en: 'An octagon — eight balanced sides' }, isUnityAligned: true, feedback: { he: 'נכון! המתומן מאיר לכל הכיוונים בשוויון.', ar: 'صحيح! المثمّن يضيء لجميع الاتجاهات بتساوٍ.', en: 'Right! An octagon opens equally in every direction.' } },
          { id: 'dr_o2', label: { he: 'משולש חד', ar: 'مثلث حاد', en: 'A sharp triangle' }, isUnityAligned: false, feedback: { he: 'הסתכלו שוב על המבנה התלת־ממדי — יש לו 8 צלעות.', ar: 'انظروا مجدداً إلى البناء — له 8 أضلاع.', en: 'Look at the 3D building again — it has 8 sides.' } },
        ],
        reflectionQuestion: { he: 'איזה דפוס או צורה בטבע גורם לך לתחושת רוגע?', ar: 'أي شكل أو نمط في الطبيعة يمنحك الهدوء؟', en: 'What pattern in nature gives you a sense of calm?' },
      },
      explorer: {
        prompt: { he: 'מדוע כתובות אמנות הכתב והאדריכלות מהמאה ה־7 מהוות גשר תרבותי?', ar: 'لماذا تشكل الخطوط والعمارة من القرن السابع جسراً ثقافياً؟', en: 'Why do 7th-century calligraphy and architecture serve as a cultural bridge?' },
        hint: { he: 'היופי והאמנות מזמינים התבוננות משותפת גם מעבר לשפה.', ar: 'الجمال والفن يدعوان للتأمل المشترك عبر اللغات.', en: 'Art and symmetry invite shared wonder across languages.' },
        options: [
          { id: 'dr_oe1', label: { he: 'אמנות מאוזנת וערכי חסד יוצרים שפת יופי משותפת לכל אדם', ar: 'الفن المتناظر وقيم الرحمة يصنعان لغة جمالية عالمية', en: 'Symmetry and mercy form a universal aesthetic language' }, isUnityAligned: true, feedback: { he: 'מדויק — יופי מדויק מרגיע את העין ומזמין שיח.', ar: 'دقيق — الجمال يريح العين ويدعو للحوار.', en: 'Accurate — craft invites contemplation and dialogue.' } },
          { id: 'dr_oe2', label: { he: 'הם מיועדים אך ורק לתרגילי חשבון יבשים', ar: 'هي مخصصة للرياضيات الجافة فقط', en: 'They are only meant for dry math drills' }, isUnityAligned: false, feedback: { he: 'אמנות הצורות מחברת מדע, אמונה ואמנות.', ar: 'الهندسة تصل العلم بالإيمان والفن.', en: 'Geometry bridges science, faith, and art.' } },
        ],
        reflectionQuestion: { he: 'איזה ביטוי אמנותי מעביר בעיניך ערך של שלום וחסד?', ar: 'أي تعبير فني ينقل في نظرك قيمة السلام والرحمة؟', en: 'What artwork best conveys mercy and peace to you?' },
      },
    },
  },
  {
    id: 'dome_of_the_rock_symbol',
    stationId: 'dome_of_the_rock',
    kind: 'symbol',
    order: 2,
    title: { he: '2. המתומן, המחראב ומנורת האור', ar: '2. المثمّن والمحراب ومنارة النور', en: '2. Octagon, Mihrab & Lantern' },
    story: {
      he: 'הסהר והכוכב, המחראב (גומחת התפילה) והמנארת מדגישים סדר, התבוננות שקטה ואור של חסד המכוון את האדם לענווה.',
      ar: 'يبرز الهلال والنجمة والمحراب والمئذنة النظام والتأمل الهادئ ونور الرحمة الذي يقود إلى التواضع.',
      en: 'The crescent & star, mihrab, and minaret highlight order, quiet reflection, and light guiding humility.',
    },
    sourceNote: {
      he: 'סמלים פומביים מאומתים בתרבות ובאדריכלות האסלאם.',
      ar: 'رموز عامة موثقة في الثقافة والعمارة الإسلامية.',
      en: 'Public symbols of Islamic architecture and culture.',
    },
    challenges: {
      junior: {
        prompt: { he: 'מה עוזר לפנס להאיר למרחק?', ar: 'ما الذي يساعد الفانوس على الإضاءة لبعيد؟', en: 'What helps a lantern shine far?' },
        hint: { he: 'חושבים על זכוכית נקייה ואור יציב.', ar: 'زجاج نقي ونور ثابت.', en: 'Clear glass and a steady flame.' },
        options: [
          { id: 'dr_s1', label: { he: 'אור יציב ונקי שפתוח לכל הכיוונים', ar: 'نور ثابت ونقي مفتوح لجميع الاتجاهات', en: 'A steady, clear light open in every direction' }, isUnityAligned: true, feedback: { he: 'נכון! כך גם לב פתוח ומכבד.', ar: 'صحيح! وكذلك القلب المنفتح.', en: 'Right! Just like an open, respectful heart.' } },
          { id: 'dr_s2', label: { he: 'כיסוי הפנס בבד עבה', ar: 'تغطية الفانوس بقماش سميك', en: 'Covering the lantern with heavy cloth' }, isUnityAligned: false, feedback: { he: 'אור צריך מרחב פתוח כדי להאיר.', ar: 'النور يحتاج فضاءً مفتوحاً ليضيء.', en: 'Light needs open space to shine.' } },
        ],
        reflectionQuestion: { he: 'מתי הרגשת שמילה טובה האירה לך את היום?', ar: 'متى شعرت أن كلمة طيبة أضاءت يومك؟', en: 'When did a kind word brighten your day?' },
      },
      explorer: {
        prompt: { he: 'איך מונעים דעות קדומות והכללות כשלומדים על תרבות ואמונה אחרת?', ar: 'كيف نمنع الصور النمطية عند التعرف على ثقافة وإيمان آخر؟', en: 'How do we avoid stereotypes when learning about another tradition?' },
        hint: { he: 'פונים למקורות מדויקים ומקשיבים לקולות מתוך הקהילה.', ar: 'الرجوع لمصادر دقيقة والإصغاء لأصوات المجتمع.', en: 'Seek accurate sources and listen to voices inside the community.' },
        options: [
          { id: 'dr_se1', label: { he: 'פוגשים אמנות, מדע וסיפורי חיים מגוונים ולא הכללה שטחית', ar: 'نتعرف على الفن والعلم وقصص الحياة المتنوعة لا التعميمات', en: 'Engage diverse art, science & lived stories instead of flat clichés' }, isUnityAligned: true, feedback: { he: 'מדויק — עומק והקשבה מפרקים דעות קדומות.', ar: 'دقيق — العمق والإصغاء يفككان التحيز.', en: 'Exact — depth and listening dissolve prejudice.' } },
          { id: 'dr_se2', label: { he: 'מסתפקים בכותרת קצרה ולא בודקים עובדות', ar: 'نكتفي بعنوان سريع دون التحقق', en: 'Rely on a single quick headline' }, isUnityAligned: false, feedback: { he: 'היכרות אמיתית דורשת סבלנות ודיוק.', ar: 'المعرفة الصادقة تحتاج صبراً ودقة.', en: 'Real understanding asks for patience and accuracy.' } },
        ],
        reflectionQuestion: { he: 'איזה פרט חדש למדת על המסורת האסלאמית בירושלים?', ar: 'أي معلومة جديدة تعلمتها عن التراث الإسلامي في القدس؟', en: 'What new detail did you learn about Islamic heritage in Jerusalem?' },
      },
    },
  },
  {
    id: 'dome_of_the_rock_unity',
    stationId: 'dome_of_the_rock',
    kind: 'unity',
    order: 3,
    title: { he: '3. הכנסת אורחים וכבוד לגבול', ar: '3. كرم الضيافة واحترام الحدود', en: '3. Hospitality & Boundaries' },
    story: {
      he: 'הכנסת אורחים היא ערך מרכזי במסורת האסלאם. בביקור חינוכי ברחבת אל־חרם אל־שריף מכבדים את כללי הכניסה — פנים המבנים שמורים למתפללים מוסלמים בלבד.',
      ar: 'كرم الضيافة قيمة أساسية في الإسلام. وفي الزيارة التربوية لساحة الحرم الشريف نحترم قواعد الدخول حيث يُخصص داخل القبة للمصلين فقط.',
      en: 'Hospitality is a core Islamic value. Educational visits on the Haram al-Sharif courtyard honor clear access norms — interior spaces are reserved solely for Muslim worshippers.',
    },
    sourceNote: {
      he: 'כללי ביקור חיצוני מכבדים ומאומתים.',
      ar: 'آداب زيارة خارجية محترمة وموثقة.',
      en: 'Verified respectful exterior visit guidelines.',
    },
    challenges: {
      junior: {
        prompt: { he: 'אם מותר לבקר ברחבה בחוץ אך פנים הכיפה שמור למתפללים, מה עושים?', ar: 'إن كانت الساحة الخارجية متاحة والداخل للمصلين فقط، ماذا نفعل؟', en: 'If the courtyard is open to guests while the interior is for worshippers, what do we do?' },
        hint: { he: 'אורח מכבד שומר על הכללים של המקום.', ar: 'الضيف المحترم يحفظ قواعد المكان.', en: 'A respectful guest follows the site’s rules.' },
        options: [
          { id: 'dr_u1', label: { he: 'מכבדים את הכלל, מתפעלים מהרחבה ושומרים על שקט', ar: 'نحترم القاعدة ونتأمل الساحة بهدوء', en: 'Respect the rule, admire the plaza, and stay quiet' }, isUnityAligned: true, feedback: { he: 'נפלא! זה סימן לאורח מתחשב ונבון.', ar: 'رائع! هذه علامة ضيف واعٍ ومحترم.', en: 'Wonderful! That marks a thoughtful guest.' } },
          { id: 'dr_u2', label: { he: 'מתעלמים מהשלט ומנסים להיכנס', ar: 'نتجاهل اللافتة ونحاول الدخول', en: 'Ignore the sign and try to go in' }, isUnityAligned: false, feedback: { he: 'גבולות של תפילה מחייבים כבוד תמיד.', ar: 'حدود الصلاة تستحق الاحترام دائماً.', en: 'Worship boundaries always deserve respect.' } },
        ],
        reflectionQuestion: { he: 'איך מראים הכנסת אורחים טובה לחבר שמגיע בפעם הראשונה?', ar: 'كيف نُظهر ضيافة طيبة لصديق يزورنا لأول مرة؟', en: 'How do you welcome a friend visiting for the first time?' },
      },
      explorer: {
        prompt: { he: 'מה מלמד הקשר שבין הכנסת אורחים חמה לשמירה על גבול ברור?', ar: 'ماذا تعلّمنا العلاقة بين الضيافة الدافئة والحدود الواضحة؟', en: 'What does the pairing of warm hospitality and clear boundaries teach?' },
        hint: { he: 'כשהגבולות מכובדים, המארח והאורח מרגישים בטוחים יותר.', ar: 'عند احترام الحدود يطمئن المضيف والضيف.', en: 'Honored boundaries help host and guest feel secure.' },
        options: [
          { id: 'dr_ue1', label: { he: 'שביטחון הדדי וכבוד לפרטיות הם הבסיס למפגש נדיב', ar: 'أن الأمان المتبادل واحترام الخصوصية أساس اللقاء الكريم', en: 'Mutual security and privacy enable generous encounter' }, isUnityAligned: true, feedback: { he: 'מדויק — זוהי אדיבות תרבותית במיטבה.', ar: 'دقيق — هذا أرقى معاني الأدب الثقافي.', en: 'Accurate — cultural grace at its best.' } },
          { id: 'dr_ue2', label: { he: 'שאם יש גבול אז אי אפשר להקשיב', ar: 'أن وجود حدود يمنع الإصغاء', en: 'That boundaries make listening impossible' }, isUnityAligned: false, feedback: { he: 'להפך: גבולות מכובדים פותחים אמון.', ar: 'بالعكس: الحدود المحترمة تفتح الثقة.', en: 'On the contrary: honored boundaries build trust.' } },
        ],
        reflectionQuestion: { he: 'איך גבול ברור עזר פעם ליחסים בריאים בחייך?', ar: 'كيف ساعدت الحدود الواضحة يوماً في علاقة صحية بحياتك؟', en: 'When did a clear boundary support a healthy relationship?' },
      },
    },
  },

  // === Church of the Holy Sepulchre (East) ===
  {
    id: 'church_of_the_holy_sepulchre_origin',
    stationId: 'church_of_the_holy_sepulchre',
    kind: 'origin',
    order: 1,
    title: { he: '1. ייסוד הכנסייה (335), 6 עדות ושומרי המפתחות', ar: '1. تأسيس الكنيسة (335) والطوائف الست وحراس المفاتيح', en: '1. Founding (335 CE), 6 Communities & Key-Keepers' },
    story: {
      he: 'כנסיית הקבר נחנכה ב־335 לספירה. כיום חולקות אותה 6 עדות נוצריות, ומשפחות ג׳ודה ונשאשיבי הירושלמיות משמשות כשומרות המפתח המסורתיות של הדלת הראשית.',
      ar: 'دُشّنت كنيسة القيامة عام 335 للميلاد وتتقاسمها ست طوائف مسيحية، وتتولى عائلتا جودة ونسيبة مسؤولية المفتاح والباب منذ قرون.',
      en: 'Dedicated in 335 CE, the Church of the Holy Sepulchre is shared by 6 Christian communities, with the Jerusalemite Joudeh and Nusseibeh families serving as traditional keepers of the key and door.',
    },
    sourceNote: {
      he: 'עובדה מתועדת מן העבר הבין־דתי בירושלים.',
      ar: 'حقيقة تاريخية مقدسية مشتركة وموثقة.',
      en: 'Verified intercommunal historical heritage in Jerusalem.',
    },
    challenges: {
      junior: {
        prompt: { he: 'מי עוזר לפתוח ולשמור על הדלת הראשית של כנסיית הקבר בהסכמה בין הקהילות?', ar: 'من يساعد في حفظ وفتح الباب الرئيسي بتوافق بين الطوائف؟', en: 'Who helps keep and open the main door by agreement among communities?' },
        hint: { he: 'שתי משפחות ירושלמיות שומרות על האמון כבר דורות רבים.', ar: 'عائلتان مقدسيّتان تحفظان الأمانة منذ أجيال.', en: 'Two Jerusalem families have kept this trust for centuries.' },
        options: [
          { id: 'ch_o1', label: { he: 'משפחות ירושלמיות שקיבלו אמון לאורך הדורות לשמור על השותפות', ar: 'عائلات مقدسية حظيت بالثقة التاريخية لصون الشراكة', en: 'Jerusalem families entrusted historically to safeguard harmony' }, isUnityAligned: true, feedback: { he: 'מדהים! זו דוגמה חיה לאמון בין דתות בירושלים.', ar: 'رائع! مثال حي على الثقة بين الأديان في القدس.', en: 'Remarkable! A living example of interfaith trust in Jerusalem.' } },
          { id: 'ch_o2', label: { he: 'מנעול ממוחשב ללא קשר בין אנשים', ar: 'حاسوب آلي بلا صلة بين الناس', en: 'An automated gate with no human trust' }, isUnityAligned: false, feedback: { he: 'הסיפור האנושי הוא מה שמיוחד כל כך!', ar: 'القصة الإنسانية هي سر الجمال هنا!', en: 'The human trust story is what makes this special!' } },
        ],
        reflectionQuestion: { he: 'על מי את/ה סומך/ת לשמור על משהו שחשוב לך?', ar: 'بمن تثق لحفظ شيء مهم لديك؟', en: 'Whom do you trust to care for something precious?' },
      },
      explorer: {
        prompt: { he: 'מה מסמלת העובדה שמשפחות מוסלמיות שומרות את מפתח הכנסייה?', ar: 'ماذا يرمز حفظ عائلتين مسلمتين لمفتاح الكنيسة؟', en: 'What does it symbolize that Muslim families hold the church’s key?' },
        hint: { he: 'חשבו על תפקיד של מתווך נאמן המחבר בין קהילות.', ar: 'فكروا بدور الوسيط الأمين بين الطوائف.', en: 'Think of a trusted neutral steward connecting communities.' },
        options: [
          { id: 'ch_oe1', label: { he: 'דגם מרגש של אמון בין־דתי והסדרה משותפת לאורך מאות שנים', ar: 'نموذج حي للثقة بين الأديان والترتيب المشترك عبر القرون', en: 'A living model of interfaith trust and shared stewardship across centuries' }, isUnityAligned: true, feedback: { he: 'מדויק — דברי הימים של ירושלים מלאים בגשרים שכאלה.', ar: 'دقيق — تاريخ القدس غني بمثل هذه الجسور.', en: 'Exact — Jerusalem’s history holds enduring bridges like this.' } },
          { id: 'ch_oe2', label: { he: 'שאי אפשר לשתף פעולה בין דתות', ar: 'أنه يستحيل التعاون بين الأديان', en: 'That faiths cannot cooperate' }, isUnityAligned: false, feedback: { he: 'מאות שנות אמון מוכיחות בדיוק את ההפך.', ar: 'قرون الثقة تثبت العكس تماماً.', en: 'Centuries of trust prove the opposite.' } },
        ],
        reflectionQuestion: { he: 'איזה תפקיד של „שומר/ת אמון” קיים בסביבה שלך?', ar: 'أي دور لـ«حارس الثقة» يوجد في بيئتك؟', en: 'Where do you see a “trust-keeper” role in your community?' },
      },
    },
  },
  {
    id: 'church_of_the_holy_sepulchre_symbol',
    stationId: 'church_of_the_holy_sepulchre',
    kind: 'symbol',
    order: 2,
    title: { he: '2. נר התקווה, האולם העגול ו־3 סמלים נוצריים', ar: '2. شمعة الرجاء والروتوندا ورموز مسيحية', en: '2. Candle of Hope & Rotunda' },
    story: {
      he: 'האולם העגול (מעגל 18 העמודים) מאחד אור נרות של עדות רבות. לצד הצלב, סמל הדג הקדום והיונה עם ענף הזית מסמלים חמלה, שייכות ושלום.',
      ar: 'توحد الروتوندا نور شموع الطوائف، وتجسّد رموز الصليب والسمكة والحمامة بغصن الزيتون الرحمة والسلام.',
      en: 'The Rotunda gathers candlelight from many traditions, while the Cross, Ichthys (Fish), and Dove with Olive Branch express compassion and peace.',
    },
    sourceNote: {
      he: 'אור, חמלה וריבוי זרמים בנצרות.',
      ar: 'النور والرحمة وتعدد التقاليد المسيحية.',
      en: 'Light, compassion & diversity of Christian traditions.',
    },
    challenges: {
      junior: {
        prompt: { he: 'מה מסמלת יונה הנושאת ענף זית?', ar: 'ماذا ترمز الحمامة التي تحمل غصن زيتون؟', en: 'What does a dove carrying an olive branch symbolize?' },
        hint: { he: 'תקווה לשקט, סליחה ושכנות טובה.', ar: 'الأمل بالهدوء والمسامحة وحسن الجوار.', en: 'Hope for stillness, forgiveness, and good neighboring.' },
        options: [
          { id: 'ch_s1', label: { he: 'שלום ותקווה להתחלה חדשה', ar: 'السلام والرجاء ببداية جديدة', en: 'Peace and hope for a new beginning' }, isUnityAligned: true, feedback: { he: 'נכון! אור ותקווה מפיגים פחד.', ar: 'صحيح! النور والرجاء يبددان الخوف.', en: 'Right! Light and hope dispel fear.' } },
          { id: 'ch_s2', label: { he: 'כעס ותחרות', ar: 'الغضب والتنافس', en: 'Anger and rivalry' }, isUnityAligned: false, feedback: { he: 'היונה היא אחד מסמלי השלום העתיקים בעולם.', ar: 'الحمامة من أقدم رموز السلام في العالم.', en: 'The dove is one of the oldest symbols of peace.' } },
        ],
        reflectionQuestion: { he: 'מתי הרגשת כמו „נר קטן” שנותן תקווה למישהו אחר?', ar: 'متى شعرت كـ«شمعة صغيرة» تمنح الأمل لغيرك؟', en: 'When were you a small light offering hope to someone else?' },
      },
      explorer: {
        prompt: { he: 'מדוע חשוב לציין „זרמים רבים בנצרות” ולא לדבר עליה כמקשה אחת?', ar: 'لماذا مهم ذكر تعدد الطوائف المسيحية وعدم اختزالها بصوت واحد؟', en: 'Why does naming diverse Christian traditions matter?' },
        hint: { he: 'כל עדה (יוונים, לטינים, ארמנים, קופטים ועוד) מביאה שפה, מנגינה וזיכרון.', ar: 'كل طائفة تحمل لغتها ولحنها وذاكرتها.', en: 'Orthodox, Catholic, Armenian, Coptic and others each bring unique song and memory.' },
        options: [
          { id: 'ch_se1', label: { he: 'זה מכבד את האמת של דברי העבר ואת הייחוד התרבותי של כל קהילה', ar: 'يحترم الحقيقة التاريخية والخصوصية الثقافية لكل طائفة', en: 'It respects historical accuracy and each community’s culture' }, isUnityAligned: true, feedback: { he: 'מדויק — הימנעות מהכללה היא בסיס לכבוד.', ar: 'دقيق — تجنب التعميم أساس الاحترام.', en: 'Exact — resisting flattening is the root of respect.' } },
          { id: 'ch_se2', label: { he: 'כי זה לא באמת משנה למי שמבקר', ar: 'لأن ذلك لا يهم الزائر فعلاً', en: 'Because it does not matter to visitors' }, isUnityAligned: false, feedback: { he: 'כשמקשיבים מקרוב מגלים עושר עצום.', ar: 'حين نصغي عن قرب نكتشف ثراءً كبيراً.', en: 'Listening closely reveals extraordinary richness.' } },
        ],
        reflectionQuestion: { he: 'איך מוודאים שלא נשטיח זהות מגוונת לכותרת אחת?', ar: 'كيف نتأكد من عدم اختزال هوية متنوعة في عنوان واحد؟', en: 'How do we keep from flattening diverse identities into one label?' },
      },
    },
  },
  {
    id: 'church_of_the_holy_sepulchre_unity',
    stationId: 'church_of_the_holy_sepulchre',
    kind: 'unity',
    order: 3,
    title: { he: '3. הסולם הבלתי-מזוז וכוחה של הסכמה', ar: '3. السلم الخشبي وقوة التوافق', en: '3. The Immovable Ladder & Consent' },
    story: {
      he: 'הסולם הקטן על אדן החלון בכנסיית הקבר נשאר במקומו כבר למעלה ממאה וחמישים שנה כעדות מוחשית לכלל שמירת הסדר הקיים: לא משנים פרט בלי הסכמת כולם.',
      ar: 'يبقى السلم الخشبي الصغير على نافذة الكنيسة منذ قرون شاهداً حياً على قاعدة الوضع القائم: لا تغيير دون توافق الجميع.',
      en: 'The small wooden ladder resting on the facade ledge has remained in place for generations as a living reminder of the Status Quo: nothing shifts without mutual consent.',
    },
    sourceNote: {
      he: 'הסדרי שמירת הסדר הקיים לאורך הדורות (1757, 1852, 1856, 1878).',
      ar: 'ترتيبات الوضع القائم التاريخية (1757، 1852، 1856، 1878).',
      en: 'Historical Status Quo arrangements (1757, 1852, 1856, 1878).',
    },
    challenges: {
      junior: {
        prompt: { he: 'למה לא מזיזים את הסולם הקטן מעל הכניסה?', ar: 'لماذا لا يحرّكون السلم الصغير فوق المدخل؟', en: 'Why is the small ladder above the entrance left where it is?' },
        hint: { he: 'כי כל הצדדים צריכים להסכים יחד לפני שמשנים.', ar: 'لأن كل الأطراف تتفق معاً قبل التغيير.', en: 'Because all communities agree together before changing anything.' },
        options: [
          { id: 'ch_u1', label: { he: 'כסימן של כבוד והסכמה שלא משנים לבד', ar: 'علامة على الاحترام وعدم التغيير المنفرد', en: 'As a sign of respect and shared consent' }, isUnityAligned: true, feedback: { he: 'נכון! הסולם מזכיר לנו לשמור על הבטחות.', ar: 'صحيح! السلم يذكرنا بحفظ الوعود.', en: 'Right! The ladder reminds us to keep agreements.' } },
          { id: 'ch_u2', label: { he: 'כי פשוט שכחו שהוא שם', ar: 'لأنهم نسوه ببساطة', en: 'Because they simply forgot it there' }, isUnityAligned: false, feedback: { he: 'להפך — הוא נמצא שם בכוונה מלאה כסימן להסכם!', ar: 'بل هو هناك عن قصد كرمز للاتفاق!', en: 'Actually it stays there intentionally as a symbol of agreement!' } },
        ],
        reflectionQuestion: { he: 'איזה הסכם קטן בבית או בכיתה עוזר לכולם להסתדר?', ar: 'أي اتفاق صغير يساعد الجميع على الانسجام؟', en: 'What small agreement helps everyone get along?' },
      },
      explorer: {
        prompt: { he: 'מהו היתרון והאתגר שבמנגנון „שום שינוי ללא הסכמה”?', ar: 'ما ميزة وتحدي آلية «لا تغيير دون توافق»؟', en: 'What is both the strength and challenge of “no change without consent”?' },
        hint: { he: 'הוא מונע התפרצות, אך דורש סבלנות רבה לשינויים.', ar: 'يمنع التوتر لكنه يتطلب صبراً للحوار.', en: 'It safeguards peace yet asks for deep patience.' },
        options: [
          { id: 'ch_ue1', label: { he: 'שומר על יציבות ומונע כפייה, ודורש שיח ממושך וסבלני', ar: 'يحفظ الاستقرار ويمنع الإكراه ويتطلب حواراً صبوراً', en: 'Protects stability against coercion while calling for patient dialogue' }, isUnityAligned: true, feedback: { he: 'מעולה — ראייה בוגרת ומאוזנת של מציאות מורכבת.', ar: 'ممتاز — نظرة ناضجة ومتوازنة لواقع معقد.', en: 'Excellent — a nuanced grasp of shared civic spaces.' } },
          { id: 'ch_ue2', label: { he: 'אין בו שום ערך במאה ה־21', ar: 'لا قيمة له في العصر الحديث', en: 'It has no relevance today' }, isUnityAligned: false, feedback: { he: 'מנגנוני אמון נדרשים היום יותר מתמיד.', ar: 'آليات الثقة مطلوبة اليوم أكثر من أي وقت.', en: 'Mechanisms of trust matter now more than ever.' } },
        ],
        reflectionQuestion: { he: 'מתי כדאי לעצור שינוי מהיר לטובת הסכמה רחבה?', ar: 'متى يفضّل التريث قبل التغيير لصالح توافق أوسع؟', en: 'When is it wise to slow change in favor of broad consent?' },
      },
    },
  },

  // === Maqam Nabi Shu'ayb (South — Druze) ===
  {
    id: 'nabi_shuayb_covenant_origin',
    stationId: 'nabi_shuayb_covenant',
    kind: 'origin',
    order: 1,
    title: { he: '1. מסורת הברית והאירוח בגליל', ar: '1. تراث الميثاق والضيافة في الجليل', en: '1. Galilean Covenant & Hospitality' },
    story: {
      he: 'מקאם נבי שועייב (המזוהה במסורת עם יתרו) סמוך לקרני חיטין הוא עוגן רוחני וחברתי לעדה הדרוזית. תיעוד מוקדם מהמאה ה־12 ושיקום משנות ה־80 של המאה ה־19 מלווים את העלייה השנתית לרגל באפריל (24–28.4).',
      ar: 'مقام النبي شعيب قرب قرون حطين مرساة روحية واجتماعية للطائفة الدرزية، وتجتمع فيه الزيارة السنوية بين 24–28 نيسان.',
      en: 'Maqam Nabi Shu’ayb near the Horns of Hattin anchors Druze heritage and hospitality, attested since the 12th century and restored in the 1880s, hosting the annual pilgrimage each April (24–28).',
    },
    sourceNote: {
      he: 'מידע ציבורי פתוח מן העבר בלבד — תוך שמירה מלאה על פרטיות דתית.',
      ar: 'معلومات تاريخية وعامة فقط مع احترام كامل للخصوصية الدينية.',
      en: 'Public historical heritage only — strictly respecting religious privacy.',
    },
    challenges: {
      junior: {
        prompt: { he: 'באיזה חודש מתכנסת העדה הדרוזית לעלייה השנתית לרגל למקאם נבי שועייב?', ar: 'في أي شهر تجتمع الطائفة الدرزية للزيارة السنوية لمقام النبي شعيب؟', en: 'In which month does the annual pilgrimage to Maqam Nabi Shu’ayb take place?' },
        hint: { he: 'חודש האביב בגליל (24–28 לחודש).', ar: 'شهر الربيع في الجليل (24–28).', en: 'A spring month in the Galilee (24–28).' },
        options: [
          { id: 'ns_o1', label: { he: 'אפריל — חג הנביא שועייב', ar: 'نيسان (أبريل) — عيد النبي شعيب', en: 'April — Ziyarat Nabi Shu’ayb' }, isUnityAligned: true, feedback: { he: 'נכון! בחודש אפריל הגליל כולו פורח ומלא אירוח.', ar: 'صحيح! في نيسان يزدان الجليل بالضيافة والربيع.', en: 'Right! April brings spring blossoms and warm hospitality.' } },
          { id: 'ns_o2', label: { he: 'דצמבר באמצע החורף', ar: 'كانون الأول في منتصف الشتاء', en: 'December in mid-winter' }, isUnityAligned: false, feedback: { he: 'רמז: המפגש השנתי מתקיים באביב — 24–28 באפריל.', ar: 'تلميح: الزيارة السنوية في الربيع (24–28 نيسان).', en: 'Hint: the gathering takes place in spring, April 24–28.' } },
        ],
        reflectionQuestion: { he: 'מה מרגישים כשמשפחה מארחת אורחים מכל הלב?', ar: 'بماذا نشعر حين تستقبل العائلة ضيوفها بقلب مفتوح؟', en: 'How does it feel to be welcomed with an open heart?' },
      },
      explorer: {
        prompt: { he: 'איזה ערך מנהיגותי וציבורי מייצגת דמותו של נבי שועייב (יתרו)?', ar: 'أي قيمة قيادية وعامة تمثلها شخصية النبي شعيب؟', en: 'What public leadership value does Nabi Shu’ayb (Jethro) represent?' },
        hint: { he: 'עצה טובה, שיתוף באחריות וצדק חברתי.', ar: 'المشورة الطيبة وتقاسم المسؤولية والعدل.', en: 'Wise counsel, shared responsibility, and justice.' },
        options: [
          { id: 'ns_oe1', label: { he: 'מנהיגות צנועה המקשיבה לעצה ומחלקת אחריות בצדק', ar: 'قيادة متواضعة تصغي للمشورة وتوزع المسؤولية بعدل', en: 'Humble leadership that hears counsel and shares responsibility fairly' }, isUnityAligned: true, feedback: { he: 'מדויק! דוגמה נצחית לשיתוף פעולה והגינות.', ar: 'دقيق! قدوة خالدة في التعاون والإنصاف.', en: 'Accurate — a timeless model of cooperation.' } },
          { id: 'ns_oe2', label: { he: 'החלטה לבד בלי להקשיב לאף אחד', ar: 'اتخاذ القرار وحيداً دون إصغاء', en: 'Deciding alone without hearing anyone' }, isUnityAligned: false, feedback: { he: 'חוכמת יתרו/שועייב עוסקת בדיוק בהקשבה ושיתוף.', ar: 'حكمة النبي شعيب تقوم على الإصغاء والشراكة.', en: 'His wisdom centers precisely on listening and sharing.' } },
        ],
        reflectionQuestion: { he: 'איך נראית עצה טובה שמחזקת את כל הקבוצה?', ar: 'كيف تبدو المشورة الطيبة التي تقوّي المجموعة؟', en: 'What does wise counsel look like in your own circle?' },
      },
    },
  },
  {
    id: 'nabi_shuayb_covenant_symbol',
    stationId: 'nabi_shuayb_covenant',
    kind: 'symbol',
    order: 2,
    title: { he: '2. עץ הזית, בית הדיוואן ודגל חמשת הצבעים', ar: '2. شجرة الزيتون والديوان وعلم الألوان الخمسة', en: '2. Olive Tree, Diwan & Five-Color Flag' },
    story: {
      he: 'העוגנים הציבוריים בגליל — עץ הזית (קיימות ושלום), בית הדיוואן (אירוח והקשבה) ודגל חמשת הצבעים — מוצגים בכבוד וללא חשיפה של סמלים או פירושים דתיים סגורים.',
      ar: 'ترمز شجرة الزيتون والديوان وعلم الألوان الخمسة إلى القيم العامة للسلام والضيافة والوفاء مع احترام كامل للخصوصية الدينية.',
      en: 'Public Galilean anchors — the olive tree (endurance & peace), the Diwan (hospitality & listening), and the five-color flag — are presented respectfully without exposing closed religious doctrines.',
    },
    sourceNote: {
      he: 'ערכים גלויים וציבוריים בלבד — לפי כללי הכבוד של העדה הדרוזית.',
      ar: 'قيم عامة وظاهرة فقط وفق آداب الاحترام الدرزية.',
      en: 'Publicly shared civic symbols only, honoring Druze ethical norms.',
    },
    challenges: {
      junior: {
        prompt: { he: 'מהו תפקידו של בית הדיוואן (המדאפה) בקהילה?', ar: 'ما دور الديوان أو المضافة في المجتمع؟', en: 'What is the role of the Diwan (guest hall) in the community?' },
        hint: { he: 'מקום של ישיבה יחד, שיחה מנומסת ואירוח חם.', ar: 'مكان للجلوس معاً والضيافة والحوار المهذب.', en: 'A gathering place for tea, warm welcome, and polite talk.' },
        options: [
          { id: 'ns_s1', label: { he: 'מרחב פתוח של הכנסת אורחים, שיחה ושלום בין שכנים', ar: 'فضاء مفتوح للضيافة والحوار والسلام بين الجيران', en: 'An open hall for hospitality, dialogue, and neighborly peace' }, isUnityAligned: true, feedback: { he: 'נכון! קבלת פנים חמה מחברת לבבות.', ar: 'صحيح! الترحيب الحار يصل القلوب.', en: 'Right! A warm welcome joins hearts.' } },
          { id: 'ns_s2', label: { he: 'מקום שבו אסור לדבר בנימוס', ar: 'مكان يُمنع فيه الكلام المهذب', en: 'A place where polite speech is forbidden' }, isUnityAligned: false, feedback: { he: 'בדיוואן הכבוד למילה הוא ערך ראשון!', ar: 'في الديوان احترام الكلمة قيمة أولى!', en: 'In the Diwan, honoring words comes first!' } },
        ],
        reflectionQuestion: { he: 'איזה רגע של אירוח ביתי גורם לך להרגיש שייך/ת?', ar: 'أي لحظة ضيافة تجعلك تشعر بالانتماء؟', en: 'What moment of hospitality makes you feel at home?' },
      },
      explorer: {
        prompt: { he: 'מדוע סמלים ציבוריים כמו עץ הזית ואירוח בדיוואן מתאימים במיוחד לחינוך משותף?', ar: 'لماذا تناسب الرموز العامة كشجرة الزيتون والضيافة التربية المشتركة؟', en: 'Why are public symbols like the olive tree and Diwan hospitality ideal for shared learning?' },
        hint: { he: 'הם נגישים לכולם ומכבדים את קו הגבול הדתי.', ar: 'هي متاحة للجميع وتحترم الحدود الدينية.', en: 'They invite everyone in while honoring religious privacy.' },
        options: [
          { id: 'ns_se1', label: { he: 'כי הם חוגגים ערכים משותפים לכל אדם של שלום ואחווה בלי לחדור לפרטי סוד', ar: 'لأنها تحتفي بقيم السلام والأخوة دون تجاوز الخصوصية', en: 'They celebrate universal peace and hospitality without intruding on private doctrine' }, isUnityAligned: true, feedback: { he: 'מדויק — זוהי גישה מוסרית מופתית.', ar: 'دقيق — نهج أخلاقي مثالي.', en: 'Exact — an exemplary ethical approach.' } },
          { id: 'ns_se2', label: { he: 'כי עדיף לדבר רק על סודות', ar: 'لأن الحديث عن الأسرار أفضل', en: 'Because focusing on secrets is better' }, isUnityAligned: false, feedback: { he: 'חטטנות שוברת אמון; ערכים גלויים בונים גשר.', ar: 'التطفل يكسر الثقة؛ القيم العامة تبني الجسر.', en: 'Prying breaks trust; shared values build bridges.' } },
        ],
        reflectionQuestion: { he: 'איך מציגים תרבות של חבר/ה מתוך שותפות ולא מתוך סקרנות חטטנית?', ar: 'كيف نعرض ثقافة صديق بروح الشراكة لا الفضول المتطفل؟', en: 'How do we present a friend’s heritage with partnership rather than intrusion?' },
      },
    },
  },
  {
    id: 'nabi_shuayb_covenant_unity',
    stationId: 'nabi_shuayb_covenant',
    kind: 'unity',
    order: 3,
    title: { he: '3. נאמנות, איפוק וכללי כבוד בביקור', ar: '3. الوفاء وضبط النفس وآداب الزيارة', en: '3. Loyalty, Restraint & Visit Ethics' },
    story: {
      he: 'ביקור מכבד במקאם נבי שועייב מבוסס על לבוש צנוע וארוך, כיסוי ראש, חליצת נעליים באזורי הקודש, שקט מלא, ללא צילום הקבר ושמירה על כבוד הדדי.',
      ar: 'تقوم الزيارة المحترمة للمقام على اللباس المحتشم وغطاء الرأس وخلع الأحذية في المواقع المقدسة والهدوء التام ومنع تصوير الضريح.',
      en: 'A respectful visit to Maqam Nabi Shu’ayb calls for modest long attire, head covering, removing shoes in sacred areas, quiet respect, no photography of the tomb, and honoring privacy.',
    },
    sourceNote: {
      he: 'קו אדום מוסרי מחייב בכל המסע של „אור עמים”.',
      ar: 'خط أحمر أخلاقي ملزم طوال رحلة «نور الأمم».',
      en: 'Binding ethical guideline throughout Light of Nations.',
    },
    challenges: {
      junior: {
        prompt: { he: 'אילו כללים מראים כבוד בביקור במתחם נבי שועייב?', ar: 'ما القواعد التي تُظهر الاحترام عند زيارة المقام؟', en: 'Which habits show respect when visiting Maqam Nabi Shu’ayb?' },
        hint: { he: 'שקט, לבוש צנוע ושמירה על הנחיות הצילום.', ar: 'الهدوء واللباس المحتشم واحترام إرشادات التصوير.', en: 'Quiet demeanor, modest dress, and following photography rules.' },
        options: [
          { id: 'ns_u1', label: { he: 'לבוש צנוע, שקט, כיסוי ראש ואי־צילום במקומות האסורים', ar: 'لباس محتشم وهدوء وغطاء رأس وعدم التصوير حيث يُمنع', en: 'Modest dress, quiet voice, head covering & no restricted photos' }, isUnityAligned: true, feedback: { he: 'כל הכבוד! שמרתם על כבוד המקום והקהילה.', ar: 'أحسنتم! صُنتم كرامة المكان والمجتمع.', en: 'Well done! You honored both the site and the community.' } },
          { id: 'ns_u2', label: { he: 'רעש חזק וצילום בלי לשאול', ar: 'الضوضاء والتصوير دون استئذان', en: 'Loud noise and taking photos without asking' }, isUnityAligned: false, feedback: { he: 'נסו שוב — איך מתנהגים כאורח מנומס?', ar: 'حاولوا مجدداً — كيف يتصرف الضيف المهذب؟', en: 'Try again — how does a polite guest act?' } },
        ],
        reflectionQuestion: { he: 'איזה כלל של כבוד חשוב לך לקיים כשאת/ה מבקר/ת במקום קדוש?', ar: 'أي قاعدة احترام تلتزم بها عند زيارة مكان مقدس؟', en: 'Which rule of respect matters most to you at a sacred place?' },
      },
      explorer: {
        prompt: { he: 'מדוע כיבוד פרטיות דתית הוא מבחן אמינות לשיח בין־תרבותי?', ar: 'لماذا يُعد احترام الخصوصية الدينية اختباراً لمصداقية الحوار؟', en: 'Why is respecting religious privacy a trust test for interfaith dialogue?' },
        hint: { he: 'שיח אמיתי אינו דורש שקיפות מוחלטת של סודות אלא יחסי כבוד.', ar: 'الحوار الصادق لا يطالب بكشف الأسرار بل يقوم على الاحترام.', en: 'True dialogue does not demand disclosure of private doctrine, only mutual honor.' },
        options: [
          { id: 'ns_ue1', label: { he: 'כי הוא מוכיח שאנו רואים את הקהילה כשותפה שווה ולא כמוצג לתצוגה', ar: 'لأنه يثبت أننا نرى المجتمع شريكاً متساوياً لا معروضاً للفرجة', en: 'It proves we treat the community as an equal partner, not an exhibit' }, isUnityAligned: true, feedback: { he: 'מדויק ומעורר השראה — כך בונים ברית אמת.', ar: 'دقيق وملهم — هكذا يُبنى الميثاق الصادق.', en: 'Inspiring and exact — that builds genuine covenant.' } },
          { id: 'ns_ue2', label: { he: 'כי כל ידע חייב להיות חשוף בפני כולם בכל תנאי', ar: 'لأن كل معرفة يجب أن تكون مكشوفة دون شروط', en: 'Because every detail must be exposed unconditionally' }, isUnityAligned: false, feedback: { he: 'זכות לפרטיות היא יסוד מרכזי בכבוד האדם.', ar: 'الحق في الخصوصية ركيزة من كرامة الإنسان.', en: 'The right to privacy is central to human dignity.' } },
        ],
        reflectionQuestion: { he: 'איך מתרגמים את הערך הזה של „כיבוד פרטיות” גם ביחסים בין חברים ברשת ובכיתה?', ar: 'كيف نترجم قيمة احترام الخصوصية في الصف وعبر الشبكة؟', en: 'How do we practice honoring privacy among friends in class and online?' },
      },
    },
  },
];

/**
 * Chronological Timeline inside Hall of Communities (BCE -> CE)
 */
export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'tl_judaism_beginning',
    era: 'bce',
    yearSort: -1800,
    yearLabel: { he: 'אלף שני לפנה״ס · ברית האבות, יציאת מצרים וסיני', ar: 'الألف الثاني ق.م · ميثاق الآباء والخروج وسيناء', en: '2nd Mill. BCE · Covenant, Exodus & Sinai' },
    communityId: 'judaism',
    placeId: 'temple_mount',
    universalIdeas: ['covenant_trust', 'light_wisdom'],
    title: { he: 'ראשית היהדות — הברית, יציאת מצרים ומפגש משה ויתרו', ar: 'بداية اليهودية — الميثاق والخروج ولقاء موسى وشعيب', en: 'Beginning of Judaism — Covenant, Exodus & Moses–Jethro' },
    juniorDescription: {
      he: 'סיפור ישן מאוד על הבטחה טובה, יציאה לחופש ומפגש מכבד בין משה ליתרו חותנו.',
      ar: 'قصة قديمة جداً عن عهد طيب، والخروج إلى الحرية، ولقاء محترم بين موسى وشعيب.',
      en: 'An ancient story of a shared promise, a journey to freedom, and a respectful meeting between Moses and Jethro.',
    },
    description: {
      he: 'על פי המסורת, ראשית האמונה באל אחד בברית עם אברהם, יצחק ויעקב, ובהמשך יציאת מצרים, מעמד הר סיני, תקופת המשכן (גלגל, שילה, נוב וגבעון) והמפגש המכבד בין משה ליתרו (נבי שועייב).',
      ar: 'وفق التراث، بدأت العقيدة التوحيدية بالميثاق مع الآباء ثم الخروج وسيناء وفترة خيمة الاجتماع واللقاء الموقّر بين موسى وشعيب.',
      en: 'Traditionally traced to the covenant with the Patriarchs, followed by the Exodus, Sinai, the Tabernacle era (Gilgal, Shiloh, Nov, Gibeon), and the respectful meeting between Moses and Jethro (Shu’ayb).',
    },
    deepDescription: {
      he: 'לפי המסורת, יציאת מצרים התרחשה בתום 430 שנות שיעבוד ולוותה בתקופת המשכן בת 480 שנה (גלגל, שילה, נוב וגבעון). במחקר ההיסטורי מצבת מרנפתח (שלהי המאה ה־13 לפנה״ס) היא העדות החיצונית הקדומה ביותר ל„ישראל” בארץ כנען. במסורת המשותפת, משה ויתרו/נבי שועייב מסמלים ברית של עצה טובה וכבוד הדדי.',
      ar: 'تقليدياً ارتبط الخروج بفترة 430 عاماً وتلتها 480 سنة لخيمة الاجتماع؛ وتاريخياً تشكّل مسلّة مرنبتاح (أواخر القرن 13 ق.م) أقدم ذكر خارجي لـ«إسرائيل». وفي الذاكرة المشتركة يرمز لقاء موسى وشعيب إلى الميثاق والمشورة.',
      en: 'Tradition counts 430 years in Egypt and 480 years of the Tabernacle (Gilgal, Shiloh, Nov, Gibeon), while historical scholarship notes the Merneptah Stele (late 13th c. BCE) as the earliest external mention of Israel. Moses and Jethro/Shu’ayb stand as a shared emblem of wise counsel and covenant.',
    },
    parallelContext: {
      he: 'במקביל במסורת השומרונית: הר גריזים מוקדש כבר מראשית ההתיישבות כמקום המשכן והעבודה, עוד לפני קידוש ירושלים.',
      ar: 'بالتوازي في التراث السامري: يُقدَّس جبل جرزيم منذ بدايات الاستقرار كموضع خيمة الاجتماع والعبادة.',
      en: 'In parallel Samaritan tradition: Mount Gerizim is revered from the earliest settlement as the chosen sanctuary site.',
    },
    isTraditional: true,
  },
  {
    id: 'tl_adyghe_roots',
    era: 'bce',
    yearSort: -1200,
    yearLabel: { he: 'מעל 3,000 שנה (לפנה״ס)', ar: 'أكثر من 3,000 عام (ق.م)', en: '>3,000 yrs ago (BCE)' },
    communityId: 'circassian',
    placeId: 'galilee',
    universalIdeas: ['covenant_trust', 'inner_stillness'],
    title: { he: 'שורשי המורשת האדיגית / צ׳רקסית', ar: 'جذور التراث الأديغي / الشركسي', en: 'Ancient Adyghe / Circassian Roots' },
    juniorDescription: {
      he: 'מורשת עתיקה מהרי הקווקז המלמדת לדבר בכבוד, לארח בשמחה ולשמור על המילה.',
      ar: 'تراث عريق من جبال القوقاز يعلّم الكلام باحترام والضيافة والوفاء بالوعد.',
      en: 'An ancient mountain heritage teaching courteous speech, warm welcome, and keeping one’s word.',
    },
    description: {
      he: 'מורשת עתיקה מהקווקז המבוססת על שפה אדיגית וכללי הכבוד של האדיגה חאבזה.',
      ar: 'تراث عريق من القوقاز يقوم على اللغة الأديغية وقانون الخابزة.',
      en: 'Ancient Caucasian heritage rooted in Adyghe language and the Khabze ethical code.',
    },
    deepDescription: {
      he: 'שורשי השבטים האדיגיים בצפון־מערב הקווקז נמשכים אלפי שנים, ובמרכזם קוד ה„אדיגה חאבזה” (כבוד לזולת, איפוק, הכנסת אורחים ואומץ). במאות הבאות ישפיעו בני הקהילה גם על מרחב המזרח התיכון (השושלת הממלוכית־בורג׳ית) ועל הגליל בעת החדשה.',
      ar: 'تمتد جذور القبائل الأديغية في شمال القوقاز آلاف السنين حول قانون «الأديغة خابزة»، ولاحقاً أسهم الشركس في العهد المملوكي البرجي وفي استيطان الجليل.',
      en: 'Adyghe roots in the northwest Caucasus span millennia around the Adyghe Khabze code; centuries later Circassians also shaped the Burji Mamluk era in Jerusalem and modern Galilee villages.',
    },
    parallelContext: {
      he: 'באותה תקופה בארץ ישראל: תקופת המשכן וראשית התגבשות השבטים והקהילות הקדומות באזור.',
      ar: 'في الفترة نفسها في المنطقة: حقبة خيمة الاجتماع وبدايات تشكل الجماعات القديمة.',
      en: 'Concurrently in the Levant: the Tabernacle period and early formation of ancient regional communities.',
    },
    isTraditional: true,
  },
  {
    id: 'tl_samaritan_gerizim',
    era: 'bce',
    yearSort: -1100,
    yearLabel: { he: 'מאה 11–8 לפנה״ס · הר גריזים וגלות אשור (722 לפנה״ס)', ar: 'القرن 11–8 ق.م · جبل جرزيم وسبي آشور (722 ق.م)', en: '11th–8th c. BCE · Mt. Gerizim & 722 BCE' },
    communityId: 'samaritans',
    placeId: 'hall_of_communities',
    universalIdeas: ['diversity', 'covenant_trust'],
    title: { he: 'הקהילה השומרונית בהר גריזים', ar: 'الطائفة السامرية في جبل جرزيم', en: 'Samaritan Community at Mount Gerizim' },
    juniorDescription: {
      he: 'קהילה עתיקה וקטנה ששומרת כבר אלפי שנים על סיפורי התורה ועל החגים בהר גריזים.',
      ar: 'جماعة قديمة وصغيرة تحفظ منذ آلاف السنين نصوص التوراة وأعيادها في جبل جرزيم.',
      en: 'A small, ancient community preserving Torah stories and festivals at Mount Gerizim for thousands of years.',
    },
    description: {
      he: 'מסורת עתיקה המשמרת נוסח תורה קדום, מנהגים עבריים ונוכחות רציפה בהר גריזים ובחולון עד ימינו.',
      ar: 'تراث عريق يحفظ نصاً قديماً للتوراة وحضوراً متواصلاً في جبل جرزيم وحولون حتى اليوم.',
      en: 'An ancient community preserving early Torah heritage, Hebrew traditions, and continuous presence at Mount Gerizim and Holon.',
    },
    deepDescription: {
      he: 'לפי המסורת השומרונית, הם צאצאי שבטי אפרים, מנשה ולוי שלא גלו בגלות אשור (722–720 לפנה״ס), והר גריזים הוא מקום המקדש המקורי עוד מימי המשכן. לפי המסורת היהודית והמחקר המודרני, ההתגבשות הסופית סביב מקדש הר גריזים התרחשה בתקופה הפרסית־הלניסטית (מאות 5–4 לפנה״ס).',
      ar: 'يعدّ السامريون أنفسهم استمراراً لسبطَي إفرايم ومنسّى ولاوي بعد سبي آشور (722 ق.م)، مع تقديس جبل جرزيم؛ بينما تؤرّخ الأبحاث تبلور معبدهم في الحقبة الفارسية والهلنستية.',
      en: 'Samaritans trace continuity to Ephraim, Manasseh, and Levi remaining after the Assyrian exile (722–720 BCE) with Mt. Gerizim as the original sanctuary, whereas Jewish tradition and modern research date the Mt. Gerizim temple’s consolidation to the Persian–Hellenistic era.',
    },
    parallelContext: {
      he: 'פער זיכרון ומחקר: שתי המסורות חולקות נוסח תורה קרוב, כתב עברי קדום וחגים מקראיים, אך נבדלות בשאלת המקום הנבחר — ירושלים מול הר גריזים.',
      ar: 'مقارنة تراثية: تشترك التقاليد في التوراة والخط العبري القديم والأعياد، وتختلف حول الموضع المختار بين القدس وجبل جرزيم.',
      en: 'Tradition vs. research note: both traditions share closely related Torah texts and festivals while differing on the chosen mountain — Jerusalem vs. Mt. Gerizim.',
    },
    isTraditional: true,
  },
  {
    id: 'tl_first_temple',
    era: 'bce',
    yearSort: -950,
    yearLabel: { he: 'מאה 10 לפנה״ס (מסורת) · וחורבנו ב־586 לפנה״ס', ar: 'القرن 10 ق.م (تراث) · ودماره 586 ق.م', en: '10th c. BCE (trad.) · Destruction 586 BCE' },
    communityId: 'judaism',
    placeId: 'temple_mount',
    universalIdeas: ['covenant_trust', 'peace_unity'],
    title: { he: 'בית המקדש הראשון וחזון „בית תפילה לכל העמים”', ar: 'الهيكل الأول ورؤية «بيت صلاة لجميع الشعوب»', en: 'First Temple & “House of Prayer for All Peoples”' },
    juniorDescription: {
      he: 'המלך שלמה בנה בירושלים בית יפהפה של תפילה וביקש שכל אדם מכל עם יוכל להתפלל בו.',
      ar: 'بنى الملك سليمان بيتاً جميلاً للصلاة في القدس ودعا أن يصلّي فيه كل إنسان من كل شعب.',
      en: 'King Solomon built a welcoming house of prayer in Jerusalem open to visitors from every nation.',
    },
    description: {
      he: 'בניית בית המקדש הראשון בהר המוריה כמוקד תפילה וברית, תיקון המלך יאשיהו (מאה 7 לפנה״ס), ובהמשך חורבן הבית וגלות בבל.',
      ar: 'بناء الهيكل الأول في جبل الموريا كمركز للصلاة والميثاق، وإصلاح الملك يوشيا، ثم دمار الهيكل وسبي بابل.',
      en: 'Building of the First Temple on Mount Moriah as a center of prayer and covenant, King Josiah’s reform (7th c. BCE), and later the Babylonian exile.',
    },
    deepDescription: {
      he: 'על פי המקרא נבנה המקדש הראשון בימי שלמה המלך במאה ה־10 לפנה״ס, ולאחר רפורמת יאשיהו במאה ה־7 רוכזה העבודה בירושלים. חורבן בית ראשון וגלות בבל מתוארכים במחקר האקדמי לשנת 586 לפנה״ס (מול כ־431 לפנה״ס בכרונולוגיית חז״ל „סדר עולם”).',
      ar: 'وفق الكتاب المقدس بُني الهيكل الأول في القرن 10 ق.م، وتؤرخ الدراسات الحديثة دماره وسبي بابل عام 586 ق.م مقابل التأريخ التراثي المختلف في «سيدر عولام».',
      en: 'Scripture places Solomon’s First Temple in the 10th c. BCE and Josiah’s centralization in the 7th c. BCE. Academic history dates the Babylonian destruction to 586 BCE (compared with ~431 BCE in classical rabbinic Seder Olam chronology).',
    },
    parallelContext: {
      he: 'הבדל מתודולוגי מתועד: הציר האחוד מפריד בשקיפות בין הכרונולוגיה המסורתית של חז״ל לבין תיארוך ההיסטוריה והארכיאולוגיה.',
      ar: 'ملاحظة منهجية: يميّز الخط الزمني الموحّد بشفافية بين التسلسل التراثي والتأريخ الأكاديمي.',
      en: 'Methodological note: the unified timeline transparently distinguishes classical rabbinic chronology from archaeological dating.',
    },
    isTraditional: true,
  },
  {
    id: 'tl_second_temple',
    era: 'bce',
    yearSort: -516,
    yearLabel: { he: '538–515 לפנה״ס · הכרזת כורש ובית שני', ar: '538–515 ق.م · إعلان قورش والهيكل الثاني', en: '538–515 BCE · Cyrus & Second Temple' },
    communityId: 'judaism',
    placeId: 'temple_mount',
    universalIdeas: ['diversity', 'light_wisdom'],
    title: { he: 'שיבת ציון, בניית בית המקדש השני וכיבוש אלכסנדר (332 לפנה״ס)', ar: 'العودة إلى صهيون وبناء الهيكل الثاني والإسكندر (332 ق.م)', en: 'Return to Zion, Second Temple & Alexander (332 BCE)' },
    juniorDescription: {
      he: 'הגולים חזרו לירושלים ובנו מחדש בית מקדש גדול ומאיר, ובו נפגשו משפחות מכל הארץ.',
      ar: 'عاد الناس إلى القدس وأعادوا بناء البيت الكبير حيث التقت العائلات من كل مكان.',
      en: 'Returning families rebuilt Jerusalem’s grand temple where people from across the land gathered.',
    },
    description: {
      he: 'לאחר הכרזת כורש (538 לפנה״ס) ושיבת ציון נבנה בית המקדש השני (520–515 לפנה״ס), ובהמשך כבש אלכסנדר מוקדון את האזור (332 לפנה״ס).',
      ar: 'بعد إعلان قورش (538 ق.م) أُعيد بناء الهيكل الثاني (520–515 ق.م)، ثم دخل الإسكندر المقدوني المنطقة عام 332 ق.م.',
      en: 'Following the Edict of Cyrus (538 BCE), the Second Temple was built (520–515 BCE), later followed by Alexander the Great’s arrival (332 BCE).',
    },
    deepDescription: {
      he: 'הכרזת כורש (538 לפנה״ס) פתחה את שיבת ציון ואת הקמת בית שני (520–515 לפנה״ס). בתקופה זו הוקם במקביל גם המקדש השומרוני בהר גריזים, ובשנת 332 לפנה״ס פתח כיבוש אלכסנדר מוקדון את התקופה ההלניסטית ואת המפגש העמוק בין תרבות יוון למסורות המזרח.',
      ar: 'فتح إعلان قورش (538 ق.م) عهد الهيكل الثاني (520–515 ق.م)، وبُني بالتوازي معبد جبل جرزيم السامري، ثم أدخل الإسكندر (332 ق.م) التأثير الهلنستي.',
      en: 'Cyrus’s Edict (538 BCE) ushered in the Second Temple (520–515 BCE). Simultaneously, the Samaritan temple rose on Mt. Gerizim, and Alexander’s conquest (332 BCE) opened centuries of Greek–Near Eastern cultural encounter.',
    },
    parallelContext: {
      he: 'במקביל במרחב השומרוני והיווני: הקמת מקדש הר גריזים וראשית הדיאלוג הלשוני והפילוסופי עם העולם ההלניסטי.',
      ar: 'بالتوازي: تأسيس معبد جبل جرزيم وبداية التفاعل اللغوي والفلسفي مع العالم الهلنستي.',
      en: 'Parallel horizon: establishment of the Mt. Gerizim temple and the opening of Greek philosophical exchange.',
    },
  },
  {
    id: 'tl_maccabees_herod',
    era: 'bce',
    yearSort: -164,
    yearLabel: { he: '167–19 לפנה״ס · החשמונאים והרחבת הורדוס', ar: '167–19 ق.م · الحشمونيون وتوسعة هيرودس', en: '167–19 BCE · Hasmoneans & Herodian Expansion' },
    communityId: 'judaism',
    placeId: 'temple_mount',
    universalIdeas: ['covenant_trust', 'light_wisdom'],
    title: { he: 'מרד החשמונאים (חנוכה), רומא והרחבת הר הבית', ar: 'ثورة المكابيين، روما وتوسعة الساحة الكبرى', en: 'Maccabean Revolt (Hanukkah), Rome & Temple Mount Plaza' },
    juniorDescription: {
      he: 'אחרי מרד החשמונאים נחגג חג החנוכה באור גדול, ובהמשך נבנו החומות הענקיות סביב ההר.',
      ar: 'بعد استعادة الحرية أُضيئت الأنوار، ولاحقاً توسّعت الساحة الحجرية الكبرى في القدس.',
      en: 'Lights were kindled anew in Jerusalem, and later vast white-stone walls expanded the grand plaza.',
    },
    description: {
      he: 'מרד החשמונאים (167–164 לפנה״ס) הוליד את חג החנוכה ואת העצמאות החשמונאית (142 לפנה״ס). בשנת 63 לפנה״ס כבש פומפיוס את יהודה לרומא, וב־22–19 לפנה״ס הרחיב הורדוס את מתחם הר הבית והכותל המערבי.',
      ar: 'أثمرت ثورة المكابيين (167–164 ق.م) عيد الأنوار والاستقلال الحشموني، ثم دخلت روما عام 63 ق.م ووسّع هيرودس الساحة الكبرى بين 22 و19 ق.م.',
      en: 'The Maccabean Revolt (167–164 BCE) inspired Hanukkah and Hasmonean independence (142 BCE); Rome entered under Pompey (63 BCE), and Herod expanded the Temple Mount plaza and Western Wall (22–19 BCE).',
    },
    deepDescription: {
      he: 'מאות 2–1 לפנה״ס עיצבו את המפה הדתית של הארץ: עצמאות חשמונאית (142–141 לפנה״ס), הרס מקדש הר גריזים בידי יוחנן הורקנוס (128 לפנה״ס), הכיבוש הרומי של פומפיוס (63 לפנה״ס) והמפעל האדריכלי של הורדוס (22–19 לפנה״ס) שיצר את רחבת הר הבית והכותל המערבי הניכרים עד היום.',
      ar: 'شهد القرنان 2–1 ق.م الاستقلال الحشموني، وتدمير معبد جرزيم (128 ق.م)، ودخول بومبيوس الروماني (63 ق.م)، ومشروع هيرودس المعماري (22–19 ق.م) الذي شكّل معالم الحرم والحائط الغربي.',
      en: 'The 2nd–1st c. BCE reshaped the region: Hasmonean statehood (142–141 BCE), John Hyrcanus’s destruction of the Mt. Gerizim temple (128 BCE), Pompey’s Roman conquest (63 BCE), and Herod’s massive Temple Mount & Western Wall expansion (22–19 BCE).',
    },
    parallelContext: {
      he: 'נקודת מפגש היסטורית: הרס מקדש הר גריזים (128 לפנה״ס) העמיק את הפיצול היהודי־שומרוני, בעוד ההרחבה ההרודיאנית יצרה את התשתית הפיזית של הר הבית לדורות הבאים.',
      ar: 'تقاطع تاريخي: عمّق هدم معبد جرزيم الفجوة بين اليهود والسامريين، فيما أرسى مشروع هيرودس البنية المعمارية الكبرى للقدس.',
      en: 'Historical intersection: the 128 BCE destruction deepened the Jewish–Samaritan rift, while Herod’s stonework formed the enduring platform of Jerusalem.',
    },
    minBand: '9_14',
  },
  {
    id: 'tl_second_temple_and_early_christianity',
    era: 'byzantine_islamic',
    yearSort: 70,
    yearLabel: { he: 'מאות 1–2 לספירה · חורבן בית שני וראשית הנצרות', ar: 'القرنان 1–2 م · دمار الهيكل الثاني وبداية المسيحية', en: '1st–2nd c. CE · 70 CE & Early Christianity' },
    communityId: 'christianity',
    placeId: 'church_of_the_holy_sepulchre',
    universalIdeas: ['inner_stillness', 'diversity'],
    title: { he: 'מעבר לתפילה ובית כנסת — וראשית הנצרות', ar: 'التحوّل نحو الصلاة والكنيس وبزوغ المسيحية', en: 'Shift to Prayer & Synagogue — and Birth of Christianity' },
    juniorDescription: {
      he: 'במאה הראשונה קמו בתי כנסת לתפילה ולימוד, ובאותו זמן התחילו תלמידי ישו לספר על אהבת השכן ותקווה.',
      ar: 'في القرن الأول نشأت الكُنُس للصلاة والتعلّم، وفي الوقت نفسه نشر تلاميذ يسوع رسالة المحبة والأمل.',
      en: 'In the 1st century, synagogues grew as homes of prayer and learning, while Jesus’s followers shared messages of love and hope.',
    },
    description: {
      he: 'במאות 1–2 לספירה התחולל שינוי כפול: ביהדות — חורבן בית המקדש השני (70 לספירה), מרד בר־כוכבא (132–135), המעבר לתפילה ולבית הכנסת ועריכת המשנה (200 לספירה); ובמקביל — פעילות ישו והשליחים פטרוס ופאולוס והיפרדות הנצרות לדת עצמאית.',
      ar: 'شهد القرنان 1–2 تحوّلاً مزدوجاً: في اليهودية دمار الهيكل الثاني (70 م) والانتقال إلى الصلاة والمشناه (200 م)، وبالتوازي رسالة يسوع والرسولَين بطرس وبولس وتبلور المسيحية.',
      en: 'The 1st–2nd c. CE marked a dual turning point: in Judaism, the Second Temple’s destruction (70 CE), Bar Kokhba (132–135), the shift to synagogue prayer, and the Mishnah (200 CE); in parallel, Jesus’s ministry, Apostles Peter and Paul, and Christianity’s gradual emergence.',
    },
    deepDescription: {
      he: 'המרד הגדול וחורבן בית שני (67–70 לספירה; 420 שנה לפי חז״ל מול 585 שנה לפי המחקר), ולאחריו מרד בר־כוכבא והקמת איליה קפיטולינה (130–135) ועריכת המשנה (200 לספירה), הפכו את היהדות לדת של לימוד, תפילה ובית כנסת. במקביל פעלו ישו בגליל ובירושלים והשליחים פטרוס ופאולוס, והנצרות התגבשה בהדרגה כדת נפרדת במהלך המאה ה־2.',
      ar: 'بعد دمار الهيكل الثاني (70 م؛ 420 عاماً تراثياً مقابل 585 أكاديمياً) وثورة بار كوخبا وإيليا كابيتولينا وتدوين المشناه (200 م)، تحوّلت اليهودية إلى الصلاة والدرس؛ وبالتوازي انتشرت رسالة يسوع والرسل واستقلت المسيحية في القرن الثاني.',
      en: 'The Great Revolt and Temple destruction (67–70 CE — 420 yrs in rabbinic memory vs. 585 yrs in academic history), Bar Kokhba and Aelia Capitolina (130–135), and the Mishnah (200 CE) transformed Judaism into a religion of prayer and study. Concurrently, Jesus’s ministry and Apostles Peter & Paul sparked Christianity’s emergence as a distinct faith by the 2nd century.',
    },
    parallelContext: {
      he: 'התפתחות מקבילה מתוך שורש משותף: שתי הדתות עוצבו מחדש בצל השלטון הרומי וחורבן 70 לספירה — האחת דרך תורה שבעל פה ובית הכנסת, והאחרת דרך בשורת השליחים והקהילות ברחבי האימפריה.',
      ar: 'تطور متوازٍ من جذر مشترك: أعاد دمار عام 70 صياغة المسارَين تحت الحكم الروماني — عبر المشناه والكنيس من جهة، وجماعات الرسل من جهة أخرى.',
      en: 'Parallel evolution from shared roots: both traditions reshaped themselves under Roman rule after 70 CE — one through Oral Torah and synagogue, the other through apostolic communities across the empire.',
    },
  },
  {
    id: 'tl_councils_and_byzantium',
    era: 'byzantine_islamic',
    yearSort: 325,
    yearLabel: { he: '313–553 לספירה · מילאנו, ניקיאה וכלקדון', ar: '313–553 م · ميلانو ونيقية وخلقيدونية', en: '313–553 CE · Milan, Nicaea & Chalcedon' },
    communityId: 'christianity',
    placeId: 'church_of_the_holy_sepulchre',
    universalIdeas: ['diversity', 'dialogue_balance'],
    title: { he: 'הוועידות העולמיות ועיצוב עדות הנצרות', ar: 'المجامع المسكونية وتنوّع الكنائس المسيحية', en: 'Ecumenical Councils & Christian Denominations' },
    juniorDescription: {
      he: 'קהילות נוצריות מרחוק ומקרוב התכנסו כדי להחליט איך לחגוג ולהתפלל, ונוצרו כנסיות שונות.',
      ar: 'اجتمعت الجماعات المسيحية لتنظيم أعيادها وصلواتها، فتكوّنت كنائس متنوّعة.',
      en: 'Christian communities gathered from near and far to shape shared prayers, giving rise to diverse churches.',
    },
    description: {
      he: 'צו מילאנו (313) העניק חופש פולחן לנצרות, וב־380–392 היא הפכה לדת הרשמית של האימפריה. ועידות ניקיאה (325), קונסטנטינופול (381), אפסוס (431) וכלקדון (451) עיצבו את זרמי הנצרות המזרחיים והמערביים.',
      ar: 'منح مرسوم ميلانو (313) الحرية الدينية، ثم شكّلت مجامع نيقية (325) والقسطنطينية (381) وأفسس (431) وخلقيدونية (451) الكنائس الشرقية والغربية.',
      en: 'The Edict of Milan (313) legalized Christianity and 380–392 made it the empire’s official religion; the Councils of Nicaea (325), Constantinople (381), Ephesus (431), and Chalcedon (451) shaped Eastern and Western churches.',
    },
    deepDescription: {
      he: 'מצו מילאנו (313) והפיכת הנצרות לדת המדינה (380–392) ועד חמש הוועידות האקומניות הראשונות — ניקיאה (325), קונסטנטינופול I (381), אפסוס (431 — פיצול כנסיית המזרח), כלקדון (451 — פיצול הכנסיות האוריינטליות האורתודוקסיות כגון הארמנית והקופטית) וקונסטנטינופול II (553) — התגבש הפסיפס העדתי הנוצרי בירושלים.',
      ar: 'من مرسوم ميلانو (313) والمجامع المسكونية (نيقية 325، القسطنطينية 381، أفسس 431، خلقيدونية 451، القسطنطينية الثانية 553) تبلور التنوع الكنسي الذي لا يزال حاضراً في القدس.',
      en: 'From the Edict of Milan (313) and state adoption (380–392) through the five early ecumenical councils — Nicaea (325), Constantinople I (381), Ephesus (431, Church of the East), Chalcedon (451, Oriental Orthodox such as Armenians and Copts), and Constantinople II (553) — Jerusalem’s Christian mosaic took shape.',
    },
    parallelContext: {
      he: 'במקביל במאות 3–6: ביהדות נחתמת ספרות חז״ל (תלמודים ומדרשים); השומרונים יוצאים למרידות נגד ביזנטיון (מ־484, יוסטסאס); ובמכה נולד מוחמד (סביב 575 לספירה לפי הערכה מסורתית).',
      ar: 'بالتوازي في القرون 3–6: تدوين التلمود في اليهودية، وانتفاضات السامريين ضد بيزنطة (484 م)، وولادة النبي محمد في مكة (نحو 575 م تقديرياً).',
      en: 'In parallel (3rd–6th c.): Talmudic literature blossoms in Judaism, Samaritans revolt against Byzantium (from 484 CE), and Muhammad is born in Mecca (~575 CE trad. estimate).',
    },
    minBand: '9_14',
  },
  {
    id: 'tl_holy_sepulchre',
    era: 'byzantine_islamic',
    yearSort: 335,
    yearLabel: { he: '335 לספירה', ar: '335 م', en: '335 CE' },
    communityId: 'christianity',
    placeId: 'church_of_the_holy_sepulchre',
    universalIdeas: ['light_wisdom', 'peace_unity'],
    title: { he: 'חניכת כנסיית הקבר בירושלים', ar: 'تدشين كنيسة القيامة في القدس', en: 'Dedication of the Holy Sepulchre' },
    juniorDescription: {
      he: 'בירושלים נבנתה כנסייה עגולה וגדולה עם נרות מאירים שמושכת מבקרים מכל העולם.',
      ar: 'بُنيت في القدس كنيسة مستديرة كبيرة تضيئها الشموع ويزورها الناس من كل العالم.',
      en: 'A grand round church lit with warm candles was built in Jerusalem, welcoming visitors from around the world.',
    },
    description: {
      he: 'הקמת האולם העגול המרכזי בירושלים בימי הקיסר קונסטנטינוס (335 לספירה) ומוקד העלייה לרגל הנוצרית.',
      ar: 'إنشاء الروتوندا في عهد قسطنطين (335 م) لتغدو مركز الحج المسيحي الرئيسي في القدس.',
      en: 'Construction of the Rotunda under Constantine (335 CE), establishing Jerusalem’s central Christian pilgrimage landmark.',
    },
    deepDescription: {
      he: 'כנסיית הקבר נחנכה בשנת 335 לספירה ביזמת הקיסר קונסטנטינוס ואמו הלנה, כשכיפת הרוטונדה העגולה הופכת לציון דרך אדריכלי בירושלים. מאות שנים אחר כך נהרסה הכנסייה (1009, אל־חאכם), שוקמה (1047), וממשיכה להשתקם עד ימינו (1937, 2016–2017).',
      ar: 'دُشّنت كنيسة القيامة عام 335 م في عهد قسطنطين وأمه هيلانة، وشهدت ترميمات عبر القرون (1047، 1937، 2016–2017) لتبقى رمزاً معمارياً وروحياً للقدس.',
      en: 'Dedicated in 335 CE under Constantine and Helena, the Holy Sepulchre’s Rotunda became a defining Jerusalem landmark, later rebuilt after 1009 (1047) and restored in modern times (1937, 2016–2017).',
    },
    parallelContext: {
      he: 'דיאלוג מרחבי בין־דתי: כיפת הרוטונדה העגולה (335) שימשה מקור השראה והתכתבות אדריכלית ישירה בעת תכנון כיפת הסלע (691) במאה ה־7.',
      ar: 'حوار معماري بين الأديان: شكّلت قبة الروتوندا (335 م) نقطة حوار وإلهام معماري مباشر عند تصميم قبة الصخرة (691 م).',
      en: 'Interfaith architectural dialogue: the Rotunda’s circular dome (335 CE) directly entered into visual and architectural dialogue with the Dome of the Rock (691 CE).',
    },
  },
  {
    id: 'tl_islam_emergence_and_jerusalem',
    era: 'byzantine_islamic',
    yearSort: 622,
    yearLabel: { he: '610–661 לספירה · ראשית האסלאם, ההג׳רה וירושלים', ar: '610–661 م · بزوغ الإسلام والهجرة والقدس', en: '610–661 CE · Rise of Islam, Hijra & Jerusalem' },
    communityId: 'islam',
    placeId: 'dome_of_the_rock',
    universalIdeas: ['covenant_trust', 'hospitality'],
    title: { he: 'ראשית האסלאם, ההג׳רה למדינה וחוזה עומר בירושלים', ar: 'بداية الإسلام والهجرة إلى المدينة والعهدة العمرية في القدس', en: 'Rise of Islam, the Hijra & the Pact of Umar' },
    juniorDescription: {
      he: 'הנביא מוחמד קרא לאמונה באל אחד, לשלום ולעזרה לזולת, ובהמשך נקבעו בירושלים כללי הגנה לתושבים.',
      ar: 'دعا النبي محمد إلى التوحيد والسلام والإحسان، وتقررت في القدس عهود لحماية أهلها.',
      en: 'The Prophet Muhammad taught faith in one God and kindness; later, agreements in Jerusalem promised protection for its inhabitants.',
    },
    description: {
      he: 'התגלות הקוראן במכה (סביב 610), ההג׳רה למדינה (622 — שנת 1 ללוח המוסלמי), קביעת כיוון התפילה למכה (623) וכינון הקהילה המוסלמית. סביב 636–638 נכבשה ירושלים ונחתם חוזה עומר שהסדיר את מעמד התושבים והמקומות הקדושים.',
      ar: 'بدء الوحي في مكة (نحو 610)، والهجرة إلى المدينة (622 / 1 هـ)، وتحويل القبلة (623)، ثم دخول القدس (636–638 م) والعهدة العمرية التي نظّمت حماية أهل المدينة ومقدساتها.',
      en: 'Revelation in Mecca (~610), the Hijra to Medina (622 CE / 1 AH), turning the Qibla to Mecca (623), and the Muslim arrival in Jerusalem (~636–638) accompanied by the Pact of Umar.',
    },
    deepDescription: {
      he: 'המאה ה־7 הביאה תפנית היסטורית: ההתגלות במכה (~610), ההג׳רה למדינה (622), השוחה והסכם חודייביה (627–628), ח׳ייבר (629), מכה (630), פטירת מוחמד (632), הח׳ליפות הראשידית (632–661), קנוניזציית הקוראן (~650) והפתנה הראשונה (656). בירושלים (~636–638) נחתם חוזה עומר עם הפטריארך סופרוניוס — שמנע הפיכת כנסיית הקבר למסגד ואפשר את שיבת היהודים לעיר.',
      ar: 'شهد القرن السابع الهجرة (622) والحديبية (628) وفتح مكة (630) والخلافة الراشدة (632–661) وجمع القرآن (نحو 650). وفي القدس (636–638) أقرّت العهدة العمرية حماية الكنائس وحرية العبادة.',
      en: 'The 7th century reshaped the world: Revelation (~610), Hijra (622), Hudaybiyya (628), Mecca (630), Muhammad’s passing (632), the Rashidun Caliphate (632–661), Quran canonization (~650), and the First Fitna (656). In Jerusalem (~636–638), the Pact of Umar protected the Holy Sepulchre and reopened the city to Jewish residence.',
    },
    parallelContext: {
      he: 'במקביל בירושלים ובאימפריה הביזנטית: המרד היהודי בימי הרקליוס עם הפרסים (614, נחמיה בן חושיאל) וחזרת ביזנטיון (628), ולאחר מכן ועידת קונסטנטינופול III (680–681).',
      ar: 'بالتوازي في القدس وبيزنطة: الأحداث الفارسية البيزنطية (614–628 م) ومجمع القسطنطينية الثالث (680–681 م).',
      en: 'In parallel in Jerusalem & Byzantium: the Persian–Byzantine upheaval (614–628 CE, Nehemiah ben Hushiel) and later the Third Council of Constantinople (680–681 CE).',
    },
  },
  {
    id: 'tl_dome_of_rock',
    era: 'byzantine_islamic',
    yearSort: 691,
    yearLabel: { he: '687–691 לספירה', ar: '687–691 م', en: '687–691 CE' },
    communityId: 'islam',
    placeId: 'dome_of_the_rock',
    universalIdeas: ['light_wisdom', 'hospitality'],
    title: { he: 'הקמת כיפת הסלע ומסגד אל־אקצא', ar: 'بناء قبة الصخرة والمسجد الأقصى', en: 'Completion of the Dome of the Rock & Al-Aqsa' },
    juniorDescription: {
      he: 'במרכז ירושלים נבנה מבנה מתומן ויפהפה עם כיפה מוזהבת ופסיפסים צבעוניים המאירים בשמש.',
      ar: 'بُني في قلب القدس معلم مثمّن جميل بقبة ذهبية وفسيفساء ملونة تتلألأ تحت الشمس.',
      en: 'In the heart of Jerusalem rose an octagonal golden-domed landmark shining with colorful mosaics.',
    },
    description: {
      he: 'הח׳ליפות האומיית (מ־661) הקימה בירושלים את כיפת הסלע (687–691/2) ואת מסגד אל־אקצא — יצירת מופת מתומנת המעוטרת בפסיפסים ובאמנות הכתב.',
      ar: 'أقامت الخلافة الأموية في القدس قبة الصخرة (687–691 م) والمسجد الأقصى كتحفة معمارية مثمّنة مزينة بالفسيفساء والخط العربي.',
      en: 'Under the Umayyad Caliphate (from 661), the octagonal Dome of the Rock (687–691/2) and Al-Aqsa Mosque were erected with luminous mosaics and calligraphy.',
    },
    deepDescription: {
      he: 'בתקופת הח׳ליפות האומיית (מ־661; לצד אירוע כרבלא ב־680 שעיצב את הפיצול הסוני־שיעי) יזם עבד אל־מלכ את הקמת כיפת הסלע (687–691/2) ומסגד אל־אקצא על הר הבית / אל־חראם א־שריף. המבנה המתומן והכיפה מתכתבים במידותיהם ובצורתם ישירות עם הרוטונדה של כנסיית הקבר ועם אבן השתייה הקדומה.',
      ar: 'في العهد الأموي (منذ 661، ومع معركة كربلاء 680 التي بلورت الانقسام السني الشيعي) بنى عبد الملك قبة الصخرة (687–691 م) والمسجد الأقصى بحوار معماري بديع مع محيط القدس التاريخي.',
      en: 'During the Umayyad Caliphate (from 661, alongside Karbala in 680 shaping Sunni–Shia divergence), Abd al-Malik built the Dome of the Rock (687–691/2) and Al-Aqsa on the Haram al-Sharif / Temple Mount — conversing architecturally with both the Foundation Stone and the Holy Sepulchre Rotunda.',
    },
    parallelContext: {
      he: 'חפיפת קדושה מרחבית: אותו הר נושא יחד את זיכרון אבן השתייה והמקדש היהודי, את הקדושה המוסלמית של כיפת הסלע ואל־אקצא, ואת הנוף המשותף עם כיפת כנסיית הקבר.',
      ar: 'تداخل القداسة المكانية: يحتضن الفضاء نفسه ذاكرة الصخرة والهيكل، وقداسة قبة الصخرة والأقصى، والحوار البصري مع كنيسة القيامة.',
      en: 'Overlapping sacred geography: one skyline joins the Foundation Stone and Temple memory, the Dome of the Rock and Al-Aqsa, and the nearby Holy Sepulchre Rotunda.',
    },
  },
  {
    id: 'tl_karaites_heritage',
    era: 'byzantine_islamic',
    yearSort: 760,
    yearLabel: { he: 'מאות 8–10 לספירה · קראים והגות שיטתית', ar: 'القرون 8–10 م · القراؤون والفكر المنهجي', en: '8th–10th c. CE · Karaites & Early Jewish Thought' },
    communityId: 'karaites',
    placeId: 'hall_of_communities',
    universalIdeas: ['light_wisdom', 'diversity'],
    title: { he: 'היהדות הקראית בירושלים וראשית ההגות היהודית (רס״ג)', ar: 'اليهودية القرائية في القدس وبداية الفكر الفلسفي (سعديا غاؤون)', en: 'Karaite Academy in Jerusalem & Saadia Gaon' },
    juniorDescription: {
      he: 'בירושלים פעלו לומדים סקרנים שקראו בתנ״ך בעיון רב וכתבו שאלות ותשובות חכמות.',
      ar: 'اجتمع في القدس دارسون فضوليون قرأوا الكتاب بعناية وطرحوا أسئلة حكيمة.',
      en: 'Curious scholars in Jerusalem read the Bible closely and wrote thoughtful questions and books.',
    },
    description: {
      he: 'במאה ה־8 התגבשה היהדות הקראית והקימה מרכז לימוד חשוב בירושלים („אבלי ציון”), ובמאה ה־10 צמחה ההגות היהודית השיטתית בידי רב סעדיה גאון (רס״ג) ודאוד אל־מקמץ.',
      ar: 'في القرن الثامن نشأ التيار القرائي وأنشأ مركزاً علمياً في القدس، وفي القرن العاشر ازدهر الفكر اليهودي المنهجي مع سعديا غاؤون وداود المقمّص.',
      en: 'In the 8th century Karaite Judaism established a prominent Jerusalem academy, followed in the 10th century by systematic Jewish philosophy led by Saadia Gaon (Rasag) and Dawud al-Muqammis.',
    },
    deepDescription: {
      he: 'צמיחת היהדות הקראית (מאה 8) וישיבתה הפורה בירושלים עוררו פולמוס פרשני־פילוסופי שהזניק את ההגות היהודית השיטתית במאה ה־10 — דאוד אל־מקמץ ורב סעדיה גאון (רס״ג, „אמונות ודעות”) — אשר כתבו בערבית־יהודית בדיאלוג ישיר עם חכמי הכלאם והפילוסופיה האסלאמית.',
      ar: 'أثار ازدهار المدرسة القرائية في القدس (القرن 8) حواراً فكرياً دفع الفلسفة اليهودية المنهجية (داود المقمّص وسعديا غاؤون) للكتابة بالعربية اليهودية بتفاعل مباشر مع علم الكلام الإسلامي.',
      en: 'The rise of Karaism (8th c.) and its Jerusalem academy sparked vibrant exegetical debate, catalyzing 10th-c. systematic Jewish philosophy (Dawud al-Muqammis and Saadia Gaon) written in Judeo-Arabic in direct conversation with Islamic Kalam.',
    },
    parallelContext: {
      he: 'במקביל בעולם המוסלמי והנוצרי: תור הזהב העבאסי בבגדאד (מ־762), אל־כנדי ואל־פאראבי; ובנצרות ועידת ניקיאה II (787, איקונות) וטקס האש הקדושה (מאה 9).',
      ar: 'بالتوازي: العصر الذهبي العباسي في بغداد (الكندي والفارابي)، ومجمع نيقية الثاني (787) وطقس النور المقدس (القرن 9).',
      en: 'In parallel: the Abbasid Golden Age in Baghdad (al-Kindi, al-Farabi), Nicaea II (787, icons), and the 9th-c. Holy Fire ceremony in Jerusalem.',
    },
  },
  {
    id: 'tl_abbasid_golden_age_and_thought',
    era: 'byzantine_islamic',
    yearSort: 786,
    yearLabel: { he: '750–970 לספירה · תור הזהב העבאסי והתרגום', ar: '750–970 م · العصر الذهبي العباسي وحركة الترجمة', en: '750–970 CE · Abbasid Golden Age & Translation' },
    communityId: 'islam',
    placeId: 'dome_of_the_rock',
    universalIdeas: ['light_wisdom', 'dialogue_balance'],
    title: { he: 'תור הזהב של המדע, התרגום וההגות', ar: 'العصر الذهبي للعلم والترجمة والفلسفة', en: 'Golden Age of Science, Translation & Thought' },
    juniorDescription: {
      he: 'חכמים מבגדאד ומירושלים תרגמו ספרים משפות רבות ולמדו יחד רפואה, כוכבים וחשבון.',
      ar: 'ترجم العلماء الكتب من لغات عديدة ودرسوا معاً الطب والفلك والرياضيات.',
      en: 'Scholars translated books across many languages and studied medicine, astronomy, and math together.',
    },
    description: {
      he: 'מהמהפכה העבאסית (750) וייסוד בגדאד (762) ובימי הארון א־רשיד ואל־מאמון (786–833) פרחה תנועת תרגום אדירה שחיברה בין מלומדים מוסלמים, נוצרים ויהודים במדע, ברפואה ובחשיבה.',
      ar: 'منذ تأسيس بغداد (762) وعهد هارون الرشيد والمأمون (786–833) ازدهرت حركة ترجمة وعلم جمعت علماء مسلمين ومسيحيين ويهوداً في الطب والفلسفة.',
      en: 'Following Baghdad’s founding (762) under Harun al-Rashid and al-Ma’mun (786–833), a vibrant translation movement united Muslim, Christian, and Jewish scholars in science, medicine, and thought.',
    },
    deepDescription: {
      he: 'לאחר שיא ההתפשטות האומיית (גיברלטר 711, פואטייה 732) הביאה המהפכה העבאסית (750) וייסוד בגדאד (762) לתור הזהב של התרגום והמדע (הארון א־רשיד ואל־מאמון, 786–833), לפולמוס ה„מחנה” (833–852) ולראשית הפילוסופיה האסלאמית (אל־כנדי, אל־פאראבי). ב־909 עלו הפאטמים וב־970 הגיעו לארץ ישראל.',
      ar: 'بعد قمة الأمويين (711، 732) قاد العباسيون (750) وبغداد (762) عصر الترجمة والعلم (786–833) ومناظرات المحنة (833–852) وفلسفة الكندي والفارابي، تلاهم الفاطميون (909 / 970 في فلسطين).',
      en: 'After Umayyad expansion (Gibraltar 711, Poitiers 732), the Abbasid Revolution (750) and Baghdad (762) sparked the Golden Age of translation (Harun al-Rashid & al-Ma’mun, 786–833), the Mihna debate (833–852), and early Islamic philosophy (al-Kindi, al-Farabi), before Fatimid rule reached the Levant in 970.',
    },
    parallelContext: {
      he: 'תשתית „הגשר האינטלקטואלי”: תרגום כתבי אפלטון ואריסטו לערבית (לעתים בידי מתרגמים נוצרים־סוריים) הכין את הקרקע למפגש הפילוסופי הגדול של ימי הביניים בין אבן סינא, הרמב״ם ותומאס אקווינס.',
      ar: 'أساس الجسر الفكري: مهّدت ترجمة أرسطو وأفلاطون إلى العربية (بمشاركة مترجمين سريان ومسلمين ويهود) للقاء الفلسفي الكبير بين ابن سينا وابن ميمون وتوما الأكويني.',
      en: 'Foundation of the Intellectual Bridge: Arabic translations of Plato and Aristotle (often by Syriac Christian translators) paved the way for medieval exchanges among Ibn Sina, Maimonides, and Aquinas.',
    },
    minBand: '9_14',
  },
  {
    id: 'tl_druze_tawhid',
    era: 'byzantine_islamic',
    yearSort: 1017,
    yearLabel: { he: 'מאה 11 לספירה', ar: 'القرن 11 م', en: '11th c. CE' },
    communityId: 'druze',
    placeId: 'nabi_shuayb',
    universalIdeas: ['covenant_trust', 'hospitality'],
    title: { he: 'התגבשות העדה הדרוזית (התווחיד)', ar: 'تبلور جماعة الموحّدين الدروز', en: 'Formation of the Druze Tawhid Community' },
    juniorDescription: {
      he: 'צמחה העדה הדרוזית המדגישה אמירת אמת, שמירה על חברים והכנסת אורחים חמה בגליל.',
      ar: 'نشأت جماعة الموحّدين الدروز التي تُعلي الصدق وحفظ الأخوّة والضيافة الدافئة.',
      en: 'The Druze community emerged, cherishing truthfulness, mutual care, and warm hospitality.',
    },
    description: {
      he: 'התגבשות העדה הדרוזית (בני המווחידון) המבוססת על אמת, אירוח, ברית וכבוד הדדי — עם תיעוד מוקדם למקאם נבי שועייב בגליל כבר במאה ה־12.',
      ar: 'تبلور جماعة الموحّدين الدروز القائمة على الصدق والضيافة والميثاق مع توثيق مبكر لمقام النبي شعيب في الجليل منذ القرن الثاني عشر.',
      en: 'Emergence of the Druze Tawhid community grounded in truth, hospitality, and covenant, with early attestation of Maqam Nabi Shu’ayb in the 12th century.',
    },
    deepDescription: {
      he: 'במאה ה־11, בצל התקופה הפאטמית, התגבשה קהילת המווחידון (העדה הדרוזית) שהשתרשה בהרי הלבנון, הגולן והגליל. אתר מקאם נבי שועייב (יתרו) בחיטין מתועד מן המאה ה־12, ומשקף את דמות הנביא שועייב כגשר של עצה וברית.',
      ar: 'في القرن الحادي عشر وفي ظل العهد الفاطمي تبلورت جماعة الموحّدين الدروز وتجذّرت في الجليل والجبل، وبرز مقام النبي شعيب كمركز روحي وتراثي منذ القرن الثاني عشر.',
      en: 'In the 11th century during the Fatimid era, the Druze Tawhid community crystallized and took deep root in the Galilee and Lebanon; Maqam Nabi Shu’ayb is attested from the 12th century as an enduring symbol of covenant and hospitality.',
    },
    parallelContext: {
      he: 'במקביל במאה ה־11: בנצרות מתרחשים הרס ושיקום כנסיית הקבר (1009, 1047) והפילוג הגדול בין מזרח למערב (1054); באסלאם פועל אבן סינא וביהדות פורחים משוררי והוגי ספרד.',
      ar: 'بالتوازي في القرن 11: ترميم كنيسة القيامة (1047) والانشقاق الكبير (1054)، وبروز ابن سينا وعصر الأندلس.',
      en: 'In parallel (11th c.): Holy Sepulchre rebuilt (1047), the Great East–West Schism (1054), Ibn Sina’s philosophy, and the Golden Age in Spain.',
    },
  },
  {
    id: 'tl_crusades_saladin_philosophy',
    era: 'byzantine_islamic',
    yearSort: 1187,
    yearLabel: { he: '1054–1250 לספירה · צלאח א־דין וגשר ההוגים', ar: '1054–1250 م · صلاح الدين والجسر الفلسفي', en: '1054–1250 CE · Saladin & Medieval Thinkers Bridge' },
    communityId: 'islam',
    placeId: 'church_of_the_holy_sepulchre',
    universalIdeas: ['dialogue_balance', 'light_wisdom'],
    title: { he: 'מפתחות כנסיית הקבר (1187) וגשר ההוגים בין שלוש הדתות', ar: 'مفاتيح كنيسة القيامة (1187) وجسر الفلاسفة بين الأديان', en: 'Keys of the Holy Sepulchre (1187) & Tri-Faith Philosophy' },
    juniorDescription: {
      he: 'בירושלים נמסרו מפתחות כנסיית הקבר למשפחות שומרות שלום, ובאותו זמן חכמים יהודים, מוסלמים ונוצרים קראו זה את ספרי זה.',
      ar: 'سُلّمت مفاتيح كنيسة القيامة لعائلات تحفظ السلام، وتبادل العلماء المسلمون واليهود والمسيحيون المعرفة.',
      en: 'Peacekeeping families were entrusted with the Holy Sepulchre keys, while Jewish, Muslim, and Christian scholars read each other’s books.',
    },
    description: {
      he: 'לצד הפילוג הנוצרי (1054) ומסעי הצלב (1099–1187), צלאח א־דין כבש את ירושלים (1187), הפקיד את מפתחות כנסיית הקבר בידי משפחות ג׳ודה ונוסייבה ופתח את העיר מחדש ליהודים. באותן מאות קם גשר רעיוני חי בין אבן סינא, אל־ע׳זאלי ואבן רושד, לרבי יהודה הלוי והרמב״ם, ולאלברטוס מגנוס ותומאס אקווינס.',
      ar: 'مع دخول صلاح الدين القدس (1187) أودع مفاتيح كنيسة القيامة لدى عائلتَي جودة ونسيبة وأعاد حضور اليهود. وبالتوازي قام جسر فكري حي بين ابن سينا والغزالي وابن رشد، ويهودا اللاوي وموسى بن ميمون، وتوما الأكويني.',
      en: 'Alongside the Great Schism (1054) and Crusades (1099–1187), Saladin captured Jerusalem (1187), entrusted the Holy Sepulchre keys to the Joudeh and Nuseibeh families, and welcomed Jews back — while Ibn Sina, al-Ghazali, and Ibn Rushd conversed across generations with Yehuda Halevi, Maimonides, and Thomas Aquinas.',
    },
    deepDescription: {
      he: 'מאות 11–13 ממחישות היסטוריה מסונכרנת: בנצרות — הפילוג הגדול (1054), מסעי הצלב וממלכת ירושלים (1099–1187), ביזת קונסטנטינופול (1204), האינקוויזיציה (1184) וצמיחת הסכולסטיקה (אלברטוס מגנוס, תומאס אקווינס). באסלאם — שיא הפילוסופיה (אבן סינא, „הפלת הפילוסופים” לאל־ע׳זאלי, „הפלת ההפלה” לאבן רושד) וכיבוש צלאח א־דין (1187) שהעניק למשפחות ג׳ודה ונוסייבה את משמרת מפתחות כנסיית הקבר. ביהדות — חורבן ישיבת הקראים (1071, 1099) ושיקומה (1250), רבי יהודה הלוי, „מורה נבוכים” לרמב״ם וצמיחת הקבלה.',
      ar: 'يُجسّد القرن 11–13 تزامناً تاريخياً فريداً: في الإسلام ذروة الفلسفة (ابن سينا، الغزالي، ابن رشد) وصلاح الدين (1187) ومفاتيح القيامة لعائلتَي جودة ونسيبة؛ وفي اليهودية يهودا اللاوي و«دلالة الحائرين» لابن ميمون؛ وفي المسيحية السكولاستية (ألبرتوس ماغنوس وتوما الأكويني).',
      en: 'The 11th–13th c. reveal synchronized history: in Christianity, the Great Schism (1054), Crusades (1099–1187), Fourth Crusade (1204), Inquisition (1184), and Scholasticism (Albertus Magnus, Thomas Aquinas); in Islam, Ibn Sina, al-Ghazali (*Incoherence of the Philosophers*), Ibn Rushd (*Incoherence of the Incoherence*), and Saladin (1187) entrusting the Holy Sepulchre keys to the Joudeh and Nuseibeh families; in Judaism, Yehuda Halevi, Maimonides (*Guide for the Perplexed*), Kabbalah’s rise, and the Karaite academy’s 1250 revival.',
    },
    parallelContext: {
      he: 'הפריה אינטלקטואלית משולשת: תומאס אקווינס ציטט בהערכה הן את אבן רושד („המפרש”) והן את „רבי משה” (הרמב״ם), שניהם צמחו באותה עיר — קורדובה שבאנדלוסיה.',
      ar: 'تلاقح فكري ثلاثي: استشهد توما الأكويني بتقدير بابن رشد («الشارح») وبموسى بن ميمون، وكلاهما نشأ في قرطبة بالأندلس.',
      en: 'Tri-faith philosophical cross-pollination: Thomas Aquinas cited both Ibn Rushd (“the Commentator”) and “Rabbi Moses” (Maimonides) — two thinkers born in the same Andalusian city, Córdoba.',
    },
  },
  {
    id: 'tl_mamluk_circassian_renaissance',
    era: 'byzantine_islamic',
    yearSort: 1291,
    yearLabel: { he: '1250–1500 לספירה · ממלוכים, צ׳רקסים והתחדשות', ar: '1250–1500 م · المماليك والشركس والنهضة', en: '1250–1500 CE · Mamluks, Circassians & Renewal' },
    communityId: 'circassian',
    placeId: 'dome_of_the_rock',
    universalIdeas: ['light_wisdom', 'hospitality'],
    title: { he: 'הבנייה הממלוכית־צ׳רקסית בירושלים ותקופת ההתחדשות', ar: 'العمارة المملوكية الشركسية في القدس وعصر النهضة', en: 'Mamluk–Circassian Architecture & Renaissance Era' },
    juniorDescription: {
      he: 'שליטים ואמנים בנו בירושלים בתי ספר, קשתות יפות ואכסניות לקבלת מבקרים מכל הארצות.',
      ar: 'بنى الحكّام والفنانون في القدس مدارس وأقواساً جميلة وخانات لاستقبال الزوار.',
      en: 'Builders crafted schools, stone arches, and welcoming hostels around Jerusalem for travelers.',
    },
    description: {
      he: 'מעליית הממלוכים (1250) וסיום הממלכה הצלבנית (1291), הקימו הסולטנים הממלוכים והבורג׳ים (שמוצאם בעיקר צ׳רקסי) מדרסות, אכסניות וקשתות („מאזני המשפט”) סביב הר הבית. במקביל רכשו הפרנציסקנים זכויות בכנסיית הקבר וצמחו חסדאי קרשקש וההתחדשות התרבותית באירופה.',
      ar: 'منذ قيام دولة المماليك (1250) ونهاية المملكة الصليبية (1291)، شيّد السلاطين المماليك والبرجيون (ذوو الأصول الشركسية) المدارس والأروقة والخانقاهات حول الحرم؛ وبالتوازي نال الفرنسيسكان حقوقاً في القدس وبدأت النهضة الأوروبية.',
      en: 'From the Mamluk rise (1250) and end of the Crusader kingdom (1291), Mamluk and Burji (largely Circassian) sultans built madrasas, hostels, and arches around the Temple Mount, while Franciscans gained rights at the Holy Sepulchre, Hasdai Crescas wrote in Spain, and the European Renaissance dawned.',
    },
    deepDescription: {
      he: 'התקופה הממלוכית (1250–1517) והשושלת הבורג׳ית (שמוצאה צ׳רקסי) עיצבו את הנוף האדריכלי של העיר העתיקה — מדרסות, אכסניות וקשתות („מאזני המשפט”) — לצד האיסור מ־1266 על כניסת לא־מוסלמים להר הבית. במקביל, במאות 14–15 הצטמצמה העדה השומרונית לכ־500 נפש בלבד, רבי חסדאי קרשקש והפרשנות הקבלית פרחו ביהדות, הפרנציסקנים („משמורת ארץ הקודש”) ביססו מעמדם בכנסיית הקבר ובחדר הסעודה האחרונה, ובאירופה החל הרנסנס.',
      ar: 'شكّلت الحقبة المملوكية والبرجية الشركسية (1250–1517) معالم القدس المعمارية من مدارس وأقواس، إلى جانب منع 1266، وبالتوازي تقلّص عدد السامريين لنحو 500، وتأسس حضور الفرنسيسكان وبرز حسداي قرقش والنهضة الأوروبية.',
      en: 'Mamluk and Circassian-rooted Burji sultans (1250–1517) shaped Old City Jerusalem with madrasas, hostels, and “Scales of Judgment” arcades (alongside the 1266 ban on non-Muslim Temple Mount entry). Concurrently, the Samaritans shrank to ~500, Hasdai Crescas advanced Jewish thought, Franciscans secured Holy Sepulchre & Cenacle rights, and Europe entered the Renaissance.',
    },
    parallelContext: {
      he: 'חיבור צ׳רקסי־ירושלמי מפתיע: מאות שנים לפני ייסוד כפר כמא בגליל (1878), הסולטנים הבורג׳ים הצ׳רקסים הטביעו חותם אדריכלי עמוק בשערים ובמבני הלימוד של ירושלים.',
      ar: 'صلة تاريخية لافتة: قبل تأسيس كفر كما في الجليل بقرون، ترك السلاطين البرجيون الشركس بصمة معمارية بارزة في القدس.',
      en: 'An often-overlooked link: centuries before Kfar Kama (1878), Circassian Burji sultans left an indelible architectural imprint on Jerusalem’s gates and schools.',
    },
    minBand: '9_14',
  },
  {
    id: 'tl_bedouin_negev',
    era: 'byzantine_islamic',
    yearSort: 1500,
    yearLabel: { he: 'מאות 16–19 · התבססות שבטי הבדואים בנגב ובגליל', ar: 'القرون 16–19 · ترسّخ القبائل البدوية في النقب والجليل', en: '16th–19th c. · Bedouin Heritage in Negev & Galilee' },
    communityId: 'bedouin',
    placeId: 'negev',
    universalIdeas: ['hospitality', 'dialogue_balance'],
    title: { he: 'מורשת האירוח, השירה והפישור הבדואית', ar: 'تراث الضيافة والشعر والصلح في المجتمع البدوي', en: 'Bedouin Heritage of Hospitality & Mediation' },
    juniorDescription: {
      he: 'בנגב ובגליל צמחה מסורת חמה של אוהל פתוח, קפה של כבוד ויישוב מריבות בהקשבה.',
      ar: 'في النقب والجليل ترسّخ تراث بيت الضيافة المفتوح والقهوة العربية والصلح بالإصغاء.',
      en: 'In the Negev and Galilee flourished a warm heritage of open tents, welcome coffee, and peaceful mediation.',
    },
    description: {
      he: 'התבססות שבטי הבדואים בנגב ובגליל (מאות 16–19) ושימור תרבות עתיקה של אוהל אירוח פתוח („שיג”), קפה של כבוד ויישוב מחלוקות באמצעות הקשבה והסכמה.',
      ar: 'ترسّخ القبائل البدوية في النقب والجليل (القرون 16–19) وصون تقاليد بيت الضيافة (الشق) والقهوة والصلح بالإصغاء.',
      en: 'Consolidation of Bedouin tribes in the Negev and Galilee (16th–19th c.), sustaining the open hospitality tent (Shig), coffee ritual, and peaceful Sulha mediation.',
    },
    deepDescription: {
      he: 'במאות 16–19 התבססה המערכת השבטית הבדואית במרחב הנגב והגליל לצד שירת הריבאבה, כללי האירוח („שיג”) ומנגנון הגישור הקהילתי („סולחה”). הציר האחוד מציין בשקיפות כי תיעוד היסטורי מקיף יותר של השבטים הבדואיים והכפרים הדרוזיים בגליל הוא יעד פתוח להעמקה מחקרית עתידית.',
      ar: 'ترسّخت القبائل البدوية في النقب والجليل (القرون 16–19) مع تقاليد الشق والربابة والصلح؛ ويشير الخط الموحّد بشفافية إلى أن التوثيق التفصيلي لتاريخ القبائل والقرى يمثّل مجالاً مفتوحاً لمزيد من البحث.',
      en: 'During the 16th–19th c., Bedouin tribal structures consolidated across the Negev and Galilee alongside Rababa poetry, the Shig tent, and Sulha mediation. The unified document notes transparently that deeper village and tribal archival records remain an open area for future research.',
    },
    parallelContext: {
      he: 'במקביל במרחב העות׳מאני: שיפוץ חומות ירושלים (1537–1541), פריחת צפת, התחדשות הפסח השומרוני והאסלאמיזציה של הצ׳רקסים בקווקז (מאות 16–19).',
      ar: 'بالتوازي في العهد العثماني: أسوار القدس (1537–1541)، وازدهار صفد، وتجدد عيد الفصح السامري، وإسلام الشركس في القوقاز.',
      en: 'In parallel under Ottoman rule: Suleiman’s Jerusalem walls (1537–1541), Safed’s flourishing, Samaritan Passover renewal, and Circassian Islamization in the Caucasus.',
    },
    isTraditional: true,
  },
  {
    id: 'tl_ottoman_reformation_1517',
    era: 'modern',
    yearSort: 1517,
    yearLabel: { he: '1517–1757 לספירה · התקופה העות׳מאנית והתחדשות הדתות', ar: '1517–1757 م · العهد العثماني والإصلاح الديني', en: '1517–1757 CE · Ottoman Era & Religious Renewal' },
    communityId: 'judaism',
    placeId: 'temple_mount',
    universalIdeas: ['light_wisdom', 'peace_unity'],
    title: { he: 'חומות ירושלים, צפת ותנועות ההתחדשות באירופה', ar: 'أسوار القدس وازدهار صفد والإصلاح الديني في أوروبا', en: 'Jerusalem’s Walls, Safed Revival & Reformation Era' },
    juniorDescription: {
      he: 'בירושלים נבנו החומות היפות שעומדות עד היום, ובצפת ובטבריה קמו קהילות לומדות ומאירות.',
      ar: 'بُنيت أسوار القدس الجميلة القائمة حتى اليوم، وازدهرت المدارس والمجتمعات في صفد وطبرية.',
      en: 'Jerusalem’s iconic stone walls were built, while Safed and Tiberias grew into vibrant centers of learning.',
    },
    description: {
      he: 'הכיבוש העות׳מאני (1517) הביא לבניית חומות ירושלים בידי סולימאן המפואר (1537–1541), לחיפוי כיפת הסלע באריחי איזניק (1552), לחשיפת הכותל המערבי לאחר רעידת האדמה (1546), לפריחת צפת וטבריה (1561) ולצמיחת החסידות (הבעש״ט, מאה 18) — במקביל לתנועת התיקון הפרוטסטנטית באירופה (לותר 1517).',
      ar: 'شهد العهد العثماني (1517) بناء أسوار القدس (1537–1541) وبلاط إزنيق لقبة الصخرة (1552) وازدهار صفد وطبرية (1561)، بالتوازي مع حركة الإصلاح البروتستانتي (لوثر 1517) والفرمانات العثمانية (1690–1757).',
      en: 'Ottoman rule (1517) brought Suleiman’s Jerusalem walls (1537–1541), Dome of the Rock Iznik tiles (1552), the 1546 earthquake exposing the Western Wall, Safed & Tiberias’s revival (1561), and 18th-c. Hasidism — parallel to the Protestant Reformation (Luther 1517).',
    },
    deepDescription: {
      he: 'מאות 16–18 חוללו תמורה משולשת: באסלאם העות׳מאני — כיבוש 1517, חומות סולימאן (1537–1541), אריחי איזניק בכיפת הסלע (1552) ואסלאמיזציה הדרגתית של הצ׳רקסים בקווקז. ביהדות — גולי ספרד והזמנת העות׳מאנים לטבריה (1561), רעידת האדמה (1546) שחשפה מקטע מהכותל המערבי, קבלת צפת (ר׳ חיים ויטאל), הרמ״א ותנועת החסידות (הבעש״ט, מאה 18), ולצדם חידוש זבח הפסח השומרוני. בנצרות — הרפורמציה הפרוטסטנטית (לותר 1517, צווינגלי, קלווין, הנרי השמיני 1534), הקונטרה־רפורמציה, והפרמאנים העות׳מאניים (1690, 1740, 1757).',
      ar: 'جمع القرنان 16–18 تحولات كبرى: أسوار سليمان القانوني (1537–1541) وبلاط إزنيق (1552) في القدس، وإحياء صفد وطبرية (1561) وظهور الحسيدية في اليهودية، والإصلاح البروتستانتي (لوثر 1517، كالفن، هنري الثامن 1534) والفرمانات العثمانية (1690، 1740، 1757) في المسيحية.',
      en: 'The 16th–18th c. saw parallel renewals: Ottoman walls (1537–1541), Iznik tiles (1552), and Circassian Islamization; Sephardic exiles in Tiberias (1561), the 1546 quake exposing the Western Wall, Safed Kabbalah (R. Hayyim Vital), the Rema, Hasidism (Baal Shem Tov), and Samaritan Passover renewal; plus the Protestant Reformation (Luther 1517, Zwingli, Calvin, Henry VIII 1534), Counter-Reformation, and Ottoman Firmans (1690, 1740, 1757).',
    },
    parallelContext: {
      he: 'שימו לב לסינכרון: שנת 1517 היא הן שנת הכיבוש העות׳מאני של ארץ ישראל והן השנה שבה פרסם מרטין לותר את 95 התזות באירופה.',
      ar: 'تزامن تاريخي لافت: عام 1517 شهد دخول العثمانيين إلى القدس وإعلان مارتن لوثر لأطروحاته الـ95 في أوروبا.',
      en: 'A striking synchronization: 1517 marked both the Ottoman arrival in Jerusalem and Martin Luther’s 95 Theses in Europe.',
    },
    minBand: '9_14',
  },
  {
    id: 'tl_status_quo',
    era: 'modern',
    yearSort: 1757,
    yearLabel: { he: '1757 · 1852 · 1856 · 1878', ar: '1757 · 1852 · 1856 · 1878', en: '1757 · 1852 · 1856 · 1878' },
    communityId: 'christianity',
    placeId: 'church_of_the_holy_sepulchre',
    universalIdeas: ['dialogue_balance', 'peace_unity'],
    title: { he: 'הסדרי שמירת הסדר הקיים בירושלים', ar: 'ترتيبات الوضع القائم في القدس', en: 'Jerusalem Status Quo Agreements' },
    juniorDescription: {
      he: 'קהילות שונות בירושלים הסכימו על כללים ברורים וזמני תפילה משותפים כדי לשמור על השלום.',
      ar: 'اتفقت طوائف مختلفة في القدس على قواعد وأوقات واضحة للحفاظ على السلام.',
      en: 'Different communities in Jerusalem agreed on clear rules and schedules to share holy places in peace.',
    },
    description: {
      he: 'שורה של צווים והסכמות (1757, צו 1852, הסכם פריז 1856 והסכם ברלין 1878) המסדירים חיים משותפים ומאוזנים באתרים הקדושים.',
      ar: 'سلسلة فرمانات ومعاهدات (1757، 1852، باريس 1856، برلين 1878) تنظّم التعايش المتوازن في الأماكن المقدسة.',
      en: 'A series of Ottoman decrees and international treaties (1757, 1852, Paris 1856, Berlin 1878) safeguarding shared sacred spaces.',
    },
    deepDescription: {
      he: 'החל בפרמאנים העות׳מאניים (1690, 1740, 1757) דרך צו ה„סטטוס קוו” (1852) ועד חוזי פריז (1856) וברלין (1878) עוגן מנגנון ה„סטטוס קוו” בכנסיית הקבר ובאתרים הקדושים בירושלים — מערכת עדינה של איזונים המונעת שינויים חד־צדדיים ושומרת על זכויות שש העדות הנוצריות עד ימינו.',
      ar: 'من الفرمانات العثمانية (1690، 1740، 1757) ومرسوم الوضع القائم (1852) إلى معاهدتَي باريس (1856) وبرلين (1878)، تكرّس نظام الوضع القائم لحفظ حقوق الطوائف الست في كنيسة القيامة.',
      en: 'From Ottoman Firmans (1690, 1740, 1757) and the 1852 Status Quo decree to the Treaties of Paris (1856) and Berlin (1878), the Status Quo established delicate shared governance across six Christian communities in the Holy Sepulchre.',
    },
    parallelContext: {
      he: 'במקביל במאה ה־19: צמיחת הגות יהודית מודרנית (אחד העם, הרב קוק), הצלת הקהילה השומרונית (1841), התיישבות הצ׳רקסים בגליל (1878), הגעת בהאא אללה לעכו (1868) וייסוד התנועה האחמדית (1889).',
      ar: 'بالتوازي في القرن 19: فكر يهودي حديث، وإنقاذ السامريين (1841)، واستيطان الشركس في الجليل (1878)، ووصول بهاء الله إلى عكا (1868)، وتأسيس الأحمدية (1889).',
      en: 'In parallel (19th c.): modern Jewish thinkers (Ahad Ha’am, Rav Kook), the 1841 Samaritan rescue, Circassian Galilee villages (1878), Bahá’u’lláh in Acre (1868), and Ahmadiyya founding (1889).',
    },
  },
  {
    id: 'tl_circassian_modern',
    era: 'modern',
    yearSort: 1838,
    yearLabel: { he: '1838 · 1864 · 1878', ar: '1838 · 1864 · 1878', en: '1838 · 1864 · 1878' },
    communityId: 'circassian',
    placeId: 'galilee',
    universalIdeas: ['covenant_trust', 'diversity'],
    title: { he: 'הדגל הצ׳רקסי (1838), הגלות (1864) וכפר כמא (1878)', ar: 'العلم الشركسي (1838) والتهجير (1864) وكفر كما (1878)', en: 'Circassian Flag (1838), Exile (1864) & Kfar Kama (1878)' },
    juniorDescription: {
      he: 'הצ׳רקסים בנו בכפר כמא ובריחאניה בתים יפים בגליל ושומרים שם על השפה, הריקוד והכבוד.',
      ar: 'أسّس الشركس قريتَي كفر كما والريحانية في الجليل وحافظوا على لغتهم وتراثهم.',
      en: 'Circassian families built Kfar Kama and Rehaniya in the Galilee, keeping their language, dances, and kindness alive.',
    },
    description: {
      he: 'לאחר גלות הקווקז (1864) הקימו בני העדה הצ׳רקסית את כפר כמא (1878) ואת ריחאניה בגליל, ומשמרים בהם את השפה האדיגית, האמנות וכללי ה„אדיגה חאבזה”.',
      ar: 'بعد تهجير القوقاز (1864) أسّس الشركس كفر كما (1878) والريحانية في الجليل لحفظ اللغة الأديغية وقانون الخابزة.',
      en: 'After the 1864 Caucasian exile, Circassians founded Kfar Kama (1878) and Rehaniya in the Galilee, preserving the Adyghe language, crafts, and Khabze ethos.',
    },
    deepDescription: {
      he: 'לאחר גירוש הצ׳רקסים מן הקווקז במלחמת רוסיה–הקווקז (1864), יישבה האימפריה העות׳מאנית פליטים צ׳רקסים במרחב, ובהם מייסדי כפר כמא (1878) וריחאניה שבגליל — קהילה מוסלמית־סונית הייחודית בשימור שפתה האדיגית, הדגל בן 12 הכוכבים (1838) וקוד ה„אדיגה חאבזה”.',
      ar: 'عقب تهجير 1864 من القوقاز، استقر الشركس في كفر كما (1878) والريحانية في الجليل كجماعة مسلمة تحافظ على لغتها الأديغية وعلمها ذي النجوم الاثنتي عشرة وقانون الخابزة.',
      en: 'Following the 1864 exile from the Caucasus, the Ottoman Empire settled Circassians in Kfar Kama (1878) and Rehaniya in the Galilee — a distinctive Sunni Muslim community safeguarding the Adyghe tongue, the 1838 twelve-star flag, and Adyghe Khabze.',
    },
    parallelContext: {
      he: 'במקביל בגליל ובעמק: שיקום מקאם נבי שועייב (שנות ה־80 של המאה ה־19) והתבססות המרכז הבהאי בעכו ובחיפה (מ־1868).',
      ar: 'بالتوازي في الجليل: ترميم مقام النبي شعيب (ثمانينيات القرن 19) وتأسيس الحضور البهائي في عكا وحيفا (1868).',
      en: 'Concurrently in northern Israel: restoration of Maqam Nabi Shu’ayb (1880s) and Bahá’í settlement in Acre & Haifa (1868).',
    },
  },
  {
    id: 'tl_samaritan_rescue_1841',
    era: 'modern',
    yearSort: 1841,
    yearLabel: { he: '1841 לספירה · תעודת ההגנה לשומרונים', ar: '1841 م · وثيقة حماية الطائفة السامرية', en: '1841 CE · Protection Certificate for Samaritans' },
    communityId: 'samaritans',
    placeId: 'hall_of_communities',
    universalIdeas: ['covenant_trust', 'peace_unity'],
    title: { he: 'תעודת ההגנה של הראשון לציון לעדה השומרונית (1841)', ar: 'وثيقة الحماية التي أنقذت الطائفة السامرية (1841)', en: 'Rabbi Gagin’s 1841 Protection Certificate for the Samaritans' },
    juniorDescription: {
      he: 'כשהעדה השומרונית הקטנה הייתה בסכנה, הרב הראשי בירושלים כתב מכתב אמיץ שהגן עליהם ושמר עליהם.',
      ar: 'حين واجهت الطائفة السامرية خطراً، كتب الحاخام الأكبر في القدس وثيقة شجاعة حمتهم.',
      en: 'When the tiny Samaritan community faced danger, Jerusalem’s Chief Rabbi wrote a brave letter that protected them.',
    },
    description: {
      he: 'בשנת 1841, כשהעדה השומרונית בשכם עמדה בפני איום קיומי, העניק לה הרב הראשי („הראשון לציון”) חיים אברהם גאגין תעודה רשמית המאשרת כי הם בני תורה וקהילה קדומה הזכאית להגנה — מחווה אמיצה של ערבות הדדית שהצילה את העדה.',
      ar: 'عام 1841 منح الحاخام الأكبر حاييم أبراهام غاغين الطائفة السامرية في نابلس وثيقة رسمية تؤكد أنهم من أهل التوراة وتكفل حمايتهم — بادرة تضامن تاريخية أنقذت الجماعة.',
      en: 'In 1841, when the Samaritan community in Nablus faced an existential threat, Jerusalem’s Chief Rabbi Hayyim Abraham Gagin issued an official certificate affirming them as an ancient People of the Torah deserving protection — a courageous act of solidarity that saved the community.',
    },
    deepDescription: {
      he: 'לאחר מאות שנים שבהן הצטמצמה העדה השומרונית למאות בודדות, איימו בשנת 1841 גורמים בשכם לשלול מהם מעמד של „אהל אל־כתאב” (בני הספר). הרב חיים אברהם גאגין, הראשון לציון בירושלים, הוציא תעודת הגנה רשמית לשלטונות העות׳מאניים המאשרת את זיקתם לתורה — דוגמה היסטורית מובהקת לאחריות בין־קהילתית שהבטיחה את הישרדות השומרונים.',
      ar: 'عام 1841 حين هُدّد السامريون بفقدان صفة «أهل الكتاب»، أصدر الحاخام الأكبر حاييم أبراهام غاغين شهادة رسمية للسلطات العثمانية تؤكد صلتهم بالتوراة وتضمن بقاءهم وحمايتهم.',
      en: 'After shrinking to only a few hundred members, Samaritans in 1841 faced losing Ottoman “People of the Book” protection. Chief Rabbi Hayyim Abraham Gagin issued an official attestation to Ottoman authorities confirming their Torah heritage — a landmark act of intercommunal solidarity that preserved the community.',
    },
    parallelContext: {
      he: 'גשר של ערבות הדדית במאה ה־19: מעשהו של הרב גאגין לצד הסדרי הסטטוס קוו (1852) מדגים כיצד הוגנות משפטית ומוסרית מגינה על קהילות מיעוט עתיקות.',
      ar: 'جسر تضامن في القرن 19: يبيّن موقف الحاخام غاغين إلى جانب ترتيبات الوضع القائم كيف تحمي العدالة الأخلاقية الأقليات العريقة.',
      en: 'A 19th-c. bridge of solidarity: Rabbi Gagin’s intervention alongside the 1852 Status Quo demonstrates how moral courage safeguards ancient minority communities.',
    },
    minBand: '9_14',
  },
  {
    id: 'tl_bahai_founding',
    era: 'modern',
    yearSort: 1844,
    yearLabel: { he: '1844 · 1868', ar: '1844 · 1868', en: '1844 · 1868' },
    communityId: 'bahai',
    placeId: 'haifa_acre',
    universalIdeas: ['peace_unity', 'inner_stillness'],
    title: { he: 'ייסוד הדת הבהאית והגעת בהאא אללה לעכו', ar: 'تأسيس الديانة البهائية ووصول بهاء الله إلى عكا', en: 'Bahá’í Founding (1844) & Acre (1868)' },
    juniorDescription: {
      he: 'הדת הבהאית מלמדת שכל בני האדם הם כמו פרחים שונים בגן יפה אחד של שלום.',
      ar: 'تعلّم البهائية أن البشر جميعاً كأزهار متنوّعة في حديقة سلام واحدة.',
      en: 'The Bahá’í faith teaches that all people are like different flowers blooming in one peaceful garden.',
    },
    description: {
      he: 'ייסוד הדת הבהאית (1844) והגליית בהאא אללה לעכו (1868) הניחו את היסוד למרכז הבהאי העולמי בחיפה ובעכו — סמל לאחדות האנושות, שלום ושקט.',
      ar: 'أرسى تأسيس البهائية (1844) ووصول بهاء الله إلى عكا (1868) المركز البهائي العالمي في حيفا وعكا كرمز لوحدة الإنسانية والسلام.',
      en: 'The Bahá’í founding (1844) and Bahá’u’lláh’s exile to Acre (1868) established the Bahá’í World Centre in Haifa and Acre — an emblem of human unity and serenity.',
    },
    deepDescription: {
      he: 'הדת הבהאית צמחה בפרס (1844, הבאב) וב־1868 הוגלה מייסדה בהאא אללה לעכו העות׳מאנית, שם חיבר כתבים הקוראים לאחדות האנושות, שוויון, חינוך והתייעצות ללא פירוד. מקדשיה וגניה בחיפה ובעכו הוכרו כאתר מורשת עולמית.',
      ar: 'انطلقت البهائية عام 1844 ثم نُفي بهاء الله إلى عكا عام 1868، حيث وضع تعاليم تدعو إلى وحدة الإنسانية والتشاور والسلام، وأصبحت حدائق حيفا وعكا موقع تراث عالمي.',
      en: 'Originating in Persia (1844), Bahá’u’lláh was exiled to Ottoman Acre in 1868, authoring writings on the oneness of humanity, education, and non-adversarial consultation; its Haifa and Acre gardens are UNESCO World Heritage sites.',
    },
    parallelContext: {
      he: 'במקביל בשלהי המאה ה־19: התחדשות התנועה האחמדית בהודו (1889, מירזא ע׳ולאם אחמד), שיקום מקאם נבי שועייב (שנות ה־80) וייסוד כפר כמא (1878).',
      ar: 'بالتوازي أواخر القرن 19: تأسيس الأحمدية (1889)، وترميم مقام النبي شعيب، وتأسيس كفر كما (1878).',
      en: 'Concurrently in the late 19th c.: Ahmadiyya founding (1889, Mirza Ghulam Ahmad), Maqam Nabi Shu’ayb restoration (1880s), and Kfar Kama (1878).',
    },
  },
  {
    id: 'tl_nabi_reconstruction',
    era: 'modern',
    yearSort: 1885,
    yearLabel: { he: 'שנות ה־80 של המאה ה־19', ar: 'ثمانينيات القرن 19', en: '1880s CE' },
    communityId: 'druze',
    placeId: 'nabi_shuayb',
    universalIdeas: ['hospitality', 'covenant_trust'],
    title: { he: 'שיקום מתחם נבי שועייב בגליל', ar: 'ترميم مجمع مقام النبي شعيب في الجليل', en: 'Restoration of Maqam Nabi Shu’ayb' },
    juniorDescription: {
      he: 'בגליל נבנו חצרות רחבות וחדרי אירוח פתוחים לקבלת משפחות ומבקרים באביב.',
      ar: 'بُنيت في الجليل ساحات رحبة وقاعات ضيافة لاستقبال العائلات والزوار كل ربيع.',
      en: 'Spacious stone courtyards and hospitality halls were restored in the Galilee to welcome spring visitors.',
    },
    description: {
      he: 'בניית הרחבות הציבוריות וחללי האירוח המשמשים עד היום לעלייה השנתית באפריל.',
      ar: 'توسيع الساحات العامة ومناطق الضيافة للزيارة السنوية في نيسان.',
      en: 'Expansion of the public courtyards and hospitality halls welcoming the annual April pilgrimage.',
    },
    deepDescription: {
      he: 'בשנות ה־80 של המאה ה־19 שוקם והורחב מתחם מקאם נבי שועייב בקרני חיטין כמרכז הציבורי הראשי של העדה הדרוזית, המושך מדי אפריל עולים לרגל ואורחים תוך הדגשת ערכי אמת, אירוח וכבוד לפרטיות.',
      ar: 'في ثمانينيات القرن التاسع عشر رُمِّم ووسِّع مجمع مقام النبي شعيب في حطين ليغدو المركز العام الأبرز للموحّدين الدروز ومقصداً للزيارة السنوية في نيسان.',
      en: 'In the 1880s, Maqam Nabi Shu’ayb near Horns of Hattin was expanded into the central public sanctuary of the Druze community, hosting annual April gatherings honoring truth, hospitality, and respectful boundaries.',
    },
    parallelContext: {
      he: 'במקביל בגליל ובכרמל: הקהילות הדרוזית, הצ׳רקסית והבהאית מטפחות כולן מרכזי אירוח, גנים ושימור מורשת פתוחים ושקטים.',
      ar: 'بالتوازي في الجليل والكرمل: تزدهر مراكز الضيافة والحدائق وصون التراث لدى الدروز والشركس والبهائيين.',
      en: 'Concurrently across Galilee & Carmel: Druze, Circassian, and Bahá’í communities each cultivate serene spaces of hospitality and living heritage.',
    },
  },
  {
    id: 'tl_ahmadiyya_kababir',
    era: 'modern',
    yearSort: 1928,
    yearLabel: { he: '1889 · שנות ה־20–30 · כבאביר, חיפה', ar: '1889 · عشرينيات وثلاثينيات القرن 20 · الكبابير، حيفا', en: '1889 · 1920s–30s · Kababir, Haifa' },
    communityId: 'ahmadiyya',
    placeId: 'haifa_acre',
    universalIdeas: ['peace_unity', 'dialogue_balance'],
    title: { he: 'התנועה האחמדית (1889) ומסגד מחמוד בכבאביר (1934)', ar: 'الجماعة الأحمدية (1889) ومسجد محمود في الكبابير (1934)', en: 'Ahmadiyya Movement (1889) & Mahmood Mosque (1934)' },
    juniorDescription: {
      he: 'בחיפה חיה קהילה ידידותית בשכונת כבאביר שמארחת מבקרים בסיסמה „אהבה לכולם, שנאה לאף אחד”.',
      ar: 'تعيش في الكبابير بحيفا جماعة محبّة للسلام ترحب بالزوار بشعار «المحبة للجميع والكراهية لا لأحد».',
      en: 'In Haifa’s Kababir neighborhood lives a welcoming community guided by “Love for All, Hatred for None.”',
    },
    description: {
      he: 'התנועה האחמדית נוסדה ב־1889 (מירזא ע׳ולאם אחמד), ובשנות ה־20–30 השתרשה בשכונת כבאביר בחיפה עם הקמת מסגד מחמוד (1934) תחת הסיסמה „אהבה לכולם, שנאה לאף אחד”.',
      ar: 'تأسست الجماعة الأحمدية عام 1889 وتجذّرت في الكبابير بحيفا مع بناء مسجد محمود (1934) رافعةً شعار «المحبة للجميع والكراهية لا لأحد».',
      en: 'Founded in 1889 by Mirza Ghulam Ahmad, the Ahmadiyya community took root in Haifa’s Kababir with Mahmood Mosque (1934), living by “Love for All, Hatred for None.”',
    },
    deepDescription: {
      he: 'לאחר ייסודה בהודו (1889) הגיעה הקהילה האחמדית לכרמל בשנות ה־20 והקימה ב־1934 את מסגד מחמוד בכבאביר כמרכז לדיאלוג בין־דתי, אי־אלימות ותרגום הקוראן לשפות רבות. באותן שנים התבסס המנדט הבריטי („דבר המלך במועצה”, 1924) ונערכו שיפוצים במסגד אל־אקצא (1927) ובכנסיית הקבר (1937).',
      ar: 'بعد تأسيسها عام 1889 رسّخت الجماعة الأحمدية حضورها في الكبابير ببناء مسجد محمود (1934) للحوار واللاعنف، تزامناً مع مرسوم الانتداب (1924) وترميم الأقصى (1927) وكنيسة القيامة (1937).',
      en: 'After its 1889 founding, the Ahmadiyya community established Mahmood Mosque in Kababir (1934) as a hub for interfaith peace and dialogue — parallel to the British Mandate Order in Council (1924), Al-Aqsa repairs (1927), and Holy Sepulchre renovations (1937).',
    },
    parallelContext: {
      he: 'במקביל במאה ה־20: הוגים יהודים מרכזיים (מרטין בובר, הרב סולובייצ׳יק, הרב השל) מדברים על דיאלוג ו„אני–אתה”, לצד שיפוצים משותפים באתרי הקודש בירושלים.',
      ar: 'بالتوازي في القرن العشرين: مفكرون بارزون مثل مارتن بوبر وهيشل يدعون للحوار، إلى جانب ترميمات كبرى في مقدسات القدس.',
      en: 'In parallel (20th c.): modern thinkers (Martin Buber, Rabbi Soloveitchik, Rabbi Heschel) champion I–Thou dialogue alongside major restorations of Jerusalem’s shrines.',
    },
  },
  {
    id: 'tl_jerusalem_1967',
    era: 'modern',
    yearSort: 1967,
    yearLabel: { he: '1948 · 1967 · 1994 · ימינו', ar: '1948 · 1967 · 1994 · اليوم', en: '1948 · 1967 · 1994 · Present' },
    communityId: 'judaism',
    placeId: 'temple_mount',
    universalIdeas: ['peace_unity', 'diversity'],
    title: { he: 'חוק השמירה על המקומות הקדושים (1967) ושיח הדורות בימינו', ar: 'قانون حماية الأماكن المقدسة (1967) وحوار الأديان اليوم', en: 'Protection of Holy Places Law (1967) & Contemporary Dialogue' },
    juniorDescription: {
      he: 'בימינו שומרים בחוק על המקומות הקדושים של כל הדתות כדי שכל משפחה תוכל לבקר ולהתפלל בשקט ובכבוד.',
      ar: 'اليوم يحمي القانون الأماكن المقدسة لكل الديانات ليتمكن الجميع من الزيارة والصلاة بسلام واحترام.',
      en: 'Modern laws protect sacred places of every faith so all families can visit and pray safely with respect.',
    },
    description: {
      he: 'מ־1948 ועד איחוד ירושלים ביוני 1967, חוק השמירה על המקומות הקדושים (1967) מבטיח חופש גישה והגנה לאתרי הקודש של כל הדתות, לצד הסדרי השלום עם ירדן (1994) ושיקום משותף של כנסיית הקבר (2016–2017).',
      ar: 'نصّ قانون حماية الأماكن المقدسة (1967) على حرية الوصول وحماية مقدسات جميع الأديان، إلى جانب معاهدة السلام الأردنية الإسرائيلية (1994) وترميم كنيسة القيامة (2016–2017).',
      en: 'Following 1948 and Jerusalem’s 1967 reunification, the Protection of Holy Places Law (1967) guaranteed open access and protection for all faiths, alongside the 1994 Israel–Jordan Peace Treaty and the 2016–2017 Holy Sepulchre restoration.',
    },
    deepDescription: {
      he: 'מהקמת מדינת ישראל וחלוקת ירושלים (1948–1967; ניהול הווקף הירדני) דרך מלחמת ששת הימים ואיחוד העיר (1967), חוק השמירה על המקומות הקדושים (1967) ופסק הרבנות הראשית האוסר עלייה להר הבית, ועד הסכם השלום עם ירדן (1994) ושיפוץ כנסיית הקבר (2016–2017). בהגות בת־זמננו בולטים מרטין בובר, הרב סולובייצ׳יק, הרב השל, פרופ׳ צבי זוהר, וכן התפתחות „פקה אל־אקליאת” (הלכת מיעוטים מוסלמית, כגון יוסוף אל־קרדאווי) העוסקת בחיי קהילות בחברה מגוונת.',
      ar: 'من 1948 وتوحيد القدس (1967) وقانون حماية الأماكن المقدسة ومعاهدة السلام مع الأردن (1994) وترميم القيامة (2016–2017)، يتواصل الحوار المعاصر لدى مفكرين يهود ومسلمين ومسيحيين بمن فيهم تطور «فقه الأقليات» حول التعايش في مجتمعات متنوعة.',
      en: 'Spanning Israel’s founding and divided Jerusalem (1948–1967, Jordanian Waqf), the 1967 Six-Day War and Protection of Holy Places Law, the Chief Rabbinate’s Temple Mount ruling, the 1994 Israel–Jordan Peace Treaty, and the 2016–2017 Holy Sepulchre restoration. Modern thinkers — Buber, Soloveitchik, Heschel, Prof. Zvi Zohar, and contemporary *Fiqh al-Aqalliyyat* (Islamic jurisprudence of minorities, e.g. Yusuf al-Qaradawi) — continue exploring respectful coexistence.',
    },
    parallelContext: {
      he: 'מבט קדימה בשקיפות: הציר האחוד מזמין תלמידים וחוקרים להמשיך ולהרחיב את התיעוד ההיסטורי של קהילות נוצריות, מוסלמיות, דרוזיות ובדואיות ברחבי הארץ גם במאה ה־20 וה־21.',
      ar: 'رؤية مستقبلية بشفافية: يدعو الخط الموحّد الطلاب والباحثين إلى مواصلة توثيق تاريخ المجتمعات المحلية كافة في القرنَين العشرين والحادي والعشرين.',
      en: 'Open horizon: the unified document invites students and researchers to keep expanding historical documentation of local Christian, Muslim, Druze, and Bedouin communities across the 20th–21st centuries.',
    },
    isTraditional: false,
  },
];

/**
 * 21 Verified Value-Symbol Knowledge Missions (7 Communities x 3 Symbols)
 * Aligned with the approved completion report.
 */
function makeSymbolMission(params: {
  id: string;
  communityId: CommunityId;
  symbolOrder: 1 | 2 | 3;
  symbolName: { he: string; ar: string; en: string };
  publicMeaning: { he: string; ar: string; en: string };
  valueLabel: { he: string; ar: string; en: string };
  iconKey: string;
  correctLabel: { he: string; ar: string; en: string };
  wrongLabel: { he: string; ar: string; en: string };
  juniorQ: { he: string; ar: string; en: string };
  explorerQ: { he: string; ar: string; en: string };
}): CommunitySymbolMission {
  return {
    id: params.id,
    communityId: params.communityId,
    symbolOrder: params.symbolOrder,
    symbolName: params.symbolName,
    publicMeaning: params.publicMeaning,
    valueLabel: params.valueLabel,
    iconKey: params.iconKey,
    challenges: {
      junior: {
        prompt: params.juniorQ,
        options: [
          {
            id: `${params.id}_ok_j`,
            label: params.correctLabel,
            isUnityAligned: true,
            feedback: {
              he: `כל הכבוד! הכרתם את סמל „${params.symbolName.he}” ואת ערך ${params.valueLabel.he}.`,
              ar: `أحسنتم! تعرفتم على رمز «${params.symbolName.ar}» وقيمة ${params.valueLabel.ar}.`,
              en: `Well done! You discovered “${params.symbolName.en}” and its value of ${params.valueLabel.en}.`,
            },
          },
          {
            id: `${params.id}_no_j`,
            label: params.wrongLabel,
            isUnityAligned: false,
            feedback: {
              he: 'קראו שוב את משמעות הסמל ונסו שוב!',
              ar: 'اقرأوا معنى الرمز مجدداً وحاولوا مرة أخرى!',
              en: 'Re-read the symbol’s meaning and try again!',
            },
          },
        ],
      },
      explorer: {
        prompt: params.explorerQ,
        options: [
          {
            id: `${params.id}_ok_e`,
            label: params.correctLabel,
            isUnityAligned: true,
            feedback: {
              he: `מדויק! סמל „${params.symbolName.he}” מחזק את ערך ${params.valueLabel.he} בחברה משותפת.`,
              ar: `دقيق! رمز «${params.symbolName.ar}» يعزز قيمة ${params.valueLabel.ar} في المجتمع المشترك.`,
              en: `Accurate! “${params.symbolName.en}” reflects ${params.valueLabel.en} in a shared society.`,
            },
          },
          {
            id: `${params.id}_no_e`,
            label: params.wrongLabel,
            isUnityAligned: false,
            feedback: {
              he: 'הסמלים הציבוריים נועדו לקרב דרך ערך ומשמעות. נסו שוב.',
              ar: 'الرموز العامة تهدف للتقارب عبر القيمة والمعنى. حاولوا مجدداً.',
              en: 'Public symbols invite understanding through meaning. Try again.',
            },
          },
        ],
      },
    },
  };
}

export const COMMUNITY_SYMBOL_MISSIONS: CommunitySymbolMission[] = [
  // Judaism (3)
  makeSymbolMission({
    id: 'judaism_menorah',
    communityId: 'judaism',
    symbolOrder: 1,
    symbolName: { he: 'מנורת שבעת הקנים', ar: 'المنورة ذات الفروع السبعة', en: 'Seven-Branched Menorah' },
    publicMeaning: { he: 'סמל עתיק לאור, חוכמה וערבות הדדית המאירה למרחק.', ar: 'رمز قديم للنور والحكمة والتكافل.', en: 'Ancient emblem of light, wisdom, and shared illumination.' },
    valueLabel: { he: 'אור וחוכמה', ar: 'النور والحكمة', en: 'Light & Wisdom' },
    iconKey: 'flame',
    juniorQ: { he: 'מה מסמלת מנורת שבעת הקנים?', ar: 'ماذا ترمز المنورة؟', en: 'What does the seven-branched Menorah symbolize?' },
    explorerQ: { he: 'איזה ערך חינוכי מבטאת מנורת שבעת הקנים במרחב משותף?', ar: 'أي قيمة تربوية تجسدها المنورة في الفضاء المشترك؟', en: 'What civic value does the Menorah express in a shared space?' },
    correctLabel: { he: 'אור, חוכמה וחיבור בין קנים שונים', ar: 'النور والحكمة وترابط الفروع المختلفة', en: 'Light, wisdom & unity of branches' },
    wrongLabel: { he: 'כיבוי ופירוד', ar: 'الإطفاء والفرقة', en: 'Extinguishing & division' },
  }),
  makeSymbolMission({
    id: 'judaism_shofar',
    communityId: 'judaism',
    symbolOrder: 2,
    symbolName: { he: 'שופר', ar: 'الشوفار', en: 'Shofar' },
    publicMeaning: { he: 'קול המעורר הקשבה פנימית, חשבון נפש ותיקון ביחסים.', ar: 'صوت يوقظ الإصغاء الداخلي ومراجعة الذات والتصحيح.', en: 'A call to inner listening, reflection, and repairing relationships.' },
    valueLabel: { he: 'התעוררות והקשבה', ar: 'اليقظة والإصغاء', en: 'Awakening & Listening' },
    iconKey: 'horn',
    juniorQ: { he: 'למה תוקעים בשופר?', ar: 'لماذا يُنفخ في الشوفار؟', en: 'Why is the Shofar sounded?' },
    explorerQ: { he: 'כיצד מתחבר צליל השופר למושג „עצירה ותיקון”?', ar: 'كيف يرتبط صوت الشوفار بمفهوم التوقف والتصحيح؟', en: 'How does the Shofar connect to pausing and renewal?' },
    correctLabel: { he: 'להזכיר לנו לעצור, להקשיב ולפתוח דף נקי', ar: 'لتذكيرنا بالتوقف والإصغاء وفتح صفحة نقية', en: 'To pause, listen, and begin anew' },
    wrongLabel: { he: 'כדי להפריע לשכנים לישון', ar: 'لإزعاج الجيران', en: 'To disturb neighbors' },
  }),
  makeSymbolMission({
    id: 'judaism_torah',
    communityId: 'judaism',
    symbolOrder: 3,
    symbolName: { he: 'ספר תורה', ar: 'سفر التوراة', en: 'Torah Scroll' },
    publicMeaning: { he: 'סמל לזיכרון כתוב, לימוד מתמיד, צדק וערכים המועברים מדור לדור.', ar: 'رمز للذاكرة المكتوبة والتعلم المستمر والعدل عبر الأجيال.', en: 'Emblem of written memory, lifelong learning, and justice across generations.' },
    valueLabel: { he: 'לימוד וצדק', ar: 'التعلم والعدل', en: 'Learning & Justice' },
    iconKey: 'scroll',
    juniorQ: { he: 'מה לומדים מספר התורה?', ar: 'ماذا نتعلم من سفر التوراة؟', en: 'What does the Torah Scroll represent?' },
    explorerQ: { he: 'מדוע כתב יד משומר מהווה עוגן מוסרי וקהילתי?', ar: 'لماذا تمثل المخطوطات المحفوظة مرساة أخلاقية ومجتمعية؟', en: 'Why do preserved texts anchor community ethics?' },
    correctLabel: { he: 'זיכרון, לימוד, אחריות וכבוד לאדם', ar: 'الذاكرة والتعلم والمسؤولية وكرامة الإنسان', en: 'Memory, learning, responsibility & dignity' },
    wrongLabel: { he: 'התעלמות מסיפורי הדורות הקודמים', ar: 'تجاهل حكايات الأجيال السابقة', en: 'Ignoring past generations' },
  }),

  // Islam (3)
  makeSymbolMission({
    id: 'islam_crescent',
    communityId: 'islam',
    symbolOrder: 1,
    symbolName: { he: 'סהר וכוכב', ar: 'الهلال والنجمة', en: 'Crescent & Star' },
    publicMeaning: { he: 'סמל מסורתי המזוהה עם לוח השנה הירחי, התחדשות ואור בדרך.', ar: 'رمز تقليدي يرتبط بالتقويم القمري والتجدد ونور الطريق.', en: 'Traditional symbol linked with the lunar calendar, renewal, and guiding light.' },
    valueLabel: { he: 'התחדשות והכוונה', ar: 'التجدد والهداية', en: 'Renewal & Guidance' },
    iconKey: 'moon',
    juniorQ: { he: 'מה מסמלים הסהר והכוכב?', ar: 'ماذا يرمز الهلال والنجمة؟', en: 'What do the Crescent and Star symbolize?' },
    explorerQ: { he: 'מה משמעות התחדשות הזמן והאור בלוח השנה הירחי?', ar: 'ما معنى تجدد الزمن والنور في التقويم القمري؟', en: 'What does lunar renewal convey culturally?' },
    correctLabel: { he: 'התחלה חדשה, תקווה ואור המנחה בלילה', ar: 'بداية جديدة وأمل ونور يهدي في الليل', en: 'Renewal, hope, and guiding light' },
    wrongLabel: { he: 'הפסקה מוחלטת של תקווה', ar: 'انقطاع الأمل تماماً', en: 'Loss of hope' },
  }),
  makeSymbolMission({
    id: 'islam_mihrab',
    communityId: 'islam',
    symbolOrder: 2,
    symbolName: { he: 'מחראב ומנארת', ar: 'المحراب والمئذنة', en: 'Mihrab & Minaret' },
    publicMeaning: { he: 'אדריכלות המציינת כיוון משותף לתפילה, שקט, סדר וקריאה קהילתית.', ar: 'عمارة تدل على اتجاه مشترك للصلاة والسكينة والنظام.', en: 'Architectural forms marking shared direction, stillness, and communal rhythm.' },
    valueLabel: { he: 'סדר והתכוונות', ar: 'النظام والتأمل', en: 'Order & Focus' },
    iconKey: 'arch',
    juniorQ: { he: 'מה תפקיד המחראב והמנארת במסגד?', ar: 'ما دور المحراب والمئذنة؟', en: 'What is the purpose of the Mihrab and Minaret?' },
    explorerQ: { he: 'איך אדריכלות מאורגנת משרה שלווה וכיוון?', ar: 'كيف تبث العمارة المنظمة السكينة والوضوح؟', en: 'How does sacred architecture inspire calm focus?' },
    correctLabel: { he: 'כיוון לתפילה, סדר, שלווה וחיבור לקהילה', ar: 'اتجاه للصلاة ونظام وسكينة وتواصل جماعي', en: 'Direction, order, calm & community' },
    wrongLabel: { he: 'חוסר סדר ורעש', ar: 'فوضى وضجيج', en: 'Chaos and noise' },
  }),
  makeSymbolMission({
    id: 'islam_rug',
    communityId: 'islam',
    symbolOrder: 3,
    symbolName: { he: 'שטיח תפילה', ar: 'سجادة الصلاة', en: 'Prayer Rug' },
    publicMeaning: { he: 'מסמל מרחב אישי נקי, ענווה, עצירה במהלך היום וכבוד לרגע.', ar: 'ترمز لمساحة نقية والتواضع والتوقف خلال اليوم واحترام اللحظة.', en: 'Represents a clean personal space, humility, daily pause, and reverence.' },
    valueLabel: { he: 'ניקיון הלב וענווה', ar: 'نقاء القلب والتواضع', en: 'Purity & Humility' },
    iconKey: 'square',
    juniorQ: { he: 'מה מסמל שטיח התפילה?', ar: 'ماذا ترمز سجادة الصلاة؟', en: 'What does a prayer rug symbolize?' },
    explorerQ: { he: 'מדוע שמירה על פינה נקייה ושקטה מחזקת ריכוז וענווה?', ar: 'لماذا يعزز المكان النقي والهادئ التركيز والتواضع؟', en: 'How does a clean quiet space support humility and pause?' },
    correctLabel: { he: 'מקום נקי של שקט, ענווה וכוונה טובה', ar: 'مكان نقي للهدوء والتواضع والنية الطيبة', en: 'Clean space for calm, humility & good intent' },
    wrongLabel: { he: 'תחרות על רכוש', ar: 'التنافس على الممتلكات', en: 'Competition over wealth' },
  }),

  // Christianity (3)
  makeSymbolMission({
    id: 'christianity_cross',
    communityId: 'christianity',
    symbolOrder: 1,
    symbolName: { he: 'צלב', ar: 'الصليب', en: 'Cross' },
    publicMeaning: { he: 'הסמל המרכזי בנצרות המבטא חמלה, אהבת הזולת, סליחה והתחדשות.', ar: 'الرمز المركزي في المسيحية ويعبر عن الرحمة والمحبة والمسامحة.', en: 'Central Christian symbol expressing compassion, love of neighbor, forgiveness, and renewal.' },
    valueLabel: { he: 'חמלה וסליחה', ar: 'الرحمة والمسامحة', en: 'Compassion & Forgiveness' },
    iconKey: 'cross',
    juniorQ: { he: 'מה מסמל הצלב עבור נוצרים?', ar: 'ماذا يرمز الصليب عند المسيحيين؟', en: 'What does the Cross signify for Christians?' },
    explorerQ: { he: 'כיצד מחבר סמל הצלב בין כאב לבין חמלה ותקווה?', ar: 'كيف يربط رمز الصليب بين الألم والرحمة والرجاء؟', en: 'How does the Cross link memory with compassion and hope?' },
    correctLabel: { he: 'אהבת האדם, חמלה, סליחה ותקווה', ar: 'محبة الإنسان والرحمة والمسامحة والرجاء', en: 'Love, compassion, forgiveness & hope' },
    wrongLabel: { he: 'אדישות לזולת', ar: 'اللامبالاة تجاه الآخرين', en: 'Indifference toward others' },
  }),
  makeSymbolMission({
    id: 'christianity_ichthys',
    communityId: 'christianity',
    symbolOrder: 2,
    symbolName: { he: 'סמל הדג הקדום', ar: 'السمكة (إيخثوس)', en: 'Ichthys (Fish)' },
    publicMeaning: { he: 'סמל נוצרי עתיק של שייכות קהילתית, צניעות ואחווה בין מאמינים.', ar: 'رمز مسيحي قديم للانتماء المجتمعي والتواضع والأخوة.', en: 'Early Christian emblem of fellowship, quiet belonging, and humility.' },
    valueLabel: { he: 'שייכות ואחווה', ar: 'الانتماء والأخوة', en: 'Belonging & Fellowship' },
    iconKey: 'fish',
    juniorQ: { he: 'מה מסמל סמל הדג העתיק?', ar: 'ماذا يرمز رمز السمكة القديم؟', en: 'What does the early Fish symbol stand for?' },
    explorerQ: { he: 'איזה ערך של ערבות הדדית קהילתית מבטא סמל הדג הקדום?', ar: 'أي قيمة للتضامن المجتمعي يمثلها رمز السمكة؟', en: 'What communal solidarity does the Ichthys express?' },
    correctLabel: { he: 'שייכות שקטה, ידידות ושמירה על הקהילה', ar: 'الانتماء الهادئ والصداقة ورعاية المجتمع', en: 'Quiet belonging, friendship & care' },
    wrongLabel: { he: 'בדידות וריחוק', ar: 'العزلة والتباعد', en: 'Isolation and distance' },
  }),
  makeSymbolMission({
    id: 'christianity_dove',
    communityId: 'christianity',
    symbolOrder: 3,
    symbolName: { he: 'יונה וענף זית', ar: 'الحمامة وغصن الزيتون', en: 'Dove & Olive Branch' },
    publicMeaning: { he: 'סמל בין־תרבותי משותף לכל אדם של שלום, פיוס והתחלה מלאת תקווה.', ar: 'رمز إنساني عالمي للسلام والمصالحة وبداية مليئة بالأمل.', en: 'Universal symbol of peace, reconciliation, and hopeful new beginnings.' },
    valueLabel: { he: 'שלום ופיוס', ar: 'السلام والمصالحة', en: 'Peace & Reconciliation' },
    iconKey: 'dove',
    juniorQ: { he: 'מה מביאה היונה עם ענף הזית?', ar: 'ماذا تحمل الحمامة مع غصن الزيتون؟', en: 'What message does the dove bring?' },
    explorerQ: { he: 'מדוע סמלים חוצי־דתות מקלים על בניית שיח משותף?', ar: 'لماذا تسهّل الرموز المشتركة بناء الحوار؟', en: 'Why do shared symbols help bridge communities?' },
    correctLabel: { he: 'שלום, פיוס והקשבה הדדית', ar: 'السلام والمصالحة والإصغاء المتبادل', en: 'Peace, reconciliation & mutual care' },
    wrongLabel: { he: 'פחד וחשדנות', ar: 'الخوف والارتياب', en: 'Fear and suspicion' },
  }),

  // Druze (3 — strictly public & respectful)
  makeSymbolMission({
    id: 'druze_flag',
    communityId: 'druze',
    symbolOrder: 1,
    symbolName: { he: 'דגל חמשת הצבעים', ar: 'علم الألوان الخمسة', en: 'Five-Color Flag' },
    publicMeaning: { he: 'סמל ציבורי של הזהות והערבות הדרוזית (ירוק, אדום, צהוב, כחול ולבן) — ללא חשיפה של פרשנויות דתיות סגורות.', ar: 'رمز عام للهوية والتكافل الدرزي دون الخوض في تفسيرات دينية خاصة.', en: 'Public emblem of Druze identity and solidarity (green, red, yellow, blue, white), presented without exposing closed doctrine.' },
    valueLabel: { he: 'זהות וערבות הדדית', ar: 'الهوية والتكافل', en: 'Identity & Solidarity' },
    iconKey: 'flag',
    juniorQ: { he: 'איך מציגים בכבוד את דגל חמשת הצבעים של העדה הדרוזית?', ar: 'كيف نعرض علم الألوان الخمسة باحترام؟', en: 'How do we honor the Druze five-color flag respectfully?' },
    explorerQ: { he: 'מה מבדיל בין הצגה ציבורית מכבדת לחדירה לפרטיות דתית?', ar: 'ما الفرق بين العرض العام المحترم والتطفل على الخصوصية الدينية؟', en: 'What separates respectful public literacy from prying into closed doctrine?' },
    correctLabel: { he: 'כסמל ציבורי של זהות, כבוד וערבות — בלי לנסות לחשוף סודות', ar: 'كرَمز عام للهوية والاحترام والتكافل دون التطفل على الأسرار', en: 'As a public emblem of identity & solidarity without prying into secrets' },
    wrongLabel: { he: 'לנסות לנחש סודות דתיים סגורים', ar: 'محاولة تخمين الأسرار الدينية المغلقة', en: 'Guessing closed religious secrets' },
  }),
  makeSymbolMission({
    id: 'druze_olive_tree',
    communityId: 'druze',
    symbolOrder: 2,
    symbolName: { he: 'עץ הזית', ar: 'شجرة الزيتون', en: 'Olive Tree' },
    publicMeaning: { he: 'עץ הגליל העתיק המסמל שורשים עמוקים, קיימות, סבלנות ושלום.', ar: 'شجرة الجليل العريقة التي ترمز للجذور العميقة والاستدامة والصبر والسلام.', en: 'Ancient Galilean tree symbolizing deep roots, sustainability, patience, and peace.' },
    valueLabel: { he: 'שורשים וקיימות', ar: 'الجذور والاستدامة', en: 'Roots & Endurance' },
    iconKey: 'tree',
    juniorQ: { he: 'מה מסמל עץ הזית בגליל?', ar: 'ماذا ترمز شجرة الزيتون في الجليل؟', en: 'What does the Galilean olive tree symbolize?' },
    explorerQ: { he: 'איזה קשר יש בין עץ עתיק לברית בין דורות?', ar: 'ما العلاقة بين الشجرة العريقة والميثاق بين الأجيال؟', en: 'How does an ancient tree reflect covenant across generations?' },
    correctLabel: { he: 'שורשים חזקים, סבלנות, חיים ושלום', ar: 'جذور راسخة وصبر وحياة وسلام', en: 'Deep roots, patience, life & peace' },
    wrongLabel: { he: 'נטישת האדמה והקהילה', ar: 'هجر الأرض والمجتمع', en: 'Abandoning land and community' },
  }),
  makeSymbolMission({
    id: 'druze_turban_robe',
    communityId: 'druze',
    symbolOrder: 3,
    symbolName: { he: 'מצנפת וגלימה מסורתית', ar: 'العمامة والزي التقليدي', en: 'Traditional Turban & Robe' },
    publicMeaning: { he: 'ביטוי פומבי של צניעות, איפוק, ענווה וכבוד למילה ולמסורת.', ar: 'تعبير عام عن الاحتشام والرصانة والتواضع واحترام الكلمة والتراث.', en: 'Public expression of modesty, restraint, humility, and dignity.' },
    valueLabel: { he: 'צניעות וכבוד', ar: 'الاحتشام والوقار', en: 'Modesty & Dignity' },
    iconKey: 'shield',
    juniorQ: { he: 'מה מבטא הלבוש המסורתי המכובד?', ar: 'ماذا يعكس الزي التقليدي الوقور؟', en: 'What does dignified traditional attire express?' },
    explorerQ: { he: 'איך מראה חיצוני צנוע מתקשר לאיפוק ולכבוד כלפי הזולת?', ar: 'كيف يرتبط اللباس المحتشم بضبط النفس واحترام الآخر؟', en: 'How does modest attire express restraint and honor?' },
    correctLabel: { he: 'צניעות, ענווה, איפוק וכבוד הדדי', ar: 'الاحتشام والتواضع والرصانة والاحترام', en: 'Modesty, humility, restraint & honor' },
    wrongLabel: { he: 'התנשאות והתרברבות', ar: 'التعالي والتفاخر', en: 'Boasting and pride' },
  }),

  // Bedouin (3)
  makeSymbolMission({
    id: 'bedouin_dallah',
    communityId: 'bedouin',
    symbolOrder: 1,
    symbolName: { he: 'דאלת הקפה והפנג׳אן', ar: 'دلة القهوة والفنجان', en: 'Coffee Dallah & Finjan' },
    publicMeaning: { he: 'סמל מוכר ואהוב להכנסת אורחים נדיבה, פתיחת שיח וכבוד לכל עובר אורח.', ar: 'رمز أصيل لكرم الضيافة وفتح الحوار وإكرام كل عابر سبيل.', en: 'Iconic emblem of generous hospitality, welcome, and respectful conversation.' },
    valueLabel: { he: 'הכנסת אורחים', ar: 'كرم الضيافة', en: 'Hospitality' },
    iconKey: 'coffee',
    juniorQ: { he: 'מה עושים עם דאלת הקפה והפנג׳אן?', ar: 'ما معنى تقديم القهوة بالدلة والفنجان؟', en: 'What does serving coffee from the Dallah express?' },
    explorerQ: { he: 'כיצד טקס הקפה בונה אמון עוד לפני תחילת שיחה?', ar: 'كيف يبني طقس القهوة الثقة قبل بدء الحديث؟', en: 'How does the coffee ritual build trust before dialogue begins?' },
    correctLabel: { he: 'מקבלים אורחים בחום ובכבוד', ar: 'استقبال الضيوف بدفء واحترام', en: 'Welcoming guests with warmth and honor' },
    wrongLabel: { he: 'סוגרים את האוהל בפני זרים', ar: 'إغلاق الخيمة أمام الضيوف', en: 'Closing the tent to visitors' },
  }),
  makeSymbolMission({
    id: 'bedouin_tent',
    communityId: 'bedouin',
    symbolOrder: 2,
    symbolName: { he: 'אוהל האירוח (בית שער)', ar: 'بيت الشعر (خيمة الضيافة)', en: 'Hospitality Tent (Beit Sha’ar)' },
    publicMeaning: { he: 'מבנה מדברי מסורתי הפתוח אל הרוח ואל האורח — חוק חיים של עזרה הדדית.', ar: 'مسكن صحراوي تقليدي مفتوح للضيف — قانون حياة للتكافل.', en: 'Traditional desert dwelling open to travelers, embodying mutual aid.' },
    valueLabel: { he: 'שיתוף ופתיחות', ar: 'المشاركة والانفتاح', en: 'Openness & Mutual Aid' },
    iconKey: 'tent',
    juniorQ: { he: 'למה אוהל האירוח במדבר נשאר פתוח?', ar: 'لماذا تبقى خيمة الضيافة مفتوحة؟', en: 'Why is the desert hospitality tent kept open?' },
    explorerQ: { he: 'איזה עיקרון אזרחי אפשר ללמוד מ„בית שער”?', ar: 'أي مبدأ مدني نتعلمه من بيت الشعر؟', en: 'What civic lesson lives in the Beit Sha’ar?' },
    correctLabel: { he: 'לסייע לכל עובר אורח ולארח ברוחב לב', ar: 'مساعدة كل عابر سبيل وإكرامه بسخاء', en: 'Aiding travelers and welcoming generously' },
    wrongLabel: { he: 'להסתיר מים מעוברי אורח', ar: 'إخفاء الماء عن المسافرين', en: 'Hiding water from travelers' },
  }),
  makeSymbolMission({
    id: 'bedouin_rababa',
    communityId: 'bedouin',
    symbolOrder: 3,
    symbolName: { he: 'ריבאבה', ar: 'الربابة', en: 'Rababa' },
    publicMeaning: { he: 'כלי מיתר מסורתי המלווה שירה בעל פה, זיכרון קהילתי וסיפורי המדבר.', ar: 'آلة وترية تقليدية ترافق الشعر الشفهي وذاكرة الصحراء.', en: 'Traditional string instrument accompanying oral poetry and desert stories.' },
    valueLabel: { he: 'זיכרון וסיפור', ar: 'الذاكرة والحكاية', en: 'Storytelling & Memory' },
    iconKey: 'music',
    juniorQ: { he: 'מה מלווה נגינת הריבאבה?', ar: 'ماذا يرافق عزف الربابة؟', en: 'What does the Rababa accompany?' },
    explorerQ: { he: 'מדוע שירה בעל פה ונגינה חשובות לשימור קהילה?', ar: 'لماذا يهم الشعر الشفهي والموسيقى في حفظ التراث؟', en: 'Why do oral poetry and music preserve communal identity?' },
    correctLabel: { he: 'שירה בעל פה, זיכרון ומורשת משותפת', ar: 'الشعر الشفهي والذاكرة والتراث المشترك', en: 'Oral poetry, memory & shared heritage' },
    wrongLabel: { he: 'שכחת סיפור הדורות המשפחתי', ar: 'نسيان تاريخ العائلة', en: 'Forgetting family history' },
  }),

  // Circassian (3)
  makeSymbolMission({
    id: 'circassian_flag',
    communityId: 'circassian',
    symbolOrder: 1,
    symbolName: { he: 'דגל הצ׳רקסיה (12 כוכבים ו־3 חצים)', ar: 'العلم الشركسي (12 نجمة و3 سهام)', en: 'Circassian Flag (12 Stars & 3 Arrows)' },
    publicMeaning: { he: 'הדגל מ־1838 מבטא את איחוד 12 השבטים ושלושת החצים המוצלבים כסמל לאחווה ושלום.', ar: 'يعبّر علم عام 1838 عن وحدة القبائل الاثنتي عشرة والأخوة والسلام.', en: 'The 1838 flag unites 12 stars representing historic tribes and 3 crossed arrows symbolizing kinship and peace.' },
    valueLabel: { he: 'אחדות ואחווה', ar: 'الوحدة والأخوة', en: 'Unity & Kinship' },
    iconKey: 'star',
    juniorQ: { he: 'מה מסמלים 12 הכוכבים בדגל הצ׳רקסי?', ar: 'ماذا ترمز النجوم الـ12 في العلم الشركسي؟', en: 'What do the 12 stars represent on the Circassian flag?' },
    explorerQ: { he: 'איך דגל אחד מאחד שבטים וזיכרון גלילי־קווקזי?', ar: 'كيف يوحد علم واحد الذاكرة والقبائل؟', en: 'How does one flag unite distinct tribes and living heritage?' },
    correctLabel: { he: 'איחוד 12 השבטים ושיתוף פעולה בשלום', ar: 'وحدة القبائل الـ12 والتعاون بسلام', en: 'Unity of 12 tribes & peaceful kinship' },
    wrongLabel: { he: 'מחלוקת מתמדת', ar: 'خلاف دائم', en: 'Constant division' },
  }),
  makeSymbolMission({
    id: 'circassian_chokha',
    communityId: 'circassian',
    symbolOrder: 2,
    symbolName: { he: 'הצ׳רקסקה (צ׳וחה)', ar: 'الزي الشركسي التقليدي', en: 'Chokha / Circasska' },
    publicMeaning: { he: 'הלבוש המסורתי המזוהה עם יציבה מכובדת, אומנות תפירה וריקוד המורשת.', ar: 'الزي التقليدي الذي يعبر عن الوقار والفن والرقص التراثي.', en: 'Classic tailored traditional garment expressing dignity, craft, and heritage dance.' },
    valueLabel: { he: 'מכובדות ומורשת', ar: 'الوقار والتراث', en: 'Dignity & Craft' },
    iconKey: 'feather',
    juniorQ: { he: 'מתי לובשים בגאווה את הצ׳רקסקה?', ar: 'متى يُرتدى الزي الشركسي بفخر؟', en: 'When is the Chokha worn with pride?' },
    explorerQ: { he: 'איך לבוש מסורתי מחזק גאוות שייכות בכפר כמא ובריחאניה?', ar: 'كيف يعزز الزي التراثي الانتماء في كفر كما والريحانية؟', en: 'How does heritage dress strengthen belonging in Kfar Kama and Rehaniya?' },
    correctLabel: { he: 'בחגיגות, בריקודי מורשת ובאירועים קהילתיים', ar: 'في الأعياد والرقص التراثي والمناسبات المجتمعية', en: 'Celebrations, heritage dances & community events' },
    wrongLabel: { he: 'כדי לשכוח את התרבות', ar: 'لنسيان الثقافة', en: 'To forget one’s culture' },
  }),
  makeSymbolMission({
    id: 'circassian_khabze',
    communityId: 'circassian',
    symbolOrder: 3,
    symbolName: { he: 'כללי הכבוד של האדיגה חאבזה', ar: 'قانون الأديغة خابزة', en: 'Adyghe Khabze Code' },
    publicMeaning: { he: 'כללי מוסר והתנהגות מסורתיים המלמדים כבוד למבוגרים, איפוק, עמידה במילה והכנסת אורחים.', ar: 'مدونة أخلاقية تقليدية تعلم احترام الكبار وضبط النفس والوفاء بالكلمة.', en: 'Traditional ethical code teaching reverence for elders, restraint, honoring one’s word, and hospitality.' },
    valueLabel: { he: 'איפוק וכבוד למילה', ar: 'ضبط النفس واحترام الكلمة', en: 'Restraint & Honor' },
    iconKey: 'compass',
    juniorQ: { he: 'מה מלמדים כללי הכבוד של ה„חאבזה”?', ar: 'ماذا يعلّم قانون «الخابزة»؟', en: 'What does the Khabze code teach?' },
    explorerQ: { he: 'כיצד ערכי האיפוק והכבוד למילה תורמים גם לדיון בן־זמננו?', ar: 'كيف تسهم قيم ضبط النفس واحترام الكلمة في الحوار المعاصر؟', en: 'How do restraint and honoring one’s word strengthen modern dialogue?' },
    correctLabel: { he: 'כבוד לקשישים, איפוק, אמת ואדיבות', ar: 'احترام الكبار وضبط النفس والصدق واللطف', en: 'Respect for elders, restraint, truth & grace' },
    wrongLabel: { he: 'חוסר סבלנות וזלזול', ar: 'نفاد الصبر وعدم الاحترام', en: 'Impatience and disrespect' },
  }),

  // Bahá'í (3)
  makeSymbolMission({
    id: 'bahai_nine_star',
    communityId: 'bahai',
    symbolOrder: 1,
    symbolName: { he: 'כוכב תשעת הקודקודים', ar: 'النجمة التساعية', en: 'Nine-Pointed Star' },
    publicMeaning: { he: 'המספר 9 מייצג שלמות, פתיחות ואחדות האנושות מעל הבדלי גבול ומוצא.', ar: 'يمثل الرقم 9 الكمال والانفتاح ووحدة الإنسانية.', en: 'The number nine signifies wholeness, openness, and the unity of humanity.' },
    valueLabel: { he: 'אחדות האנושות', ar: 'وحدة الإنسانية', en: 'Unity of Humanity' },
    iconKey: 'sparkles',
    juniorQ: { he: 'מה מסמל כוכב תשעת הקודקודים?', ar: 'ماذا ترمز النجمة التساعية؟', en: 'What does the nine-pointed star symbolize?' },
    explorerQ: { he: 'כיצד דימוי השלמות מחזק תפיסה של „גן אחד, פרחים רבים”?', ar: 'كيف يعزز رمز الكمال فكرة «حديقة واحدة وأزهار متعددة»؟', en: 'How does wholeness reflect the “one garden, many flowers” ideal?' },
    correctLabel: { he: 'שלמות ואחדות האנושות בתוך גיוון', ar: 'الكمال ووحدة الإنسانية في التنوع', en: 'Wholeness & unity in diversity' },
    wrongLabel: { he: 'ריחוק בין עמים', ar: 'التباعد بين الشعوب', en: 'Separation between peoples' },
  }),
  makeSymbolMission({
    id: 'bahai_ringstone',
    communityId: 'bahai',
    symbolOrder: 2,
    symbolName: { he: 'סמל ה„בהא” (הטבעת)', ar: 'رمز البهاء (الخاتم)', en: 'Baha Ringstone Symbol' },
    publicMeaning: { he: 'עיצוב כתב אמנותי מאוזן המסמל חיבור מתמיד בין שמים, ערכים ואנושות.', ar: 'تصميم خطي متناغم يرمز إلى الترابط بين القيم والإنسانية.', en: 'Calligraphic emblem reflecting harmony and connection across values and humanity.' },
    valueLabel: { he: 'איזון וחיבור', ar: 'التناغم والترابط', en: 'Harmony & Connection' },
    iconKey: 'circle',
    juniorQ: { he: 'מה מזכיר סמל הטבעת?', ar: 'بماذا يذكرنا رمز الخاتم؟', en: 'What does the Ringstone symbol recall?' },
    explorerQ: { he: 'איזה איזון חזותי ורעיוני בא לידי ביטוי בשלוש הקומות?', ar: 'أي توازن بصري وفكري يظهر في الخطوط المترابطة؟', en: 'What balance is conveyed by its linked calligraphic tiers?' },
    correctLabel: { he: 'קשר, איזון והשתלבות בין ערכים לאנשים', ar: 'الترابط والتوازن والتناغم بين القيم والناس', en: 'Link, balance & harmony of values and people' },
    wrongLabel: { he: 'נתק ופירוק', ar: 'القطيعة والتفكك', en: 'Disconnection' },
  }),
  makeSymbolMission({
    id: 'bahai_gardens',
    communityId: 'bahai',
    symbolOrder: 3,
    symbolName: { he: 'הגנים הבהאיים והמקדש', ar: 'الحدائق البهائية والمقام', en: 'Bahá’í Gardens & Shrine' },
    publicMeaning: { he: 'מרכזי שלווה, איזון שווה ואדריכלות גנים בחיפה ובעכו המזמינים התבוננות שקטה.', ar: 'مساحات للسكينة والتناظر في حيفا وعكا تدعو للتأمل الهادئ.', en: 'Terraced gardens of symmetry and serenity in Haifa and Acre inviting quiet reflection.' },
    valueLabel: { he: 'שקט ויופי משותף', ar: 'السكينة والجمال المشترك', en: 'Stillness & Shared Beauty' },
    iconKey: 'flower',
    juniorQ: { he: 'איזה הרגל חשוב כשמבקרים בגנים הבהאיים?', ar: 'أي عادة مهمة عند زيارة الحدائق البهائية؟', en: 'What habit matters when visiting the Bahá’í Gardens?' },
    explorerQ: { he: 'מדוע שמירה על שקט ואיזון שווה משמשת שיעור בהתבוננות?', ar: 'لماذا يشكل الهدوء والتناظر درساً في التأمل؟', en: 'Why do stillness and symmetry teach reflective citizenship?' },
    correctLabel: { he: 'שקט, לבוש מכבד ושמירה על יופי הגנים', ar: 'الهدوء واللباس المحتشم وحماية جمال الحدائق', en: 'Quiet, modest attire & caring for the gardens' },
    wrongLabel: { he: 'ריצה ורעש חזק על הדשא', ar: 'الركض والضوضاء داخل الحدائق', en: 'Running loudly across the beds' },
  }),
];

/**
 * 7 Hall Representatives positioned at equal radius R = 5.4m inside the domed Hall (0,0,0)
 */
export interface HallRepPlacement {
  communityId: CommunityId;
  angleRad: number;
  x: number;
  z: number;
  primaryColor: number;
  accentColor: number;
  skinTone: number;
}

const HALL_ORDER: Array<{
  communityId: CommunityId;
  primaryColor: number;
  accentColor: number;
  skinTone: number;
}> = [
  { communityId: 'judaism', primaryColor: 0xe6dcc7, accentColor: 0xd4a843, skinTone: 0xe8c4a0 },
  { communityId: 'islam', primaryColor: 0x2e8b8b, accentColor: 0xd4a843, skinTone: 0xd9ad86 },
  { communityId: 'christianity', primaryColor: 0x7c3b4c, accentColor: 0xe9e1d4, skinTone: 0xe6bfa0 },
  { communityId: 'druze', primaryColor: 0x2f4d3b, accentColor: 0xf4f1ea, skinTone: 0xdcb48e },
  { communityId: 'bedouin', primaryColor: 0x9c5a2d, accentColor: 0xd9a760, skinTone: 0xc9966b },
  { communityId: 'circassian', primaryColor: 0x2c4257, accentColor: 0xcbd5e1, skinTone: 0xebcbb0 },
  { communityId: 'bahai', primaryColor: 0xd8dce8, accentColor: 0x6a6e9e, skinTone: 0xdcb692 },
];

export const HALL_REP_PLACEMENTS: HallRepPlacement[] = HALL_ORDER.map((item, idx) => {
  const angleRad = (idx / HALL_ORDER.length) * Math.PI * 2 - Math.PI / 2;
  const r = 5.3;
  return {
    ...item,
    angleRad,
    x: Number((Math.cos(angleRad) * r).toFixed(2)),
    z: Number((Math.sin(angleRad) * r).toFixed(2)),
  };
});

/**
 * 9 Compendium 3D NPCs placed around the 3 new sanctuaries (3 Islam, 3 Christianity, 3 Druze)
 * so every faith is visually represented in the 3D world alongside the 10 biblical Temple figures!
 */
export interface SanctuaryNpcPlacement {
  characterId: string;
  communityId: 'judaism' | 'islam' | 'christianity' | 'druze';
  stationId: StationId;
  x: number;
  z: number;
  faceX: number;
  faceZ: number;
  robeColor: number;
  accentColor: number;
  skinTone: number;
  headwear:
    | 'turban'
    | 'scarf'
    | 'mitre'
    | 'white_kufiya'
    | 'hood'
    | 'armenian_hood'
    | 'tallit_cap'
    | 'kufi_cap'
    | 'headwrap';
  prop:
    | 'lantern'
    | 'scroll'
    | 'staff'
    | 'tray'
    | 'tablets'
    | 'book'
    | 'candle'
    | 'cross_staff'
    | 'none';
}

export const SANCTUARY_NPC_PLACEMENTS: SanctuaryNpcPlacement[] = [
  // Islam — around Dome of the Rock (-30, 0, 0)
  {
    characterId: 'isl_ibn_al_haytham',
    communityId: 'islam',
    stationId: 'dome_of_the_rock',
    x: -23.5,
    z: -3.2,
    faceX: -12,
    faceZ: 0,
    robeColor: 0x1e6f73,
    accentColor: 0xd4a843,
    skinTone: 0xd5a47d,
    headwear: 'turban',
    prop: 'scroll',
  },
  {
    characterId: 'isl_rabia',
    communityId: 'islam',
    stationId: 'dome_of_the_rock',
    x: -22.2,
    z: 0.4,
    faceX: -10,
    faceZ: 0,
    robeColor: 0xe6dfd1,
    accentColor: 0x2e8b8b,
    skinTone: 0xdab08b,
    headwear: 'scarf',
    prop: 'lantern',
  },
  {
    characterId: 'isl_calligrapher',
    communityId: 'islam',
    stationId: 'dome_of_the_rock',
    x: -23.8,
    z: 3.4,
    faceX: -12,
    faceZ: 2,
    robeColor: 0x255d66,
    accentColor: 0xc99c3c,
    skinTone: 0xcf9f78,
    headwear: 'turban',
    prop: 'scroll',
  },

  // Christianity — around Church of the Holy Sepulchre (30, 0, 0)
  {
    characterId: 'chr_helena',
    communityId: 'christianity',
    stationId: 'church_of_the_holy_sepulchre',
    x: 23.4,
    z: -3.2,
    faceX: 12,
    faceZ: 0,
    robeColor: 0x8c3c4f,
    accentColor: 0xe2c782,
    skinTone: 0xe5be9b,
    headwear: 'scarf',
    prop: 'scroll',
  },
  {
    characterId: 'chr_patriarch',
    communityId: 'christianity',
    stationId: 'church_of_the_holy_sepulchre',
    x: 22.1,
    z: 0.2,
    faceX: 10,
    faceZ: 0,
    robeColor: 0x2c2430,
    accentColor: 0x9b3e52,
    skinTone: 0xe0b794,
    headwear: 'mitre',
    prop: 'staff',
  },
  {
    characterId: 'chr_candle_keeper',
    communityId: 'christianity',
    stationId: 'church_of_the_holy_sepulchre',
    x: 23.6,
    z: 3.4,
    faceX: 12,
    faceZ: 2,
    robeColor: 0x5c3a31,
    accentColor: 0xd4a843,
    skinTone: 0xdfb793,
    headwear: 'hood',
    prop: 'lantern',
  },

  // Druze — around Maqam Nabi Shu'ayb (0, 0, 30)
  {
    characterId: 'drz_sheikh_amin_tarif',
    communityId: 'druze',
    stationId: 'nabi_shuayb_covenant',
    x: -3.2,
    z: 22.8,
    faceX: 0,
    faceZ: 12,
    robeColor: 0x202724,
    accentColor: 0xf4f1ea,
    skinTone: 0xd8b08a,
    headwear: 'white_kufiya',
    prop: 'staff',
  },
  {
    characterId: 'drz_diwan_host',
    communityId: 'druze',
    stationId: 'nabi_shuayb_covenant',
    x: 0.2,
    z: 21.8,
    faceX: 0,
    faceZ: 10,
    robeColor: 0x3b6047,
    accentColor: 0xf1eee6,
    skinTone: 0xdcb48f,
    headwear: 'white_kufiya',
    prop: 'tray',
  },
  {
    characterId: 'drz_embroidery_artist',
    communityId: 'druze',
    stationId: 'nabi_shuayb_covenant',
    x: 3.4,
    z: 23.0,
    faceX: 2,
    faceZ: 12,
    robeColor: 0x4e7a5b,
    accentColor: 0xe6c77a,
    skinTone: 0xe1ba97,
    headwear: 'scarf',
    prop: 'none',
  },
];

export function getSubStationsForStation(stationId: StationId): SanctuarySubStation[] {
  return SANCTUARY_SUB_STATIONS.filter((s) => s.stationId === stationId).sort(
    (a, b) => a.order - b.order,
  );
}

export function getSymbolMissionsForCommunity(
  communityId: CommunityId,
): CommunitySymbolMission[] {
  return COMMUNITY_SYMBOL_MISSIONS.filter((m) => m.communityId === communityId).sort(
    (a, b) => a.symbolOrder - b.symbolOrder,
  );
}
