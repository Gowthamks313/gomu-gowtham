import { motion } from "framer-motion";
import { useMemo } from "react";
import { Heart } from "lucide-react";

/**
 * Grand celebration overlay: heart confetti, pink/gold fireworks, glitter, balloons.
 */
export function Celebration() {
  const confetti = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 2,
        dur: 4 + Math.random() * 4,
        rot: Math.random() * 360,
        size: 8 + Math.random() * 10,
        gold: Math.random() > 0.5,
      })),
    [],
  );

  const fireworks = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        x: 20 + i * 15 + Math.random() * 8,
        y: 25 + Math.random() * 30,
        delay: i * 0.7,
        hue: i % 2 ? 350 : 45,
      })),
    [],
  );

  const balloons = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        x: (i * 91) % 100,
        delay: i * 0.6,
        dur: 12 + (i % 4) * 2,
      })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {/* Golden aura */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 60%, oklch(0.85 0.15 60 / 0.35), transparent 55%)",
        }}
      />

      {/* Balloons */}
      {balloons.map((b) => (
        <motion.div
          key={`b-${b.id}`}
          className="absolute"
          style={{ left: `${b.x}%`, bottom: "-80px" }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -1200, opacity: [0, 1, 1, 0], x: [0, 20, -20, 0] }}
          transition={{
            duration: b.dur,
            delay: b.delay,
            repeat: Infinity,
            ease: "linear",
            times: [0, 0.1, 0.85, 1],
          }}
        >
          <div className="relative">
            <Heart
              className="h-10 w-10 fill-current"
              style={{
                color: b.id % 2 ? "oklch(0.8 0.16 350)" : "oklch(0.85 0.11 60)",
                filter: "drop-shadow(0 0 12px currentColor)",
              }}
            />
            <div
              className="absolute left-1/2 top-full h-16 w-px -translate-x-1/2"
              style={{ background: "oklch(0.9 0.05 350 / 0.5)" }}
            />
          </div>
        </motion.div>
      ))}

      {/* Heart confetti */}
      {confetti.map((c) => (
        <motion.div
          key={`c-${c.id}`}
          className="absolute"
          style={{ left: `${c.x}%`, top: "-40px" }}
          initial={{ y: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: "110vh",
            rotate: c.rot + 720,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: c.dur,
            delay: c.delay,
            repeat: Infinity,
            ease: "linear",
            times: [0, 0.05, 0.9, 1],
          }}
        >
          <Heart
            className="fill-current"
            style={{
              width: c.size,
              height: c.size,
              color: c.gold ? "oklch(0.85 0.11 60)" : "oklch(0.8 0.16 350)",
              filter: "drop-shadow(0 0 6px currentColor)",
            }}
          />
        </motion.div>
      ))}

      {/* Fireworks */}
      {fireworks.map((f) => (
        <Firework key={`f-${f.id}`} {...f} />
      ))}

      {/* Glitter sparkles */}
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.span
          key={`s-${i}`}
          className="absolute h-1 w-1 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 2 ? "oklch(0.95 0.05 60)" : "oklch(0.95 0.1 350)",
            boxShadow: "0 0 10px currentColor",
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.4, 0.5] }}
          transition={{
            duration: 1.6 + Math.random(),
            delay: Math.random() * 3,
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
}

function Firework({ x, y, delay, hue }: { x: number; y: number; delay: number; hue: number }) {
  const shards = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const a = (Math.PI * 2 * i) / 24;
        return { a, dx: Math.cos(a) * 140, dy: Math.sin(a) * 140 };
      }),
    [],
  );
  return (
    <div className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
      {shards.map((s, i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full"
          style={{
            background: `hsl(${hue}, 90%, 70%)`,
            boxShadow: `0 0 12px hsl(${hue}, 95%, 65%)`,
          }}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ x: s.dx, y: s.dy, opacity: [0, 1, 0] }}
          transition={{
            duration: 1.8,
            delay: delay + Math.floor(i / 24) * 0.05,
            repeat: Infinity,
            repeatDelay: 3,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
