export function GallerySchematic({
  variant,
  className = '',
}: {
  variant: 'architecture' | 'dome' | 'optics';
  className?: string;
}) {
  if (variant === 'architecture') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-b from-[#060B0D] via-[#0E171B] to-[#081014] flex items-center justify-center ${className}`}
      >
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="archGlow" cx="50%" cy="62%" r="46%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" />
              <stop offset="65%" stopColor="#0E4A56" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#090F11" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="domeShell" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B4D54" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#1B282D" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0C1417" stopOpacity="1" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#archGlow)" />
          <g stroke="#22D3EE" strokeOpacity="0.16" strokeWidth="0.75">
            <line x1="20" y1="220" x2="380" y2="220" />
            <line x1="60" y1="242" x2="340" y2="242" />
            <line x1="200" y1="36" x2="200" y2="220" strokeDasharray="3 4" />
          </g>
          <g fill="#E2E8F0" opacity="0.65">
            <circle cx="52" cy="48" r="1.2" />
            <circle cx="108" cy="34" r="1" />
            <circle cx="148" cy="68" r="1.3" />
            <circle cx="272" cy="42" r="1.1" />
            <circle cx="326" cy="62" r="1.4" />
            <circle cx="356" cy="112" r="1" />
            <circle cx="74" cy="108" r="1" />
            <circle cx="298" cy="96" r="0.9" />
          </g>
          <ellipse cx="200" cy="220" rx="142" ry="18" fill="#0B1316" stroke="#22D3EE" strokeOpacity="0.4" strokeWidth="1" />
          <path
            d="M78 220 C78 122 132 76 200 76 C268 76 322 122 322 220 Z"
            fill="url(#domeShell)"
            stroke="#8AEBFF"
            strokeOpacity="0.55"
            strokeWidth="1.25"
          />
          <path
            d="M112 220 C112 138 150 76 200 76 C250 76 288 138 288 220"
            fill="none"
            stroke="#22D3EE"
            strokeOpacity="0.28"
            strokeWidth="0.9"
          />
          <path
            d="M150 220 C150 148 172 76 200 76 C228 76 250 148 250 220"
            fill="none"
            stroke="#22D3EE"
            strokeOpacity="0.22"
            strokeWidth="0.9"
          />
          <path
            d="M92 174 Q200 156 308 174"
            fill="none"
            stroke="#8AEBFF"
            strokeOpacity="0.28"
            strokeWidth="0.9"
          />
          <path
            d="M118 128 Q200 112 282 128"
            fill="none"
            stroke="#8AEBFF"
            strokeOpacity="0.24"
            strokeWidth="0.9"
          />
          <path
            d="M174 220 L186 196 L214 196 L226 220"
            fill="#22D3EE"
            fillOpacity="0.2"
            stroke="#8AEBFF"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          <text
            x="200"
            y="268"
            textAnchor="middle"
            fill="#8AEBFF"
            fillOpacity="0.75"
            fontSize="9"
            fontFamily="Spline Sans Mono, monospace"
            letterSpacing="2"
          >
            Ø 25M TITANIUM SHELL · 360° ELEVATION
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'dome') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-b from-[#071115] via-[#0B171C] to-[#080E11] flex items-center justify-center ${className}`}
      >
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="domeInner" cx="50%" cy="46%" r="50%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.34" />
              <stop offset="60%" stopColor="#123842" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#090F11" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#domeInner)" />
          <g fill="none" stroke="#22D3EE">
            <circle cx="200" cy="144" r="98" strokeOpacity="0.45" strokeWidth="1.2" />
            <circle cx="200" cy="144" r="76" strokeOpacity="0.28" strokeWidth="0.9" />
            <circle cx="200" cy="144" r="52" strokeOpacity="0.22" strokeWidth="0.8" />
            <ellipse cx="200" cy="144" rx="98" ry="36" strokeOpacity="0.3" strokeWidth="0.9" />
            <ellipse cx="200" cy="144" rx="98" ry="68" strokeOpacity="0.2" strokeWidth="0.8" />
            <ellipse cx="200" cy="144" rx="36" ry="98" strokeOpacity="0.24" strokeWidth="0.8" />
            <ellipse cx="200" cy="144" rx="68" ry="98" strokeOpacity="0.18" strokeWidth="0.8" />
          </g>
          <g fill="#E2E8F0">
            <circle cx="176" cy="112" r="1.4" opacity="0.85" />
            <circle cx="222" cy="106" r="1.2" opacity="0.8" />
            <circle cx="152" cy="138" r="1.3" opacity="0.7" />
            <circle cx="244" cy="134" r="1.6" opacity="0.85" />
            <circle cx="200" cy="144" r="2.2" fill="#8AEBFF" />
            <circle cx="184" cy="168" r="1.1" opacity="0.7" />
            <circle cx="218" cy="172" r="1.2" opacity="0.75" />
          </g>
          <g fill="#22D3EE" fillOpacity="0.22" stroke="#8AEBFF" strokeOpacity="0.55" strokeWidth="0.8">
            <path d="M132 222 A110 110 0 0 1 268 222" fill="none" />
            <path d="M148 232 A92 92 0 0 1 252 232" fill="none" />
          </g>
          <text
            x="200"
            y="268"
            textAnchor="middle"
            fill="#8AEBFF"
            fillOpacity="0.75"
            fontSize="9"
            fontFamily="Spline Sans Mono, monospace"
            letterSpacing="2"
          >
            360° × 180° · 154 RECLINING SEATS
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#070C0F] via-[#0D181E] to-[#081014] flex items-center justify-center ${className}`}
    >
      <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="lensCore" cx="50%" cy="48%" r="42%">
            <stop offset="0%" stopColor="#8AEBFF" stopOpacity="0.45" />
            <stop offset="35%" stopColor="#22D3EE" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#090F11" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="url(#lensCore)" />
        <g stroke="#22D3EE" strokeOpacity="0.22" strokeWidth="0.8">
          <line x1="40" y1="144" x2="360" y2="144" strokeDasharray="4 4" />
          <line x1="200" y1="36" x2="200" y2="246" strokeDasharray="4 4" />
        </g>
        <g fill="none">
          <circle cx="200" cy="144" r="88" stroke="#3C494C" strokeWidth="2.2" />
          <circle cx="200" cy="144" r="74" stroke="#8AEBFF" strokeOpacity="0.55" strokeWidth="1.2" />
          <circle cx="200" cy="144" r="56" stroke="#22D3EE" strokeOpacity="0.45" strokeWidth="1" />
          <circle cx="200" cy="144" r="38" stroke="#8AEBFF" strokeOpacity="0.7" strokeWidth="1.4" />
          <circle cx="200" cy="144" r="18" fill="#0B191E" stroke="#22D3EE" strokeWidth="1.5" />
          <circle cx="200" cy="144" r="6" fill="#8AEBFF" fillOpacity="0.85" />
        </g>
        <g stroke="#8AEBFF" strokeOpacity="0.5" strokeWidth="1">
          <path d="M126 112 L152 126" />
          <path d="M274 112 L248 126" />
          <path d="M126 176 L152 162" />
          <path d="M274 176 L248 162" />
        </g>
        <circle cx="176" cy="120" r="3" fill="#E2E8F0" fillOpacity="0.75" />
        <text
          x="200"
          y="268"
          textAnchor="middle"
          fill="#8AEBFF"
          fillOpacity="0.75"
          fontSize="9"
          fontFamily="Spline Sans Mono, monospace"
          letterSpacing="2"
        >
          8K DUAL LASER · 1,000,000:1 OPTICS
        </text>
      </svg>
    </div>
  );
}
