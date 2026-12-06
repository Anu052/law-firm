import { ShieldCheck, Scale, Landmark } from 'lucide-react';

/**
 * Architectural Chambers & Judicial Emblem visual plate for the Hero section.
 * Designed with deep navy (#101C32) and champagne gold (#C6A15B) geometry for instant crisp rendering.
 */
export function HeroChambersPlate() {
  return (
    <div className="relative overflow-hidden rounded-sm border border-gold/30 bg-navy p-8 sm:p-10 shadow-editorial text-white">
      {/* Subtle architectural grid & vignette */}
      <div className="pointer-events-none absolute inset-0 bg-navy-grid opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Top architectural bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/50 bg-navy-light text-gold">
            <Scale className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Regional Practice
            </p>
            <p className="font-serif text-sm text-white/90">Punjab · Haryana · Chandigarh</p>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-sm border border-gold/30 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-wider text-gold-light uppercase">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Confidential Counsel
        </span>
      </div>

      {/* Bespoke Courthouse Colonnade & Scales Architectural SVG */}
      <div className="relative z-10 my-7 flex items-center justify-center">
        <svg
          viewBox="0 0 520 280"
          className="w-full h-auto max-h-[260px]"
          role="img"
          aria-label="Architectural illustration symbolizing legal clarity, civic columns, and balanced justice"
        >
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DFC58D" />
              <stop offset="50%" stopColor="#C6A15B" />
              <stop offset="100%" stopColor="#9D7938" />
            </linearGradient>
            <linearGradient id="colGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1D3156" />
              <stop offset="100%" stopColor="#0D172B" />
            </linearGradient>
          </defs>

          {/* Outer architectural frame */}
          <rect
            x="16"
            y="14"
            width="488"
            height="252"
            rx="4"
            fill="#0D172B"
            stroke="#C6A15B"
            strokeOpacity="0.35"
            strokeWidth="1"
          />

          {/* Classical colonnade silhouette inspired by civic High Court architecture */}
          <path d="M56 76 L260 28 L464 76 Z" fill="none" stroke="url(#goldGrad)" strokeWidth="1.4" />
          <line x1="48" y1="84" x2="472" y2="84" stroke="#C6A15B" strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="48" y1="234" x2="472" y2="234" stroke="#C6A15B" strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="36" y1="244" x2="484" y2="244" stroke="#C6A15B" strokeOpacity="0.25" strokeWidth="1" />

          {/* Six fluted architectural pillars */}
          {[76, 140, 204, 316, 380, 444].map((x) => (
            <g key={x}>
              <rect
                x={x - 12}
                y="90"
                width="24"
                height="138"
                fill="url(#colGrad)"
                stroke="#C6A15B"
                strokeOpacity="0.28"
                strokeWidth="0.9"
              />
              <line x1={x - 4} y1="96" x2={x - 4} y2="222" stroke="#C6A15B" strokeOpacity="0.16" strokeWidth="1" />
              <line x1={x + 4} y1="96" x2={x + 4} y2="222" stroke="#C6A15B" strokeOpacity="0.16" strokeWidth="1" />
            </g>
          ))}

          {/* Central luminous medallion with scales */}
          <circle cx="260" cy="158" r="54" fill="#101C32" stroke="url(#goldGrad)" strokeWidth="1.6" />
          <circle cx="260" cy="158" r="46" fill="none" stroke="#C6A15B" strokeOpacity="0.28" strokeWidth="0.9" strokeDasharray="3 3" />

          {/* Scales of Justice */}
          <line x1="260" y1="126" x2="260" y2="188" stroke="url(#goldGrad)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="238" y1="188" x2="282" y2="188" stroke="url(#goldGrad)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="226" y1="140" x2="294" y2="140" stroke="url(#goldGrad)" strokeWidth="2" strokeLinecap="round" />

          <path d="M226 140 L214 164 Q226 173 238 164 Z" fill="#C6A15B" fillOpacity="0.18" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M294 140 L282 164 Q294 173 306 164 Z" fill="#C6A15B" fillOpacity="0.18" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="260" cy="126" r="3.5" fill="#DFC58D" />
        </svg>
      </div>

      {/* Bottom factual jurisdiction pillars */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-5">
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold font-semibold">High Court &amp; Tribunals</p>
          <p className="text-xs text-white/80 leading-relaxed">
            Punjab &amp; Haryana High Court, Chandigarh &amp; statutory forums
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold font-semibold">9 Core Practice Areas</p>
          <p className="text-xs text-white/80 leading-relaxed">
            Civil, Property, Criminal, Family, Corporate, Banking &amp; Documentation
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold font-semibold">Direct Consultation</p>
          <p className="text-xs text-white/80 leading-relaxed">
            Structured review via Form, Email &amp; WhatsApp
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Editorial Advisory Plate for About / Legal Approach section.
 */
export function AdvisoryVisualPlate() {
  return (
    <div className="relative overflow-hidden rounded-sm border border-border-subtle bg-navy p-8 sm:p-10 text-white shadow-editorial">
      <div className="pointer-events-none absolute inset-0 bg-navy-grid opacity-60" aria-hidden="true" />
      <div className="relative z-10 space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            Advisory Framework
          </span>
          <Landmark className="h-5 w-5 text-gold/80" aria-hidden="true" />
        </div>

        <blockquote className="font-display text-2xl sm:text-3xl leading-snug text-white">
          “Clarity in facts, precision in drafting, and disciplined preparation at every stage of a legal matter.”
        </blockquote>

        <div className="h-px w-16 bg-gold" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="rounded-sm border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold mb-1.5">
              01 · Case Assessment
            </p>
            <p className="text-xs text-white/80 leading-relaxed">
              Thorough review of documents, timelines, and applicable statutory provisions before recommending action.
            </p>
          </div>
          <div className="rounded-sm border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold mb-1.5">
              02 · Transparent Updates
            </p>
            <p className="text-xs text-white/80 leading-relaxed">
              Clear communication regarding procedural stages, filings, and documentation requirements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
