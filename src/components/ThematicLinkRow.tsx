import { HALL_COMMUNITIES } from '../data/communitiesAndCharacters';
import {
  getPlaceMeta,
  getUniversalIdea,
  type CommunityFilterValue,
  type HallCommunityId,
  type PlaceId,
  type UniversalIdeaId,
} from '../data/contentMatrixTypes';
import type { LanguageCode } from '../types';

interface ThematicLinkRowProps {
  language: LanguageCode;
  communityId: HallCommunityId | 'universal';
  universalIdeas: UniversalIdeaId[];
  placeId: PlaceId;
  onSelectCommunity: (c: CommunityFilterValue) => void;
  onSelectIdea: (idea: 'all' | UniversalIdeaId) => void;
  onSelectPlace: (place: 'all' | PlaceId) => void;
  compact?: boolean;
}

const UNIVERSAL_LABEL = {
  he: 'כל העדות (משותף לכולם)',
  ar: 'كل الطوائف (إنساني)',
  en: 'Universal (All Communities)',
};

/**
 * Clean, unboxed interactive thematic cross-links (Community · Universal Idea · Place).
 * Zero candy pills — rendered as crisp inline text buttons separated by quiet dots.
 */
export function ThematicLinkRow({
  language,
  communityId,
  universalIdeas,
  placeId,
  onSelectCommunity,
  onSelectIdea,
  onSelectPlace,
  compact = false,
}: ThematicLinkRowProps) {
  const comm =
    communityId === 'universal' ? null : HALL_COMMUNITIES.find((c) => c.id === communityId);
  const place = getPlaceMeta(placeId);

  return (
    <div
      className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-snug text-stone-400 border-t hairline-divider pt-2 ${
        compact ? 'mt-auto' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onSelectCommunity(communityId === 'universal' ? 'all' : communityId)}
        className="font-semibold hover:underline cursor-pointer transition-colors"
        style={{ color: comm?.accentColorHex ?? '#d4a843' }}
      >
        {comm ? comm.name[language] : UNIVERSAL_LABEL[language]}
      </button>

      <span aria-hidden="true" className="text-stone-600">
        ·
      </span>

      <button
        type="button"
        onClick={() => onSelectPlace(placeId)}
        className="text-stone-300 hover:text-amber-200 hover:underline cursor-pointer transition-colors"
      >
        {place.label[language]}
      </button>

      {universalIdeas.slice(0, compact ? 1 : 2).map((ideaId) => {
        const idea = getUniversalIdea(ideaId);
        return (
          <span key={ideaId} className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="text-stone-600">
              ·
            </span>
            <button
              type="button"
              onClick={() => onSelectIdea(ideaId)}
              className="text-sky-300/90 hover:text-sky-200 hover:underline cursor-pointer transition-colors"
            >
              {idea.label[language]}
            </button>
          </span>
        );
      })}
    </div>
  );
}
