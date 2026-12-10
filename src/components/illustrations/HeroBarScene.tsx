import React from "react";

/* Reusable Back-Wall Menu Board */
function WallMenuBoardGroup({ transform }: { transform?: string }) {
  return (
    <g transform={transform}>
      {/* Hanging wires */}
      <line x1="70" y1="-40" x2="70" y2="8" stroke="#1A1A1A" strokeWidth="2.2" />
      <line x1="360" y1="-40" x2="360" y2="8" stroke="#1A1A1A" strokeWidth="2.2" />

      {/* Outer Wooden Frame */}
      <rect
        x="0"
        y="8"
        width="430"
        height="278"
        fill="#C88A55"
        stroke="#1A1A1A"
        strokeWidth="2.6"
      />
      {/* Deep Botanical Chalkboard Interior */}
      <rect
        x="12"
        y="20"
        width="406"
        height="254"
        fill="#1E4D3B"
        stroke="#1A1A1A"
        strokeWidth="2"
      />
      <rect
        x="20"
        y="28"
        width="390"
        height="238"
        fill="none"
        stroke="#88A896"
        strokeWidth="1.4"
        strokeDasharray="5 5"
      />

      {/* Menu Header */}
      <text
        x="215"
        y="56"
        textAnchor="middle"
        fill="#FAFAF8"
        fontSize="18"
        fontWeight="700"
        letterSpacing="0.14em"
        style={{ fontFamily: "var(--font-oswald), sans-serif" }}
      >
        MENU DIRUMA • HARI INI
      </text>
      <line x1="42" y1="68" x2="388" y2="68" stroke="#88A896" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Menu Items */}
      {[
        { name: "DIRUMA TETANGGA (AREN)", price: "22K", y: 96 },
        { name: "DIRUMA MERTUA (KLEPON)", price: "25K", y: 124 },
        { name: "DIRUMA MANTAN (VANILLA)", price: "25K", y: 152 },
        { name: "CHICKEN WITH RICE", price: "34K", y: 180 },
        { name: "FRENCH FRIES", price: "20K", y: 208 },
        { name: "OTAK-OTAK GORENG", price: "20K", y: 236 },
      ].map((row) => (
        <g key={row.name}>
          <text
            x="38"
            y={row.y}
            fill="#FAFAF8"
            fontSize="12.5"
            fontWeight="700"
            style={{ fontFamily: "var(--font-space-mono), monospace" }}
          >
            {row.name}
          </text>
          <text
            x="392"
            y={row.y}
            textAnchor="end"
            fill="#E6EFEA"
            fontSize="12.5"
            fontWeight="700"
            style={{ fontFamily: "var(--font-space-mono), monospace" }}
          >
            {row.price}
          </text>
          <line
            x1="38"
            y1={row.y + 8}
            x2="392"
            y2={row.y + 8}
            stroke="#88A896"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        </g>
      ))}
    </g>
  );
}

