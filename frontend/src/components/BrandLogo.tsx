interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Bespoke architectural crest & XL monogram logo for XTREME LAW.
 * Combines a judicial shield, balanced scales beam, and geometric XL serif-inspired emblem.
 */
export function BrandLogo({
  variant = 'dark',
  showTagline = true,
  size = 'md',
}: BrandLogoProps) {
  const dimensions =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-11 w-11';
  const titleSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  const textColor = variant === 'light' ? 'text-white' : 'text-navy';
  const subColor = variant === 'light' ? 'text-gold-light/85' : 'text-slate-500';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative flex ${dimensions} shrink-0 items-center justify-center rounded-sm bg-navy border border-gold/60 shadow-sm overflow-hidden`}
      >
        <svg
          viewBox="0 0 64 64"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="xtremeLogoGold" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E6CE97" />
              <stop offset="50%" stopColor="#C6A15B" />
              <stop offset="100%" stopColor="#9C7836" />
            </linearGradient>
          </defs>

          {/* Subtle corner architectural frame */}
          <rect
            x="4"
            y="4"
            width="56"
            height="56"
            rx="3"
            stroke="url(#xtremeLogoGold)"
            strokeOpacity="0.4"
            strokeWidth="1"
          />

          {/* Top Scales Beam Accent */}
          <path
            d="M17 16H47"
            stroke="url(#xtremeLogoGold)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="32" cy="13.5" r="2" fill="#E6CE97" />
          <path d="M17 16L14 22.5H20L17 16Z" stroke="#E6CE97" strokeWidth="1" strokeOpacity="0.85" />
          <path d="M47 16L44 22.5H50L47 16Z" stroke="#E6CE97" strokeWidth="1" strokeOpacity="0.85" />

          {/* Architectural XL Monogram */}
          <path
            d="M19 27L31 46M31 27L19 46"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M36 27V46H46"
            stroke="url(#xtremeLogoGold)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Base Rule */}
          <line
            x1="16"
            y1="52"
            x2="48"
            y2="52"
            stroke="url(#xtremeLogoGold)"
            strokeWidth="1.2"
            strokeOpacity="0.7"
          />
        </svg>
      </span>

      <div className="leading-tight">
        <span className={`block font-display ${titleSize} font-semibold tracking-[0.14em] ${textColor}`}>
          XTREME <span className="text-gold">LAW</span>
        </span>
        {showTagline && (
          <span
            className={`block text-[10px] font-medium uppercase tracking-[0.22em] ${subColor}`}
          >
            Legal Clarity · Guidance
          </span>
        )}
      </div>
    </div>
  );
}
