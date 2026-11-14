/**
 * Exomaze brand scenes, drawn with the same isometric toolkit (iso.tsx) and colour tokens as
 * the hero CityScene, so every illustration on the site belongs to one world.
 * No figures, rates or balances appear in any scene.
 */
import type { ReactNode } from "react";
import {
  Box,
  Coin,
  Face,
  Ground,
  P,
  Plot,
  Prism,
  Road,
  Tree,
  fillOf,
  useMotionOk,
} from "./iso";

function Scene({
  label,
  viewBox,
  children,
  className = "",
}: {
  label: string;
  viewBox: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      role="img"
      aria-label={label}
      className={`h-auto w-full ${className}`}
    >
      {children}
    </svg>
  );
}

const at = (x: number, y: number, z: number) => P(x, y, z);

/** A neat stack of notes (thin boxes) with a rupee coin on top. */
function NoteStack({
  x,
  y,
  layers = 5,
  motion,
}: {
  x: number;
  y: number;
  layers?: number;
  motion: boolean;
}) {
  const [cx, cy] = at(x + 22, y + 14, layers * 5 + 22);
  return (
    <g>
      {Array.from({ length: layers }, (_, i) => (
        <Box
          key={i}
          x={x + (i % 2) * 2}
          y={y - (i % 2) * 2}
          z={i * 5}
          w={44}
          d={28}
          h={5}
          tone="soft"
          top={i === layers - 1 ? "soft" : "soft"}
        />
      ))}
      <Ground z={layers * 5}>
        <rect
          x={x + 6}
          y={y + 6}
          width={32}
          height={16}
          rx={3}
          fill="none"
          stroke="var(--ic-line)"
          strokeOpacity={0.45}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      </Ground>
      <Coin
        cx={cx}
        cy={cy}
        r={12}
        label="₹"
        className={motion ? "ic-bob-slow" : undefined}
      />
    </g>
  );
}

/** A stack of coins (prisms) with a USDT coin floating above. */
function CoinTower({
  cx,
  cy,
  count = 5,
  motion,
}: {
  cx: number;
  cy: number;
  count?: number;
  motion: boolean;
}) {
  const [tx, ty] = at(cx, cy, count * 7 + 24);
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <Prism
          key={i}
          cx={cx}
          cy={cy}
          z={i * 7}
          r={16}
          h={7}
          n={20}
          tone="accent"
          top="accent"
        />
      ))}
      <Coin
        cx={tx}
        cy={ty}
        r={13}
        label="₮"
        className={motion ? "ic-bob" : undefined}
      />
    </g>
  );
}

/** A small bank-style building: plinth, columns on the front, accent roof slab. */
function Bank({ x, y, motion }: { x: number; y: number; motion: boolean }) {
  const [cx, cy] = at(x + 24, y + 18, 70);
  return (
    <g>
      <Box x={x - 4} y={y - 4} w={56} d={44} h={5} tone="paper" />
      <Box x={x} y={y} z={5} w={48} d={36} h={36} tone="paper" gr={[4, 1]} />
      <Face on="left" at={[x, y + 36, 41]}>
        {[5, 17, 29, 41].map((u) => (
          <rect
            key={u}
            x={u - 2}
            y={4}
            width={4}
            height={30}
            fill={fillOf("paper", "right")}
            stroke="var(--ic-line)"
            strokeWidth={0.6}
          />
        ))}
      </Face>
      <Box
        x={x - 3}
        y={y - 3}
        z={41}
        w={54}
        d={42}
        h={6}
        tone="paper"
        top="accent"
      />
      <Coin
        cx={cx}
        cy={cy}
        r={12}
        label="₹"
        className={motion ? "ic-bob-slow" : undefined}
      />
    </g>
  );
}

/** Buy USDT: rupees on one plot travel along a road to a USDT coin tower. */
export function BuyScene() {
  const motion = useMotionOk();
  return (
    <Scene
      label="Illustration of rupee notes travelling along a road to a stack of USDT coins"
      viewBox="-140 -95 345 270"
    >
      <Plot x={-10} y={-10} w={220} d={140} r={18} tone="plot" thick={6} />
      <Road d="M45 100 C 95 100 110 40 150 40" width={14} thick={3} />
      <NoteStack x={10} y={78} motion={motion} />
      <Tree x={-2} y={30} s={0.9} />
      <Tree x={190} y={110} s={0.8} />
      <CoinTower cx={160} cy={36} motion={motion} />
    </Scene>
  );
}

