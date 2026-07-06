import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { CrystalHeart } from "../components/CrystalHeart";
import { Celebration } from "../components/Celebration";
import { GlassButton } from "../components/GlassButton";

export const Route = createFileRoute("/forever")({
  head: () => ({
    meta: [
      { title: "Forever & Always — Happy Birthday My Love" },
      {
        name: "description",
        content: "The final chapter of a birthday love letter written in starlight.",
      },
    ],
  }),
  component: ForeverPage,
});

const LETTER =
  "Happy Birthday to the most beautiful person who has ever entered my life.\n\nThank you for every smile you've shared, every laugh we've enjoyed together, every memory we've created, and every moment you've made my life brighter.\n\nYou have become my happiness, my comfort, and my favorite place in this world.\n\nNo matter how many birthdays come and go, my wish will always remain the same — to see you smiling, to see you happy, and to walk beside you through every chapter of life.\n\nI hope this new year brings you endless happiness, success, good health, beautiful adventures, and dreams that come true.\n\nThank you for being you.\n\nHappy Birthday, my love.\n\nForever and always. ❤️";

type Stage = "reading" | "revealed" | "ending" | "black1" | "black2" | "black3";

function ForeverPage() {
  const [stage, setStage] = useState<Stage>("reading");
  const [typed, setTyped] = useState("");

  // Typewriter
  useEffect(() => {
    if (stage !== "reading") return;
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setTyped(LETTER.slice(0, i));
      if (i >= LETTER.length) {
        clearInterval(iv);
        setTimeout(() => setStage("revealed"), 1200);
      }
    }, 22);
    return () => clearInterval(iv);
  }, [stage]);

  // Black-screen ending cascade
  useEffect(() => {
    if (stage !== "ending") return;
    const t1 = setTimeout(() => setStage("black1"), 3200);
    const t2 = setTimeout(() => setStage("black2"), 6200);
    const t3 = setTimeout(() => setStage("black3"), 9200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [stage]);

  const endingActive =
    stage === "ending" || stage === "black1" || stage === "black2" || stage === "black3";
  const blackScreen = stage === "black1" || stage === "black2" || stage === "black3";

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      {/* Main content wrapper — zooms into the heart on ending */}
      <motion.div
        animate={{
          scale: endingActive ? 3 : 1,
          opacity: blackScreen ? 0 : 1,
          filter: endingActive && !blackScreen ? "blur(4px)" : "blur(0px)",
        }}
        transition={{ duration: 3, ease: [0.7, 0, 0.3, 1] }}
        className="relative flex h-full w-full flex-col items-center overflow-y-auto px-6 pb-16 pt-14 md:pt-12"
      >
        {/* Chapter badge + heading */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-[10px] uppercase tracking-[0.4em] text-rose-gold">
            The Final Chapter
          </div>
          <motion.h1
            animate={{
              textShadow: [
                "0 0 20px oklch(0.85 0.16 350 / 0.5)",
                "0 0 50px oklch(0.85 0.16 350 / 0.95), 0 0 90px oklch(0.85 0.11 60 / 0.6)",
                "0 0 20px oklch(0.85 0.16 350 / 0.5)",
              ],
              scale: [1, 1.02, 1],
            }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="mt-6 font-display text-4xl italic leading-tight md:text-7xl"
          >
            HAPPY BIRTHDAY <span>MY LOVE</span> ❤️
          </motion.h1>
        </motion.div>

        {/* Letter card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="relative mt-8 w-full max-w-2xl overflow-hidden rounded-[2rem] glass-panel p-8 md:p-10"
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-[2rem]"
            style={{
              background:
                "radial-gradient(circle at 50% 0%, oklch(0.78 0.16 350 / 0.25), transparent 60%)",
              boxShadow: "inset 0 0 0 1px oklch(0.82 0.16 350 / 0.4)",
            }}
          />
          <p className="relative whitespace-pre-line text-[13px] leading-relaxed text-starlight/85 md:text-sm md:leading-loose">
            {typed}
            <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-rose align-middle" />
          </p>
        </motion.div>

        {/* Crystal heart */}
        <div className="mt-8 md:mt-10">
          <CrystalHeart />
        </div>

        {/* Forever button */}
        <AnimatePresence>
          {(stage === "reading" || stage === "revealed") && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
            >
              <GlassButton size="lg" onClick={() => setStage("ending")}>
                ❤️ Forever &amp; Always ❤️
              </GlassButton>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Ending celebration overlay */}
      {stage === "ending" && <Celebration />}

      {/* Heart-shaped fade to black */}
      <AnimatePresence>
        {stage === "ending" && (
          <motion.div
            key="giant-heart"
            className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
          >
            <motion.div
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: 20, opacity: 1 }}
              transition={{ duration: 3, ease: [0.7, 0, 0.3, 1] }}
              className="flex items-center justify-center"
            >
              <Heart
                className="fill-current"
                style={{
                  width: 80,
                  height: 80,
                  color: "oklch(0.7 0.2 350)",
                  filter: "drop-shadow(0 0 40px oklch(0.85 0.16 350))",
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Black ending screen with three lines */}
      <AnimatePresence>
        {blackScreen && (
          <motion.div
            key="black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-black px-6 text-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl italic md:text-6xl"
              style={{
                color: "oklch(0.85 0.16 350)",
                textShadow: "0 0 24px oklch(0.85 0.16 350 / 0.7)",
              }}
            >
              Happy Birthday ❤️
            </motion.p>

            <AnimatePresence>
              {(stage === "black2" || stage === "black3") && (
                <motion.p
                  initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-3xl italic md:text-5xl"
                  style={{
                    color: "oklch(0.9 0.09 55)",
                    textShadow: "0 0 20px oklch(0.9 0.09 55 / 0.6)",
                  }}
                >
                  I Love You Forever
                </motion.p>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {stage === "black3" && (
                <motion.p
                  initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-2xl italic md:text-4xl"
                  style={{
                    color: "oklch(0.95 0.05 340)",
                    textShadow: "0 0 24px oklch(0.85 0.16 350 / 0.5)",
                  }}
                >
                  Thank You For Being My Person ❤️
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
