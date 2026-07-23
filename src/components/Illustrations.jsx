export function CrescentBadge({ size = 160 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none">
      <circle cx="100" cy="100" r="98" fill="url(#g1)" />
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="200" y2="200">
          <stop offset="0%" stopColor="#046A38" />
          <stop offset="100%" stopColor="#01411C" />
        </linearGradient>
      </defs>
      <path d="M120 55a52 52 0 100 90 62 62 0 110-90z" fill="#ffffff" />
      <path d="M148 78l4.8 10.5L164 93l-11.2 4.5L148 108l-4.8-10.5L132 93l11.2-4.5z" fill="#ffffff" />
    </svg>
  );
}

export function DotGrid({ className = "" }) {
  return (
    <svg className={className} width="100%" height="100%" viewBox="0 0 400 200" fill="none">
      {Array.from({ length: 10 }).map((_, row) =>
        Array.from({ length: 20 }).map((_, col) => (
          <circle key={`${row}-${col}`} cx={col * 20 + 10} cy={row * 20 + 10} r="1.6" fill="#ffffff" opacity="0.25" />
        ))
      )}
    </svg>
  );
}

export function WaveDivider({ flip = false, color = "#EAF6EE" }) {
  return (
    <svg viewBox="0 0 1440 100" className={`w-full ${flip ? "rotate-180" : ""}`} preserveAspectRatio="none" style={{ height: "60px" }}>
      <path d="M0,40 C240,100 480,0 720,30 C960,60 1200,10 1440,50 L1440,100 L0,100 Z" fill={color} />
    </svg>
  );
}

// --- Landmark mosaic tiles: each a distinct vivid gradient, no stock photos, no licensing risk ---

export function TileMosque({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="mosqueSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF7A45" /><stop offset="100%" stopColor="#FFC069" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#mosqueSky)" />
      <circle cx="150" cy="45" r="22" fill="#FFF3D6" opacity="0.85" />
      <g fill="#7A2E2E">
        <rect x="20" y="140" width="160" height="60" />
        <path d="M60 140 a40 40 0 0 1 80 0 z" />
        <rect x="35" y="90" width="14" height="60" />
        <rect x="151" y="90" width="14" height="60" />
        <circle cx="42" cy="85" r="10" />
        <circle cx="158" cy="85" r="10" />
        <path d="M85 140 v-20 a15 15 0 0 1 30 0 v20 z" fill="#5C1F1F" />
      </g>
    </svg>
  );
}

export function TileMountains({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="mtnSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4C6FFF" /><stop offset="100%" stopColor="#A8C8FF" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#mtnSky)" />
      <polygon points="0,160 60,70 100,130 140,50 200,160" fill="#2B3A67" />
      <polygon points="20,160 60,90 90,140 130,80 200,160" fill="#48577F" opacity="0.9" />
      <polygon points="55,80 70,105 85,80 78,72 62,72" fill="#ffffff" />
      <polygon points="125,60 140,88 155,60 148,50 132,50" fill="#ffffff" />
    </svg>
  );
}

export function TileFlag({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice">
      <rect width="200" height="200" fill="#0B6E4F" />
      <rect width="60" height="200" fill="#ffffff" />
      <circle cx="130" cy="90" r="30" fill="#ffffff" />
      <circle cx="142" cy="90" r="25" fill="#0B6E4F" />
      <path d="M158 65l5 12 13 1-10 8 4 13-12-7-12 7 4-13-10-8 13-1z" fill="#ffffff" />
    </svg>
  );
}

export function TileMinar({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="minarSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7B2D8B" /><stop offset="100%" stopColor="#C285D6" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#minarSky)" />
      <rect x="70" y="180" width="60" height="20" fill="#F4E9D8" />
      <polygon points="80,180 120,180 112,120 88,120" fill="#EADFCB" />
      <rect x="90" y="60" width="20" height="65" fill="#F4E9D8" />
      <polygon points="88,60 112,60 100,30" fill="#E0C878" />
      <circle cx="100" cy="24" r="5" fill="#E0C878" />
      <circle cx="150" cy="35" r="16" fill="#FFF3D6" opacity="0.8" />
    </svg>
  );
}

export function TileCulture({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="cultureBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E85D75" /><stop offset="100%" stopColor="#FFA45B" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#cultureBg)" />
      <circle cx="100" cy="100" r="45" fill="none" stroke="#ffffff" strokeWidth="4" opacity="0.6" />
      <circle cx="100" cy="100" r="28" fill="#ffffff" opacity="0.9" />
      <path d="M100 72 a28 28 0 0 1 0 56 a20 20 0 0 0 0-56" fill="#E85D75" />
    </svg>
  );
}

export function TileDevelopment({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="devBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#12A594" /><stop offset="100%" stopColor="#7FE0C8" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#devBg)" />
      <rect x="30" y="120" width="30" height="80" fill="#ffffff" opacity="0.9" />
      <rect x="70" y="90" width="30" height="110" fill="#ffffff" />
      <rect x="110" y="60" width="30" height="140" fill="#ffffff" opacity="0.9" />
      <rect x="150" y="100" width="30" height="100" fill="#ffffff" opacity="0.8" />
    </svg>
  );
}