/* Reusable Small Polaroid Photo Cards & Notes on Back Wall */
function PhotoCardsWallGroup({ transform }: { transform?: string }) {
  return (
    <g transform={transform}>
      {/* Polaroid Card 1: Coffee Cup Sketch */}
      <g transform="translate(0, 12) rotate(-4)">
        <rect x="0" y="0" width="94" height="114" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
        <rect x="8" y="8" width="78" height="76" fill="#E6EFEA" stroke="#1A1A1A" strokeWidth="1.5" />
        {/* Tiny Iced Coffee Illustration inside card */}
        <path d="M35 28H59L56 70H38L35 28Z" fill="#C88A55" stroke="#1A1A1A" strokeWidth="1.8" />
        <rect x="33" y="24" width="28" height="5" fill="#1E4D3B" />
        <line x1="51" y1="14" x2="48" y2="34" stroke="#1A1A1A" strokeWidth="2" />
        {/* Tape */}
        <rect x="30" y="-6" width="34" height="12" fill="#C88A55" fillOpacity="0.65" stroke="#1A1A1A" strokeWidth="1.2" />
        <text x="47" y="102" textAnchor="middle" fill="#1E4D3B" fontSize="8" fontWeight="700" fontFamily="monospace">
          KOPI PAGI
        </text>
      </g>

      {/* Polaroid Card 2: Botanical Leaf */}
      <g transform="translate(114, 0) rotate(3)">
        <rect x="0" y="0" width="94" height="114" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
        <rect x="8" y="8" width="78" height="76" fill="#FAFAF8" stroke="#1A1A1A" strokeWidth="1.5" />
        <path d="M47 72V32" stroke="#1E4D3B" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="36" cy="48" rx="12" ry="8" transform="rotate(-24 36 48)" fill="#88A896" stroke="#1A1A1A" strokeWidth="1.6" />
        <ellipse cx="58" cy="44" rx="12" ry="8" transform="rotate(24 58 44)" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="1.6" />
        <rect x="30" y="-6" width="34" height="12" fill="#88A896" fillOpacity="0.7" stroke="#1A1A1A" strokeWidth="1.2" />
        <text x="47" y="102" textAnchor="middle" fill="#1E4D3B" fontSize="8" fontWeight="700" fontFamily="monospace">
          RUANG ASRI
        </text>
      </g>

      {/* Polaroid Card 3: House & Purwokerto Note */}
      <g transform="translate(226, 18) rotate(-2.5)">
        <rect x="0" y="0" width="94" height="114" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
        <rect x="8" y="8" width="78" height="76" fill="#E6EFEA" stroke="#1A1A1A" strokeWidth="1.5" />
        <path d="M26 48L47 30L68 48V70H26V48Z" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="41" y="52" width="12" height="18" fill="#C88A55" stroke="#1A1A1A" strokeWidth="1.5" />
        <rect x="30" y="-6" width="34" height="12" fill="#C88A55" fillOpacity="0.65" stroke="#1A1A1A" strokeWidth="1.2" />
        <text x="47" y="102" textAnchor="middle" fill="#1E4D3B" fontSize="8" fontWeight="700" fontFamily="monospace">
          DIRUMA #255
        </text>
      </g>

      {/* Small Polaroid Card 4 (Row 2 Left): Pour Over */}
      <g transform="translate(42, 144) rotate(2.5)">
        <rect x="0" y="0" width="88" height="106" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
        <rect x="7" y="7" width="74" height="70" fill="#FAFAF8" stroke="#1A1A1A" strokeWidth="1.5" />
        <path d="M28 24H60L48 44H40L28 24Z" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="1.8" />
        <path d="M34 46H54L57 68H31L34 46Z" fill="#C88A55" fillOpacity="0.65" stroke="#1A1A1A" strokeWidth="1.8" />
        <rect x="27" y="-5" width="32" height="10" fill="#88A896" fillOpacity="0.7" stroke="#1A1A1A" strokeWidth="1.2" />
        <text x="44" y="95" textAnchor="middle" fill="#1E4D3B" fontSize="7.5" fontWeight="700" fontFamily="monospace">
          MANUAL V60
        </text>
      </g>

      {/* Small Polaroid Card 5 (Row 2 Right): Friends Table */}
      <g transform="translate(158, 148) rotate(-3)">
        <rect x="0" y="0" width="88" height="106" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
        <rect x="7" y="7" width="74" height="70" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="1.5" />
        <text x="44" y="34" textAnchor="middle" fill="#E6EFEA" fontSize="8.5" fontWeight="700" fontFamily="monospace">
          BUKA TIAP
        </text>
        <text x="44" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="monospace">
          07 - 22
        </text>
        <text x="44" y="62" textAnchor="middle" fill="#C88A55" fontSize="8" fontWeight="700" fontFamily="monospace">
          WIB
        </text>
        <rect x="27" y="-5" width="32" height="10" fill="#C88A55" fillOpacity="0.65" stroke="#1A1A1A" strokeWidth="1.2" />
        <text x="44" y="95" textAnchor="middle" fill="#1E4D3B" fontSize="7.5" fontWeight="700" fontFamily="monospace">
          PURWOKERTO
        </text>
      </g>
    </g>
  );
}

