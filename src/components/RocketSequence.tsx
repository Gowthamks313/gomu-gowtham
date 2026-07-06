import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Rocket } from "lucide-react";
import { GlassButton } from "./GlassButton";

type Phase = "launch" | "trail" | "beat" | "explode" | "title" | "done";

const HEART_PATH =
  "M300,180 C300,120 220,90 180,140 C140,90 60,120 60,180 C60,240 180,320 180,320 C180,320 300,240 300,180 Z";

interface Props {
  onFinish: () => void;
}

/**
 * Cinematic sequence: rocket launches, traces a heart, heart beats and explodes
 * into particles, then birthday title + typewriter message + CTA fade in.
 */
export function RocketSequence({ onFinish }: Props) {
  const [phase, setPhase] = useState<Phase>("launch");
  const [typed, setTyped] = useState("");

  const message =
    "Every star in this universe reminds me of you, but none of them shine as beautifully as your smile.\nToday the world celebrates your birthday, while I celebrate the most beautiful person who ever came into my life.";

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setPhase("trail"), 1400));
    timers.push(setTimeout(() => setPhase("beat"), 5200));
    timers.push(setTimeout(() => setPhase("explode"), 7000));
    timers.push(setTimeout(() => setPhase("title"), 8000));
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (phase !== "title") return;
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setTyped(message.slice(0, i));
      if (i >= message.length) {
        clearInterval(iv);
        setTimeout(() => setPhase("done"), 400);
      }
    }, 28);
    return () => clearInterval(iv);
  }, [phase, message]);

  const particles = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        id: i,
        angle: (Math.PI * 2 * i) / 90 + Math.random() * 0.3,
        dist: 200 + Math.random() * 320,
        size: 2 + Math.random() * 4,
        hue: Math.random() > 0.5 ? 330 : 40,
        delay: Math.random() * 0.15,
      })),
    [],
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(12px)", scale: 1.1 }}
      transition={{ duration: 1.2 }}
      className="fixed inset-0 z-40 flex items-center justify-center"
    >
      {/* Camera zoom vignette */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.4, 1.2] }}
        transition={{ duration: 6, times: [0, 0.3, 1], ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 30%, oklch(0 0 0 / 0.6) 100%)",
        }}
      />

      {/* Heart canvas */}
      <div className="relative h-[360px] w-[360px]">
        <svg
          viewBox="0 0 360 360"
          className="absolute inset-0 h-full w-full"
          style={{ overflow: "visible" }}
        >
          <defs>
            <linearGradient id="heartGrad" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.82 0.16 350)" />
              <stop offset="100%" stopColor="oklch(0.82 0.09 55)" />
            </linearGradient>
            <filter id="heartGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Trail path drawn as the rocket flies */}
          {(phase === "trail" || phase === "beat" || phase === "explode") && (
            <motion.path
              d={HEART_PATH}
              fill="none"
              stroke="url(#heartGrad)"
              strokeWidth={4}
              strokeLinecap="round"
              filter="url(#heartGlow)"
              initial={{ pathLength: 0, opacity: 0.9 }}
              animate={{
                pathLength: phase === "trail" ? 1 : 1,
                opacity: phase === "explode" ? 0 : 1,
              }}
              transition={{
                pathLength: { duration: 3.6, ease: "easeInOut" },
                opacity: { duration: 0.6 },
              }}
            />
          )}

          {/* Filled beating heart */}
          {phase === "beat" && (
            <motion.path
              d={HEART_PATH}
              fill="url(#heartGrad)"
              filter="url(#heartGlow)"
              initial={{ scale: 0.9, opacity: 0, transformOrigin: "180px 210px" }}
              animate={{
                scale: [0.9, 1.18, 1, 1.14, 1],
                opacity: 1,
              }}
              transition={{ duration: 1.6, times: [0, 0.2, 0.4, 0.65, 1] }}
              style={{ transformOrigin: "180px 210px" }}
            />
          )}
        </svg>

        {/* Rocket following heart via offset-path */}
        {phase === "trail" && (
          <div
            className="absolute left-0 top-0"
            style={{
              offsetPath: `path("${HEART_PATH}")`,
              offsetRotate: "auto",
              animation: "rocket-fly 3.6s ease-in-out forwards",
            }}
          >
            <div className="relative -ml-4 -mt-4 h-8 w-8">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, oklch(1 0 0 / 0.9), oklch(0.82 0.16 350 / 0.5), transparent 70%)",
                  filter: "blur(4px)",
                }}
              />
              <Rocket className="relative h-8 w-8 text-starlight drop-shadow-[0_0_10px_oklch(0.82_0.16_350)]" />
            </div>
          </div>
        )}

        {/* Pre-launch rocket */}
        {phase === "launch" && (
          <motion.div
            initial={{ x: -180, y: 260, rotate: -35, opacity: 0 }}
            animate={{ x: 90, y: 140, rotate: -25, opacity: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute left-0 top-0"
          >
            <Rocket className="h-10 w-10 text-starlight drop-shadow-[0_0_14px_oklch(0.82_0.16_350)]" />
          </motion.div>
        )}

        {/* Explosion particles */}
        <AnimatePresence>
          {phase === "explode" &&
            particles.map((p) => (
              <motion.span
                key={p.id}
                initial={{ x: 180, y: 210, opacity: 1, scale: 1 }}
                animate={{
                  x: 180 + Math.cos(p.angle) * p.dist,
                  y: 210 + Math.sin(p.angle) * p.dist,
                  opacity: 0,
                  scale: 0.2,
                }}
                transition={{ duration: 1.6, ease: "easeOut", delay: p.delay }}
                className="absolute left-0 top-0 rounded-full"
                style={{
                  width: p.size,
                  height: p.size,
                  background: `hsl(${p.hue}, 90%, 75%)`,
                  boxShadow: `0 0 10px hsl(${p.hue}, 95%, 70%)`,
                }}
              />
            ))}
        </AnimatePresence>
      </div>

      {/* Title + typewriter + button */}
      <AnimatePresence>
        {(phase === "title" || phase === "done") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            <motion.h1
              initial={{ y: 30, opacity: 0, filter: "blur(10px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl leading-tight text-glow-rose sm:text-5xl md:text-7xl"
            >
              Happy Birthday <span className="italic">My Love</span>{" "}
              <span className="text-glow-rose">❤️</span>
            </motion.h1>

            <p className="mt-8 max-w-2xl whitespace-pre-line text-base leading-relaxed text-starlight/80 md:text-lg">
              {typed}
              <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-rose align-middle" />
            </p>

            <AnimatePresence>
              {phase === "done" && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-10"
                >
                  <GlassButton size="lg" onClick={onFinish}>
                    Start Our Journey <span>❤️</span>
                  </GlassButton>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes rocket-fly {
          0% { offset-distance: 0%; opacity: 0; }
          6% { opacity: 1; }
          100% { offset-distance: 100%; opacity: 1; }
        }
      `}</style>
    </motion.div>
  );
}
