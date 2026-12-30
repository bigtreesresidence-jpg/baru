import React from 'react';

interface EstateVisualProps {
  type: 'hero' | 'grand' | 'pine' | 'cedar' | 'gate' | 'nature';
  className?: string;
  aspectRatio?: '16:9' | '4:3' | '3:2' | '21:9';
}

export const EstateVisual: React.FC<EstateVisualProps> = ({
  type,
  className = '',
  aspectRatio = '16:9',
}) => {
  const aspectClass =
    aspectRatio === '16:9'
      ? 'aspect-[16/9]'
      : aspectRatio === '4:3'
      ? 'aspect-[4/3]'
      : aspectRatio === '21:9'
      ? 'aspect-[21/9]'
      : 'aspect-[3/2]';

  return (
    <div className={`relative overflow-hidden bg-[#0c1219] w-full ${aspectClass} ${className}`}>
      {type === 'hero' && (
        <svg
          viewBox="0 0 1600 900"
          className="w-full h-full object-cover select-none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="bandungSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#08101a" />
              <stop offset="50%" stopColor="#142436" />
              <stop offset="80%" stopColor="#223b49" />
              <stop offset="100%" stopColor="#354d52" />
            </linearGradient>
            <linearGradient id="warmWindow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff8e1" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="roofShingle" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="concreteRoad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e2633" />
              <stop offset="100%" stopColor="#0f141d" />
            </linearGradient>
            <linearGradient id="pineTrunk" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3e2717" />
              <stop offset="100%" stopColor="#24140a" />
            </linearGradient>
            <radialGradient id="twilightGlow" cx="60%" cy="55%" r="60%">
              <stop offset="0%" stopColor="#d97706" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Twilight Sky */}
          <rect width="1600" height="900" fill="url(#bandungSky)" />
          <rect width="1600" height="900" fill="url(#twilightGlow)" />

          {/* Distant South Bandung Mountain Ridge (Gunung Malabar / Soreang range) */}
          <path
            d="M 0 520 Q 300 420, 650 470 T 1200 430 T 1600 480 L 1600 900 L 0 900 Z"
            fill="#091420"
            opacity="0.8"
          />
          <path
            d="M 0 560 Q 400 490, 850 530 T 1600 510 L 1600 900 L 0 900 Z"
            fill="#0b1a26"
            opacity="0.9"
          />

          {/* Signature Big Pine & Tropical Trees (Hence "The Big Trees Residence") */}
          <g transform="translate(1300, 180)">
            {/* Massive Shade Pine Tree */}
            <rect x="90" y="220" width="40" height="420" fill="url(#pineTrunk)" rx="4" />
            {/* Layered Canopies */}
            <ellipse cx="110" cy="200" rx="140" ry="90" fill="#0c2317" opacity="0.95" />
            <ellipse cx="110" cy="150" rx="120" ry="75" fill="#143622" opacity="0.9" />
            <ellipse cx="110" cy="100" rx="95" ry="60" fill="#1a472c" opacity="0.9" />
            <ellipse cx="110" cy="60" rx="65" ry="45" fill="#235c39" opacity="0.95" />
          </g>

          <g transform="translate(40, 240)">
            {/* Left Big Tropical Frangipani / Mahogany */}
            <rect x="70" y="240" width="32" height="360" fill="url(#pineTrunk)" rx="4" />
            <ellipse cx="86" cy="220" rx="110" ry="75" fill="#0d2618" />
            <ellipse cx="86" cy="160" rx="90" ry="60" fill="#143622" />
          </g>

          {/* 2-Storey Modern Tropical Residences Row (Matching Potongan A-A' & B-B' in Site Plan) */}
          {/* Main Showcase House (Center-Right) */}
          <g id="main-house" transform="translate(420, 260)">
            {/* Pitched Roof (Limas / Pelana Modern Tropis) */}
            <polygon points="400,30 20,180 780,180" fill="url(#roofShingle)" stroke="#334155" strokeWidth="2" />
            <polygon points="400,30 780,180 750,195 400,45" fill="#0f172a" />

            {/* 2nd Floor (Lantai 2) Structure */}
            <rect x="70" y="180" width="660" height="220" fill="#141c26" stroke="#2d3748" strokeWidth="2" />
            {/* White/Off-white Rendered Walls */}
            <rect x="85" y="195" width="280" height="190" fill="#f1f5f9" />
            <rect x="390" y="195" width="320" height="190" fill="#e2e8f0" />

            {/* Master Bedroom Floor-to-Ceiling Windows */}
            <rect x="120" y="210" width="120" height="150" fill="url(#warmWindow)" stroke="#1e293b" strokeWidth="4" />
            <line x1="180" y1="210" x2="180" y2="360" stroke="#1e293b" strokeWidth="3" />
            <line x1="120" y1="280" x2="240" y2="280" stroke="#1e293b" strokeWidth="3" />

            {/* Balcony with Teak Wood / Black Steel Slats */}
            <rect x="250" y="210" width="100" height="150" fill="#0f172a" />
            <rect x="250" y="320" width="100" height="40" fill="#1e293b" stroke="#475569" strokeWidth="2" />
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={i} x1={255 + i * 14} y1="320" x2={255 + i * 14} y2="360" stroke="#c9a463" strokeWidth="2" />
            ))}

            {/* Window 2nd Bedroom */}
            <rect x="440" y="220" width="140" height="130" fill="url(#warmWindow)" opacity="0.8" stroke="#1e293b" strokeWidth="4" />

            {/* Concrete Mid-Floor Cantilever / Canopy */}
            <rect x="40" y="390" width="720" height="25" fill="#334155" />

            {/* 1st Floor (Lantai 1) Structure */}
            <rect x="60" y="415" width="680" height="215" fill="#0f172a" />

            {/* Living Room Grand Glass Entrance */}
            <rect x="100" y="430" width="220" height="180" fill="url(#warmWindow)" opacity="0.9" stroke="#1e293b" strokeWidth="4" />
            <line x1="210" y1="430" x2="210" y2="610" stroke="#1e293b" strokeWidth="4" />

            {/* Modern Main Entrance Door */}
            <rect x="340" y="440" width="75" height="170" fill="#452a17" stroke="#1e293b" strokeWidth="3" />
            <rect x="350" y="520" width="6" height="25" fill="#c9a463" />

            {/* Carport with Canopy & 2 Cars */}
            <rect x="430" y="420" width="290" height="190" fill="#090d14" />
            {/* Canopy columns */}
            <rect x="435" y="420" width="14" height="200" fill="#334155" />
            <rect x="705" y="420" width="14" height="200" fill="#334155" />

            {/* Car 1 (SUV) */}
            <g transform="translate(460, 485)">
              <path d="M 15 85 L 25 35 Q 35 15, 65 15 L 140 15 Q 165 15, 175 35 L 185 85 Z" fill="#1e293b" />
              <rect x="40" y="25" width="115" height="40" fill="#090e17" rx="3" />
              <circle cx="50" cy="85" r="14" fill="#000" />
              <circle cx="150" cy="85" r="14" fill="#000" />
              {/* Headlights */}
              <circle cx="30" cy="65" r="5" fill="#fef08a" />
              <circle cx="170" cy="65" r="5" fill="#fef08a" />
            </g>

            {/* Front Garden / Landscaping */}
            <rect x="60" y="620" width="370" height="20" fill="#166534" />
            <path
              d="M 60 630 Q 120 600, 180 625 T 300 605 T 430 630 L 430 640 L 60 640 Z"
              fill="#15803d"
            />
          </g>

          {/* Left Neighboring House (Blok A Row) */}
          <g transform="translate(-180, 280)" opacity="0.65">
            <polygon points="360,30 20,180 700,180" fill="url(#roofShingle)" />
            <rect x="60" y="180" width="580" height="400" fill="#0f172a" />
            <rect x="100" y="220" width="120" height="130" fill="url(#warmWindow)" opacity="0.5" />
          </g>

          {/* Right Neighboring House (Blok A Row) */}
          <g transform="translate(1080, 280)" opacity="0.65">
            <polygon points="360,30 20,180 700,180" fill="url(#roofShingle)" />
            <rect x="60" y="180" width="580" height="400" fill="#0f172a" />
            <rect x="100" y="220" width="120" height="130" fill="url(#warmWindow)" opacity="0.5" />
          </g>

          {/* Concrete Main Boulevard (ROW 8 Meter Cor Beton) */}
          <polygon points="0,670 1600,670 1600,900 0,900" fill="url(#concreteRoad)" />
          {/* Concrete Pavement Joints */}
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={i}
              x1={i * 220}
              y1="670"
              x2={i * 220}
              y2="900"
              stroke="#2d3748"
              strokeWidth="2"
              opacity="0.6"
            />
          ))}
          {/* Street Curbs with Clean Concrete Edge */}
          <rect x="0" y="665" width="1600" height="8" fill="#475569" />

          {/* Street Light Warm Ambient Glow */}
          <line x1="390" y1="460" x2="390" y2="670" stroke="#64748b" strokeWidth="4" />
          <circle cx="390" cy="460" r="10" fill="#ffd175" />
          <polygon points="350,460 430,460 550,670 230,670" fill="#fef08a" opacity="0.12" />

          {/* Architectural Badge Overlay */}
          <text x="80" y="850" fill="#ffffff" fontSize="20" fontFamily="serif" fontWeight="bold">
            THE BIG TREES RESIDENCE
          </text>
          <text x="80" y="875" fill="#c9a463" fontSize="13" fontFamily="monospace">
            JL. RAYA SOREANG - BANJARAN · BANDUNG
          </text>
        </svg>
      )}

      {type === 'grand' && (
        <svg
          viewBox="0 0 1200 800"
          className="w-full h-full object-cover select-none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="1200" height="800" fill="#0c131c" />
          {/* 90/98 Blok A Front Facade Detail */}
          <polygon points="600,120 180,260 1020,260" fill="#1e293b" stroke="#334155" strokeWidth="3" />
          <rect x="220" y="260" width="760" height="240" fill="#111827" stroke="#374151" strokeWidth="2" />
          <rect x="260" y="280" width="300" height="190" fill="#f8fafc" />
          <rect x="300" y="300" width="140" height="140" fill="#fde68a" stroke="#1e293b" strokeWidth="4" />
          {/* Glass Balcony */}
          <rect x="460" y="300" width="80" height="140" fill="#0f172a" />
          <rect x="460" y="390" width="80" height="50" fill="#334155" stroke="#c9a463" strokeWidth="2" />

          {/* Right Room Lantai 2 */}
          <rect x="600" y="280" width="340" height="190" fill="#e2e8f0" />
          <rect x="660" y="310" width="160" height="120" fill="#fef08a" opacity="0.85" stroke="#1e293b" strokeWidth="4" />

          {/* Ground Floor (Lantai 1) */}
          <rect x="200" y="500" width="800" height="240" fill="#0f172a" />
          <rect x="250" y="520" width="280" height="190" fill="#fef3c7" opacity="0.9" stroke="#1e293b" strokeWidth="4" />
          <rect x="560" y="530" width="80" height="180" fill="#3e2717" stroke="#1e293b" strokeWidth="4" />

          {/* Double Carport */}
          <rect x="660" y="510" width="320" height="200" fill="#090d14" stroke="#334155" strokeWidth="2" />
          <circle cx="760" cy="680" r="18" fill="#1f2937" />
          <circle cx="880" cy="680" r="18" fill="#1f2937" />

          {/* Pine Trees framing */}
          <g transform="translate(1040, 160)">
            <ellipse cx="60" cy="180" rx="90" ry="140" fill="#143622" />
          </g>
        </svg>
      )}

      {type === 'pine' && (
        <svg
          viewBox="0 0 1200 800"
          className="w-full h-full object-cover select-none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="1200" height="800" fill="#0b1017" />
          {/* Tipe 90/84 Blok B */}
          <polygon points="600,140 220,280 980,280" fill="#1e293b" stroke="#334155" strokeWidth="3" />
          <rect x="250" y="280" width="700" height="220" fill="#161f2e" stroke="#2e384d" strokeWidth="2" />
          <rect x="290" y="300" width="280" height="170" fill="#f1f5f9" />
          <rect x="330" y="320" width="130" height="120" fill="#fed7aa" stroke="#1e293b" strokeWidth="4" />

          {/* Lantai 1 */}
          <rect x="230" y="500" width="740" height="230" fill="#0d141f" />
          <rect x="280" y="520" width="300" height="180" fill="#ffedd5" opacity="0.9" stroke="#1e293b" strokeWidth="4" />
          <rect x="620" y="510" width="330" height="200" fill="#070a0f" />
        </svg>
      )}

      {type === 'cedar' && (
        <svg
          viewBox="0 0 1200 800"
          className="w-full h-full object-cover select-none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="1200" height="800" fill="#0a0f16" />
          {/* Tipe 90/72 Blok C */}
          <polygon points="600,160 260,290 940,290" fill="#1e293b" stroke="#334155" strokeWidth="3" />
          <rect x="280" y="290" width="640" height="210" fill="#141c27" stroke="#293548" strokeWidth="2" />
          <rect x="320" y="310" width="250" height="160" fill="#e2e8f0" />
          <rect x="350" y="330" width="120" height="110" fill="#fde68a" stroke="#1e293b" strokeWidth="4" />

          {/* Lantai 1 */}
          <rect x="260" y="500" width="680" height="220" fill="#0e141e" />
          <rect x="300" y="520" width="280" height="170" fill="#fef3c7" opacity="0.9" stroke="#1e293b" strokeWidth="4" />
          <rect x="610" y="510" width="310" height="190" fill="#06090e" />
        </svg>
      )}

      {type === 'gate' && (
        <svg
          viewBox="0 0 1200 800"
          className="w-full h-full object-cover select-none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="1200" height="800" fill="#070c14" />
          {/* Main Security Portal Gate on Jl. Raya Soreang - Banjaran */}
          <rect x="180" y="260" width="840" height="60" fill="#1e293b" stroke="#c9a463" strokeWidth="2" />
          <text x="600" y="300" fill="#ffffff" fontSize="20" fontFamily="serif" textAnchor="middle" letterSpacing="4">
            THE BIG TREES RESIDENCE
          </text>
          {/* Guardhouse */}
          <rect x="520" y="320" width="160" height="240" fill="#111827" stroke="#374151" strokeWidth="2" />
          <rect x="540" y="350" width="120" height="100" fill="#fef08a" opacity="0.9" stroke="#1f2937" strokeWidth="3" />
          {/* Automatic boom gate */}
          <line x1="260" y1="520" x2="520" y2="520" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
          <line x1="680" y1="520" x2="940" y2="520" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
        </svg>
      )}

      {type === 'nature' && (
        <svg
          viewBox="0 0 1200 800"
          className="w-full h-full object-cover select-none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="1200" height="800" fill="#0a1410" />
          {/* Green Open Space / Sawah & Cisalak stream */}
          <path d="M 0 450 Q 300 400, 600 430 T 1200 410 L 1200 800 L 0 800 Z" fill="#143622" />
          <ellipse cx="600" cy="650" rx="350" ry="80" fill="#0f291a" />
          <path d="M 200 800 Q 500 650, 700 680 T 1200 620" stroke="#38bdf8" strokeWidth="24" fill="none" opacity="0.6" />
        </svg>
      )}

      {/* Scrim Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
    </div>
  );
};