/* Reusable Espresso Machine + Grinder + Cups Equipment */
function EspressoAndGrinderGroup({ transform }: { transform?: string }) {
  return (
    <g transform={transform}>
      {/* Cup Stack on Far Left */}
      <g transform="translate(0, 82)">
        <rect x="0" y="38" width="28" height="26" rx="3" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
        <rect x="3" y="14" width="22" height="24" rx="2" fill="#E6EFEA" stroke="#1A1A1A" strokeWidth="2" />
        <rect x="36" y="42" width="24" height="22" rx="3" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2.2" />
        <path d="M60 47C66 47 66 57 60 58" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Commercial 2-Group Espresso Machine */}
      <g transform="translate(82, 24)">
        {/* Cup warmer rail & stacked cups on top */}
        <rect x="22" y="-14" width="20" height="16" rx="2" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2" />
        <rect x="46" y="-14" width="20" height="16" rx="2" fill="#E6EFEA" stroke="#1A1A1A" strokeWidth="2" />
        <rect x="70" y="-14" width="20" height="16" rx="2" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2" />
        <rect x="94" y="-14" width="20" height="16" rx="2" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2" />
        <line x1="12" y1="-4" x2="178" y2="-4" stroke="#1A1A1A" strokeWidth="2.2" strokeLinecap="round" />

        {/* Main Chassis */}
        <rect x="6" y="2" width="178" height="114" rx="8" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.6" />
        {/* Botanical Green Top Crown */}
        <rect x="6" y="2" width="178" height="26" rx="6" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="2.4" />
        {/* Pressure Gauges */}
        <circle cx="44" cy="46" r="10" fill="#FAFAF8" stroke="#1A1A1A" strokeWidth="2" />
        <line x1="44" y1="46" x2="49" y2="41" stroke="#C88A55" strokeWidth="2" strokeLinecap="round" />
        <circle cx="146" cy="46" r="10" fill="#FAFAF8" stroke="#1A1A1A" strokeWidth="2" />
        <line x1="146" y1="46" x2="151" y2="42" stroke="#1E4D3B" strokeWidth="2" strokeLinecap="round" />

        {/* 2 Brew Groups + Portafilters */}
        <rect x="58" y="38" width="26" height="20" fill="#E6EFEA" stroke="#1A1A1A" strokeWidth="2" />
        <rect x="64" y="58" width="14" height="10" fill="#1A1A1A" />
        <line x1="71" y1="68" x2="71" y2="86" stroke="#1A1A1A" strokeWidth="4" strokeLinecap="round" />

        <rect x="106" y="38" width="26" height="20" fill="#E6EFEA" stroke="#1A1A1A" strokeWidth="2" />
        <rect x="112" y="58" width="14" height="10" fill="#1A1A1A" />
        <line x1="119" y1="68" x2="119" y2="86" stroke="#1A1A1A" strokeWidth="4" strokeLinecap="round" />

        {/* Steam Wand */}
        <path d="M22 50L14 84" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
        {/* Milk Pitcher under steam wand */}
        <path d="M18 82H38L42 104H14L18 82Z" fill="#E6EFEA" stroke="#1A1A1A" strokeWidth="2" />

        {/* Drip Tray */}
        <rect x="10" y="104" width="170" height="14" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2.2" />
        {/* Ceramic Cups Catching Espresso */}
        <rect x="61" y="88" width="20" height="16" rx="2" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="1.8" />
        <rect x="109" y="88" width="20" height="16" rx="2" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="1.8" />
      </g>

      {/* Coffee Grinder Beside Espresso Machine */}
      <g transform="translate(292, 22)">
        {/* Bean Hopper */}
        <path d="M10 0H66L54 44H22L10 0Z" fill="#E6EFEA" fillOpacity="0.85" stroke="#1A1A1A" strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="6" y="-6" width="64" height="8" rx="3" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="2" />
        {/* Coffee Beans Inside Hopper */}
        <ellipse cx="30" cy="24" rx="5" ry="3.5" transform="rotate(-15 30 24)" fill="#C88A55" stroke="#1A1A1A" strokeWidth="1.2" />
        <ellipse cx="44" cy="26" rx="5" ry="3.5" transform="rotate(20 44 26)" fill="#C88A55" stroke="#1A1A1A" strokeWidth="1.2" />
        <ellipse cx="37" cy="34" rx="5" ry="3.5" fill="#1E4D3B" />

        {/* Grinder Body */}
        <rect x="18" y="44" width="40" height="72" rx="6" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="2.4" />
        <rect x="26" y="54" width="24" height="16" rx="3" fill="#FAFAF8" stroke="#1A1A1A" strokeWidth="1.8" />
        {/* Chute & Dosing Cup */}
        <path d="M58 68L68 78" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="52" y="92" width="22" height="24" rx="3" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2" />
        {/* Base */}
        <rect x="12" y="116" width="66" height="10" rx="3" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
      </g>
    </g>
  );
}

