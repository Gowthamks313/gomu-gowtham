import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { CountdownTimer } from "../components/CountdownTimer";
import { RocketSequence } from "../components/RocketSequence";
import { GlassButton } from "../components/GlassButton";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

type Stage = "intro" | "card" | "sequence" | "leaving";

function LandingPage() {
  const navigate = useNavigate();
  const [stage, setStage] = useState<Stage>("intro");

  // 2s of pure space, then the card fades in.
  useEffect(() => {
    const t = setTimeout(() => setStage("card"), 2000);
    return () => clearTimeout(t);
  }, []);

  const triggerSequence = () => setStage("sequence");

  const goToJourney = () => {
    setStage("leaving");
    setTimeout(() => navigate({ to: "/journey" }), 1100);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      {/* Camera zoom warp on exit */}
      <motion.div
        animate={{
          scale: stage === "leaving" ? 1.6 : 1,
          filter: stage === "leaving" ? "blur(14px)" : "blur(0px)",
          opacity: stage === "leaving" ? 0 : 1,
        }}
        transition={{ duration: 1.1, ease: [0.7, 0, 0.3, 1] }}
        className="relative h-full w-full"
      >
        <AnimatePresence mode="wait">
          {stage === "card" && (
            <motion.div
              key="card"
              initial={{ opacity: 0, scale: 0.9, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.15, filter: "blur(14px)" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full w-full items-center justify-center px-6"
            >
              <div className="relative w-full max-w-xl overflow-hidden rounded-[2rem] glass-panel p-10 text-center animate-float-slow">
                <div
                  className="pointer-events-none absolute inset-0 opacity-60"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 0%, oklch(0.78 0.16 350 / 0.35), transparent 60%)",
                  }}
                />
                <div className="relative">
                  <div className="mx-auto flex w-fit items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-[10px] uppercase tracking-[0.4em] text-rose-gold">
                    <Sparkles className="h-3 w-3" />
                    Countdown to Forever
                  </div>
                  <h2 className="mt-6 font-display text-3xl italic text-starlight text-glow-rose md:text-4xl">
                    Something magical is about to begin
                  </h2>
                  <p className="mt-3 text-sm text-starlight/70">
                    Your birthday universe unfolds in…
                  </p>

                  <div className="mt-8">
                    <CountdownTimer onComplete={triggerSequence} />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {stage === "sequence" && <RocketSequence onFinish={goToJourney} />}
        </AnimatePresence>
      </motion.div>

      {/* Warp particles on exit */}
      <AnimatePresence>
        {stage === "leaving" &&
          Array.from({ length: 60 }).map((_, i) => {
            const angle = (Math.PI * 2 * i) / 60;
            return (
              <motion.span
                key={i}
                initial={{
                  x: "50vw",
                  y: "50vh",
                  opacity: 0,
                  scale: 0.3,
                }}
                animate={{
                  x: `calc(50vw + ${Math.cos(angle) * 90}vw)`,
                  y: `calc(50vh + ${Math.sin(angle) * 90}vh)`,
                  opacity: [0, 1, 0],
                  scale: [0.3, 1.4, 0.2],
                }}
                transition={{ duration: 1.1, ease: "easeIn", delay: i * 0.005 }}
                className="pointer-events-none absolute h-1 w-1 rounded-full"
                style={{
                  background: i % 2 ? "oklch(0.9 0.15 350)" : "oklch(0.95 0.08 55)",
                  boxShadow: "0 0 12px currentColor",
                }}
              />
            );
          })}
      </AnimatePresence>
    </div>
  );
}