/** Sell USDT: a USDT coin tower sends value along a road to a bank paying out rupees. */
export function SellScene() {
  const motion = useMotionOk();
  return (
    <Scene
      label="Illustration of USDT coins travelling along a road to a bank that pays out rupees"
      viewBox="-140 -105 345 280"
    >
      <Plot x={-10} y={-10} w={220} d={140} r={18} tone="plot" thick={6} />
      <Road d="M38 92 C 80 92 100 38 140 38" width={14} thick={3} />
      <CoinTower cx={30} cy={96} count={4} motion={motion} />
      <Tree x={92} y={118} s={0.8} />
      <Bank x={138} y={14} motion={motion} />
      <Tree x={200} y={60} s={0.85} />
    </Scene>
  );
}

/** How It Works, step 2: an identity card with a verification tick. */
export function VerifyVignette() {
  const motion = useMotionOk();
  const [cx, cy] = P(78, 40, 78);
  return (
    <svg
      viewBox="-118 -92 236 214"
      fill="none"
      role="img"
      aria-label="Illustration of an identity card being verified"
      className="h-auto w-full"
    >
      <Plot x={-10} y={-10} w={120} d={120} r={14} tone="plot" thick={5} />
      <Box x={14} y={52} w={70} d={10} h={6} tone="paper" />
      <Box x={20} y={54} z={6} w={58} d={5} h={44} tone="paper" />
      <Face on="left" at={[20, 59, 50]}>
        <rect
          x={5}
          y={6}
          width={16}
          height={20}
          rx={2}
          fill={fillOf("soft", "right")}
          stroke="var(--ic-line)"
          strokeWidth={0.6}
        />
        <circle cx={13} cy={13} r={4} fill={fillOf("accent", "left")} />
        <rect
          x={25}
          y={8}
          width={26}
          height={3}
          rx={1.5}
          fill={fillOf("ink", "left")}
          opacity={0.7}
        />
        <rect
          x={25}
          y={15}
          width={20}
          height={3}
          rx={1.5}
          fill={fillOf("paper", "right")}
          stroke="var(--ic-line)"
          strokeWidth={0.4}
        />
        <rect
          x={25}
          y={22}
          width={23}
          height={3}
          rx={1.5}
          fill={fillOf("paper", "right")}
          stroke="var(--ic-line)"
          strokeWidth={0.4}
        />
        <rect
          x={5}
          y={32}
          width={46}
          height={5}
          rx={2}
          fill={fillOf("soft", "left")}
        />
      </Face>
      <Box x={84} y={70} w={16} d={16} h={16} tone="paper" top="accent" />
      <Tree x={24} y={96} s={0.85} />
      <Coin
        cx={cx}
        cy={cy}
        r={12}
        label="✓"
        className={motion ? "ic-bob" : undefined}
      />
    </svg>
  );
}

/** Final CTA: a stepped Exomaze landmark at the meeting point of two roads. */
export function LandmarkScene() {
  const motion = useMotionOk();
  const [cx, cy] = P(110, 90, 150);
  return (
    <Scene
      label="Illustration of a stepped Exomaze landmark where two roads meet"
      viewBox="-216 -82 450 330"
    >
      <Plot x={-20} y={-20} w={260} d={240} r={24} tone="plot" thick={7} />
      <Road d="M-10 190 H 70" width={18} thick={3} />
      <Road d="M190 -10 V 60" width={18} thick={3} />
      <Tree x={10} y={20} s={1} />
      <Tree x={30} y={-2} s={0.8} />
      <Box x={50} y={30} w={120} d={120} h={10} tone="paper" />
      <Box
        x={62}
        y={42}
        z={10}
        w={96}
        d={96}
        h={14}
        tone="paper"
        top="soft"
        gl={[6, 1]}
        gr={[6, 1]}
      />
      <Box x={76} y={56} z={24} w={68} d={68} h={18} tone="paper" top="soft" />
      <Box
        x={90}
        y={70}
        z={42}
        w={40}
        d={40}
        h={62}
        tone="ink"
        top="accent"
        gl={[3, 4]}
        gr={[3, 4]}
      />
      <Face on="left" at={[90, 110, 98]}>
        <rect
          x={12}
          y={10}
          width={16}
          height={16}
          rx={4.5}
          fill={fillOf("accent", "left")}
          stroke="var(--ic-line)"
          strokeWidth={0.6}
        />
      </Face>
      <circle
        className={motion ? "ic-pulse" : undefined}
        cx={cx}
        cy={cy + 6}
        r={16}
        fill="var(--ic-glow)"
        opacity={0.16}
      />
      <Coin
        cx={cx}
        cy={cy}
        r={15}
        label="₮"
        className={motion ? "ic-bob" : undefined}
      />
      <Tree x={200} y={170} s={1} />
      <Tree x={176} y={196} s={0.8} />
      <Box x={20} y={150} w={20} d={20} h={12} tone="paper" top="accent" />
    </Scene>
  );
}

