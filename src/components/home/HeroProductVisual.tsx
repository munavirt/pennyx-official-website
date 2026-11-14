import { useReducedMotion } from "@/hooks/use-media-query";

/**
 * HeroProductVisual:
 * A bespoke, product-focused fintech visual crafted specifically for the PennyX Hero.
 *
 * Visual components:
 * 1. 3D Floating Tether (USDT) coin with emerald metallic gradients and Tether monogram.
 * 2. High-fidelity Transaction Interface showing live conversion (₹50,000 INR → 547.05 USDT).
 * 3. Exchange Rate Visualization ("1 USDT = ₹91.40") with rate lock badge and stability sparkline.
 * 4. Transparent 3-step progress visualization ("Know every step": Rate Locked → Payment → Transferred).
 * 5. Subtle blockchain network indicators (TRC-20, ERC-20, BEP-20) with fine connection routes.
 * 6. Floating verified order status card and zero-spread transparency chip.
 *
 * Full dark and light theme adaptation via CSS variables.
 */
export function HeroProductVisual() {
  const reduced = useReducedMotion();

  return (
    <div className="relative flex w-full items-center justify-center select-none">
      {/* Ambient background glow — PennyX Emerald */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 sm:-inset-8 rounded-full bg-[radial-gradient(circle_at_60%_40%,rgba(76,212,119,0.18),transparent_65%)] blur-2xl dark:bg-[radial-gradient(circle_at_60%_40%,rgba(76,212,119,0.14),transparent_65%)]"
      />

      <svg
        viewBox="0 0 580 470"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full max-w-[560px] drop-shadow-[0_16px_40px_rgba(25,25,35,0.08)] dark:drop-shadow-[0_20px_45px_rgba(0,0,0,0.5)]"
      >
        <defs>
          <style>{`
            .pv-card-bg { fill: #FFFFFF; }
            .dark .pv-card-bg { fill: #191823; }

            .pv-card-stroke { stroke: #E6E4EE; }
            .dark .pv-card-stroke { stroke: #2D2A3B; }

            .pv-subcard-bg { fill: #F8F8FB; }
            .dark .pv-subcard-bg { fill: #201E2D; }

            .pv-subcard-stroke { stroke: #ECEAF2; }
            .dark .pv-subcard-stroke { stroke: #312E42; }

            .pv-text-main { fill: #191923; }
            .dark .pv-text-main { fill: #F6F4FA; }

            .pv-text-muted { fill: #707080; }
            .dark .pv-text-muted { fill: #A4A1B3; }

            .pv-badge-bg { fill: #ECFAF1; }
            .dark .pv-badge-bg { fill: rgba(76, 212, 119, 0.16); }

            .pv-badge-text { fill: #168B4A; }
            .dark .pv-badge-text { fill: #4CD477; }

            .pv-net-bg { fill: #F0EFF5; }
            .dark .pv-net-bg { fill: #242232; }

            .pv-net-stroke { stroke: #DDDCE7; }
            .dark .pv-net-stroke { stroke: #36334A; }
          `}</style>

          {/* Gradients */}
          <linearGradient id="coinGradMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67F094" />
            <stop offset="45%" stopColor="#4CD477" />
            <stop offset="100%" stopColor="#1B934B" />
          </linearGradient>

          <linearGradient id="coinGradRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1C8B49" />
            <stop offset="100%" stopColor="#136634" />
          </linearGradient>

          <linearGradient id="sparklineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4CD477" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#4CD477" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id="swapArrowGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#4CD477" />
            <stop offset="100%" stopColor="#168B4A" />
          </linearGradient>

          {/* Soft drop shadow */}
          <filter id="floatShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="12"
              stdDeviation="14"
              floodColor="#191923"
              floodOpacity="0.12"
            />
          </filter>

          <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow
              dx="0"
              dy="8"
              stdDeviation="12"
              floodColor="#191923"
              floodOpacity="0.08"
            />
          </filter>
        </defs>

        {/* ========================================================
            1. BACKGROUND NETWORK GEOMETRY (Subtle Blockchain Details)
            ======================================================== */}
        <g id="network-mesh" opacity="0.65">
          {/* Constellation line connecting transaction card to network badges */}
          <path
            d="M 330 140 L 460 110 L 490 200 L 440 310"
            stroke="var(--border)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            fill="none"
          />
          <path
            d="M 120 70 L 190 50 L 330 140"
            stroke="var(--border)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            fill="none"
          />

          {/* Network Node: TRC-20 (Tron) */}
          <g transform="translate(460, 95)">
            <rect
              x="0"
              y="0"
              width="68"
              height="24"
              rx="12"
              className="pv-net-bg pv-net-stroke"
              strokeWidth="1"
            />
            <circle cx="12" cy="12" r="4" fill="#EF0027" />
            <text
              x="22"
              y="15"
              className="pv-text-main"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="9.5"
              fontWeight="600"
            >
              TRC-20
            </text>
          </g>

          {/* Network Node: ERC-20 (Ethereum) */}
          <g transform="translate(485, 185)">
            <rect
              x="0"
              y="0"
              width="68"
              height="24"
              rx="12"
              className="pv-net-bg pv-net-stroke"
              strokeWidth="1"
            />
            <circle cx="12" cy="12" r="4" fill="#627EEA" />
            <text
              x="22"
              y="15"
              className="pv-text-main"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="9.5"
              fontWeight="600"
            >
              ERC-20
            </text>
          </g>

          {/* Network Node: BEP-20 (BNB Chain) */}
          <g transform="translate(435, 298)">
            <rect
              x="0"
              y="0"
              width="68"
              height="24"
              rx="12"
              className="pv-net-bg pv-net-stroke"
              strokeWidth="1"
            />
            <circle cx="12" cy="12" r="4" fill="#F3BA2F" />
            <text
              x="22"
              y="15"
              className="pv-text-main"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="9.5"
              fontWeight="600"
            >
              BEP-20
            </text>
          </g>
        </g>

        {/* ========================================================
            2. CENTRAL TRANSACTION INTERFACE CARD
            ======================================================== */}
        <g id="main-transaction-card" transform="translate(40, 55)">
          {/* Main Card Foundation */}
          <rect
            x="0"
            y="0"
            width="340"
            height="345"
            rx="20"
            className="pv-card-bg pv-card-stroke"
            strokeWidth="1.5"
          />

          {/* Card Header Bar */}
          <g transform="translate(20, 20)">
            {/* PennyX Monogram / App Icon */}
            <rect x="0" y="0" width="28" height="28" rx="8" fill="#4CD477" />
            <path
              d="M 9 9 L 19 9 M 14 9 L 14 19 M 10 13 H 18"
              stroke="#041608"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Title & Network */}
            <text
              x="36"
              y="14"
              className="pv-text-main"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="12.5"
              fontWeight="700"
            >
              PennyX Exchange
            </text>
            <text
              x="36"
              y="26"
              className="pv-text-muted"
              fontFamily="Inter, sans-serif"
              fontSize="9.5"
            >
              Verified liquidity · INR ⇄ USDT
            </text>

            {/* Live Indicator Pill */}
            <g transform="translate(225, 3)">
              <rect
                x="0"
                y="0"
                width="75"
                height="22"
                rx="11"
                className="pv-badge-bg"
              />
              <circle
                cx="10"
                cy="11"
                r="3.5"
                fill="#4CD477"
                className={reduced ? "" : "animate-pulse"}
              />
              <text
                x="18"
                y="14.5"
                className="pv-badge-text"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="9.5"
                fontWeight="700"
              >
                LIVE RATE
              </text>
            </g>
          </g>

          {/* Divider */}
          <line
            x1="20"
            y1="62"
            x2="320"
            y2="62"
            className="pv-card-stroke"
            strokeWidth="1"
          />

          {/* Exchange Rate Visualization Container */}
          <g transform="translate(20, 74)">
            <rect
              x="0"
              y="0"
              width="300"
              height="60"
              rx="12"
              className="pv-subcard-bg pv-subcard-stroke"
              strokeWidth="1"
            />

            {/* Left Rate Info */}
            <text
              x="14"
              y="20"
              className="pv-text-muted"
              fontFamily="Inter, sans-serif"
              fontSize="10"
              fontWeight="500"
            >
              Guaranteed Exchange Rate
            </text>
            <g transform="translate(14, 42)">
              <text
                x="0"
                y="0"
                className="pv-text-main"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="17"
                fontWeight="700"
              >
                1 USDT = ₹ 91.40
              </text>
            </g>

            {/* Mini Rate Sparkline (smooth rate stability) */}
            <g transform="translate(178, 16)">
              <path
                d="M 0 24 Q 16 20 28 22 T 58 14 T 88 12 L 88 32 L 0 32 Z"
                fill="url(#sparklineGrad)"
              />
              <path
                d="M 0 24 Q 16 20 28 22 T 58 14 T 88 12"
                stroke="#4CD477"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="88" cy="12" r="3" fill="#4CD477" />
            </g>

            {/* Locked rate tag */}
            <g transform="translate(210, 42)">
              {/* Padlock icon */}
              <rect x="0" y="3" width="7" height="6" rx="1.5" fill="#168B4A" />
              <path
                d="M 1.5 3 V 1.5 C 1.5 0.7 2.2 0 3.5 0 C 4.8 0 5.5 0.7 5.5 1.5 V 3"
                stroke="#168B4A"
                strokeWidth="1"
                fill="none"
              />
              <text
                x="11"
                y="9"
                className="pv-badge-text"
                fontFamily="Inter, sans-serif"
                fontSize="8.5"
                fontWeight="600"
              >
                15:00 lock
              </text>
            </g>
          </g>

          {/* Amount Inputs / Swap Module */}
          <g transform="translate(20, 146)">
            {/* Pay Amount (INR) */}
            <g transform="translate(0, 0)">
              <rect
                x="0"
                y="0"
                width="300"
                height="46"
                rx="10"
                className="pv-subcard-bg pv-subcard-stroke"
                strokeWidth="1"
              />
              <text
                x="12"
                y="18"
                className="pv-text-muted"
                fontFamily="Inter, sans-serif"
                fontSize="9"
              >
                You pay (INR)
              </text>
              <text
                x="12"
                y="36"
                className="pv-text-main"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="14.5"
                fontWeight="700"
              >
                ₹ 50,000.00
              </text>
              <g transform="translate(230, 11)">
                <rect
                  x="0"
                  y="0"
                  width="58"
                  height="24"
                  rx="6"
                  className="pv-card-bg pv-card-stroke"
                  strokeWidth="1"
                />
                <text
                  x="10"
                  y="16"
                  className="pv-text-main"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="11"
                  fontWeight="700"
                >
                  INR 🇮🇳
                </text>
              </g>
            </g>

            {/* Floating Central Swap Arrow */}
            <g transform="translate(136, 40)">
              <circle
                cx="14"
                cy="14"
                r="13"
                fill="#191923"
                className="dark:fill-[#4CD477]"
              />
              <path
                d="M 11 11 L 14 8 L 17 11 M 14 8 V 16 M 17 17 L 14 20 L 11 17 M 14 20 V 12"
                stroke="#FFFFFF"
                className="dark:stroke-[#041608]"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Receive Amount (USDT) */}
            <g transform="translate(0, 56)">
              <rect
                x="0"
                y="0"
                width="300"
                height="46"
                rx="10"
                className="pv-subcard-bg pv-subcard-stroke"
                strokeWidth="1"
              />
              <text
                x="12"
                y="18"
                className="pv-text-muted"
                fontFamily="Inter, sans-serif"
                fontSize="9"
              >
                You receive (exact)
              </text>
              <text
                x="12"
                y="36"
                fill="#168B4A"
                className="dark:fill-[#4CD477]"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="15"
                fontWeight="700"
              >
                547.05 USDT
              </text>
              <g transform="translate(225, 11)">
                <rect
                  x="0"
                  y="0"
                  width="63"
                  height="24"
                  rx="6"
                  fill="#4CD477"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="6"
                  fill="#041608"
                  fillOpacity="0.2"
                />
                <text
                  x="10"
                  y="15"
                  fill="#041608"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="9"
                  fontWeight="bold"
                >
                  ₮
                </text>
                <text
                  x="22"
                  y="16"
                  fill="#041608"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  USDT
                </text>
              </g>
            </g>
          </g>

          {/* "Know Every Step" — Order Step Timeline */}
          <g transform="translate(20, 260)">
            <rect
              x="0"
              y="0"
              width="300"
              height="68"
              rx="12"
              className="pv-subcard-bg pv-subcard-stroke"
              strokeWidth="1"
            />

            {/* Step 1: Rate locked */}
            <g transform="translate(14, 18)">
              <circle cx="10" cy="10" r="9" fill="#4CD477" />
              <path
                d="M 6.5 10 L 9 12.5 L 14 7.5"
                stroke="#041608"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="26"
                y="10"
                className="pv-text-main"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="10"
                fontWeight="700"
              >
                1. Rate locked
              </text>
              <text
                x="26"
                y="21"
                className="pv-text-muted"
                fontFamily="Inter, sans-serif"
                fontSize="8"
              >
                ₹91.40 fixed
              </text>
            </g>

            {/* Connector Line 1 to 2 */}
            <line
              x1="98"
              y1="28"
              x2="114"
              y2="28"
              stroke="#4CD477"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Step 2: Payment step (Active) */}
            <g transform="translate(120, 18)">
              <circle
                cx="10"
                cy="10"
                r="9"
                fill="#ECFAF1"
                className="dark:fill-[#1C3625]"
                stroke="#4CD477"
                strokeWidth="2"
              />
              <circle
                cx="10"
                cy="10"
                r="3.5"
                fill="#4CD477"
                className={reduced ? "" : "animate-pulse"}
              />
              <text
                x="26"
                y="10"
                className="pv-badge-text"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="10"
                fontWeight="700"
              >
                2. Payment
              </text>
              <text
                x="26"
                y="21"
                className="pv-text-muted"
                fontFamily="Inter, sans-serif"
                fontSize="8"
              >
                Bank transfer
              </text>
            </g>

            {/* Connector Line 2 to 3 */}
            <line
              x1="202"
              y1="28"
              x2="218"
              y2="28"
              stroke="var(--border)"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />

            {/* Step 3: USDT Received */}
            <g transform="translate(224, 18)">
              <circle
                cx="10"
                cy="10"
                r="9"
                className="pv-card-bg pv-card-stroke"
                strokeWidth="1.5"
              />
              <circle cx="10" cy="10" r="3" fill="var(--border)" />
              <text
                x="26"
                y="10"
                className="pv-text-muted"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="10"
                fontWeight="600"
              >
                3. Wallet
              </text>
              <text
                x="26"
                y="21"
                className="pv-text-muted"
                fontFamily="Inter, sans-serif"
                fontSize="8"
              >
                Direct credit
              </text>
            </g>

            {/* Live Progress Bar at card bottom */}
            <rect
              x="14"
              y="52"
              width="272"
              height="4"
              rx="2"
              fill="var(--border)"
              fillOpacity="0.4"
            />
            <rect x="14" y="52" width="145" height="4" rx="2" fill="#4CD477" />
          </g>
        </g>

        {/* ========================================================
            3. HERO 3D TETHER (USDT) COIN (Upper-Right Accent)
            ======================================================== */}
        <g
          id="hero-usdt-coin"
          className={reduced ? "" : "animate-hero-float"}
          transform="translate(340, 20)"
          filter="url(#floatShadow)"
        >
          {/* Ground cast shadow beneath coin */}
          <ellipse
            cx="90"
            cy="165"
            rx="50"
            ry="12"
            fill="#191923"
            fillOpacity="0.12"
          />

          {/* 3D Coin Edge / Thickness */}
          <path
            d="M 32 80 C 32 114, 148 114, 148 80 L 148 98 C 148 132, 32 132, 32 98 Z"
            fill="url(#coinGradRim)"
            stroke="#168B4A"
            strokeWidth="1.5"
          />

          {/* Front Coin Face */}
          <ellipse
            cx="90"
            cy="80"
            rx="58"
            ry="34"
            fill="url(#coinGradMain)"
            stroke="#168B4A"
            strokeWidth="1.5"
          />

          {/* Inner Coin Bevel Ring */}
          <ellipse
            cx="90"
            cy="80"
            rx="50"
            ry="28"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeOpacity="0.85"
          />

          {/* Embossed Tether USDT Monogram ₮ */}
          <g transform="translate(10, 2)">
            {/* Horizontal bar */}
            <rect
              x="62"
              y="62"
              width="36"
              height="6.5"
              rx="2.5"
              fill="#FFFFFF"
              stroke="#041608"
              strokeWidth="1"
            />
            {/* Vertical stem */}
            <rect
              x="76"
              y="68"
              width="8"
              height="24"
              rx="2"
              fill="#FFFFFF"
              stroke="#041608"
              strokeWidth="1"
            />
            {/* Center ring */}
            <ellipse
              cx="80"
              cy="79"
              rx="18"
              ry="7"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.2"
            />
            <ellipse
              cx="80"
              cy="79"
              rx="18"
              ry="7"
              fill="none"
              stroke="#041608"
              strokeWidth="1"
            />
          </g>

          {/* Specular Highlight Glint */}
          <ellipse
            cx="68"
            cy="66"
            rx="18"
            ry="5"
            fill="#FFFFFF"
            fillOpacity="0.6"
            transform="rotate(-8, 68, 66)"
          />

          {/* Mini sparkle star */}
          <path
            d="M 148 55 Q 148 65 140 65 Q 148 65 148 75 Q 148 65 156 65 Q 148 65 148 55 Z"
            fill="#4CD477"
          />
        </g>

        {/* ========================================================
            4. FLOATING PRODUCT UI ELEMENT: ORDER COMPLETED CARD
            ======================================================== */}
        <g
          id="floating-order-card"
          className={reduced ? "" : "animate-hero-float-reverse"}
          transform="translate(260, 340)"
          filter="url(#floatShadow)"
        >
          {/* Card Frame */}
          <rect
            x="0"
            y="0"
            width="250"
            height="76"
            rx="16"
            className="pv-card-bg pv-card-stroke"
            strokeWidth="1.5"
          />

          {/* Icon Badge */}
          <g transform="translate(16, 18)">
            <circle
              cx="20"
              cy="20"
              r="18"
              fill="#ECFAF1"
              className="dark:fill-[#1A3824]"
            />
            <circle cx="20" cy="20" r="14" fill="#4CD477" />
            <path
              d="M 15 20 L 18.5 23.5 L 25 17"
              stroke="#041608"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Text Details */}
          <text
            x="64"
            y="30"
            className="pv-text-main"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="12"
            fontWeight="700"
          >
            Order #84920 · Completed
          </text>
          <text
            x="64"
            y="46"
            className="pv-text-muted"
            fontFamily="Inter, sans-serif"
            fontSize="10"
          >
            547.05 USDT credited to wallet
          </text>

          {/* Timestamp / Speed pill */}
          <g transform="translate(64, 54)">
            <text
              x="0"
              y="9"
              fill="#168B4A"
              className="dark:fill-[#4CD477]"
              fontFamily="Space Grotesk, sans-serif"
              fontSize="9.5"
              fontWeight="600"
            >
              ⚡ Settled in 3m 42s
            </text>
          </g>
        </g>

        {/* ========================================================
            5. FLOATING PRODUCT UI ELEMENT: TRANSPARENCY PILL
            ======================================================== */}
        <g
          id="floating-transparency-pill"
          className={reduced ? "" : "animate-doodle-pulse"}
          transform="translate(18, 22)"
          filter="url(#cardShadow)"
        >
          <rect
            x="0"
            y="0"
            width="170"
            height="34"
            rx="17"
            className="pv-card-bg pv-card-stroke"
            strokeWidth="1.5"
          />
          {/* Shield Icon */}
          <g transform="translate(10, 8)">
            <path
              d="M 9 2 L 3 4.5 V 9.5 C 3 13.5 5.5 16.5 9 17.5 C 12.5 16.5 15 13.5 15 9.5 V 4.5 L 9 2 Z"
              fill="#4CD477"
            />
            <path
              d="M 6.5 9.5 L 8.5 11.5 L 12 7.5"
              stroke="#041608"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <text
            x="34"
            y="21"
            className="pv-text-main"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="10.5"
            fontWeight="700"
          >
            Zero Hidden Spreads
          </text>
        </g>
      </svg>
    </div>
  );
}
