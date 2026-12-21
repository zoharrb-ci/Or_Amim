import { Footprints, Music2, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  pickAgeText,
  type CommunityFilterValue,
  type MatrixCharacterItem,
  type PlaceId,
  type UniversalIdeaId,
} from '../data/contentMatrixTypes';
import { useReadingSupport } from '../hooks/ReadingSupportContext';
import type { AgeTier, CommunityId, LanguageCode } from '../types';
import { CommunityEmblem } from './CommunityEmblem';
import { ShofarNarrationButton } from './ShofarNarrationButton';
import { ThematicLinkRow } from './ThematicLinkRow';

interface ExplorerCharactersViewProps {
  language: LanguageCode;
  ageTier: AgeTier;
  characters: MatrixCharacterItem[];
  initialSelectedId?: string | null;
  onTeleportToCharacter: (characterId: string) => void;
  onOpenHallCommunity: (communityId: CommunityId) => void;
  onPlayMusicCue: (communityId: CommunityId) => void;
  onSelectCommunity: (c: CommunityFilterValue) => void;
  onSelectIdea: (idea: 'all' | UniversalIdeaId) => void;
  onSelectPlace: (place: 'all' | PlaceId) => void;
}

const COPY = {
  listen: { he: 'שמע', ar: 'استمع', en: 'Listen' },
  teleport: { he: 'גש לדמות במרחב (3D)', ar: 'انتقل إلى الشخصية (3D)', en: 'Visit in 3D World' },
  openHall: { he: 'פגש בהיכל העדות', ar: 'لقاء في قاعة الطوائف', en: 'Meet in Hall' },
  playMusic: { he: 'מנגינה מייצגת', ar: 'تشغيل اللحن', en: 'Play Music Cue' },
  learningHeading: { he: 'מוקד למידה', ar: 'محور التعلّم', en: 'Learning Focus' },
  attireHeading: { he: 'לבוש ומאפיינים', ar: 'اللباس والطابع', en: 'Attire & Traits' },
  ethicsHeading: { he: 'כלל כבוד וגבול אתי', ar: 'قاعدة الاحترام والخصوصية', en: 'Respect & Boundary' },
  promptHeading: { he: 'שאלה לשיח', ar: 'سؤال للحوار', en: 'Dialogue Prompt' },
  originLabel: {
    biblical_3d: { he: 'דמות מקדש (3D)', ar: 'شخصية الهيكل (3D)', en: 'Temple Figure (3D)' },
    compendium: { he: 'דמות עדה', ar: 'شخصية تراثية', en: 'Community Figure' },
    hall_rep: { he: 'נציג/ת היכל העדות', ar: 'ممثل/ة قاعة الطوائف', en: 'Hall Representative' },
  },
  transparency: {
    he: 'שקיפות מלאה: דמויות היסטוריות, ארכיטיפוסים פדגוגיים ונציגי היכל העדות מסומנים בבירור.',
    ar: 'شفافية كاملة: يتم توضيح الشخصيات التاريخية والنماذج التربوية وممثلي قاعة الطوائف.',
    en: 'Full transparency: historical figures, pedagogical archetypes, and Hall representatives are clearly labeled.',
  },
  empty: {
    he: 'לא נמצאו דמויות התואמות לסינון שנבחר.',
    ar: 'لا توجد شخصيات مطابقة للتصفية.',
    en: 'No characters match the selected filter.',
  },
};