/** Guide art: one scene per guide, shared by the Learn section, /learn and the guide pages. */
export function GuideScene({
  kind,
}: {
  kind: "usdt" | "transactions" | "mistakes";
}) {
  if (kind === "usdt") {
    const [ux, uy] = P(36, 70, 66);
    const [dx, dy] = P(100, 22, 66);
    return (
      <Scene
        label="Illustration of a USDT coin stack standing level with a dollar coin stack"
        viewBox="-120 -80 240 190"
      >
        <Plot x={-10} y={-10} w={140} d={120} r={16} tone="plot" thick={5} />
        <Ground>
          <path
            d="M58 52 L76 38 M64 58 L82 44"
            stroke="var(--ic-line)"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </Ground>
        {[0, 1, 2, 3, 4].map((i) => (
          <Prism
            key={`d${i}`}
            cx={100}
            cy={22}
            z={i * 8}
            r={15}
            h={8}
            n={20}
            tone="paper"
            top="soft"
          />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <Prism
            key={`u${i}`}
            cx={36}
            cy={70}
            z={i * 8}
            r={15}
            h={8}
            n={20}
            tone="accent"
            top="accent"
          />
        ))}
        <Coin cx={dx} cy={dy} r={12} label="$" />
        <Coin cx={ux} cy={uy} r={12} label="₮" />
      </Scene>
    );
  }
  if (kind === "transactions") {
    return (
      <Scene
        label="Illustration of two wallets connected by a road, with confirmed blocks alongside"
        viewBox="-130 -75 260 190"
      >
        <Plot x={-10} y={-10} w={160} d={120} r={16} tone="plot" thick={5} />
        <Road d="M28 84 H 120" width={12} thick={3} dashed />
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            x={34 + i * 26}
            y={34}
            w={18}
            d={18}
            h={18}
            tone="paper"
            top={i < 2 ? "accent" : "soft"}
          />
        ))}
        <Box x={6} y={70} w={26} d={26} h={22} tone="paper" top="soft" />
        <Face on="left" at={[6, 96, 22]}>
          <rect
            x={6}
            y={6}
            width={14}
            height={9}
            rx={2}
            fill={fillOf("ink", "left")}
          />
        </Face>
        <Box x={120} y={70} w={26} d={26} h={22} tone="paper" top="soft" />
        <Face on="left" at={[120, 96, 22]}>
          <rect
            x={6}
            y={6}
            width={14}
            height={9}
            rx={2}
            fill={fillOf("ink", "left")}
          />
        </Face>
        <Coin cx={P(76, 84, 20)[0]} cy={P(76, 84, 20)[1]} r={10} label="₮" />
      </Scene>
    );
  }
  return (
    <Scene
      label="Illustration of a checklist board beside a caution sign"
      viewBox="-120 -95 240 205"
    >
      <Plot x={-10} y={-10} w={130} d={120} r={16} tone="plot" thick={5} />
      <Box x={18} y={44} w={60} d={8} h={6} tone="paper" />
      <Box x={22} y={46} z={6} w={52} d={5} h={58} tone="paper" />
      <Face on="left" at={[22, 51, 64]}>
        {[8, 22, 36].map((t, i) => (
          <g key={t}>
            <rect
              x={5}
              y={t}
              width={8}
              height={8}
              rx={2}
              fill={i < 2 ? fillOf("accent", "left") : "none"}
              stroke="var(--ic-line)"
              strokeWidth={0.6}
            />
            {i < 2 && (
              <path
                d={`M7 ${t + 4} l2 2 l3.5 -4`}
                stroke="#fff"
                strokeWidth={1.2}
                fill="none"
              />
            )}
            <rect
              x={17}
              y={t + 2.5}
              width={i === 2 ? 22 : 28}
              height={3}
              rx={1.5}
              fill={fillOf("paper", "right")}
              stroke="var(--ic-line)"
              strokeWidth={0.4}
            />
          </g>
        ))}
      </Face>
      <path
        d={`M${P(92, 84, 0)}L${P(92, 84, 46)}`}
        stroke="var(--ic-line)"
        strokeWidth={1.6}
      />
      <polygon
        points={[P(92, 84, 72), P(92, 74, 50), P(92, 94, 50)]
          .map((p) => p.join(","))
          .join(" ")}
        fill="#F0B429"
        stroke="var(--ic-line)"
        strokeWidth={1}
      />
      <text
        x={P(92, 84, 55)[0]}
        y={P(92, 84, 55)[1]}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        fontFamily="Space Grotesk, sans-serif"
        fill="#3A2A00"
      >
        !
      </text>
      <Tree x={100} y={20} s={0.85} />
    </Scene>
  );
}
