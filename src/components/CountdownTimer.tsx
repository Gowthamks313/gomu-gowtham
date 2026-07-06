import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

interface CountdownTimerProps {
  onComplete?: () => void;
}

export function CountdownTimer({ onComplete }: CountdownTimerProps) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count <= 0) {
      onComplete?.();
      return;
    }
    const id = setInterval(() => {
      setCount((c) => c - 1);
    }, 1000);
    return () => clearInterval(id);
  }, [count, onComplete]);

  return (
    <div className="flex items-center justify-center">
      <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl glass-panel md:h-32 md:w-32">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={count}
            initial={{ y: 30, opacity: 0, filter: "blur(6px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: -30, opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl tabular-nums text-glow-rose md:text-7xl"
          >
            {count > 0 ? count : 0}
          </motion.span>
        </AnimatePresence>
        <span
          className="pointer-events-none absolute inset-x-3 top-1/2 h-px opacity-40"
          style={{
            background: "linear-gradient(90deg, transparent, oklch(1 0 0 / 0.4), transparent)",
          }}
        />
      </div>
    </div>
  );
}
