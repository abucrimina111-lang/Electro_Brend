import React from 'react';

interface ProductImageRendererProps {
  type: string;
}

export const ProductImageRenderer: React.FC<ProductImageRendererProps> = ({ type }) => {
  const renderSvg = () => {
    switch (type) {
      // Orange Single Breaker / RCCB / RCBO (highly polished single pole model)
      case 'mcb':
      case 'mutai-mel18-rccb':
      case 'mutai-cmtb1-63-2p':
      case 'mutai-cmtb5le-63-rcbo':
        return (
          <svg viewBox="0 0 100 120" className="w-full h-full max-h-36 object-contain bg-white">
            <g transform="translate(10, 5)">
              {/* Main Breaker Frame */}
              <rect x="24" y="10" width="32" height="100" rx="4" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
              
              {/* Terminal screws */}
              <circle cx="40" cy="20" r="4" fill="#94a3b8" />
              <line x1="36" y1="20" x2="44" y2="20" stroke="#475569" strokeWidth="1.5" />
              <line x1="40" y1="16" x2="40" y2="24" stroke="#475569" strokeWidth="1.5" />

              <circle cx="40" cy="100" r="4" fill="#94a3b8" />
              <line x1="36" y1="100" x2="44" y2="100" stroke="#475569" strokeWidth="1.5" />

              {/* Circuit symbol on face */}
              <path d="M 40,30 L 40,38 L 46,42 M 40,46 L 40,54" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />

              {/* Lever cavity */}
              <rect x="29" y="52" width="22" height="30" rx="3" fill="#cbd5e1" />
              {/* Orange switch lever */}
              <rect x="32" y="55" width="16" height="18" rx="2" fill="#ea580c" />
              <rect x="32" y="55" width="16" height="4" fill="#fb923c" />
              <line x1="34" y1="64" x2="46" y2="64" stroke="#fff" strokeWidth="1.5" />

              {/* Rating text print */}
              <text x="40" y="47" textAnchor="middle" fontSize="6" fontFamily="monospace" fill="#0ea5e9" fontWeight="bold">MUTAI</text>
              <text x="40" y="90" textAnchor="middle" fontSize="6" fontFamily="monospace" fill="#64748b" fontWeight="bold">C25</text>
            </g>
          </svg>
        );

      // Red Triple Breaker / Industrial MCCB
      case 'mcb-3p':
      case 'mutai-cmtb1-125-c25':
      case 'mutai-cmtm1-1250-mccb':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full max-h-36 object-contain bg-white">
            <g transform="translate(10, 5)">
              {/* Main Breaker Frame Triple width */}
              <rect x="10" y="10" width="80" height="100" rx="5" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
              
              {/* Phase divider lines */}
              <line x1="36" y1="10" x2="36" y2="110" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="3,3" />
              <line x1="63" y1="10" x2="63" y2="110" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="3,3" />

              {/* Terminal screws for L1, L2, L3 */}
              <circle cx="23" cy="20" r="3.5" fill="#94a3b8" />
              <circle cx="50" cy="20" r="3.5" fill="#94a3b8" />
              <circle cx="77" cy="20" r="3.5" fill="#94a3b8" />

              <circle cx="23" cy="100" r="3.5" fill="#94a3b8" />
              <circle cx="50" cy="100" r="3.5" fill="#94a3b8" />
              <circle cx="77" cy="100" r="3.5" fill="#94a3b8" />

              {/* Connected triple handle switch */}
              <rect x="20" y="50" width="60" height="25" rx="3" fill="#cbd5e1" />
              
              {/* Combined Red Lever bar */}
              <rect x="24" y="53" width="52" height="15" rx="2" fill="#ef4444" />
              <rect x="24" y="53" width="52" height="3" fill="#fca5a5" />

              {/* Joining safety metal pin */}
              <line x1="18" y1="60" x2="82" y2="60" stroke="#475569" strokeWidth="2" />

              <text x="50" y="42" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="#0ea5e9" fontWeight="bold">MUTAI 3P</text>
              <text x="50" y="88" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#334155" fontWeight="bold">63 AMPE</text>
            </g>
          </svg>
        );

      // Surge protection device
      case 'spd':
      case 'mutai-cmt20-dc-spd':
        return (
          <svg viewBox="0 0 100 120" className="w-full h-full max-h-36 object-contain bg-white">
            <g transform="translate(10, 5)">
              {/* Surge protector housing */}
              <rect x="18" y="10" width="44" height="100" rx="4" fill="#0284c7" stroke="#026ca3" strokeWidth="2" />
              
              {/* Top and bottom terminals */}
              <rect x="26" y="4" width="8" height="6" fill="#64748b" rx="1" />
              <rect x="46" y="4" width="8" height="6" fill="#64748b" rx="1" />
              <rect x="36" y="110" width="8" height="6" fill="#64748b" rx="1" />

              {/* Module Cartridges (removable double pods) */}
              <rect x="23" y="24" width="15" height="72" rx="2" fill="#0369a1" stroke="#0284c7" strokeWidth="1" />
              <rect x="42" y="24" width="15" height="72" rx="2" fill="#0369a1" stroke="#0284c7" strokeWidth="1" />

              {/* Indicator Windows (GREEN means good) */}
              <rect x="27" y="32" width="7" height="12" rx="1" fill="#10b981" />
              <rect x="46" y="32" width="7" height="12" rx="1" fill="#10b981" />

              {/* Logo and spec labels */}
              <text x="31" y="54" textAnchor="middle" fontSize="5" fontFamily="monospace" fill="#e0f2fe" fontWeight="bold">T2</text>
              <text x="50" y="54" textAnchor="middle" fontSize="5" fontFamily="monospace" fill="#e0f2fe" fontWeight="bold">T2</text>

              <text x="31" y="68" textAnchor="middle" fontSize="4.5" fontFamily="monospace" fill="#38bdf8">U_c</text>
              <text x="31" y="74" textAnchor="middle" fontSize="4" fontFamily="monospace" fill="#fff">385V</text>

              <text x="50" y="68" textAnchor="middle" fontSize="4.5" fontFamily="monospace" fill="#38bdf8">I_max</text>
              <text x="50" y="74" textAnchor="middle" fontSize="4" fontFamily="monospace" fill="#fff">40kA</text>

              {/* Thunderbolt icon on SPD */}
              <path d="M 40,84 L 37,92 L 42,92 L 39,99" stroke="#facc15" strokeWidth="1" fill="none" />
            </g>
          </svg>
        );

      // Fuse Base Holder
      case 'fuse':
      case 'mutai-rt18-32x-fuse':
        return (
          <svg viewBox="0 0 100 120" className="w-full h-full max-h-36 object-contain bg-white">
            <g transform="translate(10, 5)">
              {/* Fuse Base Holder */}
              <rect x="24" y="10" width="32" height="100" rx="4" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
              
              {/* Removable drawer front */}
              <rect x="28" y="22" width="24" height="76" rx="3" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.5" />
              
              {/* Draw Handle grip */}
              <rect x="34" y="44" width="12" height="16" rx="2" fill="#94a3b8" />
              <rect x="36" y="48" width="8" height="4" rx="1" fill="#475569" />

              {/* Indicator Light (will be active/glowing yellow if there is current) */}
              <circle cx="40" cy="80" r="3.5" fill="#fcd34d" className="animate-pulse" />
              <circle cx="40" cy="80" r="1.5" fill="#fff" />

              {/* Specs printed */}
              <text x="40" y="18" textAnchor="middle" fontSize="4.5" fontFamily="monospace" fill="#334155" fontWeight="bold">RT18-32</text>
              <text x="40" y="38" textAnchor="middle" fontSize="5" fontFamily="monospace" fill="#1e293b" fontWeight="black">32A</text>
              <text x="40" y="94" textAnchor="middle" fontSize="4.5" fontFamily="monospace" fill="#475569">10x38</text>
            </g>
          </svg>
        );

      // Automatic Transfer Switch (ATS) / Industrial ATS
      case 'ats':
      case 'mutai-automatic-ats':
      case 'mutai-cmtq4-heavy-ats':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full max-h-36 object-contain bg-white">
            <g transform="translate(5, 5)">
              {/* ATS frame */}
              <rect x="10" y="10" width="90" height="100" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2.5" />
              
              {/* Inner divider (A power vs B power) */}
              <rect x="15" y="16" width="36" height="52" rx="4" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1" />
              <rect x="59" y="16" width="36" height="52" rx="4" fill="#fee2e2" stroke="#fca5a5" strokeWidth="1" />

              {/* Grid vs Gen indicators */}
              <text x="33" y="26" textAnchor="middle" fontSize="6.5" fontFamily="sans-serif" fill="#0369a1" fontWeight="bold">TARMОQ</text>
              <text x="77" y="26" textAnchor="middle" fontSize="6.5" fontFamily="sans-serif" fill="#991b1b" fontWeight="bold">GENERAT</text>

              {/* LED Status Dots */}
              <circle cx="24" cy="40" r="3" fill="#10b981" />
              <text x="32" y="42" fontSize="5" fontStyle="italic" fill="#0369a1">Aktiv</text>
              <circle cx="68" cy="40" r="3" fill="#94a3b8" />
              <text x="76" y="42" fontSize="5" fontStyle="italic" fill="#991b1b">Kutish</text>

              <rect x="20" y="52" width="26" height="10" rx="1.5" fill="#fff" stroke="#cbd5e1" id="label-voltage-a" />
              <text x="33" y="59.5" textAnchor="middle" fontSize="5.5" fontFamily="monospace" fill="#334155">220V</text>
              <rect x="64" y="52" width="26" height="10" rx="1.5" fill="#fff" stroke="#cbd5e1" id="label-voltage-r" />
              <text x="77" y="59.5" textAnchor="middle" fontSize="5.5" fontFamily="monospace" fill="#475569">000V</text>

              {/* Huge Red Rotary Dial Switch */}
              <circle cx="55" cy="84" r="16" fill="#475569" stroke="#334155" strokeWidth="2" />
              <circle cx="55" cy="84" r="11" fill="#ef4444" />
              
              {/* Lever Knob pointing to grid */}
              <rect x="52" y="66" width="6" height="22" rx="1.5" fill="#ffffff" transform="rotate(-35, 55, 84)" />
              
              {/* Mode selection label */}
              <text x="55" y="106" textAnchor="middle" fontSize="6" fontFamily="monospace" fill="#0284c7" fontWeight="bold">AUTO / MANUAL</text>
            </g>
          </svg>
        );

      // Smart Relay / Contactor
      case 'smart-relay':
      case 'mutai-cjx2-contactor':
        return (
          <svg viewBox="0 0 100 120" className="w-full h-full max-h-36 object-contain bg-white">
            <g transform="translate(10, 5)">
              {/* Relays Case (Glossy dark grey/blue) */}
              <rect x="15" y="15" width="50" height="90" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="2" />
              
              {/* Connection blocks on edge */}
              <rect x="25" y="5" width="8" height="10" fill="#f1f5f9" stroke="#94a3b8" />
              <rect x="47" y="5" width="8" height="10" fill="#f1f5f9" stroke="#94a3b8" />
              <rect x="25" y="105" width="8" height="10" fill="#f1f5f9" stroke="#94a3b8" />
              <rect x="47" y="105" width="8" height="10" fill="#f1f5f9" stroke="#94a3b8" />

              {/* Wi-fi symbol */}
              <path d="M 33,35 A 8,8 0 0,1 47,35 M 36,40 A 4,4 0 0,1 44,40 M 40,45 A 0.5,0.5 0 1,1 40,46" stroke="#0ea5e9" strokeWidth="1.5" fill="none" strokeLinecap="round" />

              {/* Smart chips logo */}
              <text x="40" y="60" textAnchor="middle" fontSize="6.5" fontFamily="sans-serif" fill="#fff" fontWeight="bold">ELECTRO</text>
              <text x="40" y="68" textAnchor="middle" fontSize="5.5" fontFamily="sans-serif" fill="#f97316" fontWeight="bold">Wi-Fi chip</text>

              {/* Active Status Ring */}
              <circle cx="40" cy="85" r="7" fill="#0c4a6e" stroke="#0ea5e9" strokeWidth="1" />
              <circle cx="40" cy="85" r="3" fill="#10b981" />
              <text x="40" y="91" textAnchor="middle" fontSize="4.5" fontFamily="monospace" fill="#0ea5e9">16A MAX</text>
            </g>
          </svg>
        );

      // Smart Socket
      case 'smart-socket':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full max-h-36 object-contain bg-white">
            <g transform="translate(10, 10)">
              {/* Outer beautiful glass plate */}
              <rect x="5" y="5" width="70" height="70" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="3" />
              <rect x="8" y="8" width="64" height="64" rx="6" fill="#f8fafc" />

              {/* Elegant silver chrome divider circle */}
              <circle cx="40" cy="40" r="24" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

              {/* Grounding contacts */}
              <line x1="40" y1="20" x2="40" y2="24" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
              <line x1="40" y1="56" x2="40" y2="60" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

              {/* Plug slots */}
              <rect x="26" y="37" width="6" height="6" rx="3" fill="#334155" />
              <rect x="48" y="37" width="6" height="6" rx="3" fill="#334155" />

              {/* Soft glowing Wi-Fi icon underplate */}
              <circle cx="40" cy="40" r="4" fill="#0ea5e9" opacity="0.15" />
              <circle cx="40" cy="40" r="2.5" fill="#0ea5e9" />
            </g>
          </svg>
        );

      // Stabilizer
      case 'stabilizer':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full max-h-36 object-contain bg-white">
            <g transform="translate(10, 5)">
              {/* Main bulky metal cabinet */}
              <rect x="15" y="10" width="70" height="100" rx="6" fill="#334155" stroke="#1e293b" strokeWidth="3" />
              <rect x="19" y="14" width="62" height="92" rx="4" fill="#0f172a" />

              {/* Metal handle on top */}
              <path d="M 35,10 L 35,5 L 65,5 L 65,10" stroke="#94a3b8" strokeWidth="2" fill="none" />

              {/* Large digital cyan readout display */}
              <rect x="25" y="24" width="50" height="26" rx="3" fill="#022c43" stroke="#0ea5e9" strokeWidth="1.5" />
              
              {/* Simulated segment text */}
              <text x="30" y="36" fontSize="5" fontFamily="monospace" fill="#38bdf8">KIRISH: 164V</text>
              <text x="30" y="46" fontSize="8" fontFamily="monospace" fill="#34d399" fontWeight="extrabold">CHIQ: 220V</text>

              {/* Cooling grills */}
              <line x1="25" y1="62" x2="75" y2="62" stroke="#334155" strokeWidth="1.5" />
              <line x1="25" y1="67" x2="75" y2="67" stroke="#334155" strokeWidth="1.5" />
              <line x1="25" y1="72" x2="75" y2="72" stroke="#334155" strokeWidth="1.5" />
              <line x1="25" y1="77" x2="75" y2="77" stroke="#334155" strokeWidth="1.5" />

              <text x="50" y="94" textAnchor="middle" fontSize="6.5" fontFamily="sans-serif" fill="#f97316" fontWeight="extrabold">10 kVA GUARD</text>
              <text x="50" y="101" textAnchor="middle" fontSize="4.5" fontFamily="monospace" fill="#cbd5e1">SERVO STABILIZER</text>
            </g>
          </svg>
        );

      // LED driver
      case 'led-driver':
        return (
          <svg viewBox="0 0 120 100" className="w-full h-full max-h-36 object-contain bg-white">
            <g transform="translate(10, 5)">
              {/* Aluminum cage chassis */}
              <rect x="10" y="15" width="80" height="70" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
              
              {/* Ventilation perforations (neat grid of dots) */}
              <circle cx="20" cy="28" r="1.5" fill="#475569" />
              <circle cx="30" cy="28" r="1.5" fill="#475569" />
              <circle cx="40" cy="28" r="1.5" fill="#475569" />
              <circle cx="50" cy="28" r="1.5" fill="#475569" />
              <circle cx="60" cy="28" r="1.5" fill="#475569" />
              <circle cx="70" cy="28" r="1.5" fill="#475569" />
              <circle cx="80" cy="28" r="1.5" fill="#475569" />

              <circle cx="20" cy="40" r="1.5" fill="#475569" />
              <circle cx="30" cy="40" r="1.5" fill="#475569" />
              <circle cx="40" cy="40" r="1.5" fill="#475569" />
              <circle cx="50" cy="40" r="1.5" fill="#475569" />
              <circle cx="60" cy="40" r="1.5" fill="#475569" />
              <circle cx="70" cy="40" r="1.5" fill="#475569" />
              <circle cx="80" cy="40" r="1.5" fill="#475569" />

              <circle cx="20" cy="52" r="1.5" fill="#475569" />
              <circle cx="30" cy="52" r="1.5" fill="#475569" />
              <circle cx="40" cy="52" r="1.5" fill="#475569" />
              <circle cx="50" cy="52" r="1.5" fill="#475569" />
              <circle cx="60" cy="52" r="1.5" fill="#475569" />
              <circle cx="70" cy="52" r="1.5" fill="#475569" />
              <circle cx="80" cy="52" r="1.5" fill="#475569" />

              {/* Golden Connection strip */}
              <rect x="25" y="70" width="50" height="13" fill="#b45309" rx="1" />
              
              {/* Terminals screws inside strip */}
              <circle cx="30" cy="76" r="2" fill="#e2e8f0" />
              <circle cx="38" cy="76" r="2" fill="#e2e8f0" />
              <circle cx="46" cy="76" r="2" fill="#e2e8f0" />
              <circle cx="54" cy="76" r="2" fill="#e2e8f0" />
              <circle cx="62" cy="76" r="2" fill="#e2e8f0" />
              <circle cx="70" cy="76" r="2" fill="#e2e8f0" />

              <text x="50" y="65" textAnchor="middle" fontSize="5" fontFamily="monospace" fill="#0369a1" fontWeight="bold">INPUT: 220V AC / OUTPUT: 12V DC</text>
            </g>
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full max-h-36 object-contain bg-white">
            <rect width="100" height="100" fill="#ffffff" />
            <circle cx="50" cy="50" r="32" fill="#ef4444" opacity="0.1" />
            <text x="50" y="54" textAnchor="middle" fontSize="11" fill="#dc2626" fontWeight="bold">MUTAI</text>
          </svg>
        );
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-white">
      {renderSvg()}
    </div>
  );
};
