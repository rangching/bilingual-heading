interface RocnaCrestProps {
  className?: string;
}

/**
 * Original SVG crest inspired by R.O.C. Naval Academy aesthetics:
 * Deep navy shield, golden compass rose, and classic fouled anchor motif.
 */
export function RocnaCrest({ className = 'w-10 h-10' }: RocnaCrestProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Naval Shield */}
      <path
        d="M32 4L55 12V31C55 44.8 45.4 55.3 32 60C18.6 55.3 9 44.8 9 31V12L32 4Z"
        fill="#0A1E3D"
        stroke="#E2BC5B"
        strokeWidth="2.5"
      />
      <path
        d="M32 8.5L50.5 15V30.8C50.5 42.1 42.6 50.8 32 54.8C21.4 50.8 13.5 42.1 13.5 30.8V15L32 8.5Z"
        fill="#102B54"
        stroke="#C8A03E"
        strokeWidth="1"
        strokeOpacity="0.6"
      />
      {/* Subtle Compass Star Rays */}
      <path
        d="M32 13L34.5 22L44 24.5L34.5 27L32 36L29.5 27L20 24.5L29.5 22L32 13Z"
        fill="#C8A03E"
        fillOpacity="0.18"
      />
      {/* Classic Gold Anchor */}
      <circle cx="32" cy="18.5" r="3.2" stroke="#F0D788" strokeWidth="2.2" />
      <line x1="25" y1="25" x2="39" y2="25" stroke="#F0D788" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="32" y1="21.7" x2="32" y2="45" stroke="#F0D788" strokeWidth="2.8" strokeLinecap="round" />
      <path
        d="M19.5 35C19.5 42.2 25.1 46.5 32 46.5C38.9 46.5 44.5 42.2 44.5 35"
        stroke="#E2BC5B"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path d="M16.5 37.5L19.5 32.5L23.5 36.2" stroke="#E2BC5B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M47.5 37.5L44.5 32.5L40.5 36.2" stroke="#E2BC5B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Top 3-stripe Honor Accent */}
      <path d="M24 12.2L32 9.8L40 12.2" stroke="#F0D788" strokeWidth="1.2" strokeOpacity="0.8" />
    </svg>
  );
}
