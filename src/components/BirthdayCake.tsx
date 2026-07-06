import { AnimatePresence, motion } from "framer-motion";

interface BirthdayCakeProps {
  blownOut: boolean;
  sliced: boolean;
}

const CANDLE_POS = [
  { x: 150, y: 60 },
  { x: 200, y: 55 },
  { x: 250, y: 60 },
];

function Candle({
  x,
  y,
  delay,
  blownOut,
}: {
  x: number;
  y: number;
  delay: number;
  blownOut: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Candle stick */}
      <rect x="-5" y="0" width="10" height="46" rx="2" fill="url(#candleGrad)" />
      <rect x="-5" y="0" width="10" height="6" fill="oklch(0.95 0.05 350)" opacity="0.4" />
      {/* Wick */}
      <rect x="-0.7" y="-6" width="1.4" height="7" fill="#2a1a10" />

      {/* Smoke after blow */}
      <AnimatePresence>
        {blownOut && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {[0, 1, 2].map((i) => (
              <motion.circle
                key={i}
                cx="0"
                cy="-8"
                r={3 + i}
                fill="oklch(0.85 0.01 280)"
                initial={{ opacity: 0.6, y: 0, scale: 0.6 }}
                animate={{ opacity: 0, y: -70 - i * 10, scale: 2.5, x: (i - 1) * 6 }}
                transition={{
                  duration: 3,
                  delay: delay + i * 0.4,
                  repeat: Infinity,
                  repeatDelay: 0.5,
                }}
              />
            ))}
          </motion.g>
        )}
      </AnimatePresence>

      {/* Flame */}
      <AnimatePresence>
        {!blownOut && (
          <motion.g
            initial={{ opacity: 0, scale: 0.4, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 6 }}
            transition={{ duration: 0.5, delay }}
          >
            {/* Outer glow */}
            <motion.ellipse
              cx="0"
              cy="-14"
              rx="10"
              ry="14"
              fill="oklch(0.85 0.15 60 / 0.35)"
              animate={{ scale: [1, 1.15, 0.95, 1.1, 1] }}
              transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: `0px -14px` }}
            />
            {/* Outer flame */}
            <motion.path
              d="M0,-6 C6,-6 6,-14 0,-24 C-6,-14 -6,-6 0,-6 Z"
              fill="oklch(0.85 0.2 55)"
              animate={{ scaleY: [1, 1.1, 0.9, 1.08, 1], scaleX: [1, 0.9, 1.05, 0.95, 1] }}
              transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: `0px -6px` }}
            />
            {/* Inner flame */}
            <motion.path
              d="M0,-8 C3,-8 3,-14 0,-20 C-3,-14 -3,-8 0,-8 Z"
              fill="oklch(0.95 0.15 90)"
              animate={{ scaleY: [1, 1.15, 0.95, 1.1, 1] }}
              transition={{ duration: 0.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: `0px -8px` }}
            />
            {/* Core */}
            <ellipse cx="0" cy="-13" rx="1.4" ry="3" fill="oklch(0.99 0.05 90)" />

            {/* Embers */}
            <motion.circle
              cx="0"
              cy="-20"
              r="1.2"
              fill="oklch(0.9 0.18 60)"
              animate={{ y: [0, -30], opacity: [1, 0], x: [0, (Math.random() - 0.5) * 8] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: Math.random() }}
            />
          </motion.g>
        )}
      </AnimatePresence>
    </g>
  );
}

