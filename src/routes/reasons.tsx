import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowLeft, Heart } from "lucide-react";
import { CrystalHeart } from "../components/CrystalHeart";
import { ReasonCard } from "../components/ReasonCard";
import { GlassButton } from "../components/GlassButton";

export const Route = createFileRoute("/reasons")({
  head: () => ({
    meta: [
      { title: "Reasons I Love You — A Birthday Story" },
      {
        name: "description",
        content: "The quiet, everyday reasons my heart is yours.",
      },
    ],
  }),
  component: ReasonsPage,
});

const REASONS = [
  "Your smile brightens even my darkest days.",
  "Your laugh is my favorite melody.",
  "You always believe in me, even when I doubt myself.",
  "You make ordinary days feel magical.",
  "Your kindness inspires everyone around you.",
  "You understand me without needing many words.",
  "Every little moment with you becomes a beautiful memory.",
  "I fall in love with you again every single day.",
  "You're my peace, my happiness, and my favorite person.",
  "Thank you for simply being you.",
];

function ReasonsPage() {
  const navigate = useNavigate();
  const [leaving, setLeaving] = useState<"back" | "forward" | null>(null);
  const [showNext, setShowNext] = useState(false);

  // Reveal Next after final card + 2s pause
  useEffect(() => {
    const total = REASONS.length * 150 + 1000 + 2000;
    const t = setTimeout(() => setShowNext(true), total);
    return () => clearTimeout(t);
  }, []);

  const leave = (to: "/" | "/cake" | "/journey", dir: "back" | "forward") => {
    setLeaving(dir);
    setTimeout(() => navigate({ to }), 1100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.1, filter: "blur(14px)" }}
      animate={{
        opacity: leaving ? 0 : 1,
        scale: leaving === "forward" ? 1.35 : leaving === "back" ? 0.85 : 1,
        filter: leaving ? "blur(14px)" : "blur(0px)",
      }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-screen w-screen flex-col overflow-hidden"
    >
      {/* Floating hearts */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${(i * 73) % 100}%`, bottom: "-40px" }}
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: -900, opacity: [0, 0.7, 0] }}
            transition={{
              duration: 14 + (i % 5) * 2,
              repeat: Infinity,
              delay: i * 1.2,
              ease: "linear",
            }}
          >
            <Heart
              className="h-4 w-4 fill-current text-rose"
              style={{ filter: "drop-shadow(0 0 8px oklch(0.85 0.16 350))" }}
            />
          </motion.div>
        ))}
      </div>

      {/* Soft light overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-0 opacity-40 mix-blend-screen"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 30%, oklch(0.75 0.16 340 / 0.4), transparent 70%)",
        }}
      />

      {/* Back */}
      <div className="absolute left-6 top-6 z-20 md:left-10 md:top-8">
        <GlassButton variant="ghost" onClick={() => leave("/journey", "back")}>
          <ArrowLeft className="h-4 w-4" /> Back
        </GlassButton>
      </div>

      <div className="relative flex flex-1 flex-col items-center overflow-y-auto px-6 pt-20 pb-32 md:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-[10px] uppercase tracking-[0.4em] text-rose-gold">
            Chapter Three
          </div>
          <h1 className="mt-5 font-display text-4xl italic leading-none text-glow-rose md:text-6xl">
            Reasons I Love You <span>❤️</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-starlight/75 md:text-base">
            Love isn't measured by grand moments alone. It's found in every smile, every laugh,
            every little thing that makes you wonderfully you.
          </p>
        </motion.div>

        <div className="my-6 md:my-8">
          <CrystalHeart />
        </div>

        <div className="grid w-full max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-2 md:gap-4 lg:grid-cols-2">
          {REASONS.map((r, i) => (
            <ReasonCard key={i} text={`❤️  ${r}`} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showNext ? 1 : 0, y: showNext ? 0 : 20 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 mb-4"
          style={{ pointerEvents: showNext ? "auto" : "none" }}
        >
          <GlassButton size="lg" onClick={() => leave("/cake", "forward")}>
            Next <span>❤️</span>
          </GlassButton>
        </motion.div>
      </div>
    </motion.div>
  );
}
