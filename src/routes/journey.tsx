import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { MemoryCard, type Memory } from "../components/MemoryCard";
import { GlassButton } from "../components/GlassButton";

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "Our Journey — A Birthday Story" },
      {
        name: "description",
        content: "A gallery of memories that shaped our love story.",
      },
    ],
  }),
  component: JourneyPage,
});

const MEMORIES: Memory[] = [
  {
    date: "The Beginning",
    caption: "The day everything changed.",
    image: "/images/journey-1.jpeg",
    gradient:
      "linear-gradient(135deg, oklch(0.35 0.2 320) 0%, oklch(0.5 0.22 350) 60%, oklch(0.7 0.14 40) 100%)",
  },
  {
    date: "Laughter",
    caption: "The day we couldn't stop laughing.",
    image: "/images/journey-2.jpeg",
    gradient: "linear-gradient(135deg, oklch(0.3 0.18 280) 0%, oklch(0.55 0.22 320) 100%)",
  },
  {
    date: "Forever Etched",
    caption: "Our unforgettable memory.",
    image: "/images/journey-3.jpeg",
    gradient:
      "linear-gradient(135deg, oklch(0.25 0.15 260) 0%, oklch(0.5 0.2 300) 60%, oklch(0.8 0.12 350) 100%)",
  },
  {
    date: "Anywhere With You",
    caption: "My favorite place is wherever you are.",
    image: "/images/journey-4.jpeg",
    gradient:
      "linear-gradient(135deg, oklch(0.3 0.15 240) 0%, oklch(0.55 0.18 200) 50%, oklch(0.75 0.14 350) 100%)",
  },
];

function JourneyPage() {
  const navigate = useNavigate();
  const [leaving, setLeaving] = useState<"back" | "forward" | null>(null);

  const goBack = () => {
    setLeaving("back");
    setTimeout(() => navigate({ to: "/" }), 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.15, filter: "blur(16px)" }}
      animate={{
        opacity: leaving ? 0 : 1,
        scale: leaving === "forward" ? 1.3 : leaving === "back" ? 0.85 : 1,
        filter: leaving ? "blur(14px)" : "blur(0px)",
      }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-screen w-screen flex-col overflow-hidden"
    >
      {/* Soft light rays */}
      <div
        className="pointer-events-none absolute inset-0 -z-0 opacity-40 mix-blend-screen"
        style={{
          background:
            "conic-gradient(from 210deg at 50% -20%, transparent 0deg, oklch(0.7 0.18 350 / 0.3) 40deg, transparent 90deg, oklch(0.7 0.14 40 / 0.25) 160deg, transparent 220deg)",
        }}
      />

      {/* Back */}
      <div className="absolute left-6 top-6 z-20 md:left-10 md:top-8">
        <GlassButton variant="ghost" onClick={goBack}>
          <ArrowLeft className="h-4 w-4" /> Back
        </GlassButton>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-start overflow-y-auto px-6 pt-24 pb-32 md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="text-center"
        >
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-[10px] uppercase tracking-[0.4em] text-rose-gold">
            Chapter Two
          </div>
          <h1 className="mt-5 font-display text-5xl italic leading-none text-glow-rose md:text-7xl">
            Our Journey <span>❤️</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-starlight/75 md:text-base">
            Every beautiful memory with you is a page in the most wonderful story of my life.
          </p>
        </motion.div>

        <div className="mt-10 grid w-full max-w-6xl grid-cols-1 gap-6 pb-24 sm:grid-cols-2 md:mt-14 md:grid-cols-4 md:gap-6">
          {MEMORIES.map((m, i) => (
            <MemoryCard key={i} memory={m} index={i} />
          ))}
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <GlassButton
            size="lg"
            onClick={() => {
              setLeaving("forward");
              setTimeout(() => navigate({ to: "/reasons" }), 1000);
            }}
          >
            Next <span>❤️</span>
          </GlassButton>
        </div>
      </div>
    </motion.div>
  );
}