export function BirthdayCake({ blownOut, sliced }: BirthdayCakeProps) {
  return (
    <svg
      viewBox="0 0 400 460"
      className="h-full w-full drop-shadow-[0_20px_40px_oklch(0.4_0.2_320/0.5)]"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id="tierGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.98 0.02 20)" />
          <stop offset="50%" stopColor="oklch(0.95 0.05 350)" />
          <stop offset="100%" stopColor="oklch(0.85 0.09 350)" />
        </linearGradient>
        <linearGradient id="frostingGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(1 0 0)" />
          <stop offset="100%" stopColor="oklch(0.92 0.04 340)" />
        </linearGradient>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.95 0.12 85)" />
          <stop offset="50%" stopColor="oklch(0.82 0.14 65)" />
          <stop offset="100%" stopColor="oklch(0.65 0.13 55)" />
        </linearGradient>
        <linearGradient id="candleGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.95 0.06 350)" />
          <stop offset="100%" stopColor="oklch(0.75 0.12 350)" />
        </linearGradient>
        <radialGradient id="cakeGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="oklch(0.9 0.14 60 / 0.4)" />
          <stop offset="100%" stopColor="oklch(0.9 0.14 60 / 0)" />
        </radialGradient>
        <filter id="softShadow">
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="6"
            floodColor="oklch(0.2 0.1 320)"
            floodOpacity="0.35"
          />
        </filter>
        <mask id="cakeMask">
          <rect x="0" y="0" width="400" height="460" fill="white" />
          <rect x="180" y="115" width="90" height="45" fill="black" />
        </mask>
        <mask id="wedgeMask">
          <rect x="180" y="115" width="90" height="45" fill="white" />
        </mask>
      </defs>

      {/* Warm glow when blown */}
      {blownOut && (
        <motion.circle
          cx="200"
          cy="260"
          r="200"
          fill="url(#cakeGlow)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        />
      )}

      {/* Plate */}
      <ellipse cx="200" cy="420" rx="170" ry="18" fill="oklch(0.3 0.05 320)" opacity="0.6" />
      <ellipse cx="200" cy="415" rx="160" ry="14" fill="url(#goldGrad)" />
      <ellipse cx="200" cy="413" rx="150" ry="10" fill="oklch(0.15 0.05 300)" />

      <g filter="url(#softShadow)">
        {/* Main Cake (with missing slice) */}
        <motion.g
          animate={{ x: sliced ? -3 : 0 }}
          transition={{ duration: 1.2, delay: 2.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <g mask="url(#cakeMask)">
            <CakeBody />
          </g>
          {/* Inside cut wall for main cake */}
          {sliced && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0 }}>
              <rect x="175" y="115" width="5" height="45" fill="oklch(0.7 0.15 30)" opacity="0.6" />
              <rect x="180" y="160" width="90" height="5" fill="oklch(0.7 0.15 30)" opacity="0.4" />
            </motion.g>
          )}
        </motion.g>

        {/* The Small Slice (Top Tier) */}
        <motion.g
          animate={{ x: sliced ? 35 : 0, y: sliced ? 0 : 0, rotate: sliced ? 6 : 0 }}
          transition={{ duration: 1.2, delay: 2.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "270px 160px" }}
        >
          <g mask="url(#wedgeMask)">
            <CakeBody />
          </g>
          {/* Inside cut wall for the slice */}
          {sliced && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0 }}>
              <rect x="180" y="115" width="5" height="45" fill="oklch(0.8 0.1 30)" opacity="0.8" />
              <rect x="180" y="160" width="90" height="5" fill="oklch(0.8 0.1 30)" opacity="0.9" />
            </motion.g>
          )}
        </motion.g>
      </g>

      {/* Candles on top tier */}
      <AnimatePresence>
        {!sliced && CANDLE_POS.map((c, i) => (
          <motion.g key={i} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5 }}>
            <Candle x={c.x} y={c.y} delay={i * 0.35} blownOut={blownOut} />
          </motion.g>
        ))}
      </AnimatePresence>

      {/* Teddy Bear & Knife */}
      <AnimatePresence>
        {sliced && (
          <motion.g
            initial={{ x: 250, y: 0, opacity: 0 }}
            animate={{
              x: [250, 250, 250, 250],
              y: [0, 50, 120, 120],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 3.5,
              times: [0, 0.25, 0.7, 1],
              ease: "easeInOut",
            }}
          >
            {/* Teddy Bear */}
            <g transform="translate(135, -70)">
              {/* Body */}
              <ellipse cx="60" cy="110" rx="40" ry="45" fill="#A0522D" />
              <ellipse cx="60" cy="115" rx="25" ry="30" fill="#D2B48C" />
              {/* Feet */}
              <ellipse cx="35" cy="145" rx="20" ry="16" fill="#8B5A2B" />
              <ellipse cx="85" cy="145" rx="20" ry="16" fill="#8B5A2B" />
              {/* Ears */}
              <circle cx="35" cy="35" r="16" fill="#8B5A2B" />
              <circle cx="35" cy="35" r="9" fill="#D2B48C" />
              <circle cx="85" cy="35" r="16" fill="#8B5A2B" />
              <circle cx="85" cy="35" r="9" fill="#D2B48C" />
              {/* Head */}
              <circle cx="60" cy="65" r="32" fill="#A0522D" />
              {/* Snout */}
              <ellipse cx="60" cy="73" rx="14" ry="11" fill="#D2B48C" />
              <circle cx="60" cy="68" r="4.5" fill="#000" />
              {/* Eyes */}
              <circle cx="48" cy="58" r="3.5" fill="#000" />
              <circle cx="72" cy="58" r="3.5" fill="#000" />
              <circle cx="49" cy="57" r="1" fill="#fff" />
              <circle cx="73" cy="57" r="1" fill="#fff" />
              {/* Smile */}
              <path d="M 54 78 Q 60 83 66 78" fill="none" stroke="#000" strokeWidth="1.5" />
            </g>

            {/* Knife rotated 90 degrees so it's horizontal, coming in from the right */}
            <g transform="rotate(90 195 40)">
              {/* Cake Knife Blade */}
              <path
                d="M185,85 L205,85 L210,320 C210,325 190,325 185,320 Z"
                fill="url(#knifeGrad)"
                stroke="#cbd5e1"
                strokeWidth="1"
              />
              <path d="M203,85 L208,318" stroke="#ffffff" strokeWidth="2" opacity="0.8" />
              {/* Handle */}
              <rect x="189" y="30" width="12" height="60" rx="2" fill="#e2e8f0" />
              <path d="M186,30 L204,30 C206,30 207,35 207,40 L205,85 L185,85 L183,40 C183,35 184,30 186,30 Z" fill="#3e2723" />
              <circle cx="195" cy="40" r="1.5" fill="#cbd5e1" />
              <circle cx="195" cy="55" r="1.5" fill="#cbd5e1" />
              <circle cx="195" cy="70" r="1.5" fill="#cbd5e1" />
            </g>

            {/* Teddy Bear Arms */}
            <g transform="translate(135, -70)">
              {/* Left arm */}
              <ellipse cx="25" cy="110" rx="12" ry="25" fill="#8B5A2B" transform="rotate(-45 25 110)" />
              {/* Right arm */}
              <ellipse cx="95" cy="110" rx="12" ry="25" fill="#8B5A2B" transform="rotate(45 95 110)" />
            </g>
          </motion.g>
        )}
      </AnimatePresence>
      <defs>
        <linearGradient id="knifeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="oklch(0.7 0.02 260)" />
          <stop offset="50%" stopColor="oklch(0.98 0.01 260)" />
          <stop offset="100%" stopColor="oklch(0.7 0.02 260)" />
        </linearGradient>
      </defs>

      {/* Crumbs after slice */}
      {sliced &&
        Array.from({ length: 12 }).map((_, i) => (
          <motion.circle
            key={i}
            cx={200 + (Math.random() - 0.5) * 60}
            cy={400}
            r={1.5 + Math.random() * 2}
            fill="oklch(0.7 0.14 30)"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: [0, 1, 0], y: 0 }}
            transition={{ duration: 1.5, delay: 2.2 + i * 0.05 }}
          />
        ))}
    </svg>
  );
}