/* Reusable Pastry Showcase, V60 Carafe & Glasses on Right Side of Bar */
function PastryCaseAndCupsGroup({ transform }: { transform?: string }) {
  return (
    <g transform={transform}>
      {/* V60 Pour-Over Station */}
      <g transform="translate(0, 56)">
        <path d="M8 38H44L50 76H2L8 38Z" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M5 56H47L49 76H3L5 56Z" fill="#C88A55" fillOpacity="0.72" />
        <path d="M4 12H48L33 38H19L4 12Z" fill="#FAFAF8" stroke="#1A1A1A" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M45 48C54 48 54 66 47 68" stroke="#1A1A1A" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Glass Pastry & Snack Display Case */}
      <g transform="translate(76, 18)">
        <rect x="0" y="0" width="166" height="114" rx="6" fill="#FFFFFF" fillOpacity="0.88" stroke="#1A1A1A" strokeWidth="2.6" />
        {/* Middle Glass Shelf */}
        <line x1="6" y1="56" x2="160" y2="56" stroke="#1A1A1A" strokeWidth="2.2" />
        {/* Croissants Top Shelf */}
        <ellipse cx="44" cy="44" rx="20" ry="10" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2" />
        <ellipse cx="92" cy="44" rx="18" ry="10" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2" />
        <circle cx="136" cy="44" r="10" fill="#E6EFEA" stroke="#1A1A1A" strokeWidth="2" />
        {/* Pisang Goreng & Cake Bottom Shelf */}
        <rect x="22" y="84" width="38" height="18" rx="4" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2" />
        <path d="M84 102L126 92V108H84V102Z" fill="#FAFAF8" stroke="#1A1A1A" strokeWidth="2" />
        <rect x="84" y="102" width="42" height="6" fill="#1E4D3B" />
        {/* Base Rim */}
        <rect x="-4" y="106" width="174" height="12" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="2.2" />
      </g>

      {/* Tall Stack of Iced Glasses + Potted Leaf on Far Right */}
      <g transform="translate(262, 54)">
        {/* Iced Glass */}
        <path d="M4 22H36L31 78H9L4 22Z" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.2" />
        <path d="M6 42H34L31 78H9L6 42Z" fill="#C88A55" fillOpacity="0.7" />
        <rect x="2" y="18" width="36" height="6" fill="#1E4D3B" />
        <line x1="25" y1="2" x2="21" y2="28" stroke="#1A1A1A" strokeWidth="2.4" strokeLinecap="round" />

        {/* Small Succulent Pot */}
        <path d="M52 46H86L81 78H57L52 46Z" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2.2" />
        <circle cx="60" cy="36" r="11" fill="#88A896" stroke="#1A1A1A" strokeWidth="2" />
        <circle cx="77" cy="34" r="12" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="2" />
        <circle cx="68" cy="24" r="10" fill="#88A896" stroke="#1A1A1A" strokeWidth="2" />
      </g>
    </g>
  );
}

/**
 * LAYER 1: Full-Width Illustrated Bar Back Wall (Desktop & Mobile Responsive)
 */
