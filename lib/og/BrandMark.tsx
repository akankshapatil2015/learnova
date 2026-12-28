/**
 * The Learnova mark (same paths as app/icon.svg) for images rendered with
 * next/og, which can draw inline SVG but not import .svg files.
 */
/** `square` drops the rounded corners for icons the OS masks itself (iOS). */
export default function BrandMark({ size, square = false }: { size: number; square?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx={square ? 0 : 9} fill="#4f46e5" />
      <path
        d="M10.5 8.5v14h11"
        fill="none"
        stroke="#fff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.5 5.5c.45 2.55 1.95 4.05 4.5 4.5-2.55.45-4.05 1.95-4.5 4.5-.45-2.55-1.95-4.05-4.5-4.5 2.55-.45 4.05-1.95 4.5-4.5Z"
        fill="#fbbf24"
      />
    </svg>
  );
}
