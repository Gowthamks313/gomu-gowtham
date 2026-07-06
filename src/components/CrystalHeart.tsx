import { motion } from "framer-motion";

/**
 * A large crystal heart centerpiece: slow rotate + float + heartbeat pulse + orbiting particles.
 * Not clickable. Purely decorative.
 */
export function CrystalHeart() {
  return (
    <div className="relative flex h-72 w-72 items-center justify-center md:h-80 md:w-80">
      {/* Orbiting hearts */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (360 / 8) * i;
        return (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 h-2 w-2"
            style={{
              transformOrigin: "0 0",
              rotate: `${angle}deg`,
            }}
            animate={{ rotate: [angle, angle + 360] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          >
            <motion.span
              animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.3 }}
              className="absolute block h-2 w-2 rounded-full"
              style={{
                left: "150px",
                top: "-4px",
                background: i % 2 ? "oklch(0.85 0.16 350)" : "oklch(0.9 0.09 55)",
                boxShadow: "0 0 12px currentColor, 0 0 24px currentColor",
              }}
            />
          </motion.div>
        );
      })}

      {/* Outer soft aura */}
      <motion.div
        className="absolute inset-0 rounded-full blur-3xl"
        animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.9, 1.05, 0.9] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background: "radial-gradient(circle, oklch(0.78 0.16 350 / 0.55), transparent 60%)",
        }}
      />

      {/* Heart with rotation + float */}
      <motion.div
        className="relative"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          animate={{ rotateY: [0, 360] }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <motion.div
            animate={{ scale: [1, 1.08, 1, 1.05, 1] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              repeatDelay: 0.8,
              times: [0, 0.18, 0.35, 0.55, 1],
              ease: "easeInOut",
            }}
          >
            <svg
              width="220"
              height="220"
              viewBox="0 0 240 240"
              className="drop-shadow-[0_0_30px_oklch(0.82_0.16_350)]"
            >
              <defs>
                <linearGradient id="crystalGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="oklch(0.95 0.08 350)" stopOpacity="0.9" />
                  <stop offset="45%" stopColor="oklch(0.78 0.18 350)" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="oklch(0.45 0.2 320)" stopOpacity="0.85" />
                </linearGradient>
                <linearGradient id="crystalShine" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(1 0 0)" stopOpacity="0.6" />
                  <stop offset="60%" stopColor="oklch(1 0 0)" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="crystalInner" cx="0.35" cy="0.3" r="0.7">
                  <stop offset="0%" stopColor="oklch(1 0 0)" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="oklch(1 0 0)" stopOpacity="0" />
                </radialGradient>
                <filter id="crystalBlur">
                  <feGaussianBlur stdDeviation="0.5" />
                </filter>
              </defs>

              {/* Heart shape */}
              <path
                d="M120,210 C120,210 30,150 30,90 C30,55 55,35 85,35 C102,35 115,45 120,60 C125,45 138,35 155,35 C185,35 210,55 210,90 C210,150 120,210 120,210 Z"
                fill="url(#crystalGrad)"
                stroke="oklch(0.95 0.1 350)"
                strokeWidth="1.5"
                strokeOpacity="0.5"
              />
              {/* Facets */}
              <g stroke="oklch(1 0 0)" strokeOpacity="0.25" fill="none" strokeWidth="1">
                <path d="M120,60 L85,35 L30,90 L120,210" />
                <path d="M120,60 L155,35 L210,90 L120,210" />
                <path d="M120,60 L120,210" />
                <path d="M60,60 L120,120 L180,60" />
                <path d="M55,130 L120,160 L185,130" />
              </g>
              {/* Highlight */}
              <path
                d="M85,55 C70,55 55,70 55,90 C55,100 65,115 80,130"
                stroke="url(#crystalShine)"
                strokeWidth="10"
                fill="none"
                strokeLinecap="round"
                filter="url(#crystalBlur)"
              />
              {/* Inner glow */}
              <ellipse cx="120" cy="110" rx="70" ry="55" fill="url(#crystalInner)" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
