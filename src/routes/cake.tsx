import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowLeft, Cake } from "lucide-react";
import { BirthdayCake } from "../components/BirthdayCake";
import { Celebration } from "../components/Celebration";
import { GlassButton } from "../components/GlassButton";

export const Route = createFileRoute("/cake")({
  head: () => ({
    meta: [
      { title: "Make a Wish — A Birthday Story" },
      {
        name: "description",
        content: "A luxurious birthday cake, candles, and a heartfelt wish.",
      },
    ],
  }),
  component: CakePage,
});

type Stage =
  | "wish" // Make a Wish message showing
  | "blowing" // camera zoom + candles flicker + extinguish
  | "blown" // candles out, warm glow, show Cut the Cake button
  | "cutting" // knife animation
  | "celebration" // confetti + heading + typewriter
  | "done" // Next revealed
  | "leaving";

const MESSAGE =
  "Happy Birthday to the most beautiful soul in my life. Thank you for filling every day with love, laughter, warmth, and unforgettable memories. I hope your smile shines brighter than every star tonight, and I promise to stand beside you through every joy, every challenge, and every dream. May this new year of your life be filled with endless happiness, beautiful adventures, good health, and everything your heart wishes for. You deserve all the love in the world, today and always. Happy Birthday, my love.";

function CakePage() {
  const navigate = useNavigate();
  const [stage, setStage] = useState<Stage>("wish");
  const [typed, setTyped] = useState("");
  const [shake, setShake] = useState(false);

  // wish -> blowing after 3s
  useEffect(() => {
    if (stage !== "wish") return;
    const t = setTimeout(() => setStage("blowing"), 3000);
    return () => clearTimeout(t);
  }, [stage]);

  // blowing -> blown after ~3.5s (flames extinguish sequentially inside cake)
  useEffect(() => {
    if (stage !== "blowing") return;
    const t = setTimeout(() => setStage("blown"), 3800);
    return () => clearTimeout(t);
  }, [stage]);

  // cutting -> celebration after ~3.5s
  useEffect(() => {
    if (stage !== "cutting") return;
    const t = setTimeout(() => {
      setStage("celebration");
      setShake(true);
      setTimeout(() => setShake(false), 800);
    }, 3600);
    return () => clearTimeout(t);
  }, [stage]);

  // typewriter during celebration
  useEffect(() => {
    if (stage !== "celebration") return;
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setTyped(MESSAGE.slice(0, i));
      if (i >= MESSAGE.length) {
        clearInterval(iv);
        setTimeout(() => setStage("done"), 1500);
      }
    }, 22);
    return () => clearInterval(iv);
  }, [stage]);

  const blownOut =
    stage === "blowing" ||
    stage === "blown" ||
    stage === "cutting" ||
    stage === "celebration" ||
    stage === "done" ||
    stage === "leaving";
  const sliced =
    stage === "cutting" || stage === "celebration" || stage === "done" || stage === "leaving";

  const cameraScale =
    stage === "wish" ? 1 : stage === "blowing" ? 1.15 : stage === "cutting" ? 1.08 : 1;

  const goBack = () => {
    setStage("leaving");
    setTimeout(() => navigate({ to: "/reasons" }), 1100);
  };
  const goHome = () => {
    setStage("leaving");
    setTimeout(() => navigate({ to: "/handhold" }), 1100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.1, filter: "blur(16px)" }}
      animate={{
        opacity: stage === "leaving" ? 0 : 1,
        scale: stage === "leaving" ? 1.3 : 1,
        filter: stage === "leaving" ? "blur(14px)" : "blur(0px)",
        x: shake ? [0, -6, 6, -4, 4, 0] : 0,
      }}
      transition={{ duration: shake ? 0.7 : 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-screen w-screen flex-col items-center overflow-y-auto overflow-x-hidden pb-12"
    >
      {/* Realistic CSS Moon */}
      <motion.div
        className="pointer-events-none absolute right-[8%] top-[10%] h-48 w-48 md:h-64 md:w-64 rounded-full overflow-hidden"
        animate={{
          opacity: blownOut ? 1 : 0.6,
          scale: blownOut ? 1.05 : 1,
        }}
        transition={{ duration: 2 }}
        style={{
          background: "radial-gradient(circle at 30% 30%, #fffdee 0%, #f4f1d6 20%, #e6e2c3 40%, #c4bfa1 70%, #9e9a7e 100%)",
          boxShadow: "inset -15px -15px 25px rgba(0,0,0,0.5), 0 0 60px 20px rgba(255, 250, 200, 0.4)",
        }}
      >
        {/* Craters */}
        <div className="absolute top-[20%] left-[25%] h-8 w-10 rounded-full bg-black/10 blur-[1px] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.2)]" />
        <div className="absolute top-[45%] left-[60%] h-12 w-16 rounded-full bg-black/10 blur-[2px] shadow-[inset_3px_3px_6px_rgba(0,0,0,0.2)]" />
        <div className="absolute top-[65%] left-[30%] h-14 w-20 rounded-full bg-black/15 blur-[2px] shadow-[inset_3px_3px_5px_rgba(0,0,0,0.3)]" />
        <div className="absolute top-[30%] left-[70%] h-6 w-8 rounded-full bg-black/10 blur-[1px] shadow-[inset_1px_1px_3px_rgba(0,0,0,0.2)]" />
        <div className="absolute top-[75%] left-[65%] h-8 w-12 rounded-full bg-black/15 blur-[2px] shadow-[inset_2px_2px_5px_rgba(0,0,0,0.2)]" />
      </motion.div>

      {/* Golden sparkles drifting */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: "oklch(0.95 0.1 70)",
              boxShadow: "0 0 10px oklch(0.95 0.1 70)",
            }}
            animate={{
              y: [-20, -80],
              opacity: [0, 1, 0],
              x: [(Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              delay: Math.random() * 4,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Back */}
      <div className="absolute left-6 top-6 z-30 md:left-10 md:top-8">
        <GlassButton variant="ghost" onClick={goBack}>
          <ArrowLeft className="h-4 w-4" /> Back
        </GlassButton>
      </div>

      {/* Wish message */}
      <div className="pointer-events-none relative z-20 mt-16 text-center md:mt-14">
        <AnimatePresence mode="wait">
          {stage === "wish" && (
            <motion.div
              key="wish"
              initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 1 }}
            >
              <h1 className="font-display text-4xl italic text-glow-rose md:text-6xl">
                Make a Wish <span>❤️</span>
              </h1>
              <p className="mx-auto mt-4 max-w-xl px-6 text-sm text-starlight/80 md:text-base">
                Close your eyes for a moment… make the most beautiful wish, because today is your
                special day.
              </p>
            </motion.div>
          )}

          {stage === "celebration" || stage === "done" || stage === "leaving" ? (
            <motion.div
              key="celebrate"
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.h1
                animate={{
                  textShadow: [
                    "0 0 20px oklch(0.85 0.16 350 / 0.6)",
                    "0 0 40px oklch(0.85 0.16 350 / 0.9), 0 0 80px oklch(0.85 0.11 60 / 0.6)",
                    "0 0 20px oklch(0.85 0.16 350 / 0.6)",
                  ],
                }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="font-display text-3xl leading-tight md:text-5xl"
              >
                🎉 HAPPY BIRTHDAY <span className="italic">MY LOVE</span> ❤️
              </motion.h1>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Cake */}
      <motion.div
        animate={{ scale: cameraScale, y: stage === "cutting" ? -10 : 0 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-2 h-[52vh] w-[min(560px,90vw)] flex-shrink-0"
      >
        <motion.div
          animate={{
            rotateY: stage === "cutting" ? [0, 12, -8, 0] : 0,
          }}
          transition={{ duration: 3, times: [0, 0.4, 0.75, 1] }}
          style={{ transformStyle: "preserve-3d", perspective: 1200 }}
          className="h-full w-full"
        >
          <BirthdayCake blownOut={blownOut} sliced={sliced} />
        </motion.div>
      </motion.div>

      {/* Cut the Cake button */}
      <AnimatePresence>
        {stage === "blown" && (
          <motion.div
            key="cut-btn"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mt-2"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <GlassButton size="lg" onClick={() => setStage("cutting")}>
                <Cake className="h-4 w-4" /> Cut the Cake
              </GlassButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Celebration message + typewriter */}
      <AnimatePresence>
        {(stage === "celebration" || stage === "done" || stage === "leaving") && (
          <motion.div
            key="msg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="relative z-20 mt-6 max-w-3xl px-6 text-center"
          >
            <p className="text-[13px] leading-relaxed text-starlight/85 md:text-sm md:leading-loose">
              {typed}
              <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-rose align-middle" />
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Next button */}
      <AnimatePresence>
        {stage === "done" && (
          <motion.div
            key="next"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-20 mt-6 mb-8"
          >
            <GlassButton size="lg" onClick={goHome}>
              Next <span>❤️</span>
            </GlassButton>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Celebration overlay */}
      {(stage === "celebration" || stage === "done") && <Celebration />}
    </motion.div>
  );
}
