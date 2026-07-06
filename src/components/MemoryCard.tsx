import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Heart } from "lucide-react";

export interface Memory {
  date: string;
  caption: string;
  image?: string;
  gradient: string;
}

interface MemoryCardProps {
  memory: Memory;
  index: number;
}

export function MemoryCard({ memory, index }: MemoryCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 150, damping: 20 });
  const sy = useSpring(my, { stiffness: 150, damping: 20 });
  const rotateY = useTransform(sx, [-1, 1], [-14, 14]);
  const rotateX = useTransform(sy, [-1, 1], [10, -10]);

  const handleMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotateY: -60, scale: 0.85, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 1.1,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.7,
      }}
      className="relative"
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => {
          setHover(false);
          reset();
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{ y: hover ? -14 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="group relative aspect-[3/4] w-full overflow-hidden rounded-3xl glass-panel"
      >
        {/* Image / gradient */}
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          style={{
            background: memory.image ? `url(${memory.image}) center/cover` : memory.gradient,
          }}
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, transparent 40%, oklch(0.05 0.03 290 / 0.85) 100%)",
          }}
        />

        {/* Photo placeholder chip */}
        {!memory.image && (
          <div className="absolute left-4 top-4 rounded-full glass-panel px-3 py-1 text-[10px] uppercase tracking-widest text-starlight/70">
            Photo · Add Later
          </div>
        )}

        {/* Glow border on hover */}
        <div
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            boxShadow:
              "inset 0 0 0 1px oklch(0.82 0.16 350 / 0.6), 0 0 60px oklch(0.82 0.16 350 / 0.35)",
          }}
        />

        {/* Floating particles on hover */}
        {hover &&
          Array.from({ length: 12 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20, x: Math.random() * 100 - 50 }}
              animate={{ opacity: [0, 1, 0], y: -80 }}
              transition={{ duration: 2 + Math.random(), repeat: Infinity, delay: i * 0.15 }}
              className="pointer-events-none absolute bottom-4 left-1/2 h-1 w-1 rounded-full"
              style={{
                background: i % 2 ? "oklch(0.82 0.16 350)" : "oklch(0.9 0.09 55)",
                boxShadow: "0 0 8px currentColor",
              }}
            />
          ))}

        {/* Content */}
        <div className="absolute inset-x-0 bottom-0 p-6" style={{ transform: "translateZ(30px)" }}>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-rose-gold">
            <Heart className="h-3 w-3 fill-current" />
            {memory.date}
          </div>
          <p className="mt-3 font-display text-2xl leading-tight text-starlight text-glow-rose">
            {memory.caption}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
