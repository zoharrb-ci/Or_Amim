import type { CommunityId } from '../types';

interface CommunityEmblemProps {
  communityId: CommunityId | 'universal';
  className?: string;
}

/**
 * Clean, respectful public-only inline SVG emblems for the 7 Hall communities.
 * Used as fallback visuals inside editorial cards and subtle affordance glyphs.
 */
export function CommunityEmblem({ communityId, className = 'w-6 h-6' }: CommunityEmblemProps) {
  switch (communityId) {
    case 'judaism':
      // Star of David
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon
            points="16,3 27,22 5,22"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <polygon
            points="16,29 5,10 27,10"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'islam':
      // Crescent & star
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M21.5 23.2A9.5 9.5 0 1 1 17.8 5.2a7.6 7.6 0 1 0 3.7 18Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22.5 9.5l1.1 2.2 2.4.3-1.7 1.7.4 2.4-2.2-1.2-2.2 1.2.4-2.4-1.7-1.7 2.4-.3 1.1-2.2Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'christianity':
      // Simple balanced cross
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 4v24M8 12h16"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'druze':
      // Public five-color star emblem (five balanced petals/rays)
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon points="16,16 16,4 22.8,11.6" fill="#2e9e5b" opacity="0.92" />
          <polygon points="16,16 22.8,11.6 27.4,19.7" fill="#d94848" opacity="0.92" />
          <polygon points="16,16 27.4,19.7 19.6,27.2" fill="#e6b830" opacity="0.92" />
          <polygon points="16,16 19.6,27.2 8.9,24.8" fill="#3b7cd3" opacity="0.92" />
          <polygon points="16,16 8.9,24.8 4.6,15" fill="#e7e5e4" opacity="0.92" />
          <polygon points="16,16 4.6,15 16,4" fill="#2e9e5b" opacity="0.35" />
          <circle cx="16" cy="16" r="11.5" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
        </svg>
      );
    case 'bedouin':
      // Traditional dallah hospitality vessel silhouette
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M13 6h6l1 4c2.5 2 3.5 5 3 9l-1 7H10l-1-7c-.5-4 .5-7 3-9l1-4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M10 13c-3 0-4.5 2-5.5 4.5M22 14c3 0 4.5 2 4.5 4s-1.5 3.5-4.5 3.5M16 6V3.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'circassian':
      // Public heritage stars & crossed arrows motif
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 24L23 10M23 24L9 10M16 6v20"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="16" cy="5.5" r="1.4" fill="currentColor" />
          <circle cx="8" cy="13" r="1.4" fill="currentColor" />
          <circle cx="24" cy="13" r="1.4" fill="currentColor" />
        </svg>
      );
    case 'bahai':
      // Nine-pointed star motif
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon
            points="16,3 18.8,10.5 26.6,7.9 22.8,15 28.8,20.2 21,21.4 20.5,28.8 16,23.2 11.5,28.8 11,21.4 3.2,20.2 9.2,15 5.4,7.9 13.2,10.5"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      // Universal light compass
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.7" />
          <polygon points="16,7 19,16 16,25 13,16" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="7,16 16,13 25,16 16,19" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}
