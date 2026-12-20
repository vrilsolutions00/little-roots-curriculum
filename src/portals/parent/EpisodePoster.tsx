export function EpisodePoster({
  compact = false,
  short = false,
  posterId = 'card',
}: {
  compact?: boolean
  short?: boolean
  posterId?: string
}) {
  const skyId = `lr-sky-${posterId}`
  const soilId = `lr-soil-${posterId}`

  return (
    <div
      className={`relative w-full overflow-hidden ${compact ? 'rounded-[22px]' : 'rounded-[24px]'} ${short ? 'h-[148px]' : ''}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 196"
        className={`block w-full ${short ? 'h-full' : 'h-auto'}`}
        role="img"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f4efe4" />
            <stop offset="100%" stopColor="#e7f0e4" />
          </linearGradient>
          <linearGradient id={soilId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c4a574" />
            <stop offset="100%" stopColor="#8d6b45" />
          </linearGradient>
        </defs>
        <rect width="360" height="196" fill={`url(#${skyId})`} />
        <circle cx="292" cy="42" r="22" fill="#f0d48a" />
        <circle cx="292" cy="42" r="14" fill="#f6e2a8" />
        <ellipse cx="70" cy="48" rx="28" ry="12" fill="#fff" opacity="0.7" />
        <ellipse cx="92" cy="48" rx="18" ry="10" fill="#fff" opacity="0.55" />
        <path d="M0 138 C70 118 130 150 190 132 C250 114 310 140 360 126 L360 196 L0 196 Z" fill="#d7e4d2" />
        <path d="M0 158 C80 146 150 170 230 154 C290 144 330 160 360 152 L360 196 L0 196 Z" fill={`url(#${soilId})`} />
        <g transform="translate(148 78)">
          <ellipse cx="32" cy="86" rx="28" ry="8" fill="#6f5334" opacity="0.28" />
          <path d="M12 58 h40 l-6 30 h-28 z" fill="#c4784a" />
          <path d="M10 54 h44 v8 h-44 z" fill="#d4895c" />
          <path d="M32 54 C32 36 22 28 18 18" fill="none" stroke="#2f6b3a" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 42 C40 34 50 34 54 26" fill="none" stroke="#3d7d46" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="16" cy="16" rx="10" ry="6" fill="#7ea36f" transform="rotate(-28 16 16)" />
          <ellipse cx="56" cy="24" rx="10" ry="6" fill="#8fb57c" transform="rotate(24 56 24)" />
        </g>
        <g transform="translate(78 118)">
          <ellipse cx="10" cy="16" rx="8" ry="5" fill="#8a6238" />
          <path d="M10 16 C10 8 14 4 18 2" fill="none" stroke="#3d7d46" strokeWidth="2" />
        </g>
        <g transform="translate(248 124)">
          <ellipse cx="10" cy="16" rx="8" ry="5" fill="#8a6238" />
          <path d="M10 16 C8 8 4 6 2 2" fill="none" stroke="#3d7d46" strokeWidth="2" />
        </g>
      </svg>
    </div>
  )
}
