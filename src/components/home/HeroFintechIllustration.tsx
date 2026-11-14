import { useReducedMotion } from "@/hooks/use-media-query";

export function HeroFintechIllustration() {
  const reduced = useReducedMotion();

  return (
    <div className="relative flex w-full items-center justify-center select-none">
      {/* Soft ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(76,212,119,0.22),transparent_65%)] blur-2xl dark:bg-[radial-gradient(circle_at_center,rgba(76,212,119,0.18),transparent_65%)]"
      />

      <svg
        viewBox="0 0 680 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full max-w-[620px] drop-shadow-[0_12px_32px_rgba(25,25,35,0.08)]"
      >
        <defs>
          <style>{`
            .hfi-stroke { stroke: #191923; }
            .dark .hfi-stroke { stroke: #DDDCE7; }

            .hfi-text-main { fill: #191923; }
            .dark .hfi-text-main { fill: #F3F2F8; }

            .hfi-star-dark { fill: #191923; }
            .dark .hfi-star-dark { fill: #DDDCE7; }

            .hfi-platform-top { fill: #FAF8F3; }
            .dark .hfi-platform-top { fill: #1C1B26; }

            .hfi-platform-side { fill: #DFD9CC; }
            .dark .hfi-platform-side { fill: #14131C; }

            .hfi-wall-left { fill: #FFFFFF; }
            .dark .hfi-wall-left { fill: #282635; }

            .hfi-wall-right { fill: #F0EDE4; }
            .dark .hfi-wall-right { fill: #201E2B; }

            .hfi-bubble-bg { fill: #FFFFFF; }
            .dark .hfi-bubble-bg { fill: #232230; }

            .hfi-phone-screen { fill: #FAFBFB; }
            .dark .hfi-phone-screen { fill: #1A1924; }

            .hfi-phone-bar { fill: #E2E8F0; }
            .dark .hfi-phone-bar { fill: #2E2D3D; }
          `}</style>

          {/* Gradients */}
          <linearGradient id="roofGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#62EB8E" />
            <stop offset="60%" stopColor="#4CD477" />
            <stop offset="100%" stopColor="#1DA555" />
          </linearGradient>

          <linearGradient id="coinGradHero" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5EF08D" />
            <stop offset="50%" stopColor="#4CD477" />
            <stop offset="100%" stopColor="#1B934B" />
          </linearGradient>

          <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#252433" />
            <stop offset="100%" stopColor="#14131D" />
          </linearGradient>

          <linearGradient id="noteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E6F8ED" />
          </linearGradient>

          {/* Sketchy shadow filter */}
          <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#191923" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* ========================================================
            1. BASE ISOMETRIC PLATFORM (Ground Foundation)
            ======================================================== */}
        <g id="base-platform">
          {/* Lower ground cast shadow */}
          <ellipse cx="340" cy="480" rx="270" ry="45" fill="#191923" fillOpacity="0.08" />

          {/* Platform Bottom Thickness */}
          <path
            d="M 120 370 L 340 480 L 560 370 L 560 395 L 340 505 L 120 395 Z"
            className="hfi-platform-side hfi-stroke"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Platform Top Surface */}
          <path
            d="M 340 260 L 560 370 L 340 480 L 120 370 Z"
            className="hfi-platform-top hfi-stroke"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Subtle Isometric Grid lines on platform */}
          <path d="M 175 342 L 395 452" stroke="#168B4A" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.4" />
          <path d="M 230 315 L 450 425" stroke="#168B4A" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.4" />
          <path d="M 285 288 L 505 398" stroke="#168B4A" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.4" />

          <path d="M 505 342 L 285 452" stroke="#168B4A" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.4" />
          <path d="M 450 315 L 230 425" stroke="#168B4A" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.4" />
          <path d="M 395 288 L 175 398" stroke="#168B4A" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.4" />
        </g>

        {/* ========================================================
            2. CENTRAL ISOMETRIC EXCHANGE / BANK PAVILION
            ======================================================== */}
        <g id="bank-hub" transform="translate(240, 170)">
          {/* Building Shadow */}
          <polygon points="100,195 210,140 250,175 140,230" fill="#191923" fillOpacity="0.1" />

          {/* Left Wall */}
          <polygon
            points="0,110 100,160 100,230 0,180"
            className="hfi-wall-left hfi-stroke"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Right Wall */}
          <polygon
            points="100,160 200,110 200,180 100,230"
            className="hfi-wall-right hfi-stroke"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Classical / Neo-Bank Pillars on Left Facade */}
          <g className="hfi-stroke" strokeWidth="2">
            <line x1="20" y1="120" x2="20" y2="185" strokeWidth="3" />
            <line x1="45" y1="133" x2="45" y2="198" strokeWidth="3" />
            <line x1="70" y1="145" x2="70" y2="210" strokeWidth="3" />
            <line x1="95" y1="158" x2="95" y2="223" strokeWidth="3" />
          </g>

          {/* Arched Entrance Doorway */}
          <path
            d="M 130 185 L 130 150 Q 145 142 160 150 L 160 170 Z"
            fill="#191923"
          />
          <path
            d="M 134 185 L 134 153 Q 145 147 156 153 L 156 172 Z"
            fill="#4CD477"
            fillOpacity="0.3"
          />

          {/* Stepped Emerald Roof Structure */}
          {/* Base Rim of Roof */}
          <polygon
            points="-8,106 100,160 208,106 100,52"
            fill="#168B4A"
            className="hfi-stroke"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Main Angled Roof Pyramid */}
          <polygon
            points="-6,104 100,157 100,60"
            fill="url(#roofGrad)"
            className="hfi-stroke"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon
            points="100,157 206,104 100,60"
            fill="#1D9E51"
            className="hfi-stroke"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Rooftop Finial / Exchange Signal Beacon */}
          <line x1="100" y1="60" x2="100" y2="25" className="hfi-stroke" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="100" cy="22" r="6" fill="#4CD477" className="hfi-stroke" strokeWidth="2" />
          <circle cx="100" cy="22" r="2.5" fill="#FFFFFF" />

          {/* Modern Digital Signboard on Roof Facet */}
          <g transform="translate(30, 85)">
            <rect
              x="0"
              y="0"
              width="65"
              height="20"
              rx="4"
              transform="skewY(18)"
              fill="#191923"
              stroke="#4CD477"
              strokeWidth="1.5"
            />
            <text
              x="8"
              y="14"
              transform="skewY(18)"
              fill="#FFFFFF"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="9"
              fontWeight="bold"
            >
              PennyX · ₮
            </text>
          </g>
        </g>

        {/* ========================================================
            3. INR BANKNOTES STACK (Left Foreground)
            ======================================================== */}
        <g id="inr-notes" transform="translate(140, 310)">
          {/* Drop shadow */}
          <polygon points="20,80 110,35 170,65 80,110" fill="#191923" fillOpacity="0.1" />

          {/* Note 1 (bottom) */}
          <polygon points="10,65 90,25 150,55 70,95" fill="#D4F3E0" className="hfi-stroke" strokeWidth="2" strokeLinejoin="round" />
          {/* Note 2 (middle) */}
          <polygon points="12,58 92,18 152,48 72,88" fill="#E2F8EB" className="hfi-stroke" strokeWidth="2" strokeLinejoin="round" />
          {/* Note 3 (top) */}
          <polygon points="15,50 95,10 155,40 75,80" fill="url(#noteGrad)" className="hfi-stroke" strokeWidth="2.2" strokeLinejoin="round" />

          {/* Note face artwork */}
          <g transform="translate(15, 10)">
            {/* Rupee Symbol ₹ in center */}
            <circle cx="70" cy="35" r="14" fill="#E8FAF0" stroke="#168B4A" strokeWidth="1.5" />
            <text
              x="65"
              y="40"
              fill="#168B4A"
              fontFamily="Inter, sans-serif"
              fontSize="14"
              fontWeight="bold"
            >
              ₹
            </text>
            <text
              x="30"
              y="25"
              className="hfi-text-main"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="8"
              fontWeight="600"
            >
              INR
            </text>
            <text
              x="105"
              y="55"
              className="hfi-text-main"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="8"
              fontWeight="600"
            >
              PAY
            </text>
            {/* Corner security Guilloche */}
            <line x1="20" y1="28" x2="35" y2="28" stroke="#4CD477" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="105" y1="45" x2="120" y2="45" stroke="#4CD477" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </g>

        {/* ========================================================
            4. DIGITAL PAYMENT CARD & SMARTPHONE (Right Platform)
            ======================================================== */}
        <g id="payment-card-mobile" transform="translate(430, 290)">
          {/* Card Shadow */}
          <polygon points="10,90 90,50 150,80 70,120" fill="#191923" fillOpacity="0.12" />

          {/* Isometric Payment Card */}
          <polygon
            points="0,60 80,20 140,50 60,90"
            fill="url(#cardGrad)"
            className="hfi-stroke"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Card Chip */}
          <polygon points="35,50 50,42 60,47 45,55" fill="#F3BA2F" stroke="#191923" strokeWidth="1" />
          {/* Contactless waves */}
          <path d="M 65 42 Q 70 38 75 42" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <path d="M 68 39 Q 74 34 80 39" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          {/* Card logo */}
          <circle cx="110" cy="62" r="7" fill="#4CD477" stroke="#191923" strokeWidth="1" />
          <circle cx="120" cy="57" r="7" fill="#38B363" fillOpacity="0.8" stroke="#191923" strokeWidth="1" />

          {/* Smartphone Mockup standing behind card */}
          <g transform="translate(40, -90)">
            {/* Phone Base shadow */}
            <polygon points="10,120 45,102 55,107 20,125" fill="#191923" fillOpacity="0.2" />
            {/* Phone Body */}
            <polygon points="0,30 40,10 60,110 20,130" fill="#191923" className="hfi-stroke" strokeWidth="2.5" />
            {/* Phone Screen */}
            <polygon points="3,33 37,16 57,108 23,125" className="hfi-phone-screen" />
            {/* Screen UI items */}
            <circle cx="20" cy="40" r="5" fill="#4CD477" />
            <rect x="12" y="52" width="22" height="4" rx="2" className="hfi-phone-bar" />
            <rect x="12" y="60" width="30" height="12" rx="3" fill="#ECFAF1" stroke="#4CD477" strokeWidth="0.8" />
            <text x="15" y="69" fill="#168B4A" fontSize="7" fontWeight="bold">
              ⇄ USDT
            </text>
            <rect x="12" y="78" width="24" height="4" rx="2" fill="#4CD477" />
          </g>
        </g>

        {/* ========================================================
            5. MAIN 3D FLOATING USDT COIN (Center-Right Hero Accent)
            ======================================================== */}
        <g
          id="main-usdt-coin"
          className={reduced ? "" : "animate-hero-float"}
          transform="translate(420, 100)"
          filter="url(#softShadow)"
        >
          {/* Outer 3D Coin Edge / Thickness (Dark & Shaded Emerald) */}
          <path
            d="M 28 85 C 28 115, 142 115, 142 85 L 142 102 C 142 132, 28 132, 28 102 Z"
            fill="#168B4A"
            className="hfi-stroke"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Front Coin Face (Vivid PennyX Green) */}
          <ellipse
            cx="85"
            cy="85"
            rx="57"
            ry="34"
            fill="url(#coinGradHero)"
            className="hfi-stroke"
            strokeWidth="2.5"
          />

          {/* Coin Inner Bevel Ring */}
          <ellipse
            cx="85"
            cy="85"
            rx="48"
            ry="27"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeOpacity="0.8"
          />

          {/* Embossed Tether USDT Symbol ₮ */}
          <g transform="translate(5, 5)">
            {/* Top horizontal bar */}
            <rect x="62" y="66" width="36" height="6" rx="2" fill="#FFFFFF" stroke="#191923" strokeWidth="1.2" />
            {/* Vertical stem */}
            <rect x="76" y="72" width="8" height="26" rx="2" fill="#FFFFFF" stroke="#191923" strokeWidth="1.2" />
            {/* Center ring */}
            <ellipse
              cx="80"
              cy="84"
              rx="18"
              ry="7"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            <ellipse
              cx="80"
              cy="84"
              rx="18"
              ry="7"
              fill="none"
              stroke="#191923"
              strokeWidth="1.2"
            />
          </g>

          {/* Specular Glint */}
          <ellipse cx="65" cy="72" rx="14" ry="4" fill="#FFFFFF" fillOpacity="0.5" />
        </g>

        {/* Small Stack of 2 Coins on platform edge */}
        <g id="secondary-coins" transform="translate(480, 240)">
          {/* Coin 1 */}
          <path d="M 10 30 C 10 44, 60 44, 60 30 L 60 38 C 60 52, 10 52, 10 38 Z" fill="#168B4A" className="hfi-stroke" strokeWidth="1.8" />
          <ellipse cx="35" cy="30" rx="25" ry="14" fill="#4CD477" className="hfi-stroke" strokeWidth="1.8" />
          {/* Coin 2 */}
          <path d="M 12 18 C 12 32, 62 32, 62 18 L 62 26 C 62 40, 12 40, 12 26 Z" fill="#168B4A" className="hfi-stroke" strokeWidth="1.8" />
          <ellipse cx="37" cy="18" rx="25" ry="14" fill="#5EE48C" className="hfi-stroke" strokeWidth="1.8" />
          <text x="32" y="22" fill="#FFFFFF" fontWeight="bold" fontSize="11" fontFamily="sans-serif">
            ₮
          </text>
        </g>

        {/* ========================================================
            6. HAND-DRAWN SKETCH DOODLES & ANNOTATIONS
            ======================================================== */}
        <g id="sketch-doodles">
          {/* Flow Loop: Hand-drawn sketchy arrow from INR to USDT */}
          <path
            d="M 230 330 C 210 260, 280 180, 390 170"
            className="hfi-stroke"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 5"
            fill="none"
          />
          {/* Hand-drawn Arrowhead */}
          <path
            d="M 378 163 L 392 170 L 377 178"
            className="hfi-stroke"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Hand-Drawn Badge: '✓ Verified Order' */}
          <g
            transform="translate(180, 95)"
            className={reduced ? "" : "animate-doodle-pulse"}
          >
            {/* Hand-drawn sketch outline */}
            <path
              d="M 10 0 C 40 -3, 90 2, 120 0 C 125 15, 123 30, 120 40 C 90 43, 40 38, 10 40 C 6 28, 8 14, 10 0 Z"
              className="hfi-bubble-bg hfi-stroke"
              strokeWidth="2"
            />
            {/* Small speech pointer */}
            <path d="M 30 40 L 25 52 L 40 40" className="hfi-bubble-bg hfi-stroke" strokeWidth="2" />
            <circle cx="28" cy="20" r="7" fill="#4CD477" className="hfi-stroke" strokeWidth="1.5" />
            <path d="M 25 20 L 27 22 L 31 18" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="40" y="24" className="hfi-text-main" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="700">
              Verified Order
            </text>
          </g>

          {/* Hand-Drawn Doodle Stars ✦ */}
          {/* Star 1 (Green top left) */}
          <path
            d="M 120 180 Q 120 195 105 195 Q 120 195 120 210 Q 120 195 135 195 Q 120 195 120 180 Z"
            fill="#4CD477"
            className="hfi-stroke"
            strokeWidth="1.5"
          />
          {/* Star 2 (Charcoal top right) */}
          <path
            d="M 580 80 Q 580 95 565 95 Q 580 95 580 110 Q 580 95 595 95 Q 580 95 580 80 Z"
            className="hfi-star-dark"
          />
          {/* Star 3 (Green right bottom) */}
          <path
            d="M 590 320 Q 590 330 580 330 Q 590 330 590 340 Q 590 330 600 330 Q 590 330 590 320 Z"
            fill="#4CD477"
          />

          {/* Hand-drawn motion squiggles / speed accents near main coin */}
          <path d="M 380 90 Q 370 85 365 75" className="hfi-stroke" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 395 75 Q 390 65 385 55" stroke="#168B4A" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 535 60 Q 545 55 550 45" className="hfi-stroke" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 548 78 Q 560 75 568 68" stroke="#168B4A" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Hand-drawn plus markers */}
          <g className="hfi-stroke" strokeWidth="2" strokeLinecap="round">
            <line x1="280" y1="60" x2="280" y2="70" />
            <line x1="275" y1="65" x2="285" y2="65" />

            <line x1="510" y1="410" x2="510" y2="420" stroke="#4CD477" />
            <line x1="505" y1="415" x2="515" y2="415" stroke="#4CD477" />
          </g>
        </g>
      </svg>
    </div>
  );
}