export function HeroBarBackWall() {
  return (
    <>
      {/* Desktop & Tablet Wide Back Wall */}
      <svg
        viewBox="0 0 1600 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="hidden md:block w-full h-full select-none pointer-events-none"
        aria-hidden="true"
      >
        {/* Warm Plaster Wall (#FAFAF8) */}
        <rect width="1600" height="900" fill="#FAFAF8" />

        {/* Diagonal Morning Sunlight Wash */}
        <polygon points="80,0 560,0 920,900 220,900" fill="#E6EFEA" fillOpacity="0.52" />

        {/* Left Sunlit Glasshouse Window */}
        <g transform="translate(55, 130)">
          <rect x="0" y="0" width="350" height="445" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.6" />
          <line x1="175" y1="0" x2="175" y2="445" stroke="#1A1A1A" strokeWidth="2.2" />
          <line x1="0" y1="150" x2="350" y2="150" stroke="#1A1A1A" strokeWidth="2.2" />
          <line x1="0" y1="300" x2="350" y2="300" stroke="#1A1A1A" strokeWidth="2.2" />
          {/* Lush Trees Outside Window */}
          <circle cx="88" cy="210" r="68" fill="#E6EFEA" />
          <circle cx="130" cy="245" r="46" fill="#88A896" fillOpacity="0.35" />
          <circle cx="265" cy="195" r="72" fill="#E6EFEA" />
          {/* Hanging Pothos Planter */}
          <line x1="175" y1="0" x2="175" y2="68" stroke="#1A1A1A" strokeWidth="2" />
          <path d="M153 68H197L190 96H160L153 68Z" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2.2" />
          <circle cx="152" cy="84" r="10" fill="#88A896" stroke="#1A1A1A" strokeWidth="1.8" />
          <circle cx="198" cy="84" r="11" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="1.8" />
          <circle cx="175" cy="58" r="12" fill="#88A896" stroke="#1A1A1A" strokeWidth="1.8" />
        </g>

        {/* Center-Left: Small Polaroid Photo Cards & Notes on Back Wall */}
        <PhotoCardsWallGroup transform="translate(465, 135)" />

        {/* Back-Bar Coffee Shelf Under Photo Cards */}
        <g transform="translate(455, 425)">
          <rect x="0" y="54" width="350" height="12" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2.2" />
          {/* Canisters & Syrup Bottles */}
          <rect x="24" y="10" width="34" height="44" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="2" />
          <rect x="24" y="10" width="34" height="10" fill="#C88A55" stroke="#1A1A1A" strokeWidth="1.8" />
          <rect x="70" y="18" width="28" height="36" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2" />
          <rect x="112" y="4" width="22" height="50" fill="#E6EFEA" stroke="#1A1A1A" strokeWidth="2" />
          <rect x="142" y="10" width="22" height="44" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2" />
          {/* Small Potted Fern */}
          <path d="M275 22H312L306 54H281L275 22Z" fill="#E6EFEA" stroke="#1A1A1A" strokeWidth="2" />
          <circle cx="282" cy="12" r="11" fill="#88A896" stroke="#1A1A1A" strokeWidth="1.8" />
          <circle cx="302" cy="12" r="12" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="1.8" />
        </g>

        {/* Center-Right: Wooden-Framed Wall Menu Board */}
        <WallMenuBoardGroup transform="translate(865, 125)" />

        {/* Right: Tall Potted Monstera + Hanging Lamp */}
        <g transform="translate(1355, 290)">
          <path d="M40 210H134L120 315H54L40 210Z" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2.5" />
          <path d="M87 210C58 156 26 126 -4 128" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
          <path d="M87 210C102 142 128 104 162 112" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
          <path d="M87 210C82 138 80 76 98 48" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="-2" cy="128" rx="40" ry="26" transform="rotate(-18 -2 128)" fill="#88A896" stroke="#1A1A1A" strokeWidth="2.2" />
          <ellipse cx="98" cy="52" rx="34" ry="44" transform="rotate(8 98 52)" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="2.2" />
          <ellipse cx="158" cy="116" rx="34" ry="24" transform="rotate(22 158 116)" fill="#88A896" stroke="#1A1A1A" strokeWidth="2.2" />
        </g>

        {/* Warm Pendant Lamps Hanging Over Bar */}
        {[630, 1080].map((lx, idx) => (
          <g key={lx}>
            <line x1={lx} y1="0" x2={lx} y2="96" stroke="#1A1A1A" strokeWidth="2.2" />
            <path
              d={`M${lx - 26} 118C${lx - 26} 94 ${lx + 26} 94 ${lx + 26} 118H${lx - 26}Z`}
              fill={idx === 0 ? "#C88A55" : "#1E4D3B"}
              stroke="#1A1A1A"
              strokeWidth="2.2"
            />
          </g>
        ))}

        {/* Lower Floor Strip */}
        <rect x="0" y="605" width="1600" height="295" fill="#E6EFEA" />
        <line x1="0" y1="605" x2="1600" y2="605" stroke="#1A1A1A" strokeWidth="2.2" />
      </svg>

      {/* Mobile Portrait Back Wall (No top navbar on mobile -> start clean near top!) */}
      <svg
        viewBox="0 0 440 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="block md:hidden w-full h-full select-none pointer-events-none"
        aria-hidden="true"
      >
        <rect width="440" height="760" fill="#FAFAF8" />
        <polygon points="20,0 260,0 440,760 80,760" fill="#E6EFEA" fillOpacity="0.55" />

        {/* Scaled Wall Menu Board on Top */}
        <g transform="translate(36, 28) scale(0.85)">
          <WallMenuBoardGroup />
        </g>

        {/* Small Photo Cards Row Below Menu Board */}
        <g transform="translate(52, 276) scale(0.76)">
          <PhotoCardsWallGroup />
        </g>

        <rect x="0" y="490" width="440" height="270" fill="#E6EFEA" />
        <line x1="0" y1="490" x2="440" y2="490" stroke="#1A1A1A" strokeWidth="2" />
      </svg>
    </>
  );
}

