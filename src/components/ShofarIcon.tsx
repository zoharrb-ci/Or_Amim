/**
 * Clean inline SVG Shofar icon used everywhere in place of a speaker icon
 * for the Prophet's soft voice narration buttons.
 */
export function ShofarIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Curved ram's horn silhouette */}
      <path d="M4.2 15.8c0 1.4 1.1 2.2 2.5 2.2 3.1 0 5.4-1.5 7.4-4.1 1.6-2.1 2.8-4.7 4.7-6.4.7-.6 1.5-.9 2.2-.6.8.3 1.1 1.4.7 2.8-.6 2.1-2 4.3-3.6 5.9-2.8 2.9-6.6 4.4-11.2 4.4-1.9 0-3.2-.8-3.6-2.1-.3-1 .1-1.9.9-2.1z" />
      {/* Delicate horn rings */}
      <path d="M13.8 14.3l1.4 1.3" opacity="0.7" />
      <path d="M16.1 11.4l1.5 1.2" opacity="0.7" />
      <path d="M18.3 8.9l1.3 1" opacity="0.7" />
      {/* Soft sound wave arcs emanating from bell */}
      <path d="M6.2 11.5a4.5 4.5 0 0 1 1.3-3.2" opacity="0.75" />
      <path d="M3.7 10.6a7.2 7.2 0 0 1 2.1-4.8" opacity="0.55" />
    </svg>
  );
}
