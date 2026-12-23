import type { AgeTier, EnglishCefrLevel, LanguageCode, LocalizedText } from '../types';
import { resolveLocalizedText } from './englishCefr';

export type CefrVariantMap = Record<EnglishCefrLevel, string>;

/**
 * Centralized CEFR-graded English overlay (A1 / A2 / B1 / B2 / C1) keyed by the
 * base English string (`entry.en`). Preserves all historical facts, sacred
 * framing, and strict Druze public-only ethics at every reading level.
 *
 * Register guide:
 * - A1 (Beginner): very short phrases, basic everyday words.
 * - A2 (Elementary): short concrete sentences, high-frequency vocabulary.
 * - B1 (Intermediate): clear connected explanations, everyday academic terms.
 * - B2 (Upper-Intermediate): historical/architectural nuance, comparison, ethics.
 * - C1 (Advanced): precise academic/interfaith register, subtle distinctions.
 */
export const ENGLISH_CEFR_OVERLAY: Record<string, CefrVariantMap> = {
  // === Core UI ===
  'Light of Nations: Fabric of Light & Four Sanctuaries': {
    A1: 'Light of Nations: Four Places',
    A2: 'Light of Nations: Four Special Places',
    B1: 'Light of Nations: Fabric of Light & Four Sanctuaries',
    B2: 'Light of Nations: The Fabric of Light & Four Shared Sanctuaries',
    C1: 'Light of Nations: Interfaith Heritage Across the Fabric of Light',
  },
  'A 3D journey through sacred places, stories, figures, and communities — at your own pace': {
    A1: 'See nice places and hear stories. Go slow.',
    A2: 'Walk through special places and hear stories. Go at your own speed.',
    B1: 'A 3D journey through sacred places, stories, figures, and communities — at your own pace.',
    B2: 'An interactive 3D exploration of heritage sites, narratives, and living communities at a self-directed pace.',
    C1: 'A self-paced, embodied 3D learning environment exploring sacred geography, civic memory, and intercommunal dialogue.',
  },
  'Start the Journey': {
    A1: 'Start',
    A2: 'Start Now',
    B1: 'Start the Journey',
    B2: 'Begin the Exploration',
    C1: 'Enter the Environment',
  },
  'Return to 3D World': {
    A1: 'Back to World',
    A2: 'Go Back to 3D World',
    B1: 'Return to 3D World',
    B2: 'Return to the 3D Space',
    C1: 'Resume Spatial Exploration',
  },
  'Complete at least 3 stations (with RespectCheck) to unlock the Unity Gate': {
    A1: 'Do 3 places and the respect check. Open the gate.',
    A2: 'Finish 3 places and the respect quiz to open the gate.',
    B1: 'Complete at least 3 stations (with RespectCheck) to unlock the Unity Gate.',
    B2: 'Complete a minimum of 3 sanctuaries and the Respect Check to unlock the Unity Gate.',
    C1: 'Fulfill at least three sanctuary encounters alongside the applied Respect Check to access the Integration Gate.',
  },

  // === Welcome Card 1: dual_purpose ===
  'Begin the Journey · Places, Stories & Calm': {
    A1: 'Start · Places & Stories',
    A2: 'Start · Places & Stories',
    B1: 'Begin the Journey · Places, Stories & Calm',
    B2: 'Orientation · Heritage, Narrative & Presence',
    C1: 'Pedagogical Framing · Heritage & Embodied Inquiry',
  },
  'Meet Communities, Listen & Breathe Gently': {
    A1: 'Meet, Listen & Breathe',
    A2: 'Meet People, Listen & Breathe',
    B1: 'Meet Communities, Listen & Breathe Gently',
    B2: 'Encountering Communities Through Attentive Listening',
    C1: 'Dialogic Encounter, Attentive Presence & Somatic Grounding',
  },
  'In Light of Nations you explore iconic places, meet figures from diverse communities, hear short stories, and pause for calm breathing — at your own pace with no pressure.': {
    A1: 'Walk and meet new friends. Hear short stories. Breathe slow. Have fun.',
    A2: 'You walk to special places and meet people from many groups. You listen to short stories and breathe slowly. There is no rush.',
    B1: 'In Light of Nations you explore iconic places, meet figures from diverse communities, hear short stories, and pause for calm breathing — at your own pace with no pressure.',
    B2: 'In Light of Nations, you navigate landmark sites, engage with diverse community representatives, reflect on concise narratives, and practice calm breathing without time pressure.',
    C1: 'Light of Nations pairs spatial exploration of contested heritage sites with short community narratives and opt-in somatic regulation—fostering reflective pacing free of punitive grading.',
  },

  // === Welcome Card 2: respect_and_mosaic ===
  '4 Sites · Hall of Communities · 10 Traditions': {
    A1: '4 Places · 1 Hall · 10 Groups',
    A2: '4 Places · Hall · 10 Groups',
    B1: '4 Sites · Hall of Communities · 10 Traditions',
    B2: '4 Sanctuaries · Central Hall · 10 Heritage Streams',
    C1: 'Spatial Axis · 4 Sanctuaries · 10 Historical Communities',
  },
  'Exploring Places & the Scroll of Time': {
    A1: 'Places & Time',
    A2: 'Places & the Time Scroll',
    B1: 'Exploring Places & the Scroll of Time',
    B2: 'Navigating Sacred Sites & the Historical Timeline',
    C1: 'Sacred Topography & Diachronic Scroll of Ten Communities',
  },
  'Four landmarks surround the Hall of Communities, and inside waits the Scroll of Time across 10 communities. Approach every encounter with curiosity and respect — nothing is forced, and every step counts.': {
    A1: 'Four places are around the Hall. Inside are 10 groups. Be kind and say hello. Every step is good.',
    A2: 'Four main places stand around the Hall. Inside is a time scroll about 10 groups. Be kind and curious. Every small step is good.',
    B1: 'Four landmarks surround the Hall of Communities, and inside waits the Scroll of Time across 10 communities. Approach every encounter with curiosity and respect — nothing is forced, and every step counts.',
    B2: 'Four sanctuaries encircle the Hall of Communities, which houses a horizontal timeline spanning ten traditions. Approach each stop with curiosity and respect; every chosen step contributes to your journey.',
    C1: 'Four inward-facing sanctuaries anchor the central Hall of Communities, housing a chronological scroll across ten communities. Every voluntary engagement affirms inquiry without coercion or penalty.',
  },

  // === Welcome Card 3: embodied_levels ===
  'Choose Your Pace · No Penalties': {
    A1: 'Go Slow · No Wrong',
    A2: 'Your Speed · No Wrong Answers',
    B1: 'Choose Your Pace · No Penalties',
    B2: 'Self-Directed Pace · Zero-Penalty Learning',
    C1: 'Opt-In Agency · Non-Punitive Assessment',
  },
  'Short Practices, Personal Journal & Certificate': {
    A1: 'Exercises, Notes & Card',
    A2: 'Short Exercises, Journal & Certificate',
    B1: 'Short Practices, Personal Journal & Certificate',
    B2: 'Embodied Practices, Reflection Journal & Ambassador Certificate',
    C1: 'Somatic Micro-Practices, Reflective Log & Ambassador Credential',
  },
  'Inside the tour hub await calming practices, missions, sources, figures, and dialogue cards. Save even one word or sentence in your journal to print your Light of Nations certificate.': {
    A1: 'Here are games, pictures, and stories. Write one word in your book. Print your card!',
    A2: 'In the hub you find calm exercises, tasks, pictures, and stories. Write one word or one sentence in your journal. Then you can print your certificate.',
    B1: 'Inside the tour hub await calming practices, missions, sources, figures, and dialogue cards. Save even one word or sentence in your journal to print your Light of Nations certificate.',
    B2: 'The unified hub gathers breathing exercises, optional missions, primary sources, biographies, and dialogue prompts. Recording even a brief reflection unlocks your printable Light of Nations certificate.',
    C1: 'The unified hub integrates somatic micro-practices, tiered inquiry tasks, curated sources, biographies, and dialogue cards. Even a single reflective entry prepares a printable ambassador certificate.',
  },

  // === Welcome Card 4: guided_tour_progress ===
  'Free Choice · Clear Tracking': {
    A1: 'Pick Any Place',
    A2: 'Free Choice · Easy Map',
    B1: 'Free Choice · Clear Tracking',
    B2: 'Learner Autonomy · Visible Progress',
    C1: 'Self-Directed Navigation · Transparent Wayfinding',
  },
  'Guided Tour & Progress Bar': {
    A1: 'Guide & Map Bar',
    A2: 'Guide & Progress Bar',
    B1: 'Guided Tour & Progress Bar',
    B2: 'Guided Tour Companion & Progress Rail',
    C1: 'Guided Tour Architecture & Persistent Progress Rail',
  },
  'A vertical progress bar along the edge shows the sanctuaries, virtue stops, and the Final Gate — so you always see where you are and what is completed. Click any stop to jump straight there, open the Guided Tour (or press G) for the companion guide, and collapse the bar anytime to explore freely.': {
    A1: 'The side bar shows all places. Click a place to go there. Press G for the guide.',
    A2: 'A bar on the side shows all stops and what is done. Click any stop to go there fast. Press G to open the guide, or hide the bar to walk freely.',
    B1: 'A vertical progress bar along the edge shows the sanctuaries, virtue stops, and the Final Gate — so you always see where you are and what is completed. Click any stop to jump straight there, open the Guided Tour (or press G) for the companion guide, and collapse the bar anytime to explore freely.',
    B2: 'A persistent vertical rail maps the four sanctuaries, four virtue stops, and the Final Gate so your position stays clear. Select any stop to jump directly, press G for the Guided Tour companion, or collapse the rail whenever you prefer independent exploration.',
    C1: 'An edge-docked vertical rail provides continuous spatial-curricular orientation across sanctuaries, virtue rings, and the Integration Gate. Learners may jump directly between nodes, summon the Guided Tour companion (key G), or collapse the rail for unconstrained exploration.',
  },

  // === Sanctuary 1: The Temple (Mount Moriah) ===
  'The Temple (Mount Moriah)': {
    A1: 'The Temple',
    A2: 'The Temple (Mount Moriah)',
    B1: 'The Temple (Mount Moriah)',
    B2: 'The Temple on Mount Moriah',
    C1: 'The Temple Sanctuary (Mount Moriah)',
  },
  'Breastplate Stones & Mutual Responsibility': {
    A1: '12 Stones Together',
    A2: 'Twelve Stones & Helping Each Other',
    B1: 'Breastplate Stones & Mutual Responsibility',
    B2: 'The Twelve-Stone Breastplate & Civic Responsibility',
    C1: 'The Choshen Breastplate & Mutual Interdependence',
  },
  'In Jewish tradition, the site embodies memory, intention, and peace — diverse stones joined into one breastplate.': {
    A1: 'This place is for peace and memory. 12 stones are together.',
    A2: 'For Jewish people, this place is about memory and peace. Twelve different stones sit together on one plate.',
    B1: 'In Jewish tradition, the site embodies memory, intention, and peace — diverse stones joined into one breastplate.',
    B2: 'Within Jewish memory, Mount Moriah represents sacred remembrance, moral intention, and peace—symbolized by twelve distinct stones set side by side in the High Priest’s breastplate.',
    C1: 'Within Jewish liturgical and historical memory, Mount Moriah condenses collective remembrance, ethical intentionality, and aspirations for peace—figured through twelve distinct stones unified within the Choshen without erasing individual identity.',
  },
  'A single stone does not build a sanctuary; their connection creates a home.': {
    A1: 'Together, stones make a home.',
    A2: 'One stone alone is small. Together, stones build a home.',
    B1: 'A single stone does not build a sanctuary; their connection creates a home.',
    B2: 'No single stone forms a sanctuary alone; it is the bond among diverse parts that creates a shared home.',
    C1: 'A solitary stone yields no sanctuary; cohesion across difference constitutes a habitable whole.',
  },
  'No exclusivity claims': {
    A1: 'Be Kind to All',
    A2: 'Respect Everyone’s Story',
    B1: 'No exclusivity claims',
    B2: 'Avoiding Exclusive Ownership Claims',
    C1: 'Refusal of Exclusivist Framing',
  },
  'Memory without walls: honoring traditional roots without negating other communities’ memory.': {
    A1: 'Love your story. Respect other stories too.',
    A2: 'Remember your story and respect other people’s stories too.',
    B1: 'Memory without walls: honoring traditional roots without negating other communities’ memory.',
    B2: 'Honoring deep Jewish roots while recognizing that other communities also hold meaningful memory here.',
    C1: 'Practicing non-zero-sum remembrance: affirming ancestral anchorage without invalidating neighboring traditions’ historical claims.',
  },
  'Which stone best strengthens the shared space?': {
    A1: 'Which word is kind?',
    A2: 'Which word helps everyone feel welcome?',
    B1: 'Which stone best strengthens the shared space?',
    B2: 'Which value most effectively strengthens a shared community space?',
    C1: 'Which civic disposition best sustains an inclusive shared space?',
  },
  'How can deep historical memory become a resource for community resilience?': {
    A1: 'How do old stories help us?',
    A2: 'How can old stories help people stay strong together?',
    B1: 'How can deep historical memory become a resource for community resilience?',
    B2: 'How might deeply rooted historical memory support resilience and openness rather than division?',
    C1: 'Under what ethical conditions does collective memory foster civic resilience rather than defensive exclusion?',
  },

  // === Sanctuary 2: Dome of the Rock ===
  'Dome of the Rock': {
    A1: 'Dome of the Rock',
    A2: 'Dome of the Rock',
    B1: 'Dome of the Rock',
    B2: 'The Dome of the Rock',
    C1: 'Dome of the Rock (Qubbat al-Sakhra)',
  },
  'Geometry, Light & Mercy': {
    A1: 'Gold Dome & Light',
    A2: 'Shapes, Light & Kindness',
    B1: 'Geometry, Light & Mercy',
    B2: 'Geometric Harmony, Light & Mercy',
    C1: 'Sacred Geometry, Illumination & Compassion',
  },
  'The octagonal plan and golden dome highlight geometric harmony, hospitality, and inscriptions of mercy.': {
    A1: 'It has 8 sides and a gold top. It shows light and kindness.',
    A2: 'This building has eight sides and a gold dome. It shows balance, light, and kindness to guests.',
    B1: 'The octagonal plan and golden dome highlight geometric harmony, hospitality, and inscriptions of mercy.',
    B2: 'Built on an octagonal plan beneath a gilded dome, the shrine exemplifies Islamic geometric harmony, welcoming hospitality, and inscriptions emphasizing mercy.',
    C1: 'Articulated through an octagonal ambulatory and gilded cupola, the architecture synthesizes proportional geometry, hospitality toward pilgrims, and epigraphic appeals to divine mercy.',
  },
  'In a circle of light and symmetry, no corner is left outside the gaze.': {
    A1: 'Light is for everyone.',
    A2: 'In a bright circle, every side matters.',
    B1: 'In a circle of light and symmetry, no corner is left outside the gaze.',
    B2: 'Within balanced light and symmetry, every angle receives equal care and attention.',
    C1: 'Within radial symmetry and diffused light, no periphery is subordinated or excluded.',
  },
  'Preventing stereotypes': {
    A1: 'Be Fair',
    A2: 'Do Not Judge Quickly',
    B1: 'Preventing stereotypes',
    B2: 'Challenging Generalizations & Stereotypes',
    C1: 'Countering Essentialism & Stereotyping',
  },
  'Welcoming order and mercy: avoiding generalizations and highlighting craft, light, and hospitality.': {
    A1: 'See the art and light. Be nice to all.',
    A2: 'Look at the art, light, and kindness. Do not say all people are the same.',
    B1: 'Welcoming order and mercy: avoiding generalizations and highlighting craft, light, and hospitality.',
    B2: 'Resist broad stereotypes by focusing on documented artistry, light, hospitality, and lived diversity.',
    C1: 'Counter reductive generalizations by foregrounding material craft, luminous architecture, and concrete traditions of hospitality.',
  },
  'What helps a geometric pattern stay balanced?': {
    A1: 'What makes a pattern look nice?',
    A2: 'What keeps a shape pattern neat and balanced?',
    B1: 'What helps a geometric pattern stay balanced?',
    B2: 'What structural principle maintains balance in a geometric pattern?',
    C1: 'What formal principle sustains equilibrium across a tessellated geometric design?',
  },
  'What is the educational meaning of a shared threshold that honors diverse traditions?': {
    A1: 'Why is a welcome door good?',
    A2: 'Why is it good when a place welcomes many different people?',
    B1: 'What is the educational meaning of a shared threshold that honors diverse traditions?',
    B2: 'What do learners gain when a landmark frames its threshold as welcoming to diverse traditions?',
    C1: 'What pedagogical insight emerges from conceptualizing heritage thresholds as hospitable rather than exclusionary?',
  },

  // === Sanctuary 3: Church of the Holy Sepulchre ===
  'Church of the Holy Sepulchre': {
    A1: 'Church of the Holy Sepulchre',
    A2: 'Church of the Holy Sepulchre',
    B1: 'Church of the Holy Sepulchre',
    B2: 'Church of the Holy Sepulchre (Jerusalem)',
    C1: 'Church of the Holy Sepulchre — Shared Custody',
  },
  'Shared Light, Compassion & Hope': {
    A1: 'Light & Hope',
    A2: 'Shared Light, Care & Hope',
    B1: 'Shared Light, Compassion & Hope',
    B2: 'Shared Light, Compassion & Coexistence',
    C1: 'Shared Illumination, Compassion & Plural Stewardship',
  },
  'In the heart of the Christian Quarter, many communities gather under one roof, emphasizing compassion and renewal.': {
    A1: 'Many groups share this church. They care and share hope.',
    A2: 'Many Christian groups share this big church. They talk about care, hope, and helping others.',
    B1: 'In the heart of the Christian Quarter, many communities gather under one roof, emphasizing compassion and renewal.',
    B2: 'Situated in the Christian Quarter, the church brings together multiple historic denominations beneath one roof, centering compassion, shared stewardship, and renewal.',
    C1: 'At the core of the Christian Quarter, diverse historic churches co-inhabit a single architectural complex, foregrounding compassion, ritual coexistence, and renewal.',
  },
  'When different candles illuminate the same hall, darkness recedes for all.': {
    A1: 'More candles make more light.',
    A2: 'When we light more candles, the room is brighter for everyone.',
    B1: 'When different candles illuminate the same hall, darkness recedes for all.',
    B2: 'When distinct candles brighten one shared hall, everyone benefits from the added light.',
    C1: 'Multiple flames in a single chamber do not diminish one another; together they push back shared obscurity.',
  },
  'Diversity of Christian traditions': {
    A1: 'Many Groups',
    A2: 'Many Christian Groups',
    B1: 'Diversity of Christian traditions',
    B2: 'Respecting Plural Christian Denominations',
    C1: 'Internal Plurality of Christian Traditions',
  },
  'Turning fracture into shared light: honoring the many denominations sharing the hall.': {
    A1: 'Many groups share this place.',
    A2: 'Many Christian groups share this place with respect.',
    B1: 'Turning fracture into shared light: honoring the many denominations sharing the hall.',
    B2: 'Recognizing the distinct liturgical rhythms of the denominations sharing the site without flattening them into one.',
    C1: 'Reframing historical fragmentation as negotiated stewardship among distinct denominations sharing one sacred edifice.',
  },
  'What happens when another light joins a dark room?': {
    A1: 'What does a new candle do?',
    A2: 'What happens when you add another candle in a dark room?',
    B1: 'What happens when another light joins a dark room?',
    B2: 'What changes when an additional source of light enters a dark room?',
    C1: 'As an ethical metaphor, what follows when an additional light enters a shared space?',
  },
  'What is required to sustain partnership among traditions with sensitive memory?': {
    A1: 'How do groups stay friends?',
    A2: 'What helps different groups stay friendly when they have hard memories?',
    B1: 'What is required to sustain partnership among traditions with sensitive memory?',
    B2: 'What agreements and habits help sustain cooperation among traditions holding sensitive histories?',
    C1: 'Which institutional norms and interpersonal ethics sustain enduring stewardship amid sensitive, asymmetric memories?',
  },

  // === Sanctuary 4: Maqam Nabi Shu'ayb (Druze) — STRICT PUBLIC-ONLY ETHICS ===
  'Maqam Nabi Shu’ayb (Druze)': {
    A1: 'Nabi Shu’ayb (Druze)',
    A2: 'Maqam Nabi Shu’ayb (Druze)',
    B1: 'Maqam Nabi Shu’ayb (Druze)',
    B2: 'Maqam Nabi Shu’ayb — Druze Heritage Site',
    C1: 'Maqam Nabi Shu’ayb — Public Druze Heritage & Covenant',
  },
  'Wisdom, Hospitality, Covenant & Respecting Boundaries': {
    A1: 'Kind Hosts & Respect',
    A2: 'Wisdom, Welcome & Respecting Rules',
    B1: 'Wisdom, Hospitality, Covenant & Respecting Boundaries',
    B2: 'Wisdom, Hospitality & Respecting Religious Boundaries',
    C1: 'Civic Wisdom, Hospitality & Confidentiality Boundaries',
  },
  'Maqam Nabi Shu’ayb near the Horns of Hattin in the Lower Galilee is an anchor of identity, wisdom, and covenant, welcoming annual pilgrimage in April with dignity, stillness, and generous hospitality.': {
    A1: 'This Druze place is in the Galilee. People meet in April. Be quiet and kind.',
    A2: 'Maqam Nabi Shu’ayb is in the Galilee. Every April, Druze families gather there. Visitors keep quiet, dress modestly, and respect the hosts.',
    B1: 'Maqam Nabi Shu’ayb near the Horns of Hattin in the Lower Galilee is an anchor of identity, wisdom, and covenant, welcoming annual pilgrimage in April with dignity, stillness, and generous hospitality.',
    B2: 'Located near the Horns of Hattin in the Lower Galilee, Maqam Nabi Shu’ayb anchors Druze identity, wisdom, and covenant. Each April, its annual gathering centers dignity, stillness, and generous public hospitality.',
    C1: 'Situated near the Horns of Hattin in the Lower Galilee, Maqam Nabi Shu’ayb anchors Druze communal identity, ethical wisdom, and covenantal remembrance; its public April gathering exemplifies dignified stillness and hospitality.',
  },
  'Honoring the guest and guarding sacred privacy do not conflict — they are two sides of deep trust.': {
    A1: 'Be kind. Respect private rules.',
    A2: 'Being a good host and keeping private things private both build trust.',
    B1: 'Honoring the guest and guarding sacred privacy do not conflict — they are two sides of deep trust.',
    B2: 'Warm hospitality and honoring religious privacy reinforce one another as expressions of mutual trust.',
    C1: 'Generous hospitality and rigorous religious confidentiality are complementary facets of ethical trust rather than opposing impulses.',
  },
  'Respecting confidentiality & boundaries': {
    A1: 'Respect Private Rules',
    A2: 'Respect Private Rules',
    B1: 'Respecting confidentiality & boundaries',
    B2: 'Honoring Religious Confidentiality & Visitor Boundaries',
    C1: 'Epistemic Humility & Religious Confidentiality',
  },
  'Red line: Never display internal religious secrets or riddles attempting to expose closed rituals; focus on public values of hospitality, covenant, and service.': {
    A1: 'Rule: Public values only. Do not ask about private secrets.',
    A2: 'Important rule: Only talk about public values like kindness and welcome. Do not ask about private religious secrets.',
    B1: 'Red line: Never display internal religious secrets or riddles attempting to expose closed rituals; focus on public values of hospitality, covenant, and service.',
    B2: 'Ethical boundary: Never present or speculate on closed Druze doctrines or private rituals. Focus solely on public values of hospitality, covenant, dignity, and civic service.',
    C1: 'Strict ethical boundary: Exclude esoteric doctrines, closed rituals, and speculative exposition. Anchor all pedagogy strictly in public literacy regarding hospitality, covenant, and communal service.',
  },
  'What makes a visitor in the Diwan and sacred shrine a truly respectful guest?': {
    A1: 'How do you show respect here?',
    A2: 'How can a visitor show respect at this special place?',
    B1: 'What makes a visitor in the Diwan and sacred shrine a truly respectful guest?',
    B2: 'Which behaviors demonstrate genuine respect when visiting a Druze host space and shrine?',
    C1: 'Which dispositions distinguish a genuinely respectful visitor within a community governed by strict privacy norms?',
  },
  'Why is respecting a community’s right to religious confidentiality essential for authentic dialogue?': {
    A1: 'Why respect private rules?',
    A2: 'Why should we respect things a group wants to keep private?',
    B1: 'Why is respecting a community’s right to religious confidentiality essential for authentic dialogue?',
    B2: 'Why does honoring a community’s right to keep certain teachings private strengthen honest interfaith dialogue?',
    C1: 'Why is respecting the boundary between public literacy and protected religious confidentiality indispensable to ethical dialogue?',
  },

  // === Virtues ===
  'Pause — Breath & Attention': {
    A1: 'Pause — Breathe',
    A2: 'Pause — Breathe & Listen',
    B1: 'Pause — Breath & Attention',
    B2: 'Pause — Mindful Breathing & Attention',
    C1: 'Pause — Somatic Regulation & Attentive Presence',
  },
  'Ring 1 in the Dome · Inner Stillness': {
    A1: 'Ring 1 · Calm',
    A2: 'Ring 1 · Be Calm',
    B1: 'Ring 1 in the Dome · Inner Stillness',
    B2: 'First Dome Ring · Cultivating Inner Stillness',
    C1: 'First Concentric Ring · Attentional Stillness',
  },
  'Take three slow breaths: inhale 4s, hold 2s, exhale 4s — before responding in a sensitive conversation.': {
    A1: 'Breathe in 4, hold 2, out 4. Do it 3 times.',
    A2: 'Take 3 slow breaths. In for 4 seconds, hold 2, out for 4.',
    B1: 'Take three slow breaths: inhale 4s, hold 2s, exhale 4s — before responding in a sensitive conversation.',
    B2: 'Practice three paced breaths (inhale 4s, hold 2s, exhale 4s) to settle your nervous system before replying in a sensitive dialogue.',
    C1: 'Engage three regulated respiratory cycles (4–2–4 seconds) to suspend reactive impulses before entering sensitive intercommunal discourse.',
  },
  'What helps right before replying when someone says something surprising or upsetting?': {
    A1: 'What helps you stay calm?',
    A2: 'What helps you stay calm before you answer?',
    B1: 'What helps right before replying when someone says something surprising or upsetting?',
    B2: 'What brief action supports constructive listening before reacting to a challenging remark?',
    C1: 'Which self-regulatory pause best prevents escalation following an unexpected or charged statement?',
  },
  'Why is a mindful pause a prerequisite for intercommunal dialogue in sensitive spaces?': {
    A1: 'Why stop and breathe first?',
    A2: 'Why is it good to stop and breathe before talking?',
    B1: 'Why is a mindful pause a prerequisite for intercommunal dialogue in sensitive spaces?',
    B2: 'Why does pausing before speaking improve the quality of dialogue in sensitive shared spaces?',
    C1: 'Why does somatic deceleration function as an ethical precondition for productive intercommunal dialogue?',
  },

  'Diversity — Multiple Perspectives': {
    A1: 'Many Views',
    A2: 'Diversity — Many Views',
    B1: 'Diversity — Multiple Perspectives',
    B2: 'Diversity — Recognizing Multiple Perspectives',
    C1: 'Diversity — Epistemic Pluralism',
  },
  'Ring 2 in the Dome · Many Voices': {
    A1: 'Ring 2 · Voices',
    A2: 'Ring 2 · Many Voices',
    B1: 'Ring 2 in the Dome · Many Voices',
    B2: 'Second Dome Ring · Valuing Distinct Voices',
    C1: 'Second Concentric Ring · Polyphonic Memory',
  },
  'Like distinct stones or mosaic tiles, each memory and tradition adds depth no single angle captures.': {
    A1: 'Every person adds a nice color.',
    A2: 'Like colors in art, every person adds something special to the picture.',
    B1: 'Like distinct stones or mosaic tiles, each memory and tradition adds depth no single angle captures.',
    B2: 'Like mosaic tiles, distinct memories and traditions supply perspectives that no single viewpoint can hold alone.',
    C1: 'As in a mosaic or breastplate, distinct communal memories generate interpretive depth inaccessible to any monolithic vantage point.',
  },
  'If everyone in class sees the same story a little differently, what does that mean?': {
    A1: 'Friends see things in new ways. Why?',
    A2: 'If friends see a story differently, what does that show?',
    B1: 'If everyone in class sees the same story a little differently, what does that mean?',
    B2: 'What does it indicate when classmates interpret the same event from different angles?',
    C1: 'What educational insight follows when learners articulate divergent readings of one shared narrative?',
  },
  'How do we distinguish “unity” from “uniformity” when discussing sacred sites and communities?': {
    A1: 'How are we different and friends?',
    A2: 'How can people be united and still be different?',
    B1: 'How do we distinguish “unity” from “uniformity” when discussing sacred sites and communities?',
    B2: 'How does building unity differ from demanding uniformity across diverse heritage communities?',
    C1: 'How should civic education differentiate pluralistic unity from homogenizing uniformity in heritage discourse?',
  },

  'Balance — Dialogic Balance': {
    A1: 'Balance — Be Fair',
    A2: 'Balance — Fair Choices',
    B1: 'Balance — Dialogic Balance',
    B2: 'Balance — Holding Identity & Respect Together',
    C1: 'Balance — Dialogic Equilibrium',
  },
  'Ring 3 in the Dome · Balance & Fairness': {
    A1: 'Ring 3 · Fair',
    A2: 'Ring 3 · Be Fair',
    B1: 'Ring 3 in the Dome · Balance & Fairness',
    B2: 'Third Dome Ring · Fairness & Shared Rules',
    C1: 'Third Concentric Ring · Reciprocal Fairness',
  },
  'True balance holds two values at once: pride in my roots and full respect for my neighbor’s boundaries.': {
    A1: 'Love who you are. Be kind to neighbors.',
    A2: 'Be proud of who you are. Also respect your neighbor’s rules.',
    B1: 'True balance holds two values at once: pride in my roots and full respect for my neighbor’s boundaries.',
    B2: 'Genuine balance maintains both affirmation of one’s own heritage and full respect for a neighbor’s boundaries and rights.',
    C1: 'Dialogic balance sustains simultaneous fidelity to particularistic roots and principled respect for neighboring boundaries.',
  },
  'When two groups want to use the same courtyard, what is the fairest choice?': {
    A1: 'Two groups share one yard. What is fair?',
    A2: 'Two groups want one yard. What is fair?',
    B1: 'When two groups want to use the same courtyard, what is the fairest choice?',
    B2: 'What represents the fairest arrangement when two groups need access to the same courtyard?',
    C1: 'Which governance framework best adjudicates competing claims to a shared civic or sacred courtyard?',
  },
  'What is the civic lesson of Status Quo agreements and access norms at shared sites?': {
    A1: 'Why do we need clear rules?',
    A2: 'Why do shared places need clear rules for everyone?',
    B1: 'What is the civic lesson of Status Quo agreements and access norms at shared sites?',
    B2: 'What civic principles can be learned from long-standing access arrangements at shared sacred sites?',
    C1: 'What civic insight do historic Status Quo frameworks offer regarding procedural fairness in contested spaces?',
  },

  'Peace — Conflict Resolution': {
    A1: 'Peace — Friends',
    A2: 'Peace — Making Up',
    B1: 'Peace — Conflict Resolution',
    B2: 'Peace — Constructive Conflict Resolution',
    C1: 'Peace — Restorative Conflict Transformation',
  },
  'Ring 4 in the Dome · Peace & Kinship': {
    A1: 'Ring 4 · Peace',
    A2: 'Ring 4 · Peace & Friendship',
    B1: 'Ring 4 in the Dome · Peace & Kinship',
    B2: 'Fourth Dome Ring · Peace & Shared Responsibility',
    C1: 'Fourth Concentric Ring · Restorative Solidarity',
  },
  'Peace is not the absence of disagreement, but choosing constructive words, compassion, and shared care.': {
    A1: 'Peace means kind words and helping.',
    A2: 'Friends can disagree. Peace means using kind words and fixing problems together.',
    B1: 'Peace is not the absence of disagreement, but choosing constructive words, compassion, and shared care.',
    B2: 'Peace does not mean eliminating disagreement; it requires choosing constructive language, empathy, and mutual responsibility.',
    C1: 'Enduring peace presupposes neither consensus nor erasure of conflict, but disciplined commitment to constructive speech, compassion, and shared stewardship.',
  },
  'What small step helps mend things after a misunderstanding between friends?': {
    A1: 'How do friends make up?',
    A2: 'What helps friends feel better after a fight?',
    B1: 'What small step helps mend things after a misunderstanding between friends?',
    B2: 'What practical step helps restore trust following a misunderstanding between peers?',
    C1: 'Which restorative gesture best initiates repair after an interpersonal misunderstanding?',
  },
  'What characterizes sustainable conflict resolution between neighboring communities?': {
    A1: 'How do neighbors keep peace?',
    A2: 'What helps neighbors stay peaceful for a long time?',
    B1: 'What characterizes sustainable conflict resolution between neighboring communities?',
    B2: 'What conditions allow conflict resolution between neighboring communities to endure over time?',
    C1: 'Which structural and relational practices characterize durable peacebuilding between neighboring communities?',
  },

  // === Certificate / Printable Journal Feedback ===
  'Wonderful work! You listened, learned neighbors’ symbols, and joined the rings into shared light.': {
    A1: 'Good job! You learned and listened well.',
    A2: 'Great job! You listened, learned new symbols, and finished the journey.',
    B1: 'Wonderful work! You listened, learned neighbors’ symbols, and joined the rings into shared light.',
    B2: 'Excellent work! You engaged attentively with neighboring traditions and connected the four virtue rings.',
    C1: 'Distinguished participation: you integrated cross-communal heritage literacy with reflective somatic and ethical practice.',
  },
  'Well done! You showed curiosity, attentive listening, and genuine respect for every community and tradition.': {
    A1: 'Great job! You were kind to all.',
    A2: 'Great job! You were curious, kind, and respectful to every group.',
    B1: 'Well done! You showed curiosity, attentive listening, and genuine respect for every community and tradition.',
    B2: 'Well done! You demonstrated curiosity, thoughtful listening, and respect for each community’s heritage and boundaries.',
    C1: 'Commendable inquiry: you sustained intellectual curiosity, dialogic humility, and principled respect for religious confidentiality across traditions.',
  },
};

export function resolveLocalizedWithCefr(
  entry: LocalizedText,
  lang: LanguageCode,
  cefrLevel?: EnglishCefrLevel,
  ageTier?: AgeTier,
): string {
  return resolveLocalizedText(entry, lang, {
    cefrLevel,
    ageTier,
    enOverlay: ENGLISH_CEFR_OVERLAY,
  });
}
