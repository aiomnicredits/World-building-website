import React from 'react';

interface ServiceArtworkProps {
  id: string;
  className?: string;
}

export const ServiceArtwork: React.FC<ServiceArtworkProps> = ({ id, className = '' }) => {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#0F1F1B] ${className}`}
      aria-hidden="true"
    >
      {/* Subtle architectural contour glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_20%,rgba(232,106,51,0.22),transparent_60%),radial-gradient(ellipse_at_15%_90%,rgba(107,197,163,0.14),transparent_55%)]" />

      {id === 'srv-marketing' && (
        <svg viewBox="0 0 480 260" className="relative h-full w-full" fill="none">
          <defs>
            <linearGradient id="mktArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E86A33" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#E86A33" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Grid lines */}
          {[56, 102, 148, 194].map((y) => (
            <line key={y} x1="28" y2={y} y1={y} x2="452" stroke="#FFFFFF" strokeOpacity="0.06" />
          ))}
          {/* Main growth card */}
          <rect x="28" y="34" width="290" height="192" rx="16" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
          <text x="48" y="64" fill="#98ABA5" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.4">META &amp; LEAD FUNNEL</text>
          <text x="48" y="96" fill="#FFFFFF" fontSize="28" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">+318%</text>
          <rect x="150" y="76" width="66" height="22" rx="11" fill="rgba(232,106,51,0.2)" stroke="#E86A33" strokeOpacity="0.6" />
          <text x="183" y="91" textAnchor="middle" fill="#FFAD88" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">ROAS 4.6x</text>
          <path d="M48 188 C95 182, 118 148, 162 152 C202 156, 224 114, 298 98 L298 206 L48 206 Z" fill="url(#mktArea)" />
          <path d="M48 188 C95 182, 118 148, 162 152 C202 156, 224 114, 298 98" stroke="#E86A33" strokeWidth="3" strokeLinecap="round" />
          <circle cx="298" cy="98" r="6" fill="#F8F6F1" stroke="#E86A33" strokeWidth="3" />
          {/* Floating social reach card */}
          <rect x="334" y="54" width="118" height="150" rx="16" fill="#152B25" stroke="rgba(255,255,255,0.15)" />
          <rect x="350" y="72" width="46" height="8" rx="4" fill="#E86A33" />
          <rect x="350" y="90" width="86" height="46" rx="10" fill="rgba(255,255,255,0.06)" />
          <circle cx="393" cy="113" r="13" fill="#E86A33" fillOpacity="0.25" />
          <path d="M389 107 L400 113 L389 119 Z" fill="#F8F6F1" />
          <rect x="350" y="148" width="82" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.7" />
          <rect x="350" y="162" width="60" height="6" rx="3" fill="#98ABA5" fillOpacity="0.6" />
          <rect x="350" y="178" width="86" height="14" rx="7" fill="#E86A33" />
        </svg>
      )}

      {id === 'srv-seo' && (
        <svg viewBox="0 0 480 260" className="relative h-full w-full" fill="none">
          {/* Concentric search radar rings */}
          {[56, 98, 140].map((r) => (
            <circle key={r} cx="348" cy="130" r={r} stroke="#E86A33" strokeOpacity="0.16" strokeDasharray="4 6" />
          ))}
          {/* Search bar pill */}
          <rect x="32" y="34" width="320" height="44" rx="22" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" />
          <circle cx="60" cy="56" r="8" stroke="#E86A33" strokeWidth="2.4" />
          <line x1="66" y1="62" x2="72" y2="68" stroke="#E86A33" strokeWidth="2.4" strokeLinecap="round" />
          <text x="86" y="60" fill="#F8F6F1" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">best IT company in ongole</text>
          <rect x="292" y="42" width="52" height="28" rx="14" fill="#E86A33" />
          <text x="318" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">#1</text>

          {/* Ascending SEO ranking bars */}
          {[
            { x: 54, h: 48, fill: 'rgba(255,255,255,0.16)' },
            { x: 108, h: 72, fill: 'rgba(255,255,255,0.22)' },
            { x: 162, h: 96, fill: 'rgba(255,255,255,0.28)' },
            { x: 216, h: 120, fill: '#F8F6F1' },
            { x: 270, h: 142, fill: '#E86A33' },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={224 - b.h} width="38" height={b.h} rx="8" fill={b.fill} />
              <circle cx={b.x + 19} cy={224 - b.h - 10} r="3" fill={i === 4 ? '#FFAD88' : '#98ABA5'} opacity="0.7" />
            </g>
          ))}

          {/* Core Web Vitals badge */}
          <rect x="334" y="96" width="114" height="128" rx="16" fill="#142923" stroke="rgba(255,255,255,0.16)" />
          <circle cx="391" cy="144" r="30" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
          <circle cx="391" cy="144" r="30" stroke="#6BC5A3" strokeWidth="6" strokeDasharray="176 188" strokeLinecap="round" transform="rotate(-90 391 144)" />
          <text x="391" y="150" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono, monospace">99</text>
          <text x="391" y="192" textAnchor="middle" fill="#98ABA5" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1">SCHEMA · SEO</text>
          <text x="391" y="207" textAnchor="middle" fill="#F8F6F1" fontSize="10" fontWeight="700">Top Ranking</text>
        </svg>
      )}

      {id === 'srv-web' && (
        <svg viewBox="0 0 480 260" className="relative h-full w-full" fill="none">
          {/* Outer browser frame */}
          <rect x="36" y="28" width="408" height="206" rx="16" fill="#132620" stroke="rgba(255,255,255,0.18)" />
          <rect x="36" y="28" width="408" height="32" rx="16" fill="rgba(255,255,255,0.06)" />
          <circle cx="56" cy="44" r="4" fill="#E86A33" />
          <circle cx="70" cy="44" r="4" fill="#F8F6F1" fillOpacity="0.4" />
          <circle cx="84" cy="44" r="4" fill="#6BC5A3" fillOpacity="0.55" />
          <rect x="148" y="37" width="184" height="14" rx="7" fill="rgba(255,255,255,0.08)" />
          {/* Hero layout mockup inside browser */}
          <rect x="58" y="84" width="150" height="16" rx="5" fill="#F8F6F1" />
          <rect x="58" y="108" width="120" height="16" rx="5" fill="#E86A33" />
          <rect x="58" y="138" width="166" height="6" rx="3" fill="#98ABA5" fillOpacity="0.65" />
          <rect x="58" y="150" width="138" height="6" rx="3" fill="#98ABA5" fillOpacity="0.45" />
          <rect x="58" y="174" width="84" height="26" rx="13" fill="#F8F6F1" />
          <rect x="150" y="174" width="76" height="26" rx="13" stroke="rgba(255,255,255,0.3)" />
          {/* Right 3D cube wireframe inside browser */}
          <rect x="252" y="76" width="170" height="138" rx="12" fill="rgba(15,31,27,0.85)" stroke="rgba(232,106,51,0.35)" />
          <polygon points="337,96 385,122 385,168 337,194 289,168 289,122" fill="rgba(232,106,51,0.12)" stroke="#E86A33" strokeWidth="1.8" />
          <line x1="337" y1="96" x2="337" y2="148" stroke="#F8F6F1" strokeOpacity="0.5" />
          <line x1="289" y1="122" x2="337" y2="148" stroke="#F8F6F1" strokeOpacity="0.5" />
          <line x1="385" y1="122" x2="337" y2="148" stroke="#F8F6F1" strokeOpacity="0.5" />
          <line x1="337" y1="148" x2="337" y2="194" stroke="#E86A33" strokeWidth="1.8" />
          <circle cx="337" cy="148" r="5" fill="#F8F6F1" />
        </svg>
      )}

      {id === 'srv-mobile' && (
        <svg viewBox="0 0 480 260" className="relative h-full w-full" fill="none">
          {/* Left tilted phone */}
          <g transform="translate(132 22) rotate(-8 56 105)">
            <rect x="0" y="0" width="114" height="214" rx="22" fill="#0B1613" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
            <rect x="8" y="8" width="98" height="198" rx="16" fill="#F8F6F1" />
            <rect x="38" y="14" width="38" height="6" rx="3" fill="#0F1F1B" fillOpacity="0.2" />
            <rect x="18" y="34" width="78" height="58" rx="12" fill="#0F1F1B" />
            <circle cx="36" cy="54" r="9" fill="#E86A33" />
            <rect x="52" y="48" width="34" height="6" rx="3" fill="#F8F6F1" />
            <rect x="52" y="60" width="24" height="5" rx="2.5" fill="#98ABA5" />
            <rect x="18" y="106" width="78" height="28" rx="8" fill="#EFECE3" />
            <rect x="18" y="142" width="78" height="28" rx="8" fill="#EFECE3" />
            <rect x="18" y="178" width="78" height="18" rx="9" fill="#E86A33" />
          </g>
          {/* Right hero phone */}
          <g transform="translate(238 26) rotate(7 60 106)">
            <rect x="0" y="0" width="120" height="220" rx="24" fill="#162E28" stroke="#E86A33" strokeOpacity="0.65" strokeWidth="2" />
            <rect x="9" y="9" width="102" height="202" rx="17" fill="#0F1F1B" />
            <rect x="42" y="15" width="36" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
            <text x="22" y="48" fill="#98ABA5" fontSize="8" fontFamily="JetBrains Mono, monospace">iOS &amp; ANDROID</text>
            <text x="22" y="68" fill="#FFFFFF" fontSize="15" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">Live App</text>
            <rect x="20" y="84" width="80" height="50" rx="12" fill="rgba(232,106,51,0.2)" stroke="#E86A33" strokeOpacity="0.7" />
            <path d="M30 120 Q48 98, 66 108 T90 96" stroke="#F8F6F1" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <rect x="20" y="146" width="37" height="36" rx="10" fill="rgba(255,255,255,0.08)" />
            <rect x="63" y="146" width="37" height="36" rx="10" fill="rgba(255,255,255,0.08)" />
            <circle cx="38.5" cy="164" r="6" fill="#6BC5A3" />
            <circle cx="81.5" cy="164" r="6" fill="#E86A33" />
          </g>
        </svg>
      )}

      {id === 'srv-software' && (
        <svg viewBox="0 0 480 260" className="relative h-full w-full" fill="none">
          {/* Workflow connection curves */}
          <path d="M128 84 C178 84, 178 130, 212 130" stroke="#E86A33" strokeWidth="2.2" />
          <path d="M128 178 C178 178, 178 130, 212 130" stroke="#6BC5A3" strokeWidth="2.2" strokeOpacity="0.75" />
          <path d="M312 130 C342 130, 342 84, 366 84" stroke="#E86A33" strokeWidth="2.2" />
          <path d="M312 130 C342 130, 342 178, 366 178" stroke="#F8F6F1" strokeWidth="1.8" strokeOpacity="0.4" />
          {/* Left node cards */}
          <rect x="30" y="54" width="98" height="60" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)" />
          <circle cx="48" cy="74" r="5" fill="#E86A33" />
          <text x="60" y="78" fill="#F8F6F1" fontSize="10" fontWeight="700">CRM Leads</text>
          <rect x="44" y="92" width="68" height="8" rx="4" fill="#98ABA5" fillOpacity="0.45" />

          <rect x="30" y="148" width="98" height="60" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)" />
          <circle cx="48" cy="168" r="5" fill="#6BC5A3" />
          <text x="60" y="172" fill="#F8F6F1" fontSize="10" fontWeight="700">Billing API</text>
          <rect x="44" y="186" width="60" height="8" rx="4" fill="#98ABA5" fillOpacity="0.45" />

          {/* Center command hub */}
          <rect x="212" y="72" width="100" height="116" rx="16" fill="#17322B" stroke="#E86A33" strokeWidth="2" />
          <text x="262" y="102" textAnchor="middle" fill="#FFAD88" fontSize="9" fontFamily="JetBrains Mono, monospace">CORE ENGINE</text>
          <rect x="228" y="114" width="68" height="26" rx="6" fill="#0F1F1B" />
          <text x="262" y="131" textAnchor="middle" fill="#F8F6F1" fontSize="10" fontWeight="800">Admin Hub</text>
          <rect x="228" y="148" width="68" height="24" rx="6" fill="#E86A33" />
          <text x="262" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">AUTO SYNC</text>

          {/* Right output nodes */}
          <rect x="366" y="54" width="88" height="60" rx="12" fill="#F8F6F1" />
          <text x="410" y="82" textAnchor="middle" fill="#0F1F1B" fontSize="10" fontWeight="800">Reports</text>
          <text x="410" y="96" textAnchor="middle" fill="#52605B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">LIVE KPI</text>

          <rect x="366" y="148" width="88" height="60" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)" />
          <text x="410" y="176" textAnchor="middle" fill="#F8F6F1" fontSize="10" fontWeight="700">WhatsApp</text>
          <text x="410" y="191" textAnchor="middle" fill="#6BC5A3" fontSize="8.5" fontFamily="JetBrains Mono, monospace">WEBHOOK</text>
        </svg>
      )}

      {id === 'demo-portal' && (
        <svg viewBox="0 0 480 260" className="relative h-full w-full" fill="none">
          {/* Topographic horizon lines */}
          {[148, 170, 194, 222].map((y, i) => (
            <path
              key={y}
              d={`M0 ${y} Q120 ${y - 20 + i * 3}, 240 ${y} T480 ${y - 6}`}
              stroke={i === 1 ? '#E86A33' : '#6BC5A3'}
              strokeOpacity={0.3 - i * 0.04}
              strokeWidth="1.2"
            />
          ))}
          {/* Floating dark glass portal cards */}
          <rect x="44" y="42" width="246" height="148" rx="16" fill="rgba(15,31,27,0.82)" stroke="rgba(255,255,255,0.22)" />
          <rect x="64" y="62" width="66" height="16" rx="8" fill="rgba(232,106,51,0.25)" stroke="#E86A33" strokeOpacity="0.8" />
          <text x="97" y="73" textAnchor="middle" fill="#FFAD88" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">3D PORTAL</text>
          <rect x="64" y="90" width="168" height="14" rx="4" fill="#FFFFFF" />
          <rect x="64" y="112" width="128" height="14" rx="4" fill="#E86A33" />
          <rect x="64" y="142" width="90" height="24" rx="12" fill="#F8F6F1" />
          {/* Tech pills floating right */}
          {[
            { label: 'Next.js 15', y: 48, accent: false },
            { label: 'TypeScript', y: 86, accent: false },
            { label: 'Three.js', y: 124, accent: true },
            { label: 'Tailwind CSS', y: 162, accent: false },
          ].map((p) => (
            <g key={p.label}>
              <rect
                x="318"
                y={p.y}
                width="118"
                height="28"
                rx="14"
                fill={p.accent ? '#E86A33' : 'rgba(255,255,255,0.1)'}
                stroke={p.accent ? '#E86A33' : 'rgba(255,255,255,0.2)'}
              />
              <text
                x="377"
                y={p.y + 18}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
};