/**
 * LAYER 3: Full-Width Foreground Wooden Bar Counter + Espresso Machine, Grinder, Cups & Pastry Case
 */
export function HeroBarForeground() {
  return (
    <div className="w-full relative pointer-events-none select-none">
      {/* Desktop & Tablet Counter Equipment + Wooden Bar */}
      <svg
        viewBox="0 0 1600 255"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax slice"
        className="hidden md:block w-full h-[215px] lg:h-[245px]"
        aria-hidden="true"
      >
        {/* Left: Cup Stack + Espresso Machine + Coffee Grinder */}
        <EspressoAndGrinderGroup transform="translate(68, 12)" />

        {/* Center-Low Accent: Open Menu Book & Tamping Mat (kept low so Barista torso/face stays visible!) */}
        <g transform="translate(650, 118)">
          <rect x="0" y="16" width="84" height="10" rx="2" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="1.8" />
          <path d="M108 10L138 6L168 10L164 26H112L108 10Z" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2" />
          <line x1="138" y1="6" x2="138" y2="26" stroke="#1A1A1A" strokeWidth="1.8" />
        </g>

        {/* Right: V60 Pour-Over + Pastry Showcase + Iced Glasses + Succulent */}
        <PastryCaseAndCupsGroup transform="translate(1135, 14)" />

        {/* Full-Width Teak Wooden Bar Counter Top Slab */}
        <rect x="-4" y="142" width="1608" height="22" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2.8" />

        {/* Full-Width Botanical Green Bar Front */}
        <rect x="-4" y="164" width="1608" height="95" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="2.8" />

        {/* Vertical Fluted Slats Across Bar Front */}
        {Array.from({ length: 32 }).map((_, i) => {
          const xPos = 28 + i * 50;
          return (
            <line
              key={xPos}
              x1={xPos}
              y1="176"
              x2={xPos}
              y2="244"
              stroke="#15382B"
              strokeWidth="6"
              strokeLinecap="round"
            />
          );
        })}

        {/* Crisp Plaque on Counter Front */}
        <rect x="660" y="182" width="280" height="46" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2.4" />
        <text
          x="800"
          y="211"
          textAnchor="middle"
          fill="#1E4D3B"
          fontSize="15"
          fontWeight="700"
          letterSpacing="0.14em"
          style={{ fontFamily: "var(--font-space-mono), monospace" }}
        >
          DIRUMA COFFEE &amp; LIVING
        </text>
      </svg>

      {/* Mobile Compact Counter with Espresso Machine + Grinder + Cups */}
      <svg
        viewBox="0 0 460 185"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax slice"
        className="block md:hidden w-full h-[155px]"
        aria-hidden="true"
      >
        {/* Scaled Espresso Machine & Grinder Left */}
        <g transform="translate(10, 26) scale(0.54)">
          <EspressoAndGrinderGroup />
        </g>

        {/* Scaled Cups & Pastry Dome Right */}
        <g transform="translate(262, 28) scale(0.54)">
          <PastryCaseAndCupsGroup />
        </g>

        {/* Teak Counter Slab */}
        <rect x="-4" y="102" width="468" height="16" fill="#C88A55" stroke="#1A1A1A" strokeWidth="2.4" />
        {/* Botanical Green Front */}
        <rect x="-4" y="118" width="468" height="72" fill="#1E4D3B" stroke="#1A1A1A" strokeWidth="2.4" />
        <rect x="125" y="132" width="210" height="36" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2" />
        <text
          x="230"
          y="155"
          textAnchor="middle"
          fill="#1E4D3B"
          fontSize="11.5"
          fontWeight="700"
          letterSpacing="0.12em"
          style={{ fontFamily: "var(--font-space-mono), monospace" }}
        >
          DIRUMA COFFEE &amp; LIVING
        </text>
      </svg>
    </div>
  );
}