export function ExplorerCharactersView({
  language,
  ageTier,
  characters,
  initialSelectedId = null,
  onTeleportToCharacter,
  onOpenHallCommunity,
  onPlayMusicCue,
  onSelectCommunity,
  onSelectIdea,
  onSelectPlace,
}: ExplorerCharactersViewProps) {
  const [selectedId, setSelectedId] = useState<string>(
    initialSelectedId && characters.some((c) => c.id === initialSelectedId)
      ? initialSelectedId
      : characters[0]?.id ?? '',
  );
  const { formatHebrew } = useReadingSupport();
  const fmt = (txt: string) => (language === 'he' ? formatHebrew(txt) : txt);

  useEffect(() => {
    if (initialSelectedId && characters.some((c) => c.id === initialSelectedId)) {
      setSelectedId(initialSelectedId);
      return;
    }
    if (!characters.some((c) => c.id === selectedId)) {
      setSelectedId(characters[0]?.id ?? '');
    }
  }, [characters, initialSelectedId, selectedId]);

  if (characters.length === 0) {
    return (
      <div className="rounded-xl border hairline-divider bg-slate-900/50 p-10 text-center text-sm text-stone-400">
        {COPY.empty[language]}
      </div>
    );
  }

  const active = characters.find((c) => c.id === selectedId) ?? characters[0];
  const name = fmt(active.name[language]);
  const role = fmt(active.role[language]);
  const summary = fmt(pickAgeText(active.summary, language, ageTier));
  const learning = fmt(pickAgeText(active.learningFocus, language, ageTier));
  const prompt = fmt(pickAgeText(active.dialoguePrompt, language, ageTier));
  const attire = fmt(active.attireNote[language]);
  const ethics = fmt(active.ethicalNote[language]);
  const narration = `${name}. ${role}. ${summary}`;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Scrollable directory */}
        <div className="lg:col-span-4 max-h-[52vh] lg:max-h-[56vh] overflow-y-auto subtle-scroll space-y-1.5 pe-1">
          {characters.map((ch) => {
            const isSelected = ch.id === active.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedId(ch.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border text-start transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-slate-800/95 border-amber-400/60 text-stone-50'
                    : 'bg-slate-900/60 border-white/10 text-stone-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
                  style={{
                    borderColor: `${ch.accentHex}70`,
                    backgroundColor: `${ch.accentHex}1f`,
                    color: ch.accentHex,
                  }}
                >
                  <CommunityEmblem communityId={ch.communityId} className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold truncate">{fmt(ch.name[language])}</div>
                  <div className="text-[11px] text-stone-400 truncate">
                    {COPY.originLabel[ch.originKind][language]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active character card */}
        <article className="lg:col-span-8 rounded-2xl bg-slate-900/75 border hairline-divider p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3.5 min-w-0">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border"
                style={{
                  borderColor: `${active.accentHex}80`,
                  backgroundColor: `${active.accentHex}22`,
                  color: active.accentHex,
                }}
              >
                <CommunityEmblem communityId={active.communityId} className="w-7 h-7" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-stone-400">
                  <span style={{ color: active.accentHex }} className="font-semibold">
                    {COPY.originLabel[active.originKind][language]}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{active.period[language]}</span>
                </p>
                <h3 className="font-display text-2xl font-bold text-[#f8f3e8] leading-snug">
                  {name}
                </h3>
                <p className="text-xs sm:text-sm text-amber-200/90">{role}</p>
              </div>
            </div>

            <ShofarNarrationButton
              id={`chr_${active.id}_${language}_${ageTier}`}
              text={narration}
              label={COPY.listen[language]}
              language={language}
              compact
            />
          </div>

          <p className="text-sm sm:text-base text-stone-100 leading-relaxed max-w-prose">
            {summary}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t hairline-divider text-xs sm:text-sm">
            <div className="space-y-1">
              <dt className="font-semibold text-amber-300">{COPY.learningHeading[language]}</dt>
              <dd className="text-stone-200 leading-relaxed">{learning}</dd>
            </div>
            {ageTier !== 'junior' && (
              <div className="space-y-1">
                <dt className="font-semibold text-stone-300">{COPY.attireHeading[language]}</dt>
                <dd className="text-stone-300 leading-relaxed">{attire}</dd>
              </div>
            )}
            <div className={`space-y-1 ${ageTier === 'junior' ? '' : 'sm:col-span-2 pt-2 border-t hairline-divider'}`}>
              <dt className="font-semibold text-emerald-300">{COPY.promptHeading[language]}</dt>
              <dd className="text-stone-100 leading-relaxed">{prompt}</dd>
            </div>
            {ageTier !== 'junior' && (
              <div className="space-y-1 sm:col-span-2">
                <dt className="font-semibold text-sky-300">{COPY.ethicsHeading[language]}</dt>
                <dd className="text-stone-300 leading-relaxed">{ethics}</dd>
              </div>
            )}
          </dl>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {active.teleportCharacterId && (
              <button
                type="button"
                onClick={() => onTeleportToCharacter(active.teleportCharacterId!)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
              >
                <Footprints className="w-4 h-4" aria-hidden="true" />
                <span>{COPY.teleport[language]}</span>
              </button>
            )}
            {active.openHallCommunityId && (
              <button
                type="button"
                onClick={() => onOpenHallCommunity(active.openHallCommunityId!)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
              >
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>{COPY.openHall[language]}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onPlayMusicCue(active.communityId)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border hairline-divider text-stone-100 text-xs sm:text-sm font-medium cursor-pointer transition-colors"
            >
              <Music2 className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>{COPY.playMusic[language]}</span>
            </button>
          </div>

          <ThematicLinkRow
            language={language}
            communityId={active.communityId}
            universalIdeas={active.universalIdeas}
            placeId={active.placeId}
            onSelectCommunity={onSelectCommunity}
            onSelectIdea={onSelectIdea}
            onSelectPlace={onSelectPlace}
          />
        </article>
      </div>

      <p className="text-[11px] text-stone-400 pt-1">{COPY.transparency[language]}</p>
    </div>
  );
}
