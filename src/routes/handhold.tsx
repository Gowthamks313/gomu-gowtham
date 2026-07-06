import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Heart, Play } from "lucide-react";
import { GlassButton } from "../components/GlassButton";

export const Route = createFileRoute("/handhold")({
  head: () => ({
    meta: [
      { title: "Our First Hand Hold — A Birthday Story" },
      {
        name: "description",
        content: "The first time our hands found each other — a memory that became forever.",
      },
    ],
  }),
  component: HandHoldPage,
});

type Stage = "video" | "line1" | "line2" | "question" | "celebrating" | "leaving";

function HandHoldPage() {
  const navigate = useNavigate();
  const [stage, setStage] = useState<Stage>("video");
  const videoRef = useRef<HTMLVideoElement>(null);

  // Attempt to autoplay muted
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {
      // if autoplay blocked, we still allow user to click play manually
    });
  }, []);

  const onEnded = () => {
    setTimeout(() => setStage("line1"), 1000);
    setTimeout(() => setStage("line2"), 3200);
    setTimeout(() => setStage("question"), 6200);
  };

  const handleNext = () => {
    setStage("line1");
    setTimeout(() => setStage("line2"), 2200);
    setTimeout(() => setStage("question"), 5200);
  };

  const celebrate = () => {
    setStage("celebrating");
    setTimeout(() => setStage("leaving"), 2400);
    setTimeout(() => navigate({ to: "/forever" }), 3400);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.1, filter: "blur(16px)" }}
      animate={{
        opacity: stage === "leaving" ? 0 : 1,
        scale: stage === "leaving" ? 1.25 : 1,
        filter: stage === "leaving" ? "blur(14px)" : "blur(0px)",
      }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-screen w-screen flex-col items-center overflow-y-auto overflow-x-hidden px-6 pb-12"
    >
      {/* Softer pink light layer */}
      <div
        className="pointer-events-none absolute inset-0 -z-0 opacity-50 mix-blend-screen"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 40%, oklch(0.75 0.14 340 / 0.5), transparent 70%)",
        }}
      />

      {/* Gentle floating hearts */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${(i * 37) % 100}%`, bottom: "-40px" }}
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: -800, opacity: [0, 0.5, 0], x: [0, 15, -15, 0] }}
            transition={{
              duration: 18 + (i % 4) * 3,
              repeat: Infinity,
              delay: i * 1.6,
              ease: "linear",
            }}
          >
            <Heart
              className="h-3 w-3 fill-current"
              style={{ color: "oklch(0.82 0.14 350)", filter: "drop-shadow(0 0 8px currentColor)" }}
            />
          </motion.div>
        ))}
      </div>

      {/* Back */}
      <div className="absolute left-6 top-6 z-30 md:left-10 md:top-8">
        <GlassButton
          variant="ghost"
          onClick={() => {
            setStage("leaving");
            setTimeout(() => navigate({ to: "/cake" }), 1000);
          }}
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </GlassButton>
      </div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-14 text-center md:mt-12"
      >
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-[10px] uppercase tracking-[0.4em] text-rose-gold">
          Chapter Five
        </div>
        <h1 className="mt-5 font-display text-4xl italic leading-none text-glow-rose md:text-6xl">
          Our First Hand Hold <span>❤️</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-starlight/75 md:text-base">
          Some moments only last a few seconds, but they stay in our hearts forever.
        </p>
      </motion.div>

      {/* Video card */}
      <AnimatePresence mode="wait">
        {stage === "video" && (
          <motion.div
            key="video"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="relative z-10 mt-8 w-fit max-w-3xl mx-auto"
          >
            <div className="relative overflow-hidden rounded-3xl glass-panel p-2">
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl"
                style={{
                  boxShadow:
                    "inset 0 0 0 1px oklch(0.82 0.16 350 / 0.4), 0 30px 80px -20px oklch(0.4 0.2 320 / 0.6)",
                }}
              />
              <div className="relative overflow-hidden rounded-[1.4rem] bg-black">
                <video
                  ref={videoRef}
                  className="max-h-[65vh] w-auto object-contain"
                  src="/videos/first-hand-hold.mp4"
                  muted
                  playsInline
                  autoPlay
                  onEnded={onEnded}
                />
              </div>
              {/* Reflection */}
              <div
                className="pointer-events-none absolute inset-x-6 -bottom-8 h-16 rounded-full opacity-40 blur-2xl"
                style={{ background: "oklch(0.82 0.16 350 / 0.6)" }}
              />
            </div>
            {/* Next Button */}
            <div className="mt-8 flex justify-center">
              <GlassButton onClick={handleNext}>
                Next <span>→</span>
              </GlassButton>
            </div>
          </motion.div>
        )}

        {(stage === "line1" ||
          stage === "line2" ||
          stage === "question" ||
          stage === "celebrating") && (
            <motion.div
              key="post"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="relative z-10 mt-10 flex w-full max-w-3xl flex-col items-center text-center"
            >
              <motion.p
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-2xl italic text-glow-rose md:text-3xl"
              >
                This was the first time our hands found each other.
              </motion.p>

              {(stage === "line2" || stage === "question" || stage === "celebrating") && (
                <motion.p
                  initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4 max-w-2xl text-sm text-starlight/80 md:text-base"
                >
                  That simple moment became one of the happiest memories of my life. From that day
                  onward, every step felt easier because I knew I wasn't walking alone.
                </motion.p>
              )}

              {(stage === "question" || stage === "celebrating") && (
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.9, filter: "blur(12px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
                  className="mt-10 w-full max-w-xl overflow-hidden rounded-[2rem] glass-panel p-8 text-center"
                >
                  <div
                    className="pointer-events-none absolute inset-0 rounded-[2rem]"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 0%, oklch(0.78 0.16 350 / 0.3), transparent 60%)",
                      boxShadow: "inset 0 0 0 1px oklch(0.82 0.16 350 / 0.5)",
                    }}
                  />
                  <motion.div
                    animate={{ scale: [1, 1.15, 1, 1.1, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    className="mx-auto flex h-12 w-12 items-center justify-center"
                  >
                    <Heart
                      className="h-10 w-10 fill-current text-rose"
                      style={{ filter: "drop-shadow(0 0 16px oklch(0.85 0.16 350))" }}
                    />
                  </motion.div>
                  <p className="mt-4 font-display text-xl italic text-starlight text-glow-rose md:text-2xl">
                    Will you hold my hand till the very end of our journey? ❤️
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <motion.div
                      animate={{ scale: [1, 1.04, 1] }}
                      transition={{ duration: 2.4, repeat: Infinity }}
                    >
                      <GlassButton size="lg" onClick={celebrate} disabled={stage === "celebrating"}>
                        ❤️ Yes, Always
                      </GlassButton>
                    </motion.div>
                    <motion.div
                      animate={{ scale: [1, 1.04, 1] }}
                      transition={{ duration: 2.4, repeat: Infinity, delay: 0.4 }}
                    >
                      <GlassButton
                        size="lg"
                        variant="ghost"
                        onClick={celebrate}
                        disabled={stage === "celebrating"}
                      >
                        ❤️ Forever &amp; Ever
                      </GlassButton>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
      </AnimatePresence>

      {/* Heart burst celebration */}
      <AnimatePresence>
        {(stage === "celebrating" || stage === "leaving") && (
          <div className="pointer-events-none fixed inset-0 z-40">
            {Array.from({ length: 120 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 top-1/2"
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{
                  x: (Math.random() - 0.5) * 1400,
                  y: -Math.random() * 900 - 100,
                  scale: [0, 1.2, 0.4],
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 3 + Math.random(),
                  ease: "easeOut",
                  delay: Math.random() * 0.4,
                }}
              >
                <Heart
                  className="fill-current"
                  style={{
                    width: 10 + Math.random() * 14,
                    height: 10 + Math.random() * 14,
                    color: i % 3 === 0 ? "oklch(0.85 0.11 60)" : "oklch(0.82 0.16 350)",
                    filter: "drop-shadow(0 0 10px currentColor)",
                  }}
                />
              </motion.div>
            ))}
            {/* Fireflies */}
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.span
                key={`f-${i}`}
                className="absolute h-1.5 w-1.5 rounded-full"
                initial={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: 0,
                }}
                animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
                style={{
                  background: "oklch(0.95 0.1 70)",
                  boxShadow: "0 0 12px oklch(0.95 0.1 70)",
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