function CakeBody() {
  return (
    <>
      {/* Bottom tier */}
      <rect x="50" y="300" width="300" height="110" rx="8" fill="url(#tierGrad)" />
      {/* Bottom frosting drip */}
      <path
        d="M50,300 Q75,320 100,300 Q125,325 150,300 Q175,320 200,300 Q225,325 250,300 Q275,320 300,300 Q325,325 350,300 L350,320 L50,320 Z"
        fill="url(#frostingGrad)"
      />
      {/* Bottom gold ribbon */}
      <rect x="50" y="380" width="300" height="10" fill="url(#goldGrad)" />
      {/* Bottom hearts */}
      {[95, 155, 215, 275].map((cx, i) => (
        <path
          key={i}
          d={`M${cx},355 c0,-6 -10,-6 -10,0 c0,6 10,12 10,12 c0,0 10,-6 10,-12 c0,-6 -10,-6 -10,0 z`}
          fill="oklch(0.78 0.16 350)"
        />
      ))}

      {/* Middle tier */}
      <rect x="90" y="200" width="220" height="100" rx="6" fill="url(#tierGrad)" />
      <path
        d="M90,200 Q110,218 130,200 Q150,220 170,200 Q190,218 210,200 Q230,220 250,200 Q270,218 290,200 Q305,215 310,200 L310,218 L90,218 Z"
        fill="url(#frostingGrad)"
      />
      <rect x="90" y="270" width="220" height="8" fill="url(#goldGrad)" />
      {[115, 165, 215, 265].map((cx, i) => (
        <circle key={i} cx={cx} cy="245" r="4" fill="oklch(0.95 0.08 350)" />
      ))}

      {/* Top tier */}
      <rect x="130" y="115" width="140" height="90" rx="5" fill="url(#tierGrad)" />
      <path
        d="M130,115 Q145,130 160,115 Q175,132 190,115 Q205,130 220,115 Q235,132 250,115 Q265,130 270,115 L270,132 L130,132 Z"
        fill="url(#frostingGrad)"
      />
      <rect x="130" y="180" width="140" height="7" fill="url(#goldGrad)" />
      {/* Top flower */}
      <g transform="translate(200,165)">
        {[0, 72, 144, 216, 288].map((a, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-7"
            rx="4"
            ry="7"
            fill="oklch(0.9 0.11 20)"
            transform={`rotate(${a})`}
          />
        ))}
        <circle r="3.5" fill="url(#goldGrad)" />
      </g>
    </>
  );
}
